"""Deterministic gameplay events. All edits and tracking stay in original source time."""

from copy import deepcopy
import math

EXTRA = {"checkpoint", "chapter", "photo", "message", "transaction", "item", "area"}


def is_v3(config):
    return config.get("profile") == "v3"


def initial_state(config):
    state = {
        "xp": 0,
        "level": 1,
        "cash_cents": config.get("cash", {}).get("balance", 0) * 100,
        "inventory": [],
        "landmarks": [],
        "achievements": [],
        "health": 100,
        "stamina": 100,
    }
    state.update(deepcopy(config.get("player", {})))
    for field in ("xp", "level", "cash_cents", "health", "stamina"):
        if type(state[field]) is not int or state[field] < 0:
            raise ValueError(f"Invalid player value: {field}")
    if state["level"] < 1 or max(state["health"], state["stamina"]) > 100:
        raise ValueError("Invalid level or status bars")
    return state


def apply_event(state, event, config):
    kind = event["type"]
    title = event.get("title", "")
    if kind == "mission":
        target = event.get("goal", 0)
        if type(target) is not int or target < 0:
            raise ValueError("Mission goal must be a nonnegative count")
        state["mission"] = {"title": title, "goal": target, "completed": [], "active": True}
    if kind == "checkpoint" or event.get("checkpoint"):
        mission = state.get("mission")
        if not mission or not mission["active"]:
            raise ValueError("A checkpoint requires an active mission.")
        place = event.get("checkpoint", title)
        if place in mission["completed"] or len(mission["completed"]) >= mission["goal"]:
            raise ValueError(f"Invalid checkpoint: {place}")
        mission["completed"].append(place)
        if place not in state["landmarks"]:
            state["landmarks"].append(place)
        event["progress"] = f"{len(mission['completed'])}/{mission['goal']}"
    if kind == "xp":
        threshold = config.get("xp_per_level", 1000)
        if type(threshold) is not int or threshold <= 0:
            raise ValueError("xp_per_level must be positive")
        previous = state["xp"]
        state["xp"] += event["amount"]
        state["level"] += state["xp"] // threshold - previous // threshold
        event["xp_total"] = state["xp"]
        if event.get("complete"):
            mission = state.get("mission")
            if not mission or not mission["active"] or len(mission["completed"]) != mission["goal"]:
                raise ValueError("Complete the active mission's checkpoints before settlement.")
            mission["active"] = False
    if kind == "transaction":
        delta = event["delta_cents"]
        if type(delta) is not int or state["cash_cents"] + delta < 0:
            raise ValueError("Invalid transaction in cents")
        state["cash_cents"] += delta
    for category, key in (
        ("item", "inventory"),
        ("area", "landmarks"),
        ("achievement", "achievements"),
    ):
        if kind == category and title not in state[key]:
            state[key].append(title)
    for field in ("health", "stamina", "objective"):
        if field in event:
            value = event[field]
            if field != "objective" and (type(value) is not int or not 0 <= value <= 100):
                raise ValueError(f"Invalid {field} on {event['id']}")
            state[field] = value
    if kind == "xp" and event.get("complete"):
        state.pop("objective", None)


def compile_game(config, events, source_duration, fps):
    state = initial_state(config)
    speed = config.get("speed", 1.1)
    active = {}
    for event in events:
        kind = event["type"]
        duration = event["duration"]
        slot = event["position"]
        if active.get(slot, 0) - event["start"] > 0.25 / fps:
            raise ValueError(f"Overlapping HUD at {event['id']} in {slot}")
        active[slot] = event["start"] + duration
        if kind != "xp" and not event.get("title"):
            event["title"] = (
                "Choose an action" if event.get("options") else kind.replace("_", " ").title()
            )
        event["readable_seconds"] = round(duration - 0.16 - 0.16, 3)
        if event["readable_seconds"] < 0.85:
            raise ValueError(f"{event['id']}: too short to read. Extend or group rapid pickups.")
        if event.get("options"):
            choices = event["options"]
            first = event.setdefault("focus_option", 1)
            if not 1 <= first <= len(choices):
                raise ValueError("Invalid initial focus")
            if "confirm_at" in event:
                move = event.setdefault("move_at", round(event["confirm_at"] * 0.64, 3))
                if not 0.16 < move < event["confirm_at"] < duration - 0.16:
                    raise ValueError("Choice must leave room for focus and confirmation")
        if "pickups" in event:
            pickups = event["pickups"]
            if not pickups or kind != "collectible":
                raise ValueError("Group pickups on a collectible event")
            for pickup in pickups:
                pickup["at"] = (pickup["source_time"] - event["source_time"]) / speed
            times = [p["at"] for p in pickups] + [duration]
            if abs(times[0]) > 0.01 or any(b - a < 0.65 for a, b in zip(times, times[1:])):
                raise ValueError(
                    "Start at the first pickup and keep each item readable for at least .65 s"
                )
            if any(
                event["source_time"] < other["source_time"] <= pickups[-1]["source_time"]
                and "confirm_at" in other
                for other in events
            ):
                raise ValueError("Split a pickup series around a freeze.")
        apply_event(state, event, config)
        event["state_after"] = deepcopy(state)
    for marker in config.get("markers", []):
        points = marker["points"]
        if len(points) < 2 or any(
            len(row) != 3
            or not 0 <= row[0] < source_duration
            or not all(0 <= value <= 1 for value in row[1:])
            for row in points
        ):
            raise ValueError("Marker needs at least two [source_time, x, y] points")
        if any(a[0] >= b[0] for a, b in zip(points, points[1:])):
            raise ValueError("Marker times must increase")
    gain = config.get("sound", {}).get("gain", 0.55)
    if not math.isfinite(gain) or not 0 <= gain <= 1:
        raise ValueError("Sound gain must be between 0 and 1")


def shot_plan(events, ranges, protected, fps):
    """Conform reviewed takes. Reject partially visible actions and overlaps."""
    if not ranges or any(a[1] > b[0] for a, b in zip(ranges, ranges[1:])):
        raise ValueError("Choose distinct, non-overlapping shots in source order.")
    for first, last in protected:
        if not any(start <= first and last <= end for start, end in ranges):
            raise ValueError(f"Protected action outside selected shots at frame {first}")
    for event in events:
        source_frame = round(event["start"] * fps)
        last = source_frame + round(event["duration"] * fps)
        offset = 0
        for first, end in ranges:
            if first <= source_frame and last <= end:
                event["start"] = (offset + source_frame - first) / fps
                break
            offset += end - first
        else:
            raise ValueError(f"Selected shots truncate {event['id']}")
    return ranges


def verify_gaps(events, duration, fps):
    intervals = [(event["start"] + 0.16, event["start"] + event["duration"] - 0.16) for event in events]
    end = 0
    longest = 0
    for start, finish in sorted(intervals):
        longest = max(longest, start - end)
        end = max(end, finish)
    longest = max(longest, duration - end)
    if longest + 1 / fps >= 5:
        raise ValueError(f"Unreadable interval of {longest:.2f}s. Adjust shots or event timing.")
    return longest

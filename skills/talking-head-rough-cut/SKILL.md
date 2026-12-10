---
name: talking-head-rough-cut
description: Rough-cut a single-speaker talking-head video. Use for 口播粗剪, 去口癖, 删除重录和长停顿, or cleaning up a commentary, lesson, or direct-to-camera take while keeping the original voice and delivery. Produces a timecoded cut list and, when approved, a preview or rough cut.
license: MIT
---

# Talking-head rough cut

Use the [talking-head editing reference](references/talking-head.md) to judge pacing, choose between takes, and keep the edits natural. It adapts kmilo93sd's *Agent Video Editor* recipe under the [MIT license](LICENSE).

1. Identify the source clip, the primary speech track, and any parts the creator wants to keep. Work against the source timecodes. Use a supplied timecoded transcript or create one with an available tool. FFmpeg silence detection can flag candidates when transcription is unavailable. Listen to those candidates before choosing cuts.
2. Mark false starts, repeated takes, filler, and long pauses. Keep the take with the clearest meaning and delivery. Listen across each splice so that the sentence still makes sense and leading or trailing syllables stay intact. Leave enough space for the breath or beat to land. Read the timing and framing notes in the reference before deciding where a cut goes.
3. Deliver a cut table with source in, source out, keep or remove, and the reason. If using an editor or a renderer, also retain the ordered keep intervals with output start times so the creator can revise the edit. Flag uncertain edits for review.
4. After the creator approves the plan, preview representative seams. Pay particular attention to soft speech, breaths, blinks, gestures, and jumps in room tone. Preserve the original audio and aspect ratio by default. Apply punch-ins or other finishing only when useful and within the request. After preview approval, export to the requested format separately from the source and verify audio sync, playback, and duration.

Use the editor or renderer already available for the project. FFmpeg is sufficient for a local MP4 rough cut once the keep intervals are approved.

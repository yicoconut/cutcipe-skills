"""Render a static cash balance for the upper-right game HUD."""

from PIL import Image, ImageDraw, ImageFont


def cash_card(config, scale):
    amount = config["balance"]
    if type(amount) is not int or amount < 0:
        raise ValueError("Cash balance must be a nonnegative integer.")
    mark = config.get("currency_symbol", "$")
    money = f"{mark}{amount:,}"
    font = ImageFont.truetype("/System/Library/Fonts/Avenir Next.ttc", max(1, round(33 * scale)), index=0)
    pad = max(1, round(13 * scale))
    border = max(1, round(2 * scale))
    _, top, right, bottom = font.getbbox(money)
    image = Image.new("RGBA", (right + 2 * pad + border, bottom - top + 2 * pad + border))
    draw = ImageDraw.Draw(image)
    draw.rounded_rectangle((0, 0, image.width - 1, image.height - 1), radius=pad,
                           fill=(16, 28, 27, 180), outline=(138, 189, 166, 127), width=border)
    draw.text((pad, pad), money, font=font, fill=(241, 255, 241, 255), anchor="lt")
    return image

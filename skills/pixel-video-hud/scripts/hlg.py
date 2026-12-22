import numpy as np
from PIL import Image
BT2020 = np.array(((.627404, .329283, .043313), (.069097, .919540, .011362),
                  (.016391, .088013, .895595)), dtype=np.float32)


def overlay_hlg(image):
    pixels = np.array(image)
    rgb = pixels[:, :, :3].astype(np.float32) / 255
    linear = np.where(rgb <= .04045, rgb / 12.92, ((rgb + .055) / 1.055) ** 2.4)
    display = (linear @ BT2020.T) * .203
    luma = display @ np.array((.2627, .6780, .0593), dtype=np.float32)
    light = display / np.maximum(luma, 1e-8)[:, :, None] ** (1 / 6)
    encoded = np.where(light <= 1 / 12, np.sqrt(3 * light),
                       .17883277 * np.log(np.maximum(12 * light - .28466892, 1e-8)) + .55991073)
    pixels[:, :, :3] = np.rint(np.clip(encoded, 0, 1) * 255).astype(np.uint8)
    return Image.fromarray(pixels)

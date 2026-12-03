"""Page 2 cornflower (Ana, 3 Dec 2026): the long-stem cornflower mirrored, with one more petal on the side
that reaches into the dancing photo. Makes cornflower-p2.webp (night) and day/cornflower-p2.webp (day)
from cornflower-long.webp; then run tools/make_phone_art.py for the phone copies.

  python3 tools/cornflower_mirror.py
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
ANGLE = 24          # how far the new petal droops below the right-hand petals, in degrees
PIVOT = (500, 470)  # where the petals meet the green cup, in the 1031 x 2156 picture

for folder in ["assets/img", "assets/img/day"]:
    c = Image.open(ROOT / folder / "cornflower-long.webp").convert("RGBA").transpose(Image.FLIP_LEFT_RIGHT)
    # the right-hand fan of petals, cut out with a soft inner edge (that edge ends up hidden behind the head)
    m = Image.new("L", c.size, 0)
    ImageDraw.Draw(m).polygon([(540, 440), (700, 300), (1031, 280), (1031, 600), (690, 600), (560, 500)], fill=255)
    m = m.filter(ImageFilter.GaussianBlur(6))
    fan = c.copy()
    fan.putalpha(Image.composite(c.getchannel("A"), Image.new("L", c.size, 0), m))
    out = Image.new("RGBA", c.size, (0, 0, 0, 0))
    out.alpha_composite(fan.rotate(-ANGLE, resample=Image.BICUBIC, center=PIVOT))   # the new petal, turned downwards
    out.alpha_composite(c)                                                              # the flower on top of it
    out = out.crop(out.getbbox())
    dst = ROOT / folder / "cornflower-p2.webp"
    out.save(dst, "WEBP", quality=90, method=6, alpha_quality=95)
    print(dst.relative_to(ROOT), out.size, dst.stat().st_size // 1024, "KB")

# Builds the photos of the "Fake acorns" task from two painted cutouts (tools/vision-src/): 210 clean ones, one per entry of
# assets/vision-generated/web/manifest.json that is not a trap. The entry's type decides the fault, its id is the random seed,
# so the same manifest always gives the same photos.
#   ok = real acorn · dent = chipped paint, grey stone below · label = crooked cap · code = smudged stamp
# Usage: python3 tools/vision-photos.py && python3 tools/vision-traps.py && node tools/vision-bundle.mjs
import json
import math
import os
import random
import zlib
from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
DIR = os.environ.get('VISION_DIR') or os.path.join(HERE, '..', 'assets', 'vision-generated', 'web')
SALT = os.environ.get('VISION_SALT', 's6')      # Another salt = another set of photos with the same faults. s6 (test photos: s1) was picked from
# eight sets because the lesson works on it: faulty training photos hurt, more photos mean fewer false alarms, the final test is not perfect.
SRC = os.path.join(HERE, 'vision-src')
W, H, SS = 320, 400, 2          # final size; everything is drawn SS times larger
CODE = 'GNG-261031-L2'
FONT = '/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf'

ACORN = Image.open(os.path.join(SRC, 'acorn.png')).convert('RGBA')
AW, AH = ACORN.size


def split_layers():
    # The cap ends on a shallow arc; below it is the nut. The nut is continued up under the cap, so a tilted cap shows no gap.
    mask = Image.new('L', (AW, AH), 0)
    d = ImageDraw.Draw(mask)
    arc = [(x, AH * (.385 + .055 * ((x - AW / 2) / (AW / 2)) ** 2)) for x in range(0, AW + 1, 4)]
    d.polygon([(0, 0), (AW, 0)] + arc[::-1], fill=255)
    a = ACORN.getchannel('A')
    cap = ACORN.copy()
    cap.putalpha(ImageChops.multiply(a, mask))
    nut = ACORN.copy()
    nut.putalpha(ImageChops.multiply(a, ImageChops.invert(mask)))
    side = Image.new('L', (AW, AH), 255)      # the cap is wider than the nut: cut its lower corners off the nut layer
    for x0, x1 in ((0, int(AW * .078)), (int(AW * .925), AW)):
        ImageDraw.Draw(side).rectangle((x0, 0, x1, int(AH * .49)), fill=0)
    nut.putalpha(ImageChops.multiply(nut.getchannel('A'), side))
    y0 = int(AH * .49)
    strip = ACORN.crop((0, y0, AW, y0 + 8)).resize((AW, int(AH * .2)), Image.BILINEAR)
    under = Image.new('RGBA', (AW, AH), (0, 0, 0, 0))
    under.paste(strip, (0, y0 - strip.height), strip)
    return cap, Image.alpha_composite(under, nut)


CAP, NUT = split_layers()


def stamp(r, smudge):
    im = Image.new('RGBA', (AW, AH), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    ink = (44, 20, 10, 235)
    cx, cy = AW / 2, AH * .60
    R = AW * .125
    d.ellipse((cx - R, cy - R, cx + R, cy + R), outline=ink, width=9)
    big = ImageFont.truetype(FONT, int(R * 1.15))
    d.text((cx, cy), 'GG', font=big, fill=ink, anchor='mm')
    f = ImageFont.truetype(FONT, int(AW * .083))
    d.text((cx, AH * .74), CODE, font=f, fill=ink, anchor='mm')
    if smudge:
        box = (0, int(AH * .69), AW, int(AH * .79))
        part = im.crop(box)
        out = Image.new('RGBA', part.size, (0, 0, 0, 0))
        n = 14
        reach = AW * (.05 + .10 * smudge)
        for i in range(n):
            layer = ImageChops.offset(part, int(reach * (i / (n - 1) - .5)), int(r.uniform(-7, 7) * smudge))
            layer.putalpha(layer.getchannel('A').point(lambda v: int(v * (.13 + .06 * smudge))))
            out = Image.alpha_composite(out, layer)
        out = out.filter(ImageFilter.GaussianBlur(4 + 6 * smudge))
        im.paste(out, box)
    return im


def chip(im, r, size):
    # An irregular patch of missing paint: pale rim, grey stone inside.
    side = r.choice((-1, 1))
    cx, cy = AW * (.5 + side * r.uniform(.17, .27)), AH * r.uniform(.49, .58)
    R = AW * size
    n = r.randint(8, 11)
    pts = [(math.cos(2 * math.pi * i / n) * r.uniform(.68, 1.2), math.sin(2 * math.pi * i / n) * r.uniform(.62, 1.05)) for i in range(n)]
    lay = Image.new('RGBA', im.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(lay)
    d.polygon([(cx + x * R * 1.16, cy + y * R * 1.16) for x, y in pts], fill=(240, 214, 178, 255))
    d.polygon([(cx + x * R, cy + y * R) for x, y in pts], fill=(146, 152, 158, 255))
    d.polygon([(cx + x * R * .62 + R * .14, cy + y * R * .55 + R * .16) for x, y in pts], fill=(116, 122, 130, 255))
    lay.putalpha(ImageChops.multiply(lay.getchannel('A'), im.getchannel('A')))
    return Image.alpha_composite(im, lay)


def tint(im, r, sat, bri):
    a = im.getchannel('A')
    out = ImageEnhance.Brightness(ImageEnhance.Color(im.convert('RGB')).enhance(r.uniform(*sat))).enhance(r.uniform(*bri))
    out.putalpha(a)
    return out


def acorn(kind, r):
    nut = NUT
    if r.random() < .5:
        nut = nut.transpose(Image.FLIP_LEFT_RIGHT)
    sat, bri = (.8, 1.15), (.9, 1.1)
    nut, cap = tint(nut, r, sat, bri), tint(CAP, r, sat, bri)
    if kind == 'dent':
        nut = chip(nut, r, r.choice((.055, .075, .10, .12, .14)))
    # Harmless dirt: a few small dark specks. They must not count as a fault.
    if r.random() < .35:
        d = ImageDraw.Draw(nut)
        for _ in range(r.randint(2, 5)):
            x, y, s = AW * r.uniform(.25, .75), AH * r.uniform(.5, .85), r.uniform(4, 10)
            d.ellipse((x - s, y - s, x + s, y + s), fill=(92, 54, 30, 255))
    nut = Image.alpha_composite(nut, stamp(r, r.uniform(.35, 1) if kind == 'code' else 0))
    turn, dx = r.uniform(-2, 2), 0
    if kind == 'label':
        turn = r.choice((-1, 1)) * r.uniform(7, 16)
        dx = -turn * AW * .003
    pad = 90
    big = Image.new('RGBA', (AW + 2 * pad, AH + 2 * pad), (0, 0, 0, 0))
    big.alpha_composite(nut, (pad, pad))
    capbig = Image.new('RGBA', big.size, (0, 0, 0, 0))
    capbig.alpha_composite(cap, (pad, pad))
    capbig = capbig.rotate(turn, Image.BICUBIC, center=(big.width / 2, pad + AH * .30), translate=(int(dx), 0))
    return Image.alpha_composite(big, capbig)


def scene(obj, r, scale):
    # The sorting table seen by the camera: pale green paint, a brush texture and a soft shadow under the acorn.
    w, h = W * SS, H * SS
    base = r.choice(((214, 230, 209), (222, 234, 216), (206, 225, 205)))
    g = [max(0, min(255, int(c + r.uniform(-5, 5)))) for c in base]
    im = Image.new('RGB', (w, h), tuple(g))
    d = ImageDraw.Draw(im, 'RGBA')
    for _ in range(26):
        y, x, ln = r.uniform(0, h), r.uniform(-60, w), r.uniform(80, 320)
        c = r.choice(((255, 255, 255, 34), (120, 160, 120, 22)))
        d.line((x, y, x + ln, y + r.uniform(-8, 8)), fill=c, width=r.randint(3, 10))
    oh = int(h * scale)
    ow = int(obj.width * oh / obj.height)
    o = obj.resize((ow, oh), Image.LANCZOS).rotate(r.uniform(-2.5, 2.5), Image.BICUBIC)
    x, y = int((w - ow) / 2 + r.uniform(-.03, .03) * w), int((h - oh) / 2 + r.uniform(-.02, .02) * h)
    sh = Image.new('L', (w, h), 0)
    side = r.choice((-1, 1)) * r.uniform(4, 22)
    sh.paste(120, (x + int(side), y + 14), o.getchannel('A'))
    sh = sh.filter(ImageFilter.GaussianBlur(16))
    im.paste((92, 128, 96), (0, 0), sh.point(lambda v: int(v * .7)))
    im.paste(o, (x, y), o)
    if r.random() < .3:                       # a soft reflection of the lamp, harmless
        gl = Image.new('L', (w, h), 0)
        gx, gy = w * r.uniform(.38, .62), h * r.uniform(.5, .7)
        ImageDraw.Draw(gl).ellipse((gx - 26, gy - 70, gx + 26, gy + 70), fill=95)
        im.paste((255, 250, 236), (0, 0), ImageChops.multiply(gl.filter(ImageFilter.GaussianBlur(16)), Image.new('L', (w, h), 150)))
    im = ImageEnhance.Brightness(im).enhance(r.uniform(.93, 1.06))
    return im.resize((W, H), Image.LANCZOS)


def photo(pid, kind):
    r = random.Random(zlib.crc32((('s1' if pid.startswith('test_') and SALT == 's6' else SALT) + pid).encode()))
    return scene(acorn(kind, r), r, r.uniform(.93, 1.0))


def hazelnut(seed):
    r = random.Random(seed)
    src = Image.open(os.path.join(SRC, 'hazelnut.png')).convert('RGBA')
    k = W * SS * .86 / src.width
    return scene(src, r, src.height * k / (H * SS))


if __name__ == '__main__':
    with open(os.path.join(DIR, 'manifest.json'), encoding='utf-8') as f:
        rows = [e for e in json.load(f)['images'] if 'trap' not in e]
    for e in rows:
        photo(e['id'], e['type']).save(os.path.join(DIR, e['file']), 'WEBP', quality=80, method=6)
    print('%d photos' % len(rows))

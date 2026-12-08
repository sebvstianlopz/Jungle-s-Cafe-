"""Generate the jungle watermark backgrounds (portrait for phones, landscape for desktop).

One-ink foliage (the menu's jungle green) framing the edges with a clear centre, in two depth
layers: a soft, misty back layer and a crisper front layer. The page shows the result at very
low opacity behind the content. Uses the monstera and fern art from the original menu plus
procedurally drawn palm fronds and banana leaves.

    python3 scripts/make-jungle-bg.py          (needs Pillow)
"""
import math
import random
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
BRAND = ROOT / 'src/assets/brand'
OUT = ROOT / 'src/assets/bg'
INK = (31, 74, 51)
SS = 2  # supersampling for smooth edges


def bezier(p0, p1, p2, t):
    x = (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0]
    y = (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]
    dx = 2 * (1 - t) * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0])
    dy = 2 * (1 - t) * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1])
    n = math.hypot(dx, dy) or 1
    return (x, y), (dx / n, dy / n)


def rot(v, deg):
    a = math.radians(deg)
    return (v[0] * math.cos(a) - v[1] * math.sin(a), v[0] * math.sin(a) + v[1] * math.cos(a))


def spine(base, angle, length, bend):
    d = (math.cos(math.radians(angle)), math.sin(math.radians(angle)))
    tip = (base[0] + d[0] * length, base[1] + d[1] * length)
    mid = (base[0] + d[0] * length / 2, base[1] + d[1] * length / 2)
    nrm = (-d[1], d[0])
    ctrl = (mid[0] + nrm[0] * bend * length, mid[1] + nrm[1] * bend * length)
    return base, ctrl, tip


def palm(draw, base, angle, length, bend=0.18, leaf=0.42, n=21, spread=62):
    """A palm frond: curved spine with tapering leaflets on both sides."""
    p0, p1, p2 = spine(base, angle, length, bend)
    pts = [bezier(p0, p1, p2, t)[0] for t in [i / 40 for i in range(41)]]
    draw.line([(x * SS, y * SS) for x, y in pts], fill=255, width=int(max(2, length * 0.012) * SS))
    for i in range(n):
        t = 0.06 + 0.92 * i / (n - 1)
        (x, y), tg = bezier(p0, p1, p2, t)
        L = length * leaf * (math.sin(math.pi * (0.12 + 0.86 * t)) ** 0.8)
        w = max(1.6, L * 0.045)
        for s in (-1, 1):
            d = rot(tg, s * (spread - 18 * t))
            d = (d[0], d[1] + 0.35 * (1 - t) * 0.6)  # leaflets droop a little
            nd = math.hypot(*d)
            d = (d[0] / nd, d[1] / nd)
            pp = (-d[1], d[0])
            a = (x, y)
            # slender, slightly curved leaflet: narrow at the spine, widest at a third, pointed tip
            c = (pp[0] * s * 0.12, pp[1] * s * 0.12)  # gentle curve
            b1 = (x + pp[0] * w * 0.35, y + pp[1] * w * 0.35)
            b2 = (x - pp[0] * w * 0.35, y - pp[1] * w * 0.35)
            m1 = (x + d[0] * L * 0.35 + pp[0] * w + c[0] * L * 0.3, y + d[1] * L * 0.35 + pp[1] * w + c[1] * L * 0.3)
            tip = (x + d[0] * L + c[0] * L, y + d[1] * L + c[1] * L)
            m2 = (x + d[0] * L * 0.35 - pp[0] * w + c[0] * L * 0.3, y + d[1] * L * 0.35 - pp[1] * w + c[1] * L * 0.3)
            draw.polygon([(p[0] * SS, p[1] * SS) for p in (b1, m1, tip, m2, b2)], fill=255)


def banana(mask, base, angle, length, width_ratio=0.26, bend=0.12, tears=6, rng=None):
    """A banana leaf: broad blade, cream midrib, a few wind tears."""
    rng = rng or random.Random(1)
    p0, p1, p2 = spine(base, angle, length, bend)
    left, right = [], []
    for i in range(61):
        t = i / 60
        (x, y), tg = bezier(p0, p1, p2, t)
        w = length * width_ratio * (math.sin(math.pi * min(1, t * 1.02)) ** 0.75) * (1 - 0.15 * t)
        nx, ny = -tg[1], tg[0]
        left.append(((x + nx * w) * SS, (y + ny * w) * SS))
        right.append(((x - nx * w) * SS, (y - ny * w) * SS))
    blade = Image.new('L', mask.size, 0)
    bd = ImageDraw.Draw(blade)
    bd.polygon(left + right[::-1], fill=255)
    # stem below the blade
    bd.line([(p0[0] * SS, p0[1] * SS), ((p0[0] - (p2[0] - p0[0]) * 0.12) * SS, (p0[1] - (p2[1] - p0[1]) * 0.12) * SS)],
            fill=255, width=int(length * 0.025 * SS))
    cut = ImageDraw.Draw(blade)
    mid = [bezier(p0, p1, p2, i / 40)[0] for i in range(41)]
    cut.line([(x * SS, y * SS) for x, y in mid], fill=0, width=int(max(2, length * 0.008) * SS))
    for _ in range(tears):
        t = rng.uniform(0.2, 0.85)
        (x, y), tg = bezier(p0, p1, p2, t)
        s = rng.choice((-1, 1))
        nx, ny = -tg[1] * s, tg[0] * s
        w = length * width_ratio * 1.1
        ex, ey = x + nx * w + tg[0] * w * 0.35, y + ny * w + tg[1] * w * 0.35
        sx, sy = x + nx * w * 0.12, y + ny * w * 0.12
        cut.line([(sx * SS, sy * SS), (ex * SS, ey * SS)], fill=0, width=int(max(2, length * 0.006) * SS))
    mask.paste(ImageChops.lighter(mask, blade))


def stamp(mask, art, center, height, angle, flip=False):
    """Place a silhouette from the original menu art (monstera, fern)."""
    a = art.split()[-1]
    if flip:
        a = a.transpose(Image.FLIP_LEFT_RIGHT)
    h = int(height * SS)
    w = int(a.width * h / a.height)
    a = a.resize((w, h), Image.LANCZOS).rotate(angle, expand=True, resample=Image.BICUBIC)
    layer = Image.new('L', mask.size, 0)
    layer.paste(a, (int(center[0] * SS - a.width / 2), int(center[1] * SS - a.height / 2)))
    mask.paste(ImageChops.lighter(mask, layer))


def build(W, H, plan, out_name, seed):
    rng = random.Random(seed)
    back = Image.new('L', (W * SS, H * SS), 0)
    front = Image.new('L', (W * SS, H * SS), 0)
    monstera = Image.open(BRAND / 'monstera.png').convert('RGBA')
    fern = Image.open(BRAND / 'fern.png').convert('RGBA')
    for layer_name, kind, args in plan:
        m = back if layer_name == 'back' else front
        d = ImageDraw.Draw(m)
        if kind == 'palm':
            palm(d, *args)
        elif kind == 'banana':
            banana(m, *args, rng=rng)
        elif kind == 'monstera':
            stamp(m, monstera, *args)
        elif kind == 'fern':
            stamp(m, fern, *args)
    back = back.filter(ImageFilter.GaussianBlur(6 * SS))  # mist: the back layer is soft
    alpha = ImageChops.lighter(back.point(lambda v: int(v * 0.42)), front)
    # shown at ~8% opacity, so a smaller, softer file is indistinguishable and loads faster
    w2, h2 = int(W * 0.72), int(H * 0.72)
    alpha = alpha.resize((w2, h2), Image.LANCZOS)
    img = Image.new('RGBA', (w2, h2), INK + (0,))
    img.putalpha(alpha)
    OUT.mkdir(parents=True, exist_ok=True)
    img.save(OUT / out_name, 'WEBP', quality=55, alpha_quality=45, method=6)
    print(out_name, (OUT / out_name).stat().st_size // 1024, 'KB')


# ---------- Phone (portrait): foliage up both sides and across the bottom, clear centre ----------
PW, PH = 900, 1950
portrait = [
    # back, misty
    ('back', 'palm', ((-40, 1500), -62, 760, 0.2, 0.45)),
    ('back', 'palm', ((PW + 40, 1300), -118, 700, -0.2, 0.45)),
    ('back', 'banana', ((PW + 30, 760), -150, 520, 0.24, -0.1, 5)),
    ('back', 'banana', ((-30, 520), -30, 460, 0.24, 0.12, 5)),
    ('back', 'fern', ((450, PH + 60), 520, 0)),
    # front, crisp
    ('front', 'palm', ((-60, 260), 12, 620, 0.22, 0.4)),
    ('front', 'palm', ((PW + 60, 120), 170, 560, -0.22, 0.4)),
    ('front', 'monstera', ((40, 980), 420, -25)),
    ('front', 'monstera', ((PW - 30, 1580), 460, 30, True)),
    ('front', 'banana', ((-40, PH - 80), -50, 620, 0.25, 0.16, 7)),
    ('front', 'palm', ((PW + 50, PH + 40), -132, 640, -0.16, 0.42)),
    ('front', 'fern', ((PW - 60, 560), 360, 80, True)),
]

# ---------- Desktop (landscape): corners and side edges, wide clear centre ----------
LW, LH = 2400, 1500
landscape = [
    ('back', 'palm', ((-60, 1100), -48, 900, 0.2, 0.45)),
    ('back', 'palm', ((LW + 60, 1000), -132, 880, -0.2, 0.45)),
    ('back', 'banana', ((LW - 120, 1540), -100, 760, 0.24, -0.08, 6)),
    ('back', 'banana', ((140, 1560), -80, 700, 0.24, 0.1, 6)),
    ('back', 'fern', ((1200, LH + 120), 520, 0)),
    ('front', 'palm', ((-80, 120), 18, 820, 0.22, 0.4)),
    ('front', 'palm', ((LW + 80, 60), 165, 820, -0.22, 0.4)),
    ('front', 'monstera', ((110, 760), 560, -20)),
    ('front', 'monstera', ((LW - 110, 820), 600, 25, True)),
    ('front', 'banana', ((-60, LH + 40), -42, 820, 0.25, 0.15, 7)),
    ('front', 'banana', ((LW + 60, LH + 60), -140, 860, 0.25, -0.15, 7)),
    ('front', 'fern', ((420, LH - 40), 420, -10)),
    ('front', 'fern', ((LW - 420, LH - 30), 420, 10, True)),
]

if __name__ == '__main__':
    build(PW, PH, portrait, 'jungle-portrait.webp', seed=7)
    build(LW, LH, landscape, 'jungle-landscape.webp', seed=11)

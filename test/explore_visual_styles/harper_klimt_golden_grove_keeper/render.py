#!/usr/bin/env python3
"""Programmatic SVG for 'The Golden Grove Keeper' (Harper x Klimt), 1024x1536.
Deterministic, stdlib only. No text, gradients, filters or opacity."""
import math
import random

W, H = 1024, 1536
# Final 13-color palette
TEAL = "#0B2B28"
GOLD = "#D9A441"
DGOLD = "#C98A2E"
LGOLD = "#E8BE63"
OGOLD = "#A87428"
PGOLD = "#EDCB7F"
RUST = "#6B321C"
DKBR = "#3D2416"
VDBR = "#4A2417"
CREAM = "#F3E4C2"
WCREAM = "#EAD7A8"
ORANGE = "#D2732A"
SAGE = "#4E8C7A"

parts = []
add = parts.append

def poly(points, fill, extra=""):
    pts = " ".join(f"{x:.2f},{y:.2f}" for x, y in points)
    add(f'<polygon points="{pts}" fill="{fill}"{extra}/>')

def rect(x, y, w, h, fill, extra=""):
    add(f'<rect x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}" fill="{fill}"{extra}/>')

def circle(cx, cy, r, fill, extra=""):
    add(f'<circle cx="{cx:.2f}" cy="{cy:.2f}" r="{r:.2f}" fill="{fill}"{extra}/>')

def line(x1, y1, x2, y2, stroke, sw, extra=""):
    add(f'<line x1="{x1:.2f}" y1="{y1:.2f}" x2="{x2:.2f}" y2="{y2:.2f}" '
        f'stroke="{stroke}" stroke-width="{sw}"{extra}/>')

def rot(points, cx, cy, deg, scale=1.0):
    a = math.radians(deg)
    ca, sa = math.cos(a), math.sin(a)
    out = []
    for x, y in points:
        x *= scale
        y *= scale
        out.append((cx + x * ca - y * sa, cy + x * sa + y * ca))
    return out

# --- background & border ---
rect(0, 0, W, H, TEAL)
# gold line 10 px at 20-30 px inset
rect(20, 20, W - 40, H - 40, "none", f' stroke="{GOLD}" stroke-width="10"')
# inner hairline
rect(40, 40, W - 80, H - 80, "none", f' stroke="{PGOLD}" stroke-width="3"')
# four 40x40 corner squares
for cx, cy in [(16, 16), (W - 56, 16), (16, H - 56), (W - 56, H - 56)]:
    rect(cx, cy, 40, 40, LGOLD)
# 16 border studs
for x in [256, 432, 592, 768]:
    rect(x, 24, 12, 12, DGOLD)
    rect(x, H - 36, 12, 12, DGOLD)
for y in [320, 576, 832, 1088]:
    rect(24, y, 12, 12, DGOLD)
    rect(W - 36, y, 12, 12, DGOLD)

# --- gold mosaic disc ---
DCX, DCY, DR = 512, 600, 380
add(f'<defs><clipPath id="disc"><circle cx="{DCX}" cy="{DCY}" r="{DR}"/></clipPath></defs>')
circle(DCX, DCY, DR, OGOLD)  # grout base
rng = random.Random(7)
tile_cols = [GOLD, DGOLD, LGOLD, OGOLD, PGOLD]
weights = [0.30, 0.22, 0.22, 0.14, 0.12]
add('<g clip-path="url(#disc)">')
step = 36
for ty in range(DCY - 396, DCY + 397, step):
    for tx in range(DCX - 396, DCX + 397, step):
        # tile is 34x34 with 2px grout; center tile inside 36 pitch
        add(f'<rect x="{tx - 17:.2f}" y="{ty - 17:.2f}" width="34" height="34" fill="{rng.choices(tile_cols, weights=weights, k=1)[0]}"/>')
add('</g>')
# boundary rings
circle(DCX, DCY, DR, "none", f' stroke="{OGOLD}" stroke-width="16"')
circle(DCX, DCY, 362, "none", f' stroke="{PGOLD}" stroke-width="4"')

# --- four gold spirals outside the disc ---
def spiral(cx, cy, rmax, turns, stroke, sw):
    pts = []
    n = 220
    for i in range(n + 1):
        t = i / n
        ang = 2 * math.pi * turns * t - math.pi / 2
        r = rmax * t
        pts.append((cx + r * math.cos(ang), cy + r * math.sin(ang)))
    d = "M " + " L ".join(f"{x:.2f} {y:.2f}" for x, y in pts)
    add(f'<path d="{d}" fill="none" stroke="{stroke}" stroke-width="{sw}" '
        f'stroke-linecap="round" stroke-linejoin="round"/>')

spiral(170, 1300, 120, 2.5, GOLD, 20)
spiral(850, 1290, 125, 2.5, LGOLD, 20)
spiral(160, 260, 80, 2.2, GOLD, 18)
spiral(854, 250, 85, 2.2, LGOLD, 18)

# --- standalone 22x22 squares: five 2x2 groups, 4px gaps ---
for gx, gy in [(330, 120), (600, 120), (72, 720), (930, 690), (470, 1330)]:
    for ox, oy, col in [(-24, -24, GOLD), (2, -24, LGOLD), (-24, 2, LGOLD), (2, 2, GOLD)]:
        rect(gx + ox, gy + oy, 22, 22, col)

# background-only SVG (for mosaic visibility verification)
bg_count = len(parts)
with open("/root/.openclaw/workspace/art/daily/runs/2027-01-01/bg.svg", "w") as f:
    f.write(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" '
            f'viewBox="0 0 {W} {H}">\n' + "\n".join(parts) + "\n</svg>\n")

# --- tail (behind branch) ---
tail_fill = [RUST, DKBR, RUST, DKBR, RUST]
tips = [(-72, 1104), (-36, 1130), (0, 1140), (36, 1130), (72, 1104)]
for i, (dx, ty) in enumerate(tips):
    bx = 512 + (i - 2) * 15
    tipx = 512 + dx
    poly([(bx - 16, 920), (bx + 16, 920), (tipx + 10, ty - 30), (tipx, ty), (tipx - 10, ty - 30)], tail_fill[i])
    poly([(tipx - 10, ty - 35), (tipx, ty), (tipx + 10, ty - 35)], ORANGE)

# --- branch, twigs, leaves ---
BX1, BY1, BX2, BY2 = 36, 1090, 988, 968
vx, vy = BX2 - BX1, BY2 - BY1
L = math.hypot(vx, vy)
ux, uy = vx / L, vy / L
nx, ny = -uy, ux  # perpendicular (points down-ish; verify: -(-0.127)=0.127, 0.992)
# normal n=(0.127,0.992) is downward (positive y)
off_top, off_bot = -30, 30
b1t = (BX1 + nx * off_top, BY1 + ny * off_top)
b1b = (BX1 + nx * off_bot, BY1 + ny * off_bot)
b2t = (BX2 + nx * off_top, BY2 + ny * off_top)
b2b = (BX2 + nx * off_bot, BY2 + ny * off_bot)
poly([b1t, b2t, b2b, b1b], RUST)
# top highlight 8 px (between -30 and -22)
poly([(BX1 + nx * -30, BY1 + ny * -30), (BX2 + nx * -30, BY2 + ny * -30),
      (BX2 + nx * -22, BY2 + ny * -22), (BX1 + nx * -22, BY1 + ny * -22)], OGOLD)
# underside 9 px (21..30)
poly([(BX1 + nx * 21, BY1 + ny * 21), (BX2 + nx * 21, BY2 + ny * 21),
      (BX2 + nx * 30, BY2 + ny * 30), (BX1 + nx * 30, BY1 + ny * 30)], DKBR)
# twigs: left up, right up
def twig(x1, y1, x2, y2, w):
    dx, dy = x2 - x1, y2 - y1
    ll = math.hypot(dx, dy)
    tx, ty = dx / ll, dy / ll
    px, py = -ty, tx
    poly([(x1 + px * w / 2, y1 + py * w / 2), (x2 + px * w / 2, y2 + py * w / 2),
          (x2 - px * w / 2, y2 - py * w / 2), (x1 - px * w / 2, y1 - py * w / 2)], RUST)
twig(80, 1082, 138, 955, 24)
twig(944, 976, 886, 850, 24)

# leaves: 12 diamonds, 40x80, colors 3 gold / 3 sage / 6 orange
leaf_specs = [
    (90, 1038, -28, GOLD),
    (145, 1122, 28, SAGE),
    (195, 1028, -24, ORANGE),
    (300, 1110, 6, ORANGE),
    (770, 946, -22, GOLD),
    (820, 1052, 22, SAGE),
    (870, 938, -20, GOLD),
    (925, 1036, 20, ORANGE),
    (965, 916, -18, ORANGE),
    (360, 1106, -6, ORANGE),
    (650, 1062, 20, SAGE),
    (390, 996, -24, ORANGE),
]
base_leaf = [(0, -42), (20, -8), (0, 42), (-20, -8)]  # 40x84, slightly leaf-like
# stems from branch center to each leaf (drawn under the leaf)
for lx, ly, ang, col in leaf_specs:
    by = BY1 + (ly * 0 + (lx - BX1) * vy / vx)
    line(lx, by, lx, ly, col, 6)
for lx, ly, ang, col in leaf_specs:
    poly(rot(base_leaf, lx, ly, ang), col)

# --- wings (behind body) ---
left_wing = [(396, 650), (348, 700), (324, 858), (340, 898), (372, 882), (400, 760)]
right_wing = [(628, 650), (676, 700), (700, 858), (684, 898), (652, 882), (624, 760)]
poly(left_wing, DKBR)
poly(right_wing, DKBR)
feather_shape = [(0, -26), (10, -8), (8, 18), (0, 30), (-8, 18), (-10, -8)]
def wing_feather(cx, cy, ang, col):
    poly(rot(feather_shape, cx, cy, ang), col)
# 8 feathers per wing (4 rows x 2 columns), alternating orange/gold
for wi, mirror in enumerate([False, True]):
    for r, y in enumerate([724, 764, 804, 844]):
        xc = 376 - (y - 700) * 0.20
        for ci, off in enumerate([-12, 12]):
            fx = xc + off
            if mirror:
                fx = W - fx
            ang = 14 if not mirror else -14
            col = ORANGE if (r + ci) % 2 == 0 else GOLD
            wing_feather(fx, y, ang, col)

# --- body, breast shield, chevrons ---
body = [(512, 610), (612, 660), (622, 895), (512, 935), (402, 895), (412, 660)]
poly(body, RUST)
shield = [(512, 655), (590, 690), (582, 850), (512, 915), (442, 850), (434, 690)]
poly(shield, WCREAM)
# 20 chevrons: 5 rows x 4 cols, rust strokes
for ry in [706, 746, 786, 826, 864]:
    for cx in [466, 492, 518, 544]:
        add(f'<path d="M {cx-9} {ry-6} L {cx} {ry+6} L {cx+9} {ry-6}" '
            f'fill="none" stroke="{RUST}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>')

# --- ear tufts, head, face ---
poly([(360, 420), (400, 292), (442, 388)], VDBR)
poly([(664, 420), (624, 292), (582, 388)], VDBR)
circle(512, 500, 172, RUST)
# face cream discs
circle(447, 506, 86, CREAM)
circle(577, 506, 86, CREAM)
# iris rings, pupils, glints
for ex in (447, 577):
    circle(ex, 506, 56, GOLD)
    circle(ex, 506, 39, DKBR)
    circle(ex - 13, 493, 11, CREAM)
# beak
poly([(512, 530), (492, 574), (532, 574)], ORANGE)

# --- feet / toes on branch (drawn atop branch) ---
for ax in (476, 548):
    # leg from body to ankle
    rect(ax - 6, 920, 12, 50, RUST)
    # three orange toes fanning to branch top (y≈1000)
    poly([(ax - 3, 962), (ax - 20, 1002), (ax - 7, 1004)], ORANGE)
    poly([(ax - 2, 962), (ax, 1005), (ax + 8, 1001)], ORANGE)
    poly([(ax + 3, 962), (ax + 20, 1002), (ax + 7, 1004)], ORANGE)

svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" '
       f'viewBox="0 0 {W} {H}">\n' + "\n".join(parts) + "\n</svg>\n")
with open("/root/.openclaw/workspace/art/daily/runs/2027-01-01/image.svg", "w") as f:
    f.write(svg)
print("wrote image.svg", len(svg))

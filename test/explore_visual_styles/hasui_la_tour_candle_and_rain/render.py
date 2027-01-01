#!/usr/bin/env python3
"""Original procedural vector illustration: The Candle and the Rain.
Kawase Hasui (indigo night, bokashi bands, rain marks, flat roofs) x
Georges de La Tour (single candle, hard falloff, simplified lit figure).
No external assets; deterministic.
"""
import math, random

W, H = 1024, 1536
rnd = random.Random(3112)

# window geometry
WX0, WY0, WX1, WY1 = 240, 90, 1010, 1020
GX0, GY0, GX1, GY1 = 268, 112, 982, 998
MULL_X = 690
TRANSOM_Y = 400

# candle / figure anchors
CX = 341
FLAME_C = (341, 911)

def defs():
    return f'''
<defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#050f1b"/>
    <stop offset="0.32" stop-color="#0b2136"/>
    <stop offset="0.55" stop-color="#153a55"/>
    <stop offset="0.76" stop-color="#0c2033"/>
    <stop offset="1" stop-color="#07121e"/>
  </linearGradient>
  <radialGradient id="halo" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stop-color="#ffd685" stop-opacity="0.85"/>
    <stop offset="0.16" stop-color="#f6b055" stop-opacity="0.50"/>
    <stop offset="0.42" stop-color="#cf7f2c" stop-opacity="0.18"/>
    <stop offset="0.72" stop-color="#8a4c1a" stop-opacity="0.05"/>
    <stop offset="1" stop-color="#3a2210" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="haloWide" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stop-color="#e8a14a" stop-opacity="0.28"/>
    <stop offset="0.6" stop-color="#9a5c26" stop-opacity="0.11"/>
    <stop offset="1" stop-color="#402512" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="flame" x1="0" y1="1" x2="0" y2="0">
    <stop offset="0" stop-color="#ffd382"/>
    <stop offset="0.5" stop-color="#fff0bd"/>
    <stop offset="1" stop-color="#fffce9"/>
  </linearGradient>
  <linearGradient id="wax" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#5d4024"/>
    <stop offset="0.42" stop-color="#d9aa6c"/>
    <stop offset="0.72" stop-color="#b07f49"/>
    <stop offset="1" stop-color="#4e351e"/>
  </linearGradient>
  <linearGradient id="glassSheen" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#a8cfea" stop-opacity="0.09"/>
    <stop offset="0.35" stop-color="#a8cfea" stop-opacity="0.015"/>
    <stop offset="0.7" stop-color="#7fb0d2" stop-opacity="0.055"/>
    <stop offset="1" stop-color="#5f8fb0" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#080b10"/>
    <stop offset="1" stop-color="#04060a"/>
  </linearGradient>
  <radialGradient id="tablePool" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stop-color="#e09a45" stop-opacity="0.55"/>
    <stop offset="0.45" stop-color="#b06a26" stop-opacity="0.26"/>
    <stop offset="1" stop-color="#3a1f0a" stop-opacity="0"/>
  </radialGradient>
  <filter id="soft3" x="-40%" y="-40%" width="180%" height="180%">
    <feGaussianBlur stdDeviation="3"/>
  </filter>
  <filter id="soft8" x="-40%" y="-40%" width="180%" height="180%">
    <feGaussianBlur stdDeviation="8"/>
  </filter>
  <filter id="soft16" x="-40%" y="-40%" width="180%" height="180%">
    <feGaussianBlur stdDeviation="16"/>
  </filter>
  <filter id="soft30" x="-50%" y="-50%" width="200%" height="200%">
    <feGaussianBlur stdDeviation="30"/>
  </filter>
  <filter id="grain" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="23" result="n"/>
    <feColorMatrix in="n" type="saturate" values="0"/>
    <feComponentTransfer><feFuncA type="linear" slope="0.04"/></feComponentTransfer>
  </filter>
  <filter id="paper" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.012 0.035" numOctaves="3" seed="9" result="n"/>
    <feColorMatrix in="n" type="saturate" values="0"/>
    <feComponentTransfer><feFuncA type="linear" slope="0.05"/></feComponentTransfer>
  </filter>
  <clipPath id="glassClip"><rect x="{GX0}" y="{GY0}" width="{GX1-GX0}" height="{GY1-GY0}"/></clipPath>
  <clipPath id="headClip"><ellipse cx="282" cy="562" rx="50" ry="60"/></clipPath>
</defs>'''

def rain(n=175):
    out = ['<g clip-path="url(#glassClip)" stroke="#8fb6d6" stroke-linecap="round" fill="none">']
    for i in range(n):
        x = rnd.uniform(GX0 - 40, GX1 + 10)
        y = rnd.uniform(GY0 - 40, GY1 + 20)
        L = rnd.uniform(32, 68)
        dx = -math.tan(math.radians(12.5)) * L
        out.append(f'<line x1="{x:.1f}" y1="{y:.1f}" x2="{x+dx:.1f}" y2="{y+L:.1f}" stroke-width="{rnd.uniform(1.0,1.9):.2f}" opacity="{rnd.uniform(0.16,0.34):.2f}"/>')
    for i in range(20):
        x = rnd.uniform(GX0 + 10, GX1 - 10)
        y = rnd.uniform(GY0 + 40, GY1 - 140)
        L = rnd.uniform(50, 68)
        dx = -math.tan(math.radians(12.5)) * L
        out.append(f'<line x1="{x:.1f}" y1="{y:.1f}" x2="{x+dx:.1f}" y2="{y+L:.1f}" stroke-width="{rnd.uniform(1.5,2.0):.2f}" opacity="{rnd.uniform(0.24,0.34):.2f}"/>')
    out.append('</g>')
    return '\n'.join(out)

def glass_scene():
    g = ['<g clip-path="url(#glassClip)">']
    g.append(f'<rect x="{GX0}" y="{GY0}" width="{GX1-GX0}" height="{GY1-GY0}" fill="url(#sky)"/>')
    # bokashi bands: 4 broad, distinct value bands
    bands = [(112, 180, '#040d18', 0.92), (292, 170, '#0c2439', 0.88),
             (462, 180, '#1a4460', 0.78), (642, 200, '#0a1b2c', 0.90)]
    for y, h, c, op in bands:
        g.append(f'<rect x="{GX0}" y="{y}" width="{GX1-GX0}" height="{h}" fill="{c}" opacity="{op}" filter="url(#soft16)"/>')
    # haze at horizon
    g.append(f'<rect x="{GX0}" y="790" width="{GX1-GX0}" height="60" fill="#3f708c" opacity="0.12" filter="url(#soft16)"/>')
    # far hills
    g.append(f'<polygon points="{GX0},910 {GX0+90},870 {GX0+210},900 {GX0+340},862 {GX0+470},892 {GX0+600},866 {GX1},900 {GX1},{GY1} {GX0},{GY1}" fill="#08141f" opacity="0.95"/>')
    # near buildings / flat roofs, no windows
    g.append(f'<polygon points="{GX0},940 {GX0+110},914 {GX0+200},944 {GX0+200},{GY1} {GX0},{GY1}" fill="#040a12"/>')
    g.append(f'<polygon points="{GX0+200},936 {GX0+310},904 {GX0+400},934 {GX0+400},{GY1} {GX0+200},{GY1}" fill="#050b14"/>')
    g.append(f'<polygon points="{MULL_X+40},930 {MULL_X+150},896 {MULL_X+260},928 {MULL_X+260},{GY1} {MULL_X+40},{GY1}" fill="#040912"/>')
    g.append(f'<polygon points="{MULL_X+150},896 {MULL_X+290},918 {MULL_X+260},928" fill="none" stroke="#1c3348" stroke-width="3" opacity="0.45"/>')
    # eave line (no cross-shaped pole)
    g.append(f'<polygon points="{GX0+120},928 {GX0+260},902 {GX0+300},910 {GX0+160},940" fill="#030810"/>')
    # glass sheen
    g.append(f'<rect x="{GX0}" y="{GY0}" width="{GX1-GX0}" height="{GY1-GY0}" fill="url(#glassSheen)"/>')
    g.append(f'<polygon points="{GX0+80},112 {GX0+210},112 {GX0+60},998 {GX0-70},998" fill="#b9dcf0" opacity="0.035"/>')
    # rain
    g.append(rain())
    # edge darkening
    g.append(f'<rect x="{GX0}" y="{GY0}" width="{GX1-GX0}" height="{GY1-GY0}" fill="none" stroke="#02060a" stroke-width="18" opacity="0.5" filter="url(#soft8)"/>')
    g.append('</g>')
    return '\n'.join(g)

def frame():
    s = []
    s.append(f'<rect x="{WX0}" y="{WY0}" width="{WX1-WX0}" height="{WY1-WY0}" fill="none" stroke="#04070b" stroke-width="26"/>')
    s.append(f'<rect x="{WX0+14}" y="{WY0+14}" width="{WX1-WX0-28}" height="{WY1-WY0-28}" fill="none" stroke="#0d131a" stroke-width="4"/>')
    s.append(f'<rect x="{MULL_X-11}" y="{GY0}" width="22" height="{GY1-GY0}" fill="#04070b"/>')
    s.append(f'<rect x="{MULL_X-2}" y="{GY0}" width="4" height="{GY1-GY0}" fill="#0e161e"/>')
    s.append(f'<rect x="{GX0}" y="{TRANSOM_Y-8}" width="{GX1-GX0}" height="16" fill="#04070b"/>')
    s.append(f'<rect x="{GX0}" y="{TRANSOM_Y+5}" width="{GX1-GX0}" height="3" fill="#101a24"/>')
    # reveal and sill
    s.append(f'<polygon points="{WX0-24},90 {WX0},90 {WX0},1020 {WX0-24},1020" fill="#070a0f"/>')
    s.append(f'<rect x="{WX0-32}" y="{WY1}" width="{WX1-WX0+64}" height="28" fill="#070b11"/>')
    s.append(f'<rect x="{WX0-32}" y="{WY1}" width="{WX1-WX0+64}" height="5" fill="#1b2a3a" opacity="0.5"/>')
    return '\n'.join(s)

def figure_back():
    s = []
    # back / shoulder mass
    s.append('<path d="M 108,1110 C 108,900 148,770 226,730 C 296,694 372,716 408,790 C 438,852 444,980 440,1110 Z" fill="#080b10"/>')
    # shawl fold
    s.append('<path d="M 140,930 C 190,838 270,792 350,796 L 372,858 C 300,852 232,896 196,982 Z" fill="#0c1016"/>')
    # neck
    s.append('<path d="M 298,632 L 338,646 L 342,706 L 306,716 Z" fill="#12100d"/>')
    s.append('<path d="M 332,660 L 338,704" stroke="#8a5a2c" stroke-width="8" opacity="0.45" filter="url(#soft3)"/>')
    # bun and hair mass
    s.append('<ellipse cx="282" cy="562" rx="50" ry="60" fill="#05070a"/>')
    s.append('<circle cx="238" cy="550" r="23" fill="#04060a"/>')
    # slim warm cheek strip on the candle-facing side (3/4 back view, no features)
    s.append('<g clip-path="url(#headClip)">')
    s.append('<path d="M 306,514 C 328,522 340,546 339,568 C 338,592 326,616 306,632 C 300,634 294,628 292,618 C 302,604 308,576 306,514 Z" fill="#9a6536"/>')
    s.append('<path d="M 316,530 C 332,546 336,570 330,592 C 324,612 312,626 296,632 C 306,610 314,576 316,530 Z" fill="#d39a55" opacity="0.92"/>')
    s.append('<path d="M 318,536 C 330,552 332,572 326,592" fill="none" stroke="#f0bd78" stroke-width="3.5" opacity="0.75"/>')
    s.append('</g>')
    # hair falling to nape, hides neck edge
    s.append('<path d="M 262,600 C 284,626 314,636 336,622 L 336,646 C 310,658 280,648 262,624 Z" fill="#05070a"/>')
    # hair edge
    s.append('<path d="M 256,514 C 284,496 320,504 334,520" fill="none" stroke="#0d1117" stroke-width="4" opacity="0.7"/>')
    # upper sleeve toward elbow
    s.append('<path d="M 352,724 C 404,742 448,860 462,1040 L 414,1040 C 406,918 366,812 330,780 Z" fill="#0b0e13"/>')
    return '\n'.join(s)

def table():
    s = []
    # table top band and front panel
    s.append('<polygon points="0,1000 1024,1000 1024,1536 0,1536" fill="#07090d"/>')
    s.append('<rect x="0" y="1000" width="1024" height="315" fill="#0b1016"/>')
    s.append('<line x1="0" y1="1000" x2="1024" y2="1000" stroke="#1e2833" stroke-width="5" opacity="0.6"/>')
    s.append('<line x1="0" y1="1315" x2="1024" y2="1315" stroke="#020408" stroke-width="6" opacity="0.8"/>')
    # wood grain on table top
    for i in range(5):
        y = 1036 + i * 52
        s.append(f'<line x1="0" y1="{y}" x2="1024" y2="{y+8}" stroke="#05080c" stroke-width="2" opacity="0.55"/>')
    for i in range(4):
        y = 1340 + i * 48
        s.append(f'<line x1="0" y1="{y}" x2="1024" y2="{y}" stroke="#0d1218" stroke-width="2" opacity="0.5"/>')
    # warm pool and candle reflection streak on polished surface
    s.append('<ellipse cx="341" cy="1100" rx="230" ry="115" fill="url(#tablePool)"/>')
    # shallow bowl on the right (still-life object, cool rim)
    s.append('<ellipse cx="790" cy="1130" rx="92" ry="24" fill="#05070a"/>')
    s.append('<path d="M 700,1128 C 704,1168 742,1188 790,1188 C 838,1188 876,1168 880,1128 Z" fill="#0a0d12"/>')
    s.append('<ellipse cx="790" cy="1128" rx="90" ry="22" fill="#0d1319"/>')
    s.append('<path d="M 704,1124 C 740,1112 840,1112 876,1124" fill="none" stroke="#2a4358" stroke-width="5" opacity="0.55"/>')
    s.append('<ellipse cx="790" cy="1128" rx="90" ry="22" fill="none" stroke="#1a2c3a" stroke-width="2" opacity="0.6"/>')
    return '\n'.join(s)

def arm_hand():
    s = []
    # cuff and forearm coming from the right onto the table
    s.append('<path d="M 462,1028 C 470,1056 462,1082 438,1088 L 412,1074 C 434,1066 448,1050 452,1028 Z" fill="#0b0e13"/>')
    s.append('<path d="M 448,1034 C 444,1054 432,1068 414,1074" fill="none" stroke="#8a5a2e" stroke-width="5" opacity="0.5" filter="url(#soft3)"/>')
    # folded hands on table: two overlapping simplified hands, fingers left
    s.append('<path d="M 414,1046 C 402,1042 384,1042 370,1048 C 362,1052 362,1060 372,1062 C 388,1066 406,1064 416,1060 Z" fill="#7c522d"/>')
    s.append('<path d="M 424,1056 C 410,1052 392,1054 378,1060 C 370,1064 372,1072 382,1074 C 398,1078 416,1074 428,1068 Z" fill="#a06b3d"/>')
    s.append('<path d="M 422,1058 C 408,1054 392,1056 380,1062" fill="none" stroke="#e8b271" stroke-width="3" opacity="0.85"/>')
    s.append('<path d="M 384,1064 C 398,1068 414,1066 426,1060" fill="none" stroke="#7c5127" stroke-width="2" opacity="0.55"/>')
    s.append('<path d="M 390,1050 C 400,1054 412,1054 418,1050" fill="none" stroke="#c98e55" stroke-width="2" opacity="0.7"/>')
    return '\n'.join(s)

def candle():
    s = []
    # holder dish
    s.append('<ellipse cx="341" cy="1052" rx="62" ry="16" fill="#090b0f"/>')
    s.append('<ellipse cx="341" cy="1048" rx="56" ry="12" fill="#1a1712"/>')
    s.append('<ellipse cx="341" cy="1044" rx="42" ry="8" fill="#2c2216"/>')
    # body
    s.append('<rect x="323" y="946" width="36" height="100" rx="6" fill="url(#wax)"/>')
    s.append('<path d="M 329,950 L 329,974 C 329,982 337,982 337,974 L 337,952 Z" fill="#efc78a" opacity="0.55"/>')
    s.append('<path d="M 349,948 L 349,966 C 349,972 355,972 355,966 L 355,950 Z" fill="#d4a465" opacity="0.5"/>')
    s.append('<ellipse cx="341" cy="946" rx="18" ry="5" fill="#f2cd96"/>')
    # wick
    s.append('<line x1="341" y1="946" x2="341" y2="928" stroke="#191108" stroke-width="3"/>')
    # halo
    s.append(f'<ellipse cx="{FLAME_C[0]}" cy="{FLAME_C[1]}" rx="112" ry="122" fill="url(#halo)"/>')
    # flame
    s.append('<path d="M 341,878 C 353,900 357,916 351,932 C 347,942 335,942 331,932 C 325,916 329,900 341,878 Z" fill="url(#flame)"/>')
    s.append('<path d="M 341,896 C 347,910 349,922 345,932 C 342,938 337,936 336,930 C 333,918 336,906 341,896 Z" fill="#fffbe9"/>')
    s.append('<path d="M 341,942 C 347,944 350,949 346,954 C 342,958 336,956 335,950 Z" fill="#2a2a33" opacity="0.5"/>')
    s.append(f'')
    return '\n'.join(s)

def reflection():
    g = ['<g clip-path="url(#glassClip)">']
    g.append('<g filter="url(#soft16)" opacity="0.5">')
    g.append('<rect x="490" y="792" width="40" height="92" rx="18" fill="#b97a34" opacity="0.5"/>')
    g.append('<ellipse cx="510" cy="806" rx="16" ry="22" fill="#d3924a" opacity="0.45"/>')
    g.append('</g>')
    g.append('</g>')
    return '\n'.join(g)

def scene():
    s = []
    s.append(f'<rect width="{W}" height="{H}" fill="url(#wall)"/>')
    # left wall boards
    for x in range(12, 230, 44):
        s.append(f'<line x1="{x}" y1="0" x2="{x}" y2="1000" stroke="#111820" stroke-width="2" opacity="0.4"/>')
    s.append('<rect x="0" y="0" width="1024" height="90" fill="#04060a"/>')
    s.append(glass_scene())
    s.append(frame())
    s.append(figure_back())
    s.append(table())
    s.append(arm_hand())
    s.append(candle())
    s.append(reflection())
    # texture overlays
    s.append(f'<rect width="{W}" height="{H}" filter="url(#paper)" opacity="0.8"/>')
    s.append(f'<rect width="{W}" height="{H}" filter="url(#grain)" opacity="0.45"/>')
    s.append(f'<rect width="{W}" height="{H}" fill="none" stroke="#000000" stroke-width="110" opacity="0.4" filter="url(#soft30)"/>')
    return '\n'.join(s)

def main():
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">{defs()}{scene()}</svg>'
    with open('image-alt.svg', 'w', encoding='utf-8') as f:
        f.write(svg)
    print('wrote image-alt.svg', len(svg), 'bytes')

if __name__ == '__main__':
    main()

// All shapes, expressions and timing are functions of the playhead in seconds.
const screenCanvas = document.getElementById("stage");
let g = screenCanvas.getContext("2d");
const K = "#171326",
  W = "#fff2d7",
  P = "#ff5489",
  Y = "#ffe245",
  A = "#58dace";
const palettes = [
  [P, Y, A],
  [Y, P, A],
  [A, P, Y],
  [P, A, Y],
  [A, Y, P],
  [Y, A, P],
  [W, Y, A],
];
const clamp = (x) => Math.max(0, Math.min(1, x));
function ease(x) {
  x = clamp(x);
  return x * x * (3 - 2 * x);
}
function pulse(t, start, duration = 0.3) {
  return Math.sin(Math.PI * clamp((t - start) / duration));
}
function layer(x, y, a, s, draw) {
  g.save();
  g.translate(x, y);
  g.rotate(a);
  g.scale(s, s);
  draw();
  g.restore();
}
function finish(fill, line, w) {
  if (fill) {
    g.fillStyle = fill;
    g.fill();
  }
  if (line && w) {
    g.lineWidth = w;
    g.strokeStyle = line;
    g.stroke();
  }
}
function oval(x, y, w, h, c, b = null, n = 8) {
  g.beginPath();
  g.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
  finish(c, b, n);
}
function box(x, y, w, h, c, r = 0, b = null, n = 8) {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  finish(c, b, n);
}
function path(d, c = null, b = K, n = 9) {
  const p = new Path2D(d);
  if (c) {
    g.fillStyle = c;
    g.fill(p);
  }
  if (b) {
    g.strokeStyle = b;
    g.lineWidth = n;
    g.stroke(p);
  }
}
function label(str, x, y, size, color, max = 900, font = "Oswald") {
  g.font = "700 " + size + "px " + font;
  const m = g.measureText(str);
  g.fillStyle = color;
  g.textAlign = "center";
  g.textBaseline = "alphabetic";
  g.fillText(
    str,
    x,
    y + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2,
    max,
  );
}
function dots(x, y, w, h, r, step, color) {
  g.save();
  g.clip();
  g.fillStyle = color;
  g.beginPath();
  for (let i = 0; i < h / step; i++)
    for (let j = 0; j < w / step; j++) {
      const cx = x + (j + (i % 2) * 0.5) * step,
        cy = y + i * step;
      g.moveTo(cx + r, cy);
      g.arc(cx, cy, r, 0, Math.PI * 2);
    }
  g.fill();
  g.restore();
}
function spark(x, y, s, color) {
  layer(x, y, 0.21, s, () =>
    path("M0 -75 Q8 -7 52 0 Q7 6 0 75 Q-8 7 -52 0 Q-8 -5 0 -75", color, null),
  );
}
function heart(x, y, s, c) {
  layer(x, y, -0.1, s, () =>
    path("M0 54 C-120 -23 -36 -82 0 -33 C36 -82 120 -23 0 54", c, K, 6),
  );
}
function eyeIcon(x, y, s) {
  layer(x, y, 0, s, () => {
    path("M-54 0 Q0 -61 54 0 Q0 61 -54 0Z", W, K, 8);
    oval(0, 0, 22, 22, K);
    oval(6, -7, 6, 6, W);
  });
}
function phone(t, id, skin, accent) {
  const tap = pulse(t, 18.33) + pulse(t, 19.33) + pulse(t, 20.33);
  const left = id === 1;
  const lift = 42 * Math.sin(t * 2.1) + 27 * Math.cos(t * 3);
  const wrist = 0.086 * Math.sin(t * 2.7);
  layer(
    left ? 775 : 309,
    1233 + lift + tap * 29,
    wrist + (left ? 0.17 : -0.19),
    1,
    () => {
      if (left) g.scale(-1, 1);
      path(
        "M-139 995 L-127 108 Q-148 -22 -94 -46 L118 -45 Q181 -122 174 -41 L147 106 L110 190 L178 995",
        skin,
        K,
        13,
      );
      box(-110, -193, 239, 388, K, 37, K, 10);
      box(-121, -195, 229, 379, accent, 36, K, 10);
      box(-99, -174, 96, 92, K, 23);
      for (const [x, y] of [
        [-71, -146],
        [-33, -110],
      ]) {
        oval(x, y, 18, 18, A);
        oval(x, y, 12, 12, K);
        oval(x - 5, y - 5, 4, 4, W);
      }
      oval(-31, -149, 7, 7, W);
      eyeIcon(1, 9, 0.74);
      for (let j = 0; j < 4; j++) {
        layer(-116 + j * 4, -28 + j * 46, 0.11 - j * 0.08, 1, () => {
          box(-40, -21, 104 - j * 8, 47, skin, 22, K, 8);
          box(22 - j * 8, -11, 27, 22, W, 9, K, 4);
        });
      }
    },
  );
}
function portrait(id, t, u, p) {
  const [bg, skin, accent] = palettes[p],
    sad = id === 0,
    joy = id === 1,
    cool = id === 2,
    dad = id === 3;
  const react = ease((u - (dad ? 5.55 : sad ? 0.62 : 1.07)) / 0.48);
  const shock = joy ? pulse(u, 0.9, 1.18) : sad ? pulse(u, 0.1, 1.1) : 0;
  const smile = joy || dad ? react : 0;
  const frown = sad ? 0.55 + 0.45 * react : cool ? 0.28 : 0;
  const half = cool ? 0.36 + 0.23 * react : sad ? 0.25 * pulse(u, 2.6, 2.6) : 0;
  const blink = Math.max(
    pulse(u, 0.29, 0.17),
    pulse(u, 2.59, 0.2),
    pulse(u, 4.14, 0.17),
    pulse(u, 7.6, 0.21),
  );
  const sadShake = sad
    ? Math.sin(u * 15) * (pulse(u, 1.18, 1.26) + pulse(u, 3.4, 1.28))
    : 0;
  const b = joy ? Math.sin(u * 10) * react : Math.sin(t * 3);
  box(0, 0, 1080, 1920, bg);
  oval(513, 996, 671, 553, accent);
  dots(-180, 300, 1460, 1330, 4.7, 17, K);
  // Shirt, neck and ribbed collar.
  layer(526, 1205 + 10 * b, 0, 1, () => {
    path(
      "M-603 805 L-530 232 Q-505 65 -322 12 L-142 -48 L140 -48 L330 8 Q526 58 542 260 L591 800Z",
      accent,
      K,
      16,
    );
    g.save();
    g.clip(
      new Path2D(
        "M-603 805 L-530 232 Q-505 65 -322 12 L-142 -48 L140 -48 L330 8 Q526 58 542 260 L591 800Z",
      ),
    );
    for (let j = 0; j < 12; j++) {
      if (cool || sad) box(-590, 53 + 75 * j, 1200, 31, K);
      else path("M" + (-690 + 121 * j) + " -30 l200 913", null, K, 21);
    }
    g.restore();
    oval(0, -7, 207, 118, K);
    path("M-112 -234 L-126 -12 Q6 113 127 -14 L111 -237Z", skin, K, 13);
    path("M-113 -208 L115 -190 L117 -93 Q35 -22 -119 -21Z", K, null);
  });
  const tilt = sad
    ? -0.06 - 0.12 * react + 0.044 * sadShake
    : joy
      ? -0.14 * react + 0.035 * b
      : cool
        ? 0.115 * react
        : -0.1 * react;
  const nod = dad ? 13 * Math.sin(8 * u) * react : 0;
  layer(
    533 + sadShake * 21 + 16 * Math.sin(u * 2),
    841 + 12 * b + nod - joy * react * 29,
    tilt,
    1,
    () => {
      if (joy) {
        oval(0, -35, 335, 347, K);
        for (let j = 0; j < 15; j++) {
          const a = (j * Math.PI * 2) / 15;
          oval(
            302 * Math.cos(a),
            -48 + 307 * Math.sin(a),
            83 + 11 * Math.sin(j * 7),
            99,
            K,
          );
        }
      }
      if (cool)
        path(
          "M-358 265 Q-338 85 -343 -135 Q-335 -393 -53 -387 Q287 -432 333 -165 L373 250 Q281 300 219 276 L172 48 L-168 76 L-179 287Z",
          K,
        );
      for (const side of [-1, 1]) {
        oval(side * 269, 24, 61, 86, skin, K, 12);
        path(
          "M" + side * 299 + " 9 q" + -side * 39 + " -48 " + -side * 38 + " 25",
          null,
          K,
          9,
        );
        if (joy || cool) oval(side * 299, 121, 36, 60, null, joy ? Y : W, 15);
      }
      const jaw = dad
        ? "M-265 -144 Q-11 -361 265 -144 L248 123 Q237 285 67 313 Q-168 331 -236 174Z"
        : "M-265 -148 Q-33 -367 265 -147 L248 66 C233 207 112 296 8 307 C-123 302 -235 196 -251 77Z";
      path(jaw, skin, K, 14);
      g.save();
      g.clip(new Path2D(jaw));
      path(
        "M-311 -160 Q-167 -203 -187 -31 Q-265 176 -49 305 L-322 314Z",
        accent,
        null,
      );
      oval(-185, 96, 125, 76, null);
      dots(-320, 16, 275, 180, 4, 14, K);
      oval(177, 91, 83, 46, null);
      dots(85, 40, 200, 120, 4, 13, K);
      g.restore();
      if (sad) {
        path(
          "M-267 5 Q-351 -108 -286 -241 Q-250 -343 -92 -336 Q60 -431 223 -339 L191 -306 Q342 -309 322 -178 Q321 -71 251 -17 L222 -175 Q58 -99 -91 -158 L-76 -115 L-225 -162Z",
          K,
        );
        path(
          "M-239 -224 Q-180 -281 -91 -264 M-159 -215 Q-119 -231 -78 -224 M108 -260 Q195 -301 245 -245",
          null,
          accent,
          12,
        );
      }
      if (joy)
        for (let i = -2; i <= 2; i++)
          oval(i * 97, -211 + Math.abs(i) * 13, 69, 67, K);
      if (cool) {
        path(
          "M-274 -101 L-218 -234 Q0 -366 236 -239 L278 -102 L112 -109 L89 -173 L68 -110Z",
          K,
        );
        path("M-279 -174 l81 -73 M-255 -145 l86 -76", null, W, 14);
      }
      if (dad) {
        path(
          "M-290 -135 Q-329 -351 -62 -367 Q248 -417 293 -139Z",
          accent,
          K,
          14,
        );
        for (let i = -3; i <= 3; i++)
          path(
            "M" + i * 31 + " -354 Q" + i * 67 + " -314 " + i * 78 + " -178",
            null,
            K,
            8,
          );
        box(-304, -224, 608, 103, accent, 35, K, 14);
        for (let i = -9; i <= 9; i++) box(i * 31 - 4, -205, 7, 68, K);
        path(
          "M-252 26 Q-196 141 -120 114 Q-65 95 0 105 Q112 81 165 120 Q214 97 250 18 Q294 338 2 347 Q-274 323 -252 26Z",
          K,
        );
      }
      for (const side of [-1, 1]) {
        const ex = side * 116,
          ey = -8;
        const opening = (1 - blink) * (1 - half + 0.32 * shock - 0.67 * smile);
        const h = 54 * opening;
        layer(ex, ey, 0, 1, () => {
          if (h > 6) {
            const curve =
              "M-80 0 Q0 " + -2 * h + " 80 0 Q0 " + 1.9 * h + " -80 0Z";
            path(curve, W, K, 10);
            g.save();
            g.clip(new Path2D(curve));
            const dx =
              (joy ? 1 : -1) * (1 - react) * 21 +
              (cool ? react * 31 : 0) -
              side * 7;
            const dy = 17 - 14 * react - (cool ? 18 : 0);
            oval(dx, dy, 33 + shock * 5, 39, accent, K, 7);
            oval(dx, dy, 21, 28, K);
            oval(dx - 8, dy - 12, 8, 8, W);
            g.restore();
          } else path("M-72 1 Q0 -22 72 1", null, K, 11);
          if (joy || cool)
            path("M" + side * 57 + " -12 l" + side * 41 + " -21", null, K, 10);
          const brow =
            -79 -
            45 * shock +
            frown * 12 -
            22 * smile -
            (cool && side === 1 ? 37 * react : 0);
          layer(0, brow, side * (frown * 0.35 - 0.08 - 0.08 * smile), 1, () =>
            path("M-79 6 Q-28 -17 69 -2", null, K, 21),
          );
        });
      }
      path("M-7 1 L-29 66 Q-12 86 25 69", null, K, 10);
      if (joy) oval(204, 97, 8, 8, K);
      layer(0, 161, 0, 1, () => {
        if (smile > 0.08) {
          const s = smile,
            halfWidth = 72 + s * 51;
          const mouth =
            "M-" +
            halfWidth +
            " " +
            -24 * s +
            " Q0 " +
            35 * s +
            " " +
            halfWidth +
            " " +
            -24 * s +
            " Q0 " +
            (29 + 158 * s) +
            " -" +
            halfWidth +
            " " +
            -24 * s +
            "Z";
          path(mouth, K, dad ? W : K, 8);
          g.save();
          g.clip(new Path2D(mouth));
          path("M-147 -46 H147 V-24 Q0 90 -147 -22Z", W, null);
          oval(12, 95, 79, 37, P);
          g.restore();
        } else if (shock > 0.3) oval(0, 0, 28 + 19 * shock, 14 + 37 * shock, K);
        else
          path(
            "M-78 14 Q-5 " + (14 - 83 * frown) + " 78 10",
            null,
            dad ? W : K,
            15,
          );
      });
      if (sad && react > 0.7) {
        const tear = ease(((u - 1.04) % 1.86) / 1.73);
        layer(
          -178,
          42 + 240 * tear,
          -0.14,
          Math.sin(tear * Math.PI) * 0.94,
          () => {
            path("M0 -37 Q-47 26 0 32 Q45 26 0 -37", A, K, 5);
            oval(7, 9, 5, 10, W);
          },
        );
        for (const side of [-1, 1])
          path(
            "M" + side * 58 + " 198 q" + side * 29 + " 10 " + side * 40 + " -1",
            null,
            K,
            6,
          );
      }
    },
  );
  phone(t, id, skin, sad ? A : joy ? P : cool ? Y : P);
  if (smile > 0.4) {
    spark(107, 666 + 18 * b, 1.06 + 0.14 * b, W);
    spark(909, 934 + 12 * b, 0.82, W);
    if (dad) heart(860, 538 - 19 * b, 0.98 + 0.09 * b, P);
  }
}

const shots = [
  [0, 0, 0, "1 000 000", [[0, "ПОЧЕМУ ОН", "НЕ РАД?"]]],
  [
    3,
    1,
    1,
    "100",
    [
      [0, "МОЙ ПЕРВЫЙ РИЛС!"],
      [2.15, "ЦЕЛЫХ СТО!"],
    ],
  ],
  [
    7.5,
    2,
    2,
    "10 000",
    [
      [0, "ДЕСЯТЬ ТЫСЯЧ?"],
      [2.05, "КАК ОБЫЧНО."],
    ],
  ],
  [
    12,
    0,
    0,
    "1 000 000",
    [
      [0, "ВСЕГО МИЛЛИОН?!"],
      [2.5, "ПРОШЛЫЙ НАБРАЛ", "ПЯТЬ МИЛЛИОНОВ!"],
    ],
  ],
  [
    18,
    3,
    4,
    "0",
    [
      [0, "ОБНОВИТЬ"],
      [3.5, "КТО ТАМ?"],
      [5.5, "ПАПА", "Сын, я тобой горжусь."],
    ],
  ],
  [27.5, 0, 0, "?", [[0, "А ТЕБЕ СКОЛЬКО", "ХВАТИТ?"]]],
];
function tile(id, t, u, p, masked) {
  for (let i = 0; i < 4; i++) {
    const x = (i % 2) * 540,
      y = Math.floor(i / 2) * 540 + 374;
    g.save();
    g.beginPath();
    g.rect(x, y, 540, 540);
    g.clip();
    layer(x, y - 150, 0, 0.5, () => {
      portrait(id, t, u, (p + i) % 6);
      if (masked > 0) {
        oval(531, 855, 324 * masked, 324 * masked, [A, W, P, Y][i]);
        label(
          ["1 МЛН", "100", "10 ТЫС."][id],
          531,
          855,
          142 * masked,
          K,
          484 * masked,
        );
      }
    });
    g.restore();
  }
}
function caption(lines, t, first = false) {
  const personal = lines[0] === "ПАПА";
  lines.forEach((s, i) => {
    const entry = first ? 1 : ease((t - i * 0.095) / 0.18);
    if (!entry) return;
    const size = i === 0 && personal ? 66 : lines.length === 1 ? 109 : 96;
    g.font = "700 " + size + "px Oswald";
    const w = Math.min(
      i === 0 && personal ? 380 : 894,
      g.measureText(s).width + 79,
    );
    const y = lines.length === 1 ? 1403 : 1300 + i * 153;
    layer(
      515 + (i === 0 && personal ? -235 : 0) + 70 * (1 - entry),
      y,
      i ? 0.022 : -0.037,
      entry,
      () => {
        const dark = (i === 0 && !personal) || (i === 1 && personal);
        box(-w / 2, -(size + 40) / 2, w, size + 40, dark ? K : W);
        label(s, 0, 0, size, dark ? W : K, w - 56);
        if (personal && !i) heart(w / 2 + 40, -5, 0.57, P);
      },
    );
  });
}
function page(i, t, withHeader = true) {
  const [start, id, p, num, words] = shots[i],
    u = t - start;
  const family = i === 4,
    last = i === 5;
  const base = family && u >= 5.5 ? 6 : p;
  const bg = palettes[base][0];
  box(0, 0, 1080, 1920, bg);
  const close = 1 + 0.066 * pulse(u, 1.22, 1.56) + 0.047 * pulse(u, 3.47, 1.53);
  layer(540, 900, 0, close, () =>
    layer(-540, -852, 0, 1, () => portrait(id, t, u, base)),
  );
  const grid = last || (i > 0 && i < 4 && u < 1.13);
  if (grid) {
    g.save();
    const h = last ? 1 : 1 - ease((u - 0.92) / 0.21);
    g.beginPath();
    g.rect(0, 0, 540 * h, 1920);
    g.rect(1080 - 540 * h, 0, 540 * h, 1920);
    g.clip();
    const mask = last ? 0 : 1 - ease((u - 0.56) / 0.3);
    tile(id, t, u, p, mask);
    box(0, 0, 1080, 374, bg);
    box(0, 1454, 1080, 466, bg);
    box(0, 368, 1080, 12, K);
    box(0, 1448, 1080, 12, K);
    g.restore();
  }
  const tap = family ? pulse(u, 0.33) + pulse(u, 1.33) + pulse(u, 2.33) : 0;
  const value = family && u >= 3.5 ? "1" : num;
  const pop = family ? pulse(u, 3.5, 0.5) : pulse(u, 0.1, 0.4);
  // Keep the face hidden until the viewer is known.
  const show = family ? 1 - ease((u - 5.5) / 0.36) : 0;
  if (show > 0) {
    layer(530, 894, 0, show, () => {
      oval(0, 0, 319, 319, Y);
      if (u >= 3.5) {
        label("1", 0, 0, 317 + 45 * pop, K);
        return;
      }
      layer(0, 0, Math.PI * 2 * ease(((u % 1) - 0.3) / 0.48), 1, () => {
        path("M83 -81 A118 118 0 1 0 114 31", null, K, 28);
        path("M120 -139 L118 -22 L12 -49Z", K, null);
      });
    });
  }
  // Keep the number and the expression on the same axis on every pass.
  if (withHeader)
    layer(516, 268, 0, 1 + 0.09 * pop - 0.14 * tap, () => {
      const width =
        value.length > 6
          ? 787
          : value.length > 3
            ? 569
            : value.length === 3
              ? 400
              : 228;
      const size = value.length > 6 ? 155 : 154;
      const y = 0;
      eyeIcon(-width * 0.49, y, 0.87);
      label(value, 62, y, size, K, width - 62);
    });
  const [when, ...lines] = words.filter((a) => a[0] <= u).at(-1);
  caption(lines, u - when, i === 0);
  if (tap > 0)
    for (let k = 0; k < 2; k++) spark(126 + 790 * k, 1386, 1.1 * tap, W);
}
function paint(t) {
  g.lineJoin = "round";
  g.lineCap = "round";
  let idx = shots.findLastIndex((v) => v[0] <= t);
  const u = t - shots[idx][0];
  if (idx && u < 0.2) {
    page(idx - 1, shots[idx][0] - 0.001, false);
    g.save();
    g.beginPath();
    for (let b = 0; b < 4; b++)
      g.rect(b * 270, 0, 271, 1920 * ease((u - b * 0.019) / 0.143));
    g.clip();
    page(idx, t, false);
    g.restore();
    // Only the portrait wipes. Keep the counter readable above the moving panels.
    g.save();
    g.beginPath();
    g.rect(0, 0, 1080, 359);
    g.clip();
    page(idx, t);
    g.restore();
  } else page(idx, t);
  if (t > 29.73) {
    g.save();
    g.beginPath();
    g.arc(525, 840, 1410 * ease((t - 29.73) / 0.25), 0, Math.PI * 2);
    g.clip();
    page(0, 0);
    g.restore();
  }
  label("МОЙ РИЛС  /  ПРОСМОТРЫ", 516, 142, 42, K, 893, "monospace");
}
function study(name) {
  g.save();
  g.translate(0, -374);
  if (name === "serial") tile(1, 4.65, 1.65, 0, 0);
  else {
    portrait(1, 4.65, 1.65, 1);
    const a = g.getImageData(0, 0, 1080, 1080);
    for (let i = 0; i < a.data.length; i += 4) {
      const l =
        0.2126 * a.data[i] + 0.7152 * a.data[i + 1] + 0.0722 * a.data[i + 2];
      a.data[i] = a.data[i + 1] = a.data[i + 2] = l;
    }
    g.putImageData(a, 0, 0);
    if (name === "concealment") oval(532, 827, 320, 320, P);
  }
  g.restore();
}

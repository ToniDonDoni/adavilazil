// Four inks under a photographic-style key. All contours are original paths.
const W = 1080,
  H = 1920,
  paper = "#fff3d2",
  black = "#18151d";
const final = document.querySelector("canvas");
function plate() {
  let c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  return ctx;
}
const color = plate(),
  key = plate();
let g = color;
let seed = 81;
function rand() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
}
const gray = (x) => "rgb(" + x + "," + x + "," + x + ")";
function path(d, c = 0) {
  g.fillStyle = typeof c === "string" ? c : gray(c);
  g.fill(new Path2D(d));
}
function line(d, w = 3, c = 0) {
  g.lineWidth = w;
  g.strokeStyle = typeof c === "string" ? c : gray(c);
  g.stroke(new Path2D(d));
}
function oval(x, y, a, b, c = 0, ang = 0) {
  g.beginPath();
  g.ellipse(x, y, a, b, ang, 0, Math.PI * 2);
  g.fillStyle = typeof c === "string" ? c : gray(c);
  g.fill();
}
function rect(x, y, w, h, c) {
  g.fillStyle = typeof c === "string" ? c : gray(c);
  g.fillRect(x, y, w, h);
}
function haze(x, y, a, b, level, opacity = 1, angle = 0) {
  g.save();
  g.translate(x, y);
  g.rotate(angle);
  g.scale(a, b);
  const grad = g.createRadialGradient(0, 0, 0, 0, 0, 1);
  grad.addColorStop(0, gray(level));
  grad.addColorStop(0.46, gray(level));
  grad.addColorStop(1, "rgba(" + [level, level, level, 0] + ")");
  g.fillStyle = grad;
  g.globalAlpha = opacity;
  g.fillRect(-1, -1, 2, 2);
  g.restore();
}
function local(x, y, sx, sy, r, fn) {
  g.save();
  g.translate(x, y);
  g.rotate(r);
  g.scale(sx, sy);
  fn();
  g.restore();
}
function within(d, fn) {
  g.save();
  g.clip(new Path2D(d));
  fn();
  g.restore();
}
function strands(n, x, y, dx, dy, w, bend, tone) {
  for (let i = 0; i < n; i++) {
    const u = (rand() - 0.5) * w,
      v = (rand() - 0.5) * w * 0.45;
    const a = x + u,
      b = y + v + u * 0.17;
    const len = 0.3 + rand();
    line(
      "M" +
        a +
        " " +
        b +
        " q" +
        (dx * 0.47 * len - bend * 0.4) +
        " " +
        (dy * 0.4 * len + bend) +
        " " +
        dx * len +
        " " +
        dy * len,
      rand() * 2 + 0.35,
      tone + rand() * 22,
    );
  }
}
// Downcast eyes. The offset of the iris makes the two eyes share a gaze.
let pose;
function downEye(right) {
  g.save();
  g.translate(0, pose.blink * 15);
  g.scale(1, 1 - 0.94 * pose.blink + 0.36 * pose.widen);
  path(
    "M-103 1 Q-52 -59 32 -35 Q79 -28 112 7 Q71 12 30 34 Q-40 50 -103 1",
    146,
  );
  path("M-88 12 C-43 -12 8 -20 66 -4 Q93 1 97 9 C28 35 -28 48 -88 12", 238);
  within("M-89 10 Q-18 -26 91 9 Q-21 64 -89 10", () => {
    local(pose.look, pose.gaze, 1, 1, 0, () => {
      oval(-21, 18, 36, 37, 12);
      oval(-19, 20, 23, 29, 0);
      oval(-37, 13, 7, 5, 252);
      oval(-4, 26, 3, 2, 200);
    });
  });
  path(
    "M-101 16 C-66 -14 -11 -34 57 -14 Q78 -8 107 -21 L95 -9 L121 -13 Q96 4 110 7 Q75 15 58 5 C6 -9 -31 -4 -72 14 L-91 22Z",
  );
  line("M-98 5 Q-22 -59 68 -22", 4, 31);
  line("M-81 23 C-42 36 -18 50 67 22", 4, 53);
  path("M-59 42 Q-18 67 59 34 Q-14 80 -59 42", 87);
  line("M-33 54 Q12 63 58 41", 2, 137);
  for (let i = 0; i < 17; i++) {
    const x = 36 + rand() * 55,
      y = -6 + rand() * 5;
    line(
      "M" + x + " " + y + " l" + (4 + rand() * 12) + " " + -rand() * 22,
      2.5,
      0,
    );
  }
  g.restore();
  if (right) line("M100 9 l30 7 M102 13 l18 13", 2.5, 95);
}
const maleFace =
  "M237 292 C265 215 527 204 693 240 L784 449 Q840 401 859 479 Q871 558 809 638 Q777 677 753 653 L709 791 Q663 862 536 929 Q464 974 395 943 Q358 932 324 893 L275 821 Q249 793 241 750 L210 631 Q183 599 193 535 L207 432 Q194 360 237 292";
const hair =
  "M199 455 C172 415 138 339 156 291 Q110 285 97 226 Q123 263 156 251 C70 182 167 77 243 59 L211 51 Q268 13 384 32 Q355 12 322 12 Q403 -3 464 23 C623 -23 776 57 801 168 Q890 204 857 367 L833 451 Q795 415 779 491 L751 532 L726 459 Q708 395 679 355 C691 314 671 254 631 241 C533 267 441 214 331 280 Q257 295 232 350 L209 458Z";
const neck =
  "M380 857 Q415 941 316 992 L104 1073 L-90 1650 H1170 L1047 1056 Q774 965 746 882 L759 568Z";
function guy(keyPass, p) {
  const [bg, skin, lip, shirt, hairColor] = p;
  path(neck, keyPass ? 110 : skin);
  if (keyPass) {
    path("M356 851 L744 638 L711 862 Q571 1036 460 1101 L300 980 L368 918Z");
    path(
      "M713 750 Q747 917 805 952 Q760 967 664 1052 L552 1098 Q716 932 713 750",
      57,
    );
  }
  const sweater =
    "M-90 1201 Q16 1065 168 1031 L328 960 Q487 1176 760 914 Q880 992 1045 1047 L1192 1207 L1135 1628 H-90Z";
  path(sweater, keyPass ? 231 : shirt);
  if (keyPass) {
    within(sweater, () => {
      if (pose.beanie) {
        path(
          "M211 946 Q441 1284 811 832 L931 957 Q602 1225 449 1131 Q315 1135 211 946",
          12,
        );
        path("M400 1113 L485 1210 L844 937 Q531 1181 400 1113", 27);
        line(
          "M359 1110 Q380 1338 380 1635 M648 1080 Q612 1395 660 1648",
          22,
          16,
        );
        line(
          "M359 1110 Q380 1338 380 1635 M648 1080 Q612 1395 660 1648",
          8,
          242,
        );
        haze(811, 1292, 110, 591, 52, 0.8, 0.39);
        haze(460, 1590, 207, 257, 61, 0.72, -0.65);
      } else
        for (let i = 0; i < 8; i++) {
          const y = 964 + i * 104;
          path("M-100 " + y + " q625 177 1250 -32 v53 q-574 190 -1250 30Z", 8);
        }
      line("M273 935 Q482 1248 827 881", 54);
      line("M289 947 Q492 1228 813 876", 5, 168);
      haze(920, 1190, 128, 370, 24, 0.68, -0.45);
    });
  }
  local(498 + pose.dx, 760 + pose.dy, 1, 1, pose.tilt, () => {
    g.translate(-498, -760);
    path(maleFace, keyPass ? 215 : skin);
    if (!keyPass) {
      path(hair, hairColor);
      path("M222 424 Q298 388 384 470 L348 525 Q271 483 226 515Z", shirt);
      path("M457 445 Q552 382 693 425 L643 482 Q548 451 464 505Z", shirt);
      if (pose.beanie) cap(false, p);
      if (pose.smile > 0.01) smile(false, p, pose.smile);
      else
        path(
          "M322 769 Q369 731 415 745 Q479 722 552 757 Q481 835 379 797Z",
          lip,
        );
      path(
        "M244 502 L344 536 L274 527Z M478 511 Q556 474 631 489 Q557 521 478 511",
        paper,
      );
      path("M289 354 L357 284 L523 256 L381 302Z", paper);
      return;
    }
    // Chiaroscuro is built with continuous fields and then thresholded at print time.
    within(maleFace, () => {
      haze(620, 354, 131, 165, 255, 0.95);
      haze(219, 486, 106, 303, 19, 0.75, 0.03);
      haze(770, 613, 160, 421, 3, 0.99, 0.21);
      haze(423, 882, 309, 157, 56, 0.86, 0.1);
      haze(445, 849, 114, 58, 233, 1);
      haze(442, 910, 74, 24, 108, 0.8);
      haze(618, 713, 88, 195, 69, 0.83, 0.55);
      haze(588, 579, 120, 75, 249, 0.93, -0.31);
      haze(381, 546, 67, 146, 50, 0.91, 0.15);
      haze(531, 475, 154, 89, 74, 0.87, -0.23);
      haze(298, 472, 108, 87, 26, 0.77, 0.24);
      haze(388, 553, 26, 92, 242, 0.93, 0.18);
      haze(373, 683, 111, 50, 43, 0.85);
      haze(394, 711, 113, 37, 233, 0.96);
      haze(336, 652, 35, 30, 255);
      haze(702, 376, 64, 200, 13, 0.8, -0.22);
      haze(244, 348, 140, 45, 81, 0.83, -0.55);
      path(
        "M717 427 Q763 551 696 574 L653 640 L630 728 Q585 821 567 848 Q646 814 691 773 L747 651 L775 475Z",
        23,
      );
      path(
        "M196 538 Q219 582 237 591 L283 730 L316 742 Q306 812 408 925 Q238 838 194 714Z",
        49,
      );
      path("M193 578 Q213 605 243 656 L285 762 L298 805 L224 735Z", 4);
      // Brow mass with loose eyebrow ends.
      g.save();
      g.translate(0, pose.brow);
      path("M217 434 Q241 413 305 443 L348 459 L350 481 Q275 450 214 453Z");
      path("M462 440 Q524 397 604 404 L680 428 Q579 412 545 437 L481 461Z");
      strands(55, 524, 425, 29, -13, 115, -4, 1);
      strands(35, 282, 445, -34, -12, 74, 1, 0);
      line("M353 404 Q380 425 369 448 M450 408 L428 453", 4, 112);
      g.restore();
      local(288, 507, 0.74, 0.89, 0.22, () => downEye(false));
      local(559, 490, 1.02, 1, -0.17, () => downEye(true));
      path(
        "M405 478 Q375 573 329 618 L312 654 Q326 683 372 681 L420 658 Q461 678 479 644 Q472 682 441 683 L420 683 L373 705 L322 687 L303 655 L325 609 L350 541Z",
        32,
      );
      path("M380 505 Q346 600 320 640 L327 662 L364 651 L372 610Z", 236);
      path("M395 668 Q436 626 461 652 Q447 668 425 662 L410 680Z");
      line("M452 611 Q487 634 475 659 M483 666 Q548 704 550 750", 4, 68);
      path("M415 678 L433 732 L407 720 L401 692Z", 94);
      haze(408, 735, 102, 18, 98, 0.96, -0.07);
      if (pose.beanie) {
        path(
          "M238 658 Q282 734 351 699 Q445 664 525 704 Q673 752 722 520 L794 563 L744 865 L465 1037 L290 940Z",
          11,
        );
        haze(427, 754, 128, 65, 177, 0.85);
        strands(130, 418, 877, 3, 46, 226, 0, 25);
      }
      if (pose.smile > 0.01) smile(true, p, pose.smile);
      else {
        local(425, 761, 1, 1 - 0.37 * pose.purse, pose.purse * 0.057, () => {
          g.translate(-425, -761);
          path(
            "M322 771 C350 760 372 732 403 745 Q423 752 446 740 Q491 737 545 760 C459 756 407 776 367 770Z",
            24,
          );
          line("M327 772 Q395 770 425 767 Q496 751 542 759", 6);
          path("M342 779 Q415 814 491 783 L463 805 Q418 831 367 802Z", 53);
          line("M372 780 Q403 788 457 775", 6, 255);
          line("M332 765 L323 782 M534 752 L554 768", 6, 17);
        });
      }
      // Short beard stubble, sampled along the jaw and upper lip.
      for (let i = 0; i < 5000; i++) {
        const x = 249 + rand() * 485,
          y = 683 + rand() * 286;
        if (y < 817 && x > 305 && x < 536 && y > 738) continue;
        if (y < 720 && x > 314 && x < 490) continue;
        if (rand() < 0.3 && y < 824) continue;
        line(
          "M" + x + " " + y + " l" + (rand() * 3 - 1) + " " + (1 + rand() * 4),
          0.65 + 1.7 * rand(),
          rand() * 151,
        );
      }
      // Ear and tragus in the dark side of the portrait.
      path(
        "M761 478 Q808 414 838 458 C875 528 808 612 777 623 L755 614 Q785 581 795 542 Q780 508 759 542Z",
        208,
      );
      path("M779 480 Q832 432 834 503 Q833 560 797 581 Q837 505 785 514Z", 15);
      line("M786 493 Q818 483 816 513 M758 576 L782 563", 8, 27);
    });
    line(
      "M227 327 Q202 384 209 433 L195 524 Q182 571 215 646 Q246 868 386 940",
      5,
    );
    line("M392 941 Q487 987 675 824 L717 769", 9);
    path(hair, 5);
    within(hair, () => {
      haze(410, 100, 276, 86, 88, 0.96, -0.23);
      for (let i = 0; i < 200; i++) {
        const x = 138 + rand() * 394,
          y = 135 + rand() * 158;
        line(
          "M" +
            x +
            " " +
            y +
            " q" +
            (rand() * 105 - 44) +
            " " +
            (-74 - rand() * 138) +
            " " +
            (80 + rand() * 228) +
            " " +
            (-75 - rand() * 136),
          rand() * 4 + 0.85,
          rand() < 0.21 ? 138 + rand() * 105 : rand() * 40,
        );
      }
      for (let i = 0; i < 63; i++) {
        const y = 170 + rand() * 192;
        line("M658 " + y + " q85 -48 184 62", rand() * 3 + 0.6, rand() * 148);
      }
      line(
        "M149 237 Q195 86 443 42 M261 238 Q442 110 537 126 M693 204 Q773 158 839 241",
        4,
        196,
      );
    });
    strands(34, 251, 289, 62, -84, 226, -8, 0);
    strands(32, 746, 462, -7, -63, 42, -19, 0);
    if (pose.beanie) cap(true, p);
  });
}
function openEye(right) {
  g.save();
  g.translate(0, pose.blink * 14);
  g.scale(
    1,
    (1 - 0.95 * pose.blink) * (1 + 0.45 * pose.widen - 0.25 * pose.lids),
  );
  path("M-103 6 Q-28 -83 91 -18 L120 -35 L91 8 Q30 44 -34 32Z", 87);
  path("M-89 10 Q-13 -47 85 -8 Q16 44 -89 10", 254);
  within("M-89 10 Q-13 -47 85 -8 Q16 44 -89 10", () => {
    local((right ? 1 : -1) * pose.look + 12, pose.gaze, 1, 1, 0, () => {
      oval(-20, -5, 41, 42, 10);
      oval(-20, -8, 27, 36, 50);
      oval(-18, -9, 23, 31, 1);
      oval(-37, 0, 8, 7, 253);
      oval(-8, -10, 3, 4, 243);
    });
  });
  path(
    "M-112 15 Q-28 -50 41 -35 Q105 -31 143 -70 Q115 -28 92 -9 Q46 -12 3 -19 Q-50 -22 -112 15",
  );
  line("M-84 -22 Q5 -82 91 -43 M-76 15 Q25 42 78 3", 4, 25);
  for (let i = 0; i < 23; i++) {
    const x = rand() * 87 + 18;
    line(
      "M" +
        x +
        " -22 q15 -12 " +
        (13 + rand() * 17) +
        " " +
        (-15 - rand() * 26),
      rand() * 3 + 1,
    );
  }
  for (let i = 0; i < 10; i++)
    line("M" + (i * 6 + 12) + " " + (23 - i * 1.4) + " l8 9", 2, 59);
  g.restore();
}
const womanFace =
  "M190 370 Q216 109 514 151 Q796 140 791 478 L751 661 Q728 739 667 792 L550 894 Q475 943 399 886 Q254 762 230 663 Q185 492 190 370Z";
function woman(ink, p) {
  const [bg, skin, lip, shirt, hairColor] = p;
  // Identical curl contours in every impression.
  const old = seed;
  seed = 7420;
  if (pose.bob) bob(ink, p, false);
  else {
    const curls = [];
    for (let i = 0; i < 56; i++) {
      const a = i * 2.4;
      const x = 503 + Math.cos(a) * (363 + rand() * 53);
      const y = 394 + Math.sin(a) * (350 + rand() * 34);
      curls.push([x, y, 63 + rand() * 64, rand() * 6]);
    }
    oval(502, 404, 456, 437, ink ? 6 : hairColor);
    for (const [x, y, r, a] of curls) {
      oval(x, y, r, r * 0.95, ink ? 7 : hairColor);
      if (ink)
        local(x, y, r / 100, r / 100, a, () => {
          for (let j = 0; j < 10; j++) {
            const q = rand() * 80 + 12;
            line(
              "M-" +
                q +
                " 0 C-" +
                q +
                " -100 96 -78 66 17 Q37 91 -23 24 Q-47 -5 0 -22",
              rand() * 5 + 0.6,
              rand() * 189,
            );
          }
        });
    }
  }
  seed = old;
  path(
    "M361 724 L338 865 L-50 1020 V1800 H1160 V1034 L688 861 L677 697Z",
    ink ? 170 : skin,
  );
  if (ink) path("M342 711 L688 657 L625 861 L354 1011 L341 990Z", 7);
  path(
    "M-28 1040 L276 864 L301 999 L429 1092 L695 844 L1054 968 L1230 1800 H-185Z",
    ink ? 35 : shirt,
  );
  if (ink) {
    line("M275 860 L302 989 L424 1088 L694 852", 17, 220);
    for (let k = 0; k < 7; k++)
      line(
        "M-140 " +
          (1260 + 67 * k) +
          " Q510 " +
          (1440 + 67 * k) +
          " 1400 " +
          (1110 + 67 * k),
        18,
        174,
      );
  }
  path(womanFace, ink ? 222 : skin);
  if (!ink) {
    path(
      "M208 412 Q309 302 440 422 L404 472 L242 467Z M500 415 Q604 306 759 402 L692 467 L540 484Z",
      shirt,
    );
    if (pose.bob) bob(false, p, true);
    if (pose.grin < 0.92) girlMouth(false, p);
    else
      path(
        "M339 698 Q410 647 469 663 Q532 640 621 673 C571 785 442 815 339 698",
        lip,
      );
    path(
      "M266 444 Q332 473 422 477 Q371 420 266 444 M516 447 Q622 403 693 421 Q603 454 516 447",
      paper,
    );
    if (pose.grin >= 0.92)
      path("M377 703 Q481 708 581 688 Q483 759 377 703", paper);
    path(
      "M260 571 Q340 515 385 588 L273 644Z M622 553 L760 492 L726 606Z",
      lip,
    );
    oval(177, 716, 52, 113, paper, 0.19);
    oval(805, 684, 53, 116, paper, -0.16);
    return;
  }
  within(womanFace, () => {
    haze(236, 435, 138, 353, 30, 0.98, -0.04);
    haze(758, 487, 128, 356, 23, 1, 0.14);
    haze(650, 719, 66, 211, 98, 0.71, 0.49);
    haze(304, 710, 54, 154, 78, 0.73, -0.72);
    haze(478, 830, 175, 77, 166, 0.72);
    haze(475, 818, 85, 49, 253);
    haze(521, 259, 222, 178, 255);
    haze(458, 512, 43, 147, 245);
    haze(408, 521, 45, 137, 57, 0.92, 0.1);
    haze(347, 419, 134, 80, 105, 0.76, 0.29);
    haze(626, 395, 142, 85, 104, 0.76, -0.26);
    haze(492, 598, 95, 41, 74);
    haze(533, 521, 109, 67, 251);
    haze(712, 282, 134, 112, 12);
    g.save();
    g.translate(0, pose.brow);
    path(
      "M223 370 Q264 300 346 342 L411 377 Q343 365 307 349 Q271 339 223 370 M528 366 Q587 321 666 315 L751 345 L669 337 Q612 344 550 385Z",
    );
    line("M286 337 Q321 322 409 372 M536 370 Q632 300 695 328", 4);
    g.restore();
    local(338, 445, -0.87, 0.99, 0.11, () => openEye(false));
    local(610, 424, 1.02, 1.12, -0.11, () => openEye(true));
    path("M430 463 Q425 519 398 564 Q380 603 425 611 Q384 580 416 554Z", 60);
    path(
      "M411 585 Q434 571 462 601 L439 600Z M487 597 Q522 562 539 581 Q525 606 487 597",
    );
    line("M530 548 Q564 575 539 594 M408 578 L423 564", 6, 36);
    if (pose.grin < 0.92) girlMouth(true, p);
    else {
      path(
        "M331 692 Q398 673 446 656 L478 665 Q541 626 630 667 Q564 667 497 692 Q422 705 331 692",
        98,
      );
      path("M336 688 Q430 705 621 662 Q500 823 336 688");
      path("M367 698 Q441 713 589 683 Q530 732 442 730 Q395 726 367 698", 249);
      path("M364 717 Q480 801 594 707 Q478 824 364 717", 118);
      line("M345 697 Q471 831 626 668", 6, 18);
      line("M440 750 Q484 757 522 741", 6, 245);
      line("M325 668 L334 695 M626 676 L637 652", 5, 16);
    }
    oval(651, 545, 8, 7, 8);
    path(
      "M200 350 Q265 185 395 200 Q290 250 241 394 M620 172 Q787 250 756 430 Q692 237 610 229Z",
    );
  });
  if (pose.bob) bob(true, p, true);
  else {
    path(
      "M185 343 Q279 256 300 177 Q414 254 532 162 Q604 273 692 232 Q746 307 793 376 Q790 91 642 61 Q409 -31 249 133Z",
    );
    for (const [x, y, r] of [
      [261, 195, 80],
      [413, 132, 100],
      [533, 79, 129],
      [690, 123, 119],
    ]) {
      local(x, y, r / 105, r / 105, -0.4, () => {
        for (let i = 0; i < 22; i++)
          line(
            "M-100 33 Q" +
              (rand() * 121 - 100) +
              " " +
              -rand() * 128 +
              " 100 -29",
            rand() * 5,
            rand() * 169,
          );
      });
    }
  }
  for (const [x, y, a] of [
    [177, 716, 0.19],
    [805, 684, -0.16],
  ]) {
    local(x, y, 1, 1, a, () => {
      oval(0, 0, 56, 118, 12);
      oval(0, 0, 46, 104, 229);
      oval(1, 0, 31, 87, 10);
      oval(0, -115, 24, 22, 240);
      oval(-6, -119, 9, 7, 3);
    });
  }
}
function mobile(ink, p) {
  const [bg, skin, lip, shirt] = p;
  local(
    203 + pose.phoneX,
    1232 + pose.phoneY,
    1,
    1,
    -0.195 + pose.wrist,
    () => {
      path(
        "M-155 980 L-160 116 Q-138 71 -144 -61 L179 -67 Q208 -91 222 -38 L209 133 Q204 193 145 282 L143 980Z",
        ink ? 131 : skin,
      );
      const shell =
        "M-121 -239 H121 Q159 -239 159 -197 V228 Q159 265 122 265 H-121 Q-159 265 -159 222 V-197 Q-159 -239 -121 -239";
      path(shell, ink ? 198 : lip);
      if (ink) {
        line(shell, 11, 4);
        line("M147 -186 V204 Q147 248 111 249 L-97 249", 10, 37);
        path(
          "M-165 -201 Q-165 -237 -114 -235 L128 -233 Q-12 -190 -165 -201",
          241,
        );
        path(
          "M-136 -171 Q-139 -214 -104 -214 L-34 -214 Q-10 -214 -10 -187 V-109 Q-11 -87 -41 -86 H-117 Q-140 -87 -136 -121Z",
          13,
        );
        for (const [x, y] of [
          [-102, -176],
          [-46, -120],
        ]) {
          oval(x, y, 30, 30, 172);
          oval(x, y, 23, 23, 0);
          oval(x + 5, y - 10, 5, 5, 250);
        }
        oval(-46, -184, 10, 10, 225);
        path("M-68 15 Q-10 -50 67 15 Q-3 73 -68 15");
        path("M-56 14 Q-3 -27 54 14 Q-1 56 -56 14", 226);
        oval(0, 14, 22, 22, 0);
        oval(-6, 6, 6, 6, 241);
      }
      for (let j = 0; j < 4; j++) {
        local(
          -158 + j * 7,
          -48 + 64 * j,
          1 - 0.07 * j,
          1,
          0.22 - j * 0.074,
          () => {
            const d =
              "M-156 -33 Q-61 -45 40 -26 Q88 -18 69 13 Q56 39 -2 31 L-156 27Z";
            path(d, ink ? 188 : skin);
            if (ink) {
              line(d, 6, 9);
              path("M-160 -18 L-49 9 L57 24 L7 33 H-150Z", 40);
              line("M16 -18 Q62 -23 61 6 Q45 27 14 12Z", 4, 34);
              line("M-16 -28 Q-4 -14 -20 10", 3, 43);
            }
          },
        );
      }
    },
  );
}
function typography(str, x, y, size, maxWidth, tone, font = "Oswald") {
  g.font = "700 " + size + "px " + font;
  g.textAlign = "center";
  g.textBaseline = "alphabetic";
  const metrics = g.measureText(str);
  g.fillStyle = tone;
  g.fillText(
    str,
    x,
    y +
      (metrics.actualBoundingBoxAscent - metrics.actualBoundingBoxDescent) / 2,
    maxWidth,
  );
}
function caption(ink, text, x, y, width, size, angle, reverse = false) {
  local(x, y, 1, 1, angle, () => {
    rect(
      -width / 2,
      -size * 0.648,
      width,
      size * 1.296,
      ink ? (reverse ? 255 : 0) : paper,
    );
    typography(
      text,
      0,
      -4,
      size,
      width - 47,
      ink ? (reverse ? black : paper) : paper,
    );
  });
}

function cap(ink, p) {
  const d =
    "M128 327 Q98 167 208 63 Q375 -98 714 27 Q877 79 875 360 L865 447 Q706 233 140 383Z";
  const fold = "M113 239 Q519 120 883 267 L879 428 Q585 268 117 395Z";
  path(d, ink ? 26 : p[3]);
  path(fold, ink ? 188 : p[3]);
  if (ink) {
    within(d, () => {
      for (let i = 0; i < 50; i++) {
        const x = i * 19;
        line("M" + x + " 246 Q" + (x - 4) + " 48 505 -98", 5, 56 + rand() * 93);
      }
    });
    within(fold, () => {
      for (let i = 0; i < 60; i++) {
        const x = i * 16;
        line("M" + x + " 164 l-14 284", 5 + rand() * 3, rand() * 124);
      }
      haze(788, 340, 230, 187, 23, 0.91);
    });
    line(fold, 12);
    line("M128 378 Q573 252 880 410", 8, 14);
    local(314, 277, 1, 1, -0.09, () => {
      rect(-56, -41, 112, 82, 3);
      path("M-38 0 Q-3 -40 38 0 Q0 38 -38 0", 255);
      oval(0, 0, 14, 14, 0);
    });
  }
}
function smile(ink, p, a) {
  local(427, 763, 1 + 0.15 * a, 0.53 + 0.57 * a, -0.065, () => {
    let y = -38 * a;
    const d =
      "M-121 " +
      y +
      " Q-15 -22 115 " +
      y +
      " Q0 " +
      (54 + 92 * a) +
      " -121 " +
      y;
    path(d, ink ? 62 : p[2]);
    const teeth =
      "M-103 " +
      (y + 4) +
      " Q0 19 100 " +
      (y + 3) +
      " Q8 " +
      (26 + 51 * a) +
      " -103 " +
      (y + 4);
    path(teeth, ink ? 245 : paper);
    if (ink) {
      line("M-115 " + y + " Q0 16 114 " + y, 7, 7);
      line("M-146 -35 L-121 " + (y + 6) + " M112 " + y + " l17 -23", 6, 4);
    }
  });
}
function girlMouth(ink, p) {
  const a = pose.grin,
    edge = 13 - 44 * a;
  local(473, 703, 0.88 + 0.18 * a, 1, -0.047, () => {
    const d =
      "M-144 " +
      edge +
      " Q-67 -46 -10 -28 Q48 -54 141 " +
      edge +
      " Q16 " +
      (100 + 57 * a) +
      " -144 " +
      edge;
    path(d, ink ? 112 : p[2]);
    if (ink)
      line("M-148 " + edge + " Q5 " + (4 + 44 * a) + " 142 " + edge, 10, 0);
    if (a > 0.21)
      path(
        "M-122 " +
          edge +
          " Q-12 12 119 " +
          edge +
          " Q0 " +
          (13 + 72 * a) +
          " -122 " +
          edge,
        ink ? 251 : paper,
      );
    if (ink) line("M-68 32 q50 20 107 6", 4, 215);
  });
}
function bob(ink, p, front) {
  const d = front
    ? "M104 670 L110 312 Q141 17 455 10 Q848 -12 862 328 L848 768 L780 771 L754 284 L717 305 L708 242 L690 308 L430 304 L413 240 L405 302 L248 293 L211 762 L103 766Z"
    : "M62 850 L91 310 Q126 -27 472 -36 Q869 -41 891 305 L940 828 Q821 923 687 872 L665 680 L274 716 L243 898Z";
  path(d, ink ? 7 : p[4]);
  if (ink && front) {
    within(d, () => {
      haze(391, 139, 390, 52, 153, 0.92, -0.04);
      for (let i = 0; i < 168; i++) {
        let x = 80 + rand() * 820;
        line(
          "M" +
            x +
            " 816 Q" +
            (x - 51) +
            " 57 " +
            (470 + (x - 470) * 0.78) +
            " -35",
          rand() * 5,
          rand() * 152,
        );
      }
      line(
        "M221 165 Q361 112 638 138 M298 173 L589 162 M735 164 L782 180",
        6,
        207,
      );
    });
    line("M156 288 l89 11 M155 317 l81 11", 12, 241);
  }
}

const pink = ["#f86998", "#ffac69", "#ff344c", "#39d5ce", "#ffe055"];
const inks = [
  ["#f65471", "#ffb873", "#f7364d", "#28ccdd", "#ffe33c"],
  ["#20cabe", "#ff74aa", "#fa234d", "#2c71cc", "#ffdc2a"],
  ["#ff8933", "#74dfd6", "#ee254a", "#f34c89", "#6080cc"],
  ["#fc6d93", "#ffe449", "#ee3650", "#15bdb5", "#1dc3c7"],
];
const singles = [
  pink,
  ["#ffcf32", "#ff86ab", "#f72a42", "#42ece9", "#536acb"],
  ["#44d7ca", "#ffe354", "#fb2956", "#6862df", "#f34440"],
  ["#9890ee", "#ffb273", "#fa3545", "#ffcb34", "#fc666f"],
];
const clamp = (x) => Math.max(0, Math.min(x, 1));
function step(x, d = 0.4) {
  let u = clamp(x / d);
  return u * u * (3 - 2 * u);
}
function bell(x, d = 0.32) {
  return Math.exp(-(x * x) / (d * d));
}
function expression(id, b, grid) {
  const s = [b >= 20 ? 20 : 0, 5, 12, 28][id],
    u = b - s;
  const beat = Math.cos(2 * Math.PI * b),
    breath = Math.sin(b * 2.6);
  const pulse = bell(b - 28) + bell(b - 30) + bell(b - 32);
  const joy = step(b - 38, 1.3),
    rolling = step(b - 15.9, 0.65) - step(b - 17.5, 0.6);
  const nod = bell(u - 1.25) - bell(u - 2.05);
  const blink = Math.max(
    ...[
      1.42, 4, 6.4, 9.45, 12.81, 15.55, 18.85, 20.8, 24.7, 27.2, 38.24, 40.67,
      43.3, 46.1,
    ].map((x) => bell(b - x, 0.12)),
  );
  const shake =
    id === 0 && b > 20 ? Math.sin((b - 24) * 6) * bell(b - 25.2, 1.25) : 0;
  const p = {
    beanie: id === 3,
    bob: id === 2,
    blink,
    widen: 0,
    lids: 0,
    purse: 0,
    smile: 0,
    grin: 0,
    tilt: 0.025 * breath + 0.05 * nod + 0.12 * shake,
    dx: 14 * breath + shake * 41,
    dy: 9 * beat + 13 * breath + 19 * nod,
    look: 0,
    gaze: 4,
    brow: 6 * beat,
    phoneX: 10 * breath + 14 * nod,
    phoneY: -22 + 22 * breath + 12 * beat - 53 * pulse,
    wrist: 0.055 * breath + 0.06 * nod + 0.08 * pulse,
  };
  if (id === 0) {
    p.widen = bell(u - 0.73, 0.45) + 0.9 * bell(u - 4.42, 0.38);
    p.brow -= 38 * p.widen;
    p.look =
      -2 +
      35 * (step(u - 0.51, 0.2) - step(u - 1.9, 0.29)) +
      32 * step(u - 4, 0.38);
    p.gaze = 10 - 20 * step(u - 0.54, 0.31) + 20 * step(u - 2, 0.27);
    p.purse = step(u - 2, 0.7);
    p.tilt += 0.064 * step(u - 2, 0.66);
    p.phoneY -= 69 * bell(u - 2.36, 0.81);
  } else if (id === 1) {
    p.grin = 0.24 + 0.76 * step(u - 0.45, 0.75) - 0.31 * bell(u - 4.28, 0.29);
    p.widen = 0.95 * bell(u - 0.62, 0.63);
    p.brow -= 37 * p.widen;
    p.look = -23 + 31 * step(u - 1.2, 0.42);
    p.gaze -= 18 * step(u - 4.4, 0.23);
    p.tilt -= 0.1 * step(u - 4.4, 0.61);
    p.dy -= 53 * bell(u - 5.07, 0.47);
    p.phoneY -= 111 * bell(u - 5.42, 0.69);
  } else if (id === 2) {
    p.lids = 0.95 - 0.89 * rolling;
    p.look = -21 + 59 * rolling + 26 * step(u - 6, 0.36);
    p.gaze = 13 - 38 * rolling;
    p.brow -= 34 * rolling;
    p.tilt += 0.125 * rolling;
    p.dy -= 47 * rolling;
    p.phoneY += 97 * step(u - 5.36, 1.15);
  } else {
    p.smile = joy;
    p.look = -14 + 24 * step(b - 39.64, 0.34);
    p.brow -= 21 * joy;
    p.widen = 0.74 * bell(b - 39, 0.58);
    p.tilt += 0.12 * (1 - joy) - 0.05 * joy;
    p.phoneY -= 83 * step(b - 33.8, 0.5) - 80 * step(b - 40, 1.65);
    p.phoneX += 33 * joy;
  }
  if (grid) {
    p.dy *= 0.47;
    p.dx *= 0.5;
    p.tilt *= 0.63;
  }
  return p;
}
function actor(id, b, ink, p, grid) {
  pose = expression(id, b, grid);
  seed = 237;
  if (id === 0 || id === 3) guy(ink, p);
  else
    local(490 + pose.dx, 760 + pose.dy, 1, 1, pose.tilt, () => {
      g.translate(-490, -760);
      woman(ink, p);
    });
  if (!grid) mobile(ink, p);
}
function counter(ink, n, b) {
  if (!ink) return;
  const w = n.length > 6 ? 738 : n.length > 3 ? 519 : n.length > 1 ? 320 : 155;
  const pop = 1 + 0.11 * bell(b - 34.21, 0.19);
  local(540, 279, pop, pop, 0, () => {
    local(-w / 2 - 43, 0, 0.92, 0.92, 0, () => {
      path("M-63 0 Q0 -74 63 0 Q0 74 -63 0", black);
      path("M-48 0 Q0 -49 48 0 Q0 49 -48 0", 255);
      oval(0, 0, 22, 22, black);
      oval(-7, -8, 6, 6, 255);
    });
    typography(n, 50, 0, 196, w, black);
  });
  typography("МОЙ РИЛС  /  ПРОСМОТРЫ", 524, 120, 42, 840, black, "monospace");
}
function disc(ink, x, y, r, c, n, spin = 0) {
  if (r < 1) return;
  local(x, y, r / 182, r / 182, spin, () => {
    oval(0, 0, 182, 182, ink ? 255 : c);
    if (n === "refresh") {
      if (ink) {
        line("M70 -39 A81 81 0 1 0 69 42", 22, 0);
        path("M21 -26 L87 -99 L96 -13Z");
      }
    } else typography(n, 0, 0, n.length > 4 ? 83 : 121, 294, ink ? black : c);
  });
}
function gridScene(b, id, n, ink) {
  for (let i = 0; i < 4; i++) {
    const x = (i % 2) * 540,
      y = 405 + Math.floor(i / 2) * 540;
    const who = b >= 44 ? [1, 2, 0, 3][i] : id;
    const p = inks[(i + [2, 0, 1, 3][id]) % 4];
    g.save();
    g.beginPath();
    g.rect(x, y, 540, 540);
    g.clip();
    rect(x, y, 540, 540, ink ? 255 : p[0]);
    local(x - 7, y - 4, 0.55, 0.55, 0, () => actor(who, b, ink, p, true));
    if (b < 44) {
      const first = [3, 0, 1][id];
      const delay = (i + 4 - first) % 4;
      const a =
        delay === 0 ? 1 : 1 - step(b - [20, 5, 12][id] - 0.45 * delay, 0.37);
      disc(
        ink,
        x + 254,
        y + 281,
        182 * a,
        ["#27d2cc", "#ffcf32", "#ff7395"][id === 1 ? 0 : id === 2 ? 2 : 1],
        n,
      );
    }
    g.restore();
  }
}
const shots = [
  [0, 0, "1 000 000", false, "ПОЧЕМУ ОН", "НЕ РАД?"],
  [5, 1, "100", true, "МОЙ ПЕРВЫЙ РИЛС!"],
  [9, 1, "100", false, "ЦЕЛЫХ СТО!"],
  [12, 2, "10 000", true, "ДЕСЯТЬ ТЫСЯЧ?"],
  [16, 2, "10 000", false, "КАК ОБЫЧНО."],
  [20, 0, "1 000 000", true, "ВСЕГО МИЛЛИОН?!"],
  [24, 0, "1 000 000", false, "ПРОШЛЫЙ НАБРАЛ", "ПЯТЬ МИЛЛИОНОВ!"],
  [28, 3, "0", false, "ОБНОВИТЬ"],
  [34, 3, "1", false, "КТО ТАМ?"],
  [38, 3, "1", false, "ПАПА", "Сын, я тобой горжусь."],
  [44, 0, "?", true, "А ТЕБЕ СКОЛЬКО", "ХВАТИТ?"],
];
function scene(b, ink) {
  g = ink ? key : color;
  const [start, id, n, grid, first, second] = shots
    .filter((row) => b >= row[0])
    .pop();
  const p = singles[id];
  const bg = b >= 44 ? "#ffce36" : b >= 38 ? "#ffd66a" : p[0];
  rect(0, 0, W, H, ink ? 255 : bg);
  if (grid) gridScene(b, id, n, ink);
  else {
    const female = id === 1 || id === 2;
    const push = 0.035 * step(b - start, 2.5);
    local(500, 912, 1 + push, 1 + push, 0, () => {
      g.translate(-500, -912);
      local(
        female ? 44 : 2,
        female ? 516 : id === 3 ? 487 : 420,
        female ? 1 : 1.025,
        female ? 0.91 : id === 3 ? 0.904 : 0.95,
        0,
        () => actor(id, b, ink, p, false),
      );
    });
    if (id === 3) {
      const u = b - 28;
      const tap = bell(u, 0.18) + bell(u - 2, 0.18) + bell(u - 4, 0.18);
      const spin = step(u, 0.99) + step(u - 2, 0.99) + step(u - 4, 0.99);
      const a = 1 - step(b - 38, 0.58);
      disc(
        ink,
        472,
        992,
        354 * a * (1 - 0.11 * tap),
        b < 34 ? "#ffcf32" : "#ff678f",
        b < 34 ? "refresh" : "1",
        b < 34 ? spin * Math.PI * 2 : 0,
      );
    }
  }
  counter(ink, n, b);
  const d = b - start;
  const snap =
    start === 0 ? 0 : (1 - step(d, 0.24)) * 65 - 13 * bell(d - 0.27, 0.11);
  local(0, snap, 1, 1, 0, () => {
    if (start === 0) {
      caption(ink, first, 498, 1392, 614, 115, -0.054);
      caption(ink, second, 571, 1540, 440, 116, 0.028, true);
    } else if (start === 38) {
      caption(ink, first, 463, 1392, 385, 104, -0.047);
      if (ink)
        path(
          "M584 1373 C558 1335 509 1387 586 1426 C649 1372 602 1341 584 1373",
          255,
        );
      caption(ink, second, 522, 1531, 946, 88, 0.019, true);
    } else if (start === 44) {
      caption(ink, first, 510, 1511, 830, 90, -0.036);
      caption(ink, second, 561, 1621, 475, 95, 0.025, true);
    } else if (second) {
      caption(ink, first, 490, 1392, 854, 96, -0.041);
      caption(ink, second, 547, 1524, 933, 97, 0.018, true);
    } else {
      const width = {
        5: 929,
        9: 645,
        12: 854,
        16: 711,
        20: 932,
        28: 579,
        34: 536,
      }[start];
      caption(
        ink,
        first,
        521,
        grid ? 1573 : 1468,
        width,
        grid ? 105 : 111,
        -0.025,
      );
    }
  });
  return grid;
}
function field(scale) {
  const n = Math.ceil(W / scale) + 2;
  const f = Float32Array.from(
    { length: n * (Math.ceil(H / scale) + 2) },
    () => rand() - 0.5,
  );
  return (x, y) => {
    const a = x / scale,
      b = y / scale,
      i = (b | 0) * n + (a | 0),
      u = a % 1,
      v = b % 1;
    return (
      (f[i] * (1 - u) + f[i + 1] * u) * (1 - v) +
      (f[i + n] * (1 - u) + f[i + n + 1] * u) * v
    );
  };
}
const bound = (x, m) => Math.min(m, Math.max(x, 0));
// Precompute the unchanging mesh so the ink stays fixed to the paper.
const num = W * H;
const index = new Uint32Array(num),
  singleMap = new Uint32Array(num),
  gridMap = new Uint32Array(num);
const marks = new Float32Array(num),
  fibre = new Float32Array(num),
  over = new Float32Array(num);
const out = final.getContext("2d", { alpha: false }),
  img = out.createImageData(W, H);
function register() {
  seed = 237;
  const fine = field(3),
    mids = field(8),
    drift = field(44),
    stock = field(197),
    rough = field(1.6);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      const fleck = rand() - 0.5,
        small = fine(x, y),
        med = mids(x, y),
        swing = drift(x, y),
        large = stock(x, y);
      const grain = rough(x, y) * 0.8 + fleck * 0.61;
      const offset =
        (grain * 2.2 + small * 2.65 + med * 1.6) *
        (y < 170 ? 0.32 : y < 380 ? 0.52 : 1);
      const ix = bound(Math.round(x + offset + 2.1 * swing), W - 1);
      const iy = bound(
        Math.round(y + 2.5 * small + 2 * grain + 1.1 * large),
        H - 1,
      );
      index[i] = (ix + W * iy) * 4;
      singleMap[i] =
        y < 390 || y > 1300
          ? index[i]
          : (bound(ix + 10, W - 1) + W * (iy - 7)) * 4;
      gridMap[i] =
        y < 390 || y > 1470
          ? index[i]
          : (bound(ix + (x < 540 ? 5 : -5), W - 1) +
              W * (iy + (y < 945 ? -5 : 3))) *
            4;
      const mesh =
        (Math.cos((x * 0.94 + y * 0.33) * 1.48) +
          Math.sin((x * 0.33 - y * 0.94) * 1.48)) *
        0.054;
      marks[i] =
        0.63 * grain +
        0.22 * med +
        0.255 * small +
        0.135 * swing +
        0.09 * large +
        mesh;
      const tooth = large * 8 + med * 4 + small * 10 + fleck * 20 + swing * 7;
      fibre[i] = tooth + Math.sin(x * 2.02) * 1.8;
      over[i] = tooth * 0.85 + 6 * large;
      img.data[i * 4 + 3] = 255;
    }
}
register();
function pull(map) {
  const base = color.getImageData(0, 0, W, H).data;
  const k = key.getImageData(0, 0, W, H).data,
    c = img.data;
  for (let i = 0; i < num; i++) {
    const cov = (255 - k[index[i]]) / 255;
    let d = bound((cov + marks[i] - 0.425) * 9, 1);
    if (cov < 0.07) d *= 0.4;
    if (i < 170 * W) d = cov;
    if (cov > 0.94) d = Math.min(1, d + 0.19);
    const s = map[i],
      j = 4 * i,
      v = 1 - d,
      m = fibre[i] * v + over[i] * d;
    c[j] = base[s] * v + 16 * d + m;
    c[j + 1] = base[s + 1] * v + 12 * d + m;
    c[j + 2] = base[s + 2] * v + 24 * d + m;
  }
  out.putImageData(img, 0, 0);
}
let last = -1;
function paint(t) {
  const frame = Math.round(t * 30);
  if (frame === last && frame !== 0) return;
  const b = frame >= 898 ? 0 : frame / 18.75;
  seed = 237;
  const grid = scene(b, false);
  seed = 237;
  scene(b, true);
  pull(grid ? gridMap : singleMap);
  last = frame;
}

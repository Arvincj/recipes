// No-bake mascarpone cheesecake. Recipe data on top, this recipe's own drawings below.
const IV = '#FFF6DF', // finished filling
  HN = '#F0A31E', // honey
  MC = '#FFE9BC', // mascarpone with honey
  DRY = '#E4B877', // dry crumbs
  WET = '#B9772F', // buttered crumbs
  INK = '#2B1B33',
  STEEL = '#C9D2DA',
  STEEL2 = '#98A5B3';
export default {
  title: 'چیزکیک',
  tagline: 'بدون فر، با ماسکارپونه، عسل و بادوم',
  tags: ['دسر', 'بدون فر', 'کیک'],
  added: '2027-01-01',
  waitText: 'استراحت تو یخچال',
  palette: { cover: '#46581C', bg: '#55305F', list: '#6A3A10', text: '#FFF8E7', accent: '#FFD166', onAccent: '#2B1B33' },
  servings: { base: 12, step: 6, min: 6, max: 24 },
  ingredients: [
    { id: 'biscuit', name: 'بیسکویت پتی‌بور', amount: 250, unit: 'گرم' },
    { id: 'almond', name: 'مغز بادوم', amount: 100, unit: 'گرم' },
    { id: 'butter', name: 'کره', amount: 150, unit: 'گرم' },
    { id: 'mascarpone', name: 'پنیر ماسکارپونه', amount: 400, unit: 'گرم' },
    { id: 'condensed', name: 'شیرعسل', amount: 3, unit: 'قاشق غذاخوری' },
    { id: 'honey', name: 'عسل', amount: 1, unit: 'قاشق غذاخوری' },
    { id: 'cream', name: 'خامه‌ی قنادی', amount: 300, unit: 'گرم' },
    { id: 'gelatin', name: 'پودر ژلاتین', amount: 2, unit: 'قاشق سرصاف' },
    { id: 'water', name: 'آب', amount: 120, unit: 'میلی‌لیتر' },
  ],
  warning: 'عسل داره؛ به بچه‌ی زیر یک سال نده.',
  done: { title: 'نوش جان!', text: 'قالب رو باز کن و سرد برش بزن' },
  art(kit) {
    const { c, clamp, seg, easeOut, easeIn, smooth, lerp, mix, rand, ellipse, rect, at, alpha, line, poly, bowl, liquid, spatula, stream, fridge } = kit;
    const PI = Math.PI;
    const clip = (path, fn) => {
      c.save();
      c.beginPath();
      path();
      c.clip();
      fn();
      c.restore();
    };
    const arc = (x, y, a, b, s, e, w, f) => {
      c.strokeStyle = f;
      c.lineWidth = w;
      c.lineCap = 'round';
      c.beginPath();
      c.ellipse(x, y, a, b, 0, s, e);
      c.stroke();
    };

    // ---- food
    function petit(x, y, s, r) {
      at(x, y, r, s, () => {
        for (let i = 0; i < 7; i++) {
          ellipse(-60 + i * 20, -42, 11, 9, '#C98B45');
          ellipse(-60 + i * 20, 42, 11, 9, '#C98B45');
        }
        for (let i = 0; i < 5; i++) {
          ellipse(-66, -32 + i * 16, 9, 9, '#C98B45');
          ellipse(66, -32 + i * 16, 9, 9, '#C98B45');
        }
        rect(-66, -42, 132, 84, 8, '#E9B96F');
        rect(-54, -31, 108, 62, 6, '#F2CB89');
        for (let i = 0; i < 12; i++) ellipse(-38 + (i % 4) * 25, -18 + ((i / 4) | 0) * 18, 3.5, 3.5, '#B97B38');
      });
    }
    function almond(x, y, s, r) {
      at(x, y, r, s, () => {
        c.fillStyle = '#9C5A2B';
        c.beginPath();
        c.moveTo(0, -46);
        c.bezierCurveTo(44, -14, 34, 42, 0, 42);
        c.bezierCurveTo(-34, 42, -44, -14, 0, -46);
        c.fill();
        for (const k of [-12, 0, 12]) line([[k * 0.3, -30], [k, 4], [k * 0.7, 30]], 3, '#C98750');
      });
    }
    // speckles for any crumb surface; call inside a clip
    function speck(x0, y0, x1, y1, n, wet, sd = 0) {
      const col = [mix('#F6D79E', '#D9994B', wet), mix('#B98443', '#87501B', wet), mix('#9C5A2B', '#6E3A15', wet)];
      for (let i = 0; i < n; i++)
        ellipse(lerp(x0, x1, rand(i + sd)), lerp(y0, y1, rand(i * 3 + sd + 7)), 3 + rand(i + 2) * 5, 3 + rand(i + 5) * 3, col[i % 3], rand(i) * 3);
    }

    // ---- tools
    // put a vessel's lip (lx,ly in its own space) on a world point, tilted
    const pourFrom = (x, y, r, lx, ly, fn) =>
      at(x, y, r, 1, () => {
        c.translate(-lx, -ly);
        fn();
      });
    function saucepan() {
      rect(100, -52, 230, 26, 13, INK);
      rect(-110, -60, 220, 125, [6, 6, 34, 34], STEEL);
      rect(-90, -40, 16, 78, 8, '#ffffff90');
      rect(-118, -68, 236, 18, 9, STEEL2);
    }
    function handMixer(x, y, t, on = 1, cream = 0) {
      at(x, y, on * Math.sin(t * 40) * 0.006, 1, () => {
        for (const b of [-52, 52]) {
          rect(b - 7, -410, 14, 260, 5, STEEL2);
          for (const k of [0, 1.05, 2.1]) {
            const w = 50 * Math.cos(t * 17 * on + k + (b > 0 ? 0.5 : 0));
            c.strokeStyle = k ? STEEL : '#EEF2F5';
            c.lineWidth = 7;
            c.beginPath();
            c.moveTo(b, -165);
            c.bezierCurveTo(b + w * 1.5, -140, b + w * 1.4, -5, b, 0);
            c.stroke();
          }
          if (cream) alpha(cream, () => {
            ellipse(b, -40, 44, 46, '#fff');
            poly([[b - 30, -20], [b + 30, -20], [b + 5, 52]], '#fff');
          });
        }
        c.translate(0, -110);
        rect(-120, -400, 330, 125, [60, 40, 40, 30], '#FFD166');
        rect(-60, -470, 250, 34, 17, '#E5B13F');
        rect(-60, -460, 34, 90, 10, '#E5B13F');
        rect(156, -460, 34, 90, 10, '#E5B13F');
        rect(-95, -375, 120, 16, 8, '#ffffff80');
        ellipse(150, -338, 20, 20, INK);
      });
    }

    // springform tin, cut open so the layers show. Inside: x 200–880, floor 1455
    const L = 200, R = 880, FL = 1455, TOP = 1120, BASE = 85, FILL = 195;
    function tin(o) {
      const { h, wet = 1, fill = 0, wave = 0, t = 0, mound = 0 } = o;
      ellipse(540, 1490, 400, 20, '#0003');
      rect(L, TOP, R - L, FL - TOP, 0, '#ffffff1c');
      clip(
        () => c.rect(L, 500, R - L, FL - 500),
        () => {
          if (fill > 0) {
            c.fillStyle = IV;
            c.beginPath();
            c.moveTo(L, FL);
            for (let x = L; x <= R; x += 10)
              c.lineTo(x, FL - BASE - fill * FILL - mound * 46 * Math.exp(-(((x - 540) / 110) ** 2)) + Math.sin(x * 0.02 + t * 6) * 7 * wave);
            c.lineTo(R, FL);
            c.fill();
            for (let i = 0; i < 9; i++) {
              const y = FL - BASE - 25 - rand(i + 3) * 150;
              if (y > FL - BASE - fill * FILL + 18) ellipse(L + 50 + i * 72, y, 26, 4, '#F0DFB8');
            }
          }
          if (h) {
            const path = () => {
              c.moveTo(L, FL);
              for (let x = L; x <= R; x += 8) c.lineTo(x, FL - h(x));
              c.lineTo(R, FL);
            };
            c.fillStyle = mix(DRY, WET, wet);
            c.beginPath();
            path();
            c.fill();
            clip(path, () => speck(L, FL - 210, R, FL, 420, wet));
          }
        },
      );
      const edge = '#DCE4EA';
      rect(L - 20, TOP, 20, FL - TOP + 10, [8, 0, 0, 0], edge);
      rect(R, TOP, 20, FL - TOP + 10, [0, 8, 0, 0], edge);
      rect(L - 30, TOP - 10, 36, 18, 9, edge);
      rect(R - 6, TOP - 10, 36, 18, 9, edge);
      rect(L - 36, FL, R - L + 72, 26, 10, STEEL2);
      rect(R + 20, 1230, 26, 130, 8, STEEL2);
      rect(R + 32, 1215, 20, 110, 10, '#FFD166');
    }
    const flat = (x) => BASE + Math.sin(x * 0.11) * 1.5;
    const loose = (x) => 150 + Math.sin(x * 0.011 - 1.2) * 34 + Math.sin(x * 0.05) * 9 + Math.sin(x * 0.13) * 4;

    // bowl seen straight from above
    const BX = 540, BY = 1085;
    function bowlTop(inner) {
      ellipse(BX + 10, BY + 22, 450, 450, '#00000030');
      ellipse(BX, BY, 445, 445, '#DDE6EC');
      ellipse(BX, BY, 418, 418, '#AAB8C4');
      ellipse(BX + 8, BY + 12, 400, 400, '#C3CED7');
      clip(() => c.arc(BX, BY, 416, 0, 7), inner);
      arc(BX, BY, 432, 432, 3.5, 4.5, 9, '#ffffffc0');
    }
    function blob(x, y, r, sd, f) {
      c.fillStyle = f;
      c.beginPath();
      for (let i = 0; i <= 90; i++) {
        const a = (i / 90) * PI * 2;
        const k = Math.min(1, 80 / r);
        const q = r * (1 + k * 0.05 * Math.sin(a * 3 + sd) + k * 0.04 * Math.sin(a * 5 + sd * 2));
        c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q);
      }
      c.fill();
    }

    // crumbs lying in the glass bowl
    function crumbHeap(y, wet, t, clump) {
      const path = () => {
        c.moveTo(100, 1500);
        for (let x = 100; x <= 980; x += 8)
          c.lineTo(x, y + ((x - 540) / 390) ** 2 * 50 + Math.sin(x * 0.03 + t) * 10 + Math.sin(x * 0.09) * lerp(4, 12, clump));
        c.lineTo(980, 1500);
      };
      c.fillStyle = mix(DRY, WET, wet);
      c.beginPath();
      path();
      c.fill();
      clip(path, () => {
        speck(150, y - 10, 930, 1480, 520, wet);
        for (let i = 0; i < 26; i++)
          alpha(clump * 0.5, () => blob(200 + rand(i + 40) * 680, y + 40 + rand(i + 80) * 230, 13 + rand(i) * 15, i, i % 2 ? '#C98840' : '#A4652A'));
      });
    }

    // whole round cake, seen from a little above, wedge W0–W1 (angles) can slide out
    const W0 = 0.95, W1 = 1.85;
    function cake(cx, cy, o) {
      const rx = 370, ry = 125, hf = 175, hb = 62, { slide = 0, cut = 0, plate = 1 } = o;
      const P = (a, d = 0) => [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry + d];
      if (plate) {
        ellipse(cx, cy + hf + hb + 34, 480, 158, '#0003');
        ellipse(cx, cy + hf + hb + 14, 470, 155, '#F3EDE2');
        ellipse(cx, cy + hf + hb + 6, 430, 138, '#DDD3C4');
      }
      const side = (a0, a1, d0, d1, f) => {
        c.fillStyle = f;
        c.beginPath();
        for (let i = 0; i <= 24; i++) c.lineTo(...P(lerp(a0, a1, i / 24), d0));
        for (let i = 24; i >= 0; i--) c.lineTo(...P(lerp(a0, a1, i / 24), d1));
        c.fill();
      };
      const wall = (a0, a1, sd) => {
        side(a0, a1, 0, hf + 2, '#F7E8C6');
        // soft light falling off to the right
        for (let i = 0; i < 12; i++) {
          const a = lerp(a0, a1, i / 12), b = lerp(a0, a1, (i + 1) / 12) ;
          alpha(0.2 * (0.5 + 0.5 * Math.cos(a)), () => side(a, b - 0.001, 0, hf, '#B98443'));
        }
        side(a0, a1, hf, hf + hb, WET);
        for (let i = 0; i < 260; i++) {
          const a = rand(i + sd) * PI;
          if (a < a0 + 0.02 || a > a1 - 0.02) continue;
          const [x, y] = P(a, hf + 7 + rand(i + 90) * (hb - 14));
          ellipse(x, y, 5, 4, ['#D9994B', '#87501B', '#6E3A15'][i % 3]);
        }
      };
      const face = (a, shade, sd) => {
        const [x, y] = P(a);
        const q = (d0, d1, f) => poly([[cx, cy + d0], [x, y + d0], [x, y + d1], [cx, cy + d1]], f);
        q(0, hf, shade ? '#F0DDB2' : '#FFF9EA');
        q(hf, hf + hb, shade ? '#9C6123' : '#B9772F');
        for (let i = 0; i < 34; i++) {
          const u = rand(i + sd), v = 7 + rand(i + sd + 30) * (hb - 14);
          ellipse(lerp(cx, x, 0.04 + u * 0.92), lerp(cy, y, 0.04 + u * 0.92) + hf + v, 5, 4, ['#D9994B', '#87501B', '#6E3A15'][i % 3]);
        }
      };
      const topPie = (a0, a1) => {
        c.fillStyle = '#FFFBEF';
        c.beginPath();
        c.moveTo(cx, cy);
        for (let i = 0; i <= 60; i++) c.lineTo(...P(lerp(a0, a1, i / 60)));
        c.fill();
      };
      if (!cut) {
        wall(0, PI, 1);
        topPie(0, PI * 2);
        arc(cx, cy, rx - 26, ry - 10, 3.3, 5.1, 6, '#F0E2BE');
        return;
      }
      face(W0, 1, 5);
      face(W1, 0, 60);
      wall(0, W0, 1);
      wall(W1, PI, 1);
      topPie(W1, W0 + PI * 2);
      arc(cx, cy, rx - 26, ry - 10, 3.3, 5.1, 6, '#F0E2BE');
      if (slide < 1) {
        c.save();
        c.globalAlpha *= 1 - smooth(seg(slide, 0.75, 1));
        c.translate(-70 * slide, -330 * smooth(slide));
        // cake server under the slice
        if (slide > 0) alpha(seg(slide, 0, 0.15), () => {
          const [x, y] = P((W0 + W1) / 2, hf + hb);
          line([[x - 30, y + 2], [x - 210, y + 30]], 24, INK);
          poly([[x - 110, y - 30], [x + 95, y - 22], [x + 95, y + 8], [x - 60, y + 14]], STEEL);
        });
        wall(W0, W1, 1);
        topPie(W0, W1);
        c.restore();
      }
    }
    function props(k) {
      alpha(k, () => {
        almond(170, 1490, 0.95, 1.2);
        almond(250, 1530, 0.95, 2.1);
        petit(880, 1510, 0.95, -0.18);
      });
    }

    const icons = {
      biscuit: () => petit(0, 0, 0.72, -0.15),
      almond: () => {
        almond(-24, -4, 0.78, -0.5);
        almond(24, 6, 0.78, 0.5);
      },
      butter: () => {
        poly([[-48, -6], [-22, -30], [50, -30], [24, -6]], '#FFE79A');
        rect(-48, -6, 72, 40, 3, '#FFD65C');
        poly([[24, -6], [50, -30], [50, 8], [24, 34]], '#E8B53A');
        rect(-58, 34, 116, 9, 4, '#fff');
      },
      mascarpone: () => {
        rect(-46, -14, 92, 56, [4, 4, 16, 16], '#7FB0D6');
        rect(-34, 6, 68, 20, 6, '#fff');
        ellipse(0, -16, 46, 13, '#fff');
        for (const [x, y, r] of [[-18, -22, 20], [16, -22, 22], [0, -34, 18]]) ellipse(x, y, r, r * 0.8, IV);
      },
      condensed: () => {
        rect(-36, -38, 72, 80, 6, STEEL);
        rect(-36, -22, 72, 50, 0, '#fff');
        ellipse(0, 3, 20, 16, '#E8C27A');
        ellipse(0, -38, 36, 9, '#FFF1CC');
      },
      honey: () => {
        rect(-38, -26, 76, 70, 18, HN);
        rect(-26, -12, 10, 40, 5, '#FFD98A');
        rect(-34, -44, 68, 20, 7, '#FFF8E7');
      },
      cream: () => {
        poly([[-30, -14], [30, -14], [30, 44], [-30, 44]], '#F4F7FA');
        poly([[-30, -14], [-16, -44], [16, -44], [30, -14]], '#CFDAE4');
        rect(-30, 6, 60, 22, 0, '#E07A8B');
        rect(-16, -50, 32, 10, 3, '#E07A8B');
      },
      gelatin: () => {
        at(0, 0, -0.1, 1, () => {
          rect(-34, -42, 68, 84, 5, '#FFF8E7');
          rect(-34, -42, 68, 14, 4, '#9CC5B0');
          rect(-22, -10, 44, 34, 8, '#FFD98Ac0');
          ellipse(-8, 2, 6, 5, '#fff');
        });
      },
      water: () => {
        poly([[-32, -42], [32, -42], [24, 44], [-24, 44]], '#ffffff40');
        poly([[-28, 0], [28, 0], [23, 40], [-23, 40]], '#8CCBE8');
        ellipse(0, 0, 28, 6, '#BFE4F5');
      },
    };

    return {
      icons,
      cover(t) {
        const k = easeOut(seg(t, 0, 0.8));
        at(540, 1300, 0, lerp(0.92, 1, k), () => {
          c.translate(-540, -1300);
          cake(540, 1060, { cut: 1, slide: seg(t, 1, 3) });
        });
        props(seg(t, 0.4, 0.9));
      },
      done(t) {
        // tin ring opens and lifts away, then one slice comes out
        const up = smooth(seg(t, 0.7, 2));
        cake(540, 1060, { cut: 1, slide: seg(t, 2.6, 4.4) });
        props(seg(t, 2, 2.5));
        alpha(1 - seg(up, 0.6, 1), () => {
          const w = 378 + 22 * seg(t, 0.3, 0.7), y = 1030 - up * 380;
          c.fillStyle = STEEL;
          c.beginPath();
          c.ellipse(540, y, w, 126, 0, PI, 0, true);
          c.ellipse(540, y + 262, w, 126, 0, 0, PI);
          c.fill();
          arc(540, y, w, 126, 0, 7, 12, '#EEF2F5');
          arc(540, y + 262, w, 126, 0.05, PI - 0.05, 9, STEEL2);
          line([[300, y + 130], [300, y + 320]], 14, '#ffffff70');
          rect(700, y + 120, 30, 200, 8, STEEL2);
          at(712, y + 300, lerp(0, -1, seg(t, 0.3, 0.7)), 1, () => rect(-10, -150, 20, 160, 10, '#FFD166'));
        });
      },
      steps: [
        {
          title: 'بیسکویت و بادوم رو آسیاب کن',
          text: '{biscuit} پتی‌بور و {almond} بادوم، تا پودر بشه',
          duration: 6,
          draw(t) {
            const g = smooth(seg(t, 1.9, 4.8)), spin = seg(t, 1.8, 2.1) * (1 - seg(t, 4.8, 5.3)), lid = easeOut(seg(t, 1.35, 1.75));
            const shake = spin * Math.sin(t * 60) * 3;
            ellipse(540, 1490, 300, 22, '#0003');
            c.save();
            c.translate(shake, 0);
            const jar = () => {
              c.moveTo(270, 800);
              c.lineTo(810, 800);
              c.lineTo(750, 1320);
              c.lineTo(330, 1320);
              c.closePath();
            };
            c.fillStyle = '#ffffff1f';
            c.beginPath();
            jar();
            c.fill();
            clip(
              () => {
                c.moveTo(270, 400);
                c.lineTo(810, 400);
                c.lineTo(810, 800);
                c.lineTo(750, 1320);
                c.lineTo(330, 1320);
                c.lineTo(270, 800);
              },
              () => {
                // blade
                rect(526, 1215, 28, 110, 6, STEEL2);
                const bw = 130 * (spin > 0.02 ? Math.cos(t * 40) : 1);
                poly([[540 - bw, 1245], [540, 1262], [540 + bw, 1245], [540, 1280]], '#EEF2F5');
                // powder
                if (g > 0) {
                  const path = () => {
                    c.moveTo(250, 1330);
                    for (let x = 250; x <= 830; x += 10)
                      c.lineTo(x, 1330 - g * 250 + (spin ? Math.cos((x - 540) * 0.011) * 70 * spin + Math.sin(x * 0.05 + t * 25) * 8 * spin : 0) + Math.abs(x - 540) * 0.08 * (1 - spin));
                    c.lineTo(830, 1330);
                  };
                  c.fillStyle = DRY;
                  c.beginPath();
                  path();
                  c.fill();
                  clip(path, () => {
                    c.translate(spin * Math.sin(t * 30) * 12, 0);
                    speck(300, 1060, 780, 1325, 480, 0);
                  });
                }
                // whole pieces: drop, then whirl and shrink
                for (let i = 0; i < 20; i++) {
                  const q = easeIn(seg(t, 0.1 + i * 0.045, 0.55 + i * 0.045));
                  const s = 1 - seg(g, rand(i) * 0.35, 0.45 + rand(i) * 0.45);
                  if (q <= 0 || s <= 0) continue;
                  const row = (i / 4) | 0, hx = 405 + (i % 4) * 90 + (row % 2) * 12, hy = 1265 - row * 62;
                  const a = t * 13 + i * 1.7, x = lerp(hx, 540 + Math.cos(a) * (90 + rand(i) * 110), spin),
                    y = lerp(hy, 1130 + Math.sin(a) * 60 - rand(i + 4) * 130, spin);
                  const r = rand(i + 9) * 1.2 - 0.6 + spin * t * 9;
                  if (i % 3 === 1) almond(x, lerp(560, y, q), 0.8 * s, r + 1);
                  else petit(x, lerp(560, y, q), 0.85 * s, r);
                }
                if (spin) for (let i = 0; i < 40; i++) {
                  const a = t * 15 + i * 2.4;
                  alpha(spin, () => ellipse(540 + Math.cos(a) * (60 + rand(i) * 170), 1120 - rand(i + 3) * 230 + Math.sin(a) * 25, 7, 5, i % 3 ? DRY : '#9C5A2B'));
                }
              },
            );
            c.strokeStyle = '#ffffffa8';
            c.lineWidth = 9;
            c.beginPath();
            jar();
            c.stroke();
            line([[315, 860], [350, 1200]], 14, '#ffffff66');
            alpha(seg(t, 1.3, 1.5), () => {
              const y = lerp(-170, 0, lid);
              rect(252, 772 + y, 576, 40, 14, '#FFD166');
              rect(470, 700 + y, 140, 76, [18, 18, 4, 4], '#E5B13F');
            });
            rect(310, 1318, 460, 164, [18, 18, 34, 34], '#F7EEDF');
            rect(310, 1318, 460, 18, 8, '#DDD0BC');
            ellipse(540, 1408, 44, 44, INK);
            at(540, 1408, lerp(-0.9, 0.9, spin), 1, () => rect(-5, -38, 10, 34, 5, '#FFD166'));
            c.restore();
          },
        },
        {
          title: 'کره رو قاطی کن',
          text: '{butter} کره‌ی آب‌شده، تا مثل ماسه‌ی خیس بشه',
          duration: 6,
          draw(t) {
            const p = seg(t, 0.6, 2.4), w = smooth(seg(t, 0.9, 4.6)), e = easeOut(seg(t, 2.7, 3.2)), a = t * 2.8;
            const y = lerp(1130, 1165, w);
            bowl(() => {
              if (e > 0) spatula(560 + Math.cos(a) * 170, lerp(860, 1370 + Math.sin(a) * 30, e), Math.cos(a) * 0.25);
              if (p > 0 && p < 1) stream(540, 765, y + 8, 22, '#FFC83D', t);
              crumbHeap(y, w, e * Math.sin(a) * 0.8, smooth(seg(t, 3, 5)));
              alpha(seg(t, 0.8, 1.4) * (1 - seg(t, 2.6, 3.6)), () => {
                ellipse(540, y + 16, 60 + p * 130, 16 + p * 8, '#FFC83D');
                for (let i = 0; i < 6; i++) line([[440 + i * 40, y + 20], [436 + i * 42, y + 20 + p * (50 + rand(i) * 90)]], 16, '#FFC83D');
              });
            });
            const o = seg(t, 2.4, 2.8);
            alpha(seg(t, 0.1, 0.4) * (1 - o), () => pourFrom(540, 755 - o * 40, lerp(-0.2, -0.72, smooth(seg(t, 0.2, 0.6))), -118, -60, saucepan));
          },
        },
        {
          title: 'کف قالب فشارش بده',
          text: 'با ته یه لیوان، صاف و سفت بشه',
          duration: 6,
          draw(t) {
            const drop = easeIn(seg(t, 0.1, 0.8));
            const P = [[320, 1.2], [760, 2.2], [540, 3.2]];
            const press = (x) => {
              let k = 0;
              for (const [px, s] of P) k = Math.max(k, smooth(seg(t, s + 0.3, s + 0.6)) * clamp((150 - Math.abs(x - px)) / 24 + 0.5));
              return k;
            };
            const all = smooth(seg(t, 4.3, 4.9));
            const h = (x) => lerp(loose(x) * (0.25 + 0.75 * drop), flat(x), Math.max(press(x), all));
            tin({ h: drop > 0 ? h : null });
            if (drop < 1) for (let i = 0; i < 120; i++) {
              const q = (rand(i) + drop * 1.6) % 1;
              alpha(1 - drop, () => ellipse(260 + rand(i + 50) * 560, lerp(620, 1350, q), 8, 6, i % 2 ? WET : '#D9994B'));
            }
            // glass
            let gx = 320, gy = 980, on = seg(t, 0.8, 1.1);
            for (const [px, s] of P) {
              if (t > s - 0.2) gx = lerp(gx, px, smooth(seg(t, s - 0.2, s + 0.2)));
            }
            let d = 0;
            for (const [, s] of P) d = Math.max(d, smooth(seg(t, s + 0.2, s + 0.5)) * (1 - smooth(seg(t, s + 0.62, s + 0.85))));
            if (t > 4.1) gx = 540 + Math.sin((t - 4.1) * 2.4) * 180;
            d = Math.max(d, smooth(seg(t, 4, 4.3)));
            const bottom = lerp(1240, FL - BASE, d);
            gy = bottom;
            alpha(on, () => {
              poly([[gx - 125, gy - 330], [gx + 125, gy - 330], [gx + 105, gy], [gx - 105, gy]], '#BFE4F548');
              poly([[gx - 107, gy - 34], [gx + 107, gy - 34], [gx + 105, gy], [gx - 105, gy]], '#E4F4FBc0');
              c.strokeStyle = '#ffffffc8';
              c.lineWidth = 8;
              c.beginPath();
              c.moveTo(gx - 125, gy - 330);
              c.lineTo(gx - 105, gy);
              c.lineTo(gx + 105, gy);
              c.lineTo(gx + 125, gy - 330);
              c.stroke();
              ellipse(gx, gy - 330, 125, 15, '#ffffff70');
              line([[gx - 90, gy - 290], [gx - 78, gy - 70]], 12, '#ffffff80');
            });
          },
        },
        {
          title: 'ماسکارپونه رو له کن',
          text: '{mascarpone} پنیر رو با پشت قاشق نرم کن',
          duration: 6,
          table: false,
          draw(t) {
            const m = smooth(seg(t, 1.4, 4.8)), a = t * 2.1 - 1.2;
            const e = easeOut(seg(t, 1, 1.4));
            const sx = BX + Math.cos(a) * 190, sy = BY + Math.sin(a) * 180;
            bowlTop(() => {
              if (m > 0) {
                blob(BX + 6, BY + 14, 120 + 220 * m, 2, '#DCCBA4');
                blob(BX, BY, 120 + 220 * m, 2, '#FFF6E2');
              }
              for (let i = 0; i < 9; i++) {
                const q = easeOut(seg(t, 0.1 + i * 0.08, 0.45 + i * 0.08));
                if (!q) continue;
                const b = i * 2.4, d = i ? 75 + i * 17 : 0, x = BX + Math.cos(b) * d, y = BY + Math.sin(b) * d, k = 1 - seg(m, i * 0.06, 0.5 + i * 0.06);
                if (k <= 0) continue;
                const r = (78 + rand(i) * 26) * lerp(1.6, 1, q);
                alpha(q * k, () => {
                  blob(x + 9, y + 14, r, i, '#CDBB92');
                  blob(x, y, r, i, '#FFF9EA');
                  arc(x, y, r * 0.55, r * 0.5, 3.4, 4.9, 9, '#fff');
                  arc(x, y, r * 0.6, r * 0.55, 0.3, 1.5, 7, '#EADBB6');
                });
              }
              // smear tracks left by the spoon
              alpha(m * e, () => {
                for (let i = 0; i < 4; i++) {
                  arc(BX, BY, 130 + i * 42, 122 + i * 40, a - 2.6 + i * 0.2, a - 0.15, 8, i % 2 ? '#EADBB6' : '#fff');
                }
                arc(BX, BY, 60, 55, a + 1, a + 4, 8, '#EADBB6');
              });
            });
            alpha(e, () =>
              at(sx, sy, 0.75 + Math.sin(a) * 0.15, 1, () => {
                rect(-6, -20, 40, 30, 10, '#00000018');
                rect(-15, -400, 30, 340, 15, STEEL);
                rect(-5, -390, 8, 300, 4, '#ffffff90');
                ellipse(8, 12, 66, 92, '#00000022');
                ellipse(0, 0, 64, 90, STEEL);
                ellipse(-4, -6, 48, 72, '#DEE6EC');
                ellipse(-18, -30, 12, 28, '#ffffffd0', 0.25);
              }),
            );
          },
        },
        {
          title: 'شیرعسل و عسل رو اضافه کن',
          text: '{condensed} شیرعسل و {honey} عسل، بعد هم بزن',
          duration: 6.5,
          draw(t) {
            const a = seg(t, 0.5, 2), b = seg(t, 2, 3.8), m = smooth(seg(t, 4.3, 6)), e = easeOut(seg(t, 4, 4.4)), k = t * 3.4, y = 1150;
            bowl(() => {
              if (e > 0) spatula(540 + Math.sin(k) * 190, lerp(860, 1380, e), Math.sin(k) * 0.28);
              liquid(y, mix('#FFF9EA', MC, m), t * (0.1 + 0.5 * e), 6, 0.55);
              alpha(1 - m, () => {
                if (a > 0) {
                  ellipse(390, y + 6, 40 + 100 * a, 12 + 16 * a, '#FFE3A0');
                  rect(330, y + 8, 46, 20 + 90 * a, 23, '#FFE3A0');
                  rect(410, y + 8, 36, 20 + 55 * a, 18, '#FFE3A0');
                }
                if (b > 0) {
                  ellipse(690, y + 6, 30 + 90 * b, 10 + 15 * b, HN);
                  rect(650, y + 8, 40, 15 + 70 * b, 20, HN);
                  rect(716, y + 8, 40, 15 + 110 * b, 20, HN);
                }
              });
              for (let i = 0; i < 5; i++)
                alpha(seg(t, 4.2, 4.6) * (1 - m) * 0.9, () =>
                  arc(300 + i * 120, 1250 + rand(i) * 90, 80, 24, k + i, k + i + 2.4, 16, i % 2 ? HN : '#FFE3A0'),
                );
            });
            // spoon of condensed milk
            alpha(seg(t, 0.1, 0.4) * (1 - seg(t, 2, 2.3)), () => {
              if (a > 0 && a < 1) stream(390, 800, y + 4, 24 * (1 - a * 0.5), '#FFE3A0', t * 0.4);
              pourFrom(390, 796, lerp(0, 0.32, seg(t, 0.3, 0.6)), 72, -8, () => {
                line([[-60, -6], [-270, -62]], 24, STEEL);
                c.fillStyle = STEEL;
                c.beginPath();
                c.ellipse(0, -8, 80, 52, 0, 0, PI);
                c.fill();
                ellipse(0, -8, 80, 17, STEEL2);
                ellipse(0, -9, 72, 14, '#FFEFC4');
              });
            });
            // honey dipper
            alpha(seg(t, 1.7, 2) * (1 - seg(t, 3.9, 4.2)), () => {
              const x = 690;
              if (b > 0 && b < 1) {
                stream(x, 840, y - 20, 17, HN, t * 0.3);
                for (let i = 0; i < 4; i++) ellipse(x + Math.sin(t * 9 + i * 1.6) * 20, y - 4 - i * 9, 38 - i * 7, 9, i % 2 ? '#F7BC4D' : HN);
              }
              at(x, 760, 0.5, 1, () => {
                rect(-12, -190, 24, 150, 12, '#B97B38');
                for (let i = 0; i < 6; i++) rect(-[34, 48, 56, 56, 48, 32][i], -50 + i * 20, [68, 96, 112, 112, 96, 64][i], 14, 7, '#C98B45');
                alpha(0.85, () => {
                  ellipse(0, 20, 46, 62, HN);
                  ellipse(-16, 0, 9, 26, '#FFD98A');
                });
              });
              ellipse(x - 2, 828, 20, 26, HN);
            });
          },
        },
        {
          title: 'خامه رو بزن تا فرم بگیره',
          text: '{cream} خامه‌ی قنادی رو جدا با همزن بزن',
          duration: 7,
          draw(t) {
            const w = smooth(seg(t, 1.3, 4.6)), up = smooth(seg(t, 5, 5.8)), on = 1 - seg(t, 4.8, 5), fl = seg(t, 0.1, 1);
            const x = 540 + Math.sin(t * 2.2) * 120 * (1 - seg(t, 4.4, 5));
            const y = lerp(1475, lerp(1360, 1225, w), easeOut(fl));
            bowl(
              () => {
                handMixer(x, lerp(lerp(1200, 1400, easeOut(seg(t, 0.7, 1.2))), lerp(1400, 1165, up), seg(t, 1.2, 1.3)), on > 0 ? t : 0, on > 0 ? 1 : 0, up);
                c.fillStyle = '#fff';
                c.beginPath();
                c.moveTo(100, 1500);
                for (let q = 100; q <= 980; q += 8) {
                  const wave = Math.sin(q * 0.02 + t * 8 * on) * lerp(9, 3, w) * (0.2 + on);
                  const peaks = Math.abs(Math.sin(q * 0.021 + 0.6)) * 26 * w;
                  const tip = (Math.exp(-Math.abs(q - x + 52) / 26) + Math.exp(-Math.abs(q - x - 52) / 26)) * 75 * up;
                  c.lineTo(q, y + wave - peaks - tip);
                }
                c.lineTo(980, 1500);
                c.fill();
                alpha(w, () => {
                  for (let i = 0; i < 3; i++) {
                    c.strokeStyle = '#DDE3EA';
                    c.lineWidth = 9;
                    c.beginPath();
                    for (let q = 170 + i * 50; q <= 910 - i * 50; q += 10) c.lineTo(q, y + 60 + i * 65 - Math.abs(Math.sin(q * 0.021 + 0.6 + i)) * 22);
                    c.stroke();
                  }
                });
                for (let i = 0; i < 10; i++)
                  alpha((1 - w) * on * fl, () => ellipse(x + (rand(i) - 0.5) * 420, y - 3 + Math.sin(t * 9 + i) * 4, 13, 9, '#E6EBF0'));
              },
            );
          },
        },
        {
          title: 'خامه رو با پنیر مخلوط کن',
          text: 'آروم از زیر به رو، تا یکدست بشه',
          duration: 6,
          table: false,
          draw(t) {
            const d = easeOut(seg(t, 0.1, 0.8)), m = smooth(seg(t, 1.4, 5)), e = easeOut(seg(t, 1, 1.4)), a = t * 2.3;
            bowlTop(() => {
              blob(BX + 6, BY + 14, 372, 2, '#D9BE84');
              blob(BX, BY, 372, 2, mix(MC, IV, m));
              clip(
                () => c.arc(BX, BY, 352, 0, 7),
                () => {
                  // whipped cream dropped in the middle
                  alpha(d * (1 - seg(m, 0, 0.3)), () => {
                    const s = lerp(1.5, 1, d);
                    for (let i = 0; i < 8; i++) {
                      const b = i * 0.785, x = BX + Math.cos(b) * 105 * s, y = BY + Math.sin(b) * 105 * s;
                      ellipse(x + 6, y + 10, 78 * s, 72 * s, '#DFCFA8');
                    }
                    for (let i = 0; i < 8; i++) {
                      const b = i * 0.785, x = BX + Math.cos(b) * 105 * s, y = BY + Math.sin(b) * 105 * s;
                      ellipse(x, y, 76 * s, 70 * s, '#fff');
                      arc(x, y, 42, 38, b, b + 2.4, 7, '#E3E8EE');
                    }
                    ellipse(BX, BY, 92 * s, 88 * s, '#fff');
                    arc(BX, BY, 40, 36, 1, 4, 7, '#E3E8EE');
                  });
                  // marbling: white arms wind up and thin out
                  alpha(seg(m, 0.02, 0.2) * (1 - seg(m, 0.72, 1) * 0.75), () => {
                    for (let k = 0; k < 4; k++) {
                      c.strokeStyle = '#fff';
                      c.lineWidth = lerp(95, 12, Math.sqrt(m));
                      c.lineCap = 'round';
                      c.beginPath();
                      for (let r = 20; r <= 335; r += 6) {
                        const b = (k * PI) / 2 + Math.min(t, 5) * 1.5 - r * lerp(0.004, 0.022, m);
                        c.lineTo(BX + Math.cos(b) * r, BY + Math.sin(b) * r);
                      }
                      c.stroke();
                    }
                  });
                },
              );
            });
            alpha(e, () =>
              at(BX + Math.cos(a) * 205, BY + Math.sin(a) * 195, 0.7 + Math.sin(a) * 0.2, 1, () => {
                rect(-15, -400, 30, 330, 15, '#C98A4B');
                rect(-52, -110, 116, 190, [26, 26, 50, 16], '#00000020');
                rect(-58, -120, 116, 190, [26, 26, 50, 16], '#E07A8B');
                rect(-42, -98, 13, 120, 6, '#ffffff60');
                ellipse(6, 52, 46, 24, '#FFFDF6');
              }),
            );
          },
        },
        {
          title: 'ژلاتین رو بن‌ماری کن',
          text: '{gelatin} ژلاتین تو {water} آب، تا شفاف بشه',
          duration: 7,
          draw(t) {
            const p = seg(t, 0.5, 2), m = smooth(seg(t, 2.6, 5.6)), e = easeOut(seg(t, 2, 2.5)), k = t * 3;
            // flames
            for (let i = 0; i < 9; i++) {
              const h = 46 + Math.sin(t * 11 + i * 2) * 9, x = 340 + i * 50;
              poly([[x - 17, 1470], [x, 1470 - h], [x + 17, 1470]], '#5FB4F0');
              poly([[x - 8, 1470], [x, 1470 - h * 0.55], [x + 8, 1470]], '#FFD166');
            }
            rect(290, 1462, 500, 24, 8, INK);
            // pot, cut open
            rect(210, 1120, 660, 300, [0, 0, 46, 46], '#ffffff1c');
            clip(
              () => c.roundRect(222, 1000, 636, 410, [0, 0, 38, 38]),
              () => {
                liquid(1262, '#5FA9CF', t, 5);
                for (let i = 0; i < 22; i++) {
                  const q = (t * 0.55 + rand(i)) % 1;
                  ellipse(250 + rand(i + 20) * 580, lerp(1400, 1272, q), 6 + rand(i + 2) * 8, 6 + rand(i + 2) * 8, '#CDEBF8a0');
                }
              },
            );
            c.strokeStyle = STEEL;
            c.lineWidth = 20;
            c.beginPath();
            c.moveTo(210, 1120);
            c.lineTo(210, 1374);
            c.quadraticCurveTo(210, 1420, 256, 1420);
            c.lineTo(824, 1420);
            c.quadraticCurveTo(870, 1420, 870, 1374);
            c.lineTo(870, 1120);
            c.stroke();
            rect(120, 1160, 84, 30, 15, INK);
            rect(876, 1160, 84, 30, 15, INK);
            // steam slips out at the sides
            alpha(0.55, () => {
              for (const x of [170, 910]) {
                const q = [];
                for (let y = 0; y < 170; y += 8) q.push([x + Math.sin(y * 0.04 + t * 4) * 14, 1090 - y]);
                line(q, 12, '#fff');
              }
            });
            // bowl over the water
            const bw = () => {
              c.moveTo(185, 1085);
              c.bezierCurveTo(200, 1310, 380, 1345, 540, 1345);
              c.bezierCurveTo(700, 1345, 880, 1310, 895, 1085);
            };
            c.fillStyle = '#E8F1F6';
            c.beginPath();
            bw();
            c.fill();
            clip(bw, () => {
              if (e > 0) at(560 + Math.sin(k) * 120, lerp(1000, 1310, e), 0.35 + Math.sin(k) * 0.12, 1, () => {
                rect(-13, -460, 26, 420, 13, STEEL2);
                ellipse(0, -20, 44, 58, STEEL2);
              });
              alpha(0.86, () => liquid(1165, mix('#D9CDB0', '#FFC95C', m), t, 5));
              alpha(1 - m, () => {
                for (let i = 0; i < 90; i++) {
                  const s = 0.5 + rand(i) * 1.4;
                  if (t < s + 0.5) continue;
                  ellipse(255 + rand(i + 9) * 570 + e * Math.sin(k + i) * 24, 1180 + rand(i + 60) * 130, 7, 6, '#FFF8E7');
                }
              });
              alpha(m, () => {
                arc(540, 1172, 250, 9, 3.3, 5.6, 6, '#FFF3CF');
                line([[330, 1215], [380, 1275]], 10, '#FFF3CFb0');
              });
            });
            // upper part of the spoon, outside the bowl
            if (e > 0) clip(
              () => c.rect(0, 500, 1080, 585),
              () => at(560 + Math.sin(k) * 120, lerp(1000, 1310, e), 0.35 + Math.sin(k) * 0.12, 1, () => rect(-13, -460, 26, 420, 13, STEEL2)),
            );
            c.strokeStyle = '#ffffffd0';
            c.lineWidth = 10;
            c.beginPath();
            bw();
            c.stroke();
            line([[172, 1085], [908, 1085]], 15, '#fff');
            // sachet
            alpha(seg(t, 0.1, 0.4) * (1 - seg(t, 2, 2.3)), () => {
              if (p > 0 && p < 1) for (let i = 0; i < 70; i++) {
                const q = (t * 2 + rand(i)) % 1;
                ellipse(500 + (rand(i + 7) - 0.5) * (40 + q * 130), lerp(850, 1160, q), 6, 5, '#FFF3D0');
              }
              at(560 + Math.sin(t * 20) * 5, 765, -2.35, 1, () => {
                rect(-70, -100, 140, 190, 8, '#FFF8E7');
                rect(-70, 60, 140, 30, 6, '#9CC5B0');
                rect(-44, -50, 88, 70, 14, '#FFD98A');
              });
            });
          },
        },
        {
          title: 'ژلاتین رو اضافه کن',
          text: 'باریک بریز و هم‌زمان با لیسک آروم مخلوط کن',
          duration: 6,
          draw(t) {
            const p = seg(t, 0.7, 3.8), m = smooth(seg(t, 3.6, 5.6)), y = 1120;
            const k = t * 2.6, x = 460 + Math.cos(k) * 110;
            bowl(() => {
              spatula(x, lerp(900, 1235 + Math.sin(k) * 35, easeOut(seg(t, 0, 0.5))), Math.cos(k) * 0.14 - 0.06);
              if (p > 0 && p < 1) stream(770, 792, y + 6, 12, '#FFC95C', t);
              liquid(y, IV, t * 0.5, 7, 0.35);
              for (let i = 0; i < 6; i++)
                alpha(seg(t, 1, 1.8) * (1 - m), () =>
                  arc(520, 1265, 90 + i * 45, 22 + i * 15, k + i * 0.9, k + i * 0.9 + 1.5, 11, '#FFCF6E'),
                );
              alpha(m, () => {
                for (let i = 0; i < 3; i++) arc(520, 1240 + i * 20, 130 + i * 70, 20 + i * 16, k + i, k + i + 2.4, 8, '#EEDDB2');
              });
            });
            const o = seg(t, 3.8, 4.2);
            alpha(seg(t, 0.1, 0.4) * (1 - o), () =>
              pourFrom(770, 786 - o * 40, lerp(-0.1, -0.6, smooth(seg(t, 0.3, 0.7))), -120, 0, () => {
                c.fillStyle = '#FFC95C';
                c.beginPath();
                c.ellipse(0, 0, 112, 92, 0, 0, PI);
                c.fill();
                c.strokeStyle = '#ffffffd0';
                c.lineWidth = 9;
                c.fillStyle = '#E8F1F650';
                c.beginPath();
                c.ellipse(0, 0, 120, 104, 0, 0, PI);
                c.fill();
                c.stroke();
                line([[-124, 0], [124, 0]], 12, '#fff');
              }),
            );
          },
        },
        {
          title: 'بریز توی قالب',
          text: 'روی لایه‌ی بیسکویتی، بعد سطحش رو صاف کن',
          duration: 6.5,
          draw(t) {
            const p = seg(t, 0.6, 3.6), s = smooth(seg(t, 4, 5.6)), top = FL - BASE - p * FILL;
            const puddle = p > 0 && p < 1;
            if (puddle) {
              c.save();
              stream(540, 800, top, 64, IV, t * 0.4);
              c.restore();
            }
            tin({ h: flat, fill: p, wave: seg(t, 0.6, 1) * (1 - s), t: Math.min(t, 5.6), mound: seg(p, 0, 0.15) * (1 - s) });
            const o = seg(t, 3.6, 4);
            alpha(seg(t, 0.1, 0.4) * (1 - o), () =>
              pourFrom(516, 800 - o * 40, lerp(-0.1, -0.66, smooth(seg(t, 0.2, 0.6))), -160, 0, () => {
                c.fillStyle = '#7FB0D6';
                c.beginPath();
                c.ellipse(0, 0, 165, 145, 0, 0, PI);
                c.fill();
                rect(-172, -12, 344, 24, 12, '#A9CCE6');
                line([[-60, 104], [40, 112]], 10, '#ffffff50');
                // what is left in the bowl runs to the lip
                rect(-172, -16, lerp(230, 90, p), 20, 10, IV);
              }),
            );
            const k = seg(t, 4, 5.6);
            alpha(seg(t, 3.9, 4.2) * (1 - seg(t, 5.7, 6.1)), () => {
              const x = lerp(330, 750, smooth(k)), y = FL - BASE - FILL - 4;
              line([[x - 110, y - 4], [x + 100, y - 4]], 14, STEEL);
              line([[x + 100, y - 4], [x + 130, y - 60], [x + 180, y - 78]], 14, STEEL);
              line([[x + 180, y - 78], [x + 270, y - 120]], 32, '#C98A4B');
            });
          },
        },
        {
          title: 'بذار توی یخچال',
          text: 'تا خودش رو بگیره و با تکون نلرزه',
          duration: 7,
          bg: '#2F3566',
          draw(t) {
            fridge(smooth(seg(t, 1.7, 2.5)), () =>
              at(370, 1258 + lerp(-50, 0, easeOut(seg(t, 0.1, 0.6))), 0, 0.5, () => {
                c.translate(-540, -1484);
                tin({ h: flat, fill: 1 });
              }),
            );
            // wobble test: soft at first, still when set
            const q = smooth(seg(t, 2.6, 5.4)), sh = Math.sin(t * 9) * (1 - q), k = seg(t, 2.1, 2.5);
            alpha(k, () => {
              ellipse(840, 1120, 190, 190, '#FFD166');
              ellipse(840, 1120, 174, 174, '#46508C');
              const X = (u, v) => 840 + u + sh * 30 * v * v;
              ellipse(840, 1212, 130, 17, '#F3EDE2');
              c.fillStyle = IV;
              c.beginPath();
              c.moveTo(740, 1180);
              for (let v = 0; v <= 1.001; v += 0.1) c.lineTo(X(-100, v), 1180 - v * 120);
              for (let u = -100; u <= 100; u += 10) c.lineTo(X(u, 1), 1060 + Math.sin(u * 0.05 + t * 12) * 8 * (1 - q));
              for (let v = 1; v >= -0.001; v -= 0.1) c.lineTo(X(100, v), 1180 - v * 120);
              c.fill();
              rect(740, 1176, 200, 34, 4, WET);
              clip(() => c.rect(740, 1176, 200, 34), () => speck(740, 1176, 940, 1210, 50, 1));
              alpha((1 - q) * 0.9, () => {
                arc(840, 1120, 142, 90, 2.8, 3.5, 7, '#ffffffa0');
                arc(840, 1120, 142, 90, -0.35, 0.35, 7, '#ffffffa0');
              });
              const g = easeOut(seg(t, 5.5, 6));
              if (g > 0) at(965, 980, 0, g, () => {
                ellipse(0, 0, 56, 56, '#5FAE62');
                line([[-25, 2], [-6, 21], [27, -18]], 13, '#fff');
              });
            });
          },
        },
      ],
    };
  },
};

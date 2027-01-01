// Tiramisu. Recipe data on top, this recipe's own drawings below.
import { COLORS } from '../engine/kit.js';
const { cream: CR, ink: ES, yolk: YO, coffee: CF, chocolate: CH } = COLORS;
export default {
  title: 'تیرامیسو',
  tagline: 'بدون فر، با ماسکارپونه و قهوه',
  tags: ['دسر', 'ایتالیایی', 'بدون فر'],
  added: '2027-01-01',
  waitText: '۳ ساعت یخچال',
  palette: { cover: '#4A1F14', bg: '#0E5650', list: '#123F5A', text: '#FFF1D6', accent: '#FFB22E', onAccent: '#2C1510' },
  servings: { base: 6, step: 3, min: 3, max: 24 },
  ingredients: [
    { id: 'egg', name: 'تخم‌مرغ', amount: 4, unit: 'عدد' },
    { id: 'sugar', name: 'شکر', amount: 100, unit: 'گرم' },
    { id: 'coffee', name: 'قهوه', amount: 180, unit: 'میلی‌لیتر' },
    { id: 'mascarpone', name: 'پنیر ماسکارپونه', amount: 400, unit: 'گرم' },
    { id: 'chocolate', name: 'شکلات تلخ رنده‌شده', amount: 200, unit: 'گرم' },
    { id: 'ladyfinger', name: 'بیسکویت لیدی‌فینگر', amount: 200, unit: 'گرم' },
    { id: 'cocoa', name: 'پودر کاکائو', note: 'به دلخواه' },
  ],
  warning: 'تخم‌مرغ توی این دسر خام می‌مونه؛ تازه یا پاستوریزه بگیر.',
  done: { title: 'نوش جان!', text: 'سرد سرو کن' },
  art(kit) {
    const {
      c,
      clamp,
      seg,
      easeOut,
      easeIn,
      smooth,
      lerp,
      back,
      mix,
      rand,
      ellipse,
      rect,
      at,
      alpha,
      line,
      poly,
      bowl,
      liquid,
      whisk,
      spatula,
      egg,
      eggHalf,
      ladyfinger,
      coffeePot,
      stream,
      curl,
      sprinkle,
      sieve,
      mug,
      steam,
      measuringCup,
      fridge,
      clock,
    } = kit;
    const X0 = 140,
      X1 = 940,
      Y = { b1: 1375, c1: 1280, h1: 1256, b2: 1161, c2: 1066, h2: 1042, k: 1024 };
    function dish(s) {
      ellipse(540, 1492, 440, 20, '#0003');
      rect(X0 - 16, 985, X1 - X0 + 32, 500, 26, '#ffffff18');
      const biscuits = (y, inn, so, sd) => {
        for (let i = 0; i < 4; i++) {
          const q = seg(inn, i * 0.2, i * 0.2 + 0.4);
          if (q <= 0) continue;
          const x = X1 - 195 - i * 201;
          const k = so * 4.4 - i;
          ladyfinger(x, lerp(560, y, easeIn(q)), 195, 95, clamp(k), i * 20 + sd);
        }
      };
      const cream = (y, p) => {
        if (p <= 0) return;
        const x = lerp(X1, X0, p);
        c.save();
        c.beginPath();
        c.rect(x - 40, y - 20, X1 - x + 40, 150);
        c.clip();
        c.fillStyle = '#FFF1D6';
        c.beginPath();
        c.moveTo(X1, y + 97);
        for (let q = X1; q >= x; q -= 10) c.lineTo(q, y + 2 + Math.sin(q * 0.025) * 5);
        c.quadraticCurveTo(x - 32, y + 50, x, y + 97);
        c.fill();
        for (let i = 0; i < 9; i++) ellipse(X0 + 50 + i * 88, y + 40 + rand(i + y) * 35, 26, 5, '#E8D2A8');
        c.restore();
      };
      const choc = (y, p, sd) => {
        for (let i = 0; i < 130; i++) {
          const a = rand(i + sd) * 0.75,
            q = seg(p, a, a + 0.25);
          if (q <= 0) continue;
          const x = X0 + 18 + rand(i * 3 + sd) * (X1 - X0 - 36);
          curl(x, lerp(700, y + 4 + rand(i * 7 + sd) * 17, easeIn(q)), 0.75, rand(i) * 6, i % 3 ? CH : '#5B2D1A');
        }
      };
      c.save();
      c.beginPath();
      c.rect(X0 - 9, 0, X1 - X0 + 18, 1477);
      c.clip();
      biscuits(Y.b1, s.b1 || 0, s.s1 || 0, 1);
      cream(Y.c1, s.c1 || 0);
      choc(Y.h1, s.h1 || 0, 11);
      biscuits(Y.b2, s.b2 || 0, s.s2 || 0, 99);
      cream(Y.c2, s.c2 || 0);
      choc(Y.h2, s.h2 || 0, 77);
      c.restore();
      if (s.k > 0) {
        c.save();
        c.beginPath();
        c.rect(X0, 900, X1 - X0, 200);
        c.clip();
        alpha(s.k * 1.5, () => {
          c.fillStyle = '#6B3318';
          c.beginPath();
          c.moveTo(X0, 1054);
          for (let x = X0; x <= X1; x += 10) c.lineTo(x, 1052 - s.k * 24 + Math.sin(x * 0.05) * 3);
          c.lineTo(X1, 1054);
          c.fill();
        });
        c.restore();
      }
      c.strokeStyle = '#ffffffb0';
      c.lineWidth = 10;
      c.beginPath();
      c.moveTo(X0 - 12, 975);
      c.lineTo(X0 - 12, 1455);
      c.quadraticCurveTo(X0 - 12, 1480, X0 + 14, 1480);
      c.lineTo(X1 - 14, 1480);
      c.quadraticCurveTo(X1 + 12, 1480, X1 + 12, 1455);
      c.lineTo(X1 + 12, 975);
      c.stroke();
      line(
        [
          [X0 - 40, 975],
          [X0 - 12, 975],
        ],
        14,
        '#ffffffd0',
      );
      line(
        [
          [X1 + 12, 975],
          [X1 + 40, 975],
        ],
        14,
        '#ffffffd0',
      );
      line(
        [
          [X0 + 12, 1030],
          [X0 + 12, 1300],
        ],
        9,
        '#ffffff60',
      );
    }
    function pourCoffee(t, a, b, y) {
      const p = seg(t, a, b);
      const e = seg(t, a - 0.5, a),
        o = seg(t, b, b + 0.4);
      if (e <= 0 || o >= 1) return;
      const x = lerp(X1 - 40, X0 + 40, p);
      alpha(e * (1 - o), () => {
        if (p > 0 && p < 1) stream(x, 752, y + 6, 13, CF, t);
        coffeePot(x + 185, lerp(690, 757, easeOut(e)) - o * 30, -0.45);
      });
    }
    function spreadCream(t, a, b, y) {
      const p = seg(t, a, b);
      if (p <= 0 || p >= 1) return;
      alpha(Math.min(p, 1 - p) * 12, () => at(lerp(X1, X0, smooth(p)) - 10, y + 30, 0, 0.78, () => spatula(0, 0, 0.5)));
    }
    function slice(cx, by, s, k = 1) {
      at(cx, by, 0, s, () => {
        ellipse(50, 14, 420, 62, '#0003');
        ellipse(50, 0, 410, 58, '#F4F0E8');
        ellipse(50, -8, 330, 40, '#DAD5CB');
        const w = 440,
          x = -250,
          dx = 150,
          dy = -75,
          ly = [
            ['b', 78],
            ['c', 74],
            ['h', 16],
            ['b', 78],
            ['c', 74],
            ['h', 16],
            ['k', 14],
          ];
        let y = -14;
        const col = { b: '#9A5A2C', c: '#FFF1D6', h: CH, k: '#6B3318' },
          sd = { b: '#73401D', c: '#E3CDA4', h: '#26100A', k: '#4E2310' };
        for (const [n, h] of ly) {
          const a = y - h;
          poly(
            [
              [x + w, y],
              [x + w + dx, y + dy],
              [x + w + dx, a + dy],
              [x + w, a],
            ],
            sd[n],
          );
          c.fillStyle = col[n];
          c.fillRect(x, a, w, h + 1);
          if (n == 'b')
            for (let i = 0; i < 3; i++) {
              rect(x + 5 + i * 146, a + 5, 140, h - 10, 32, '#C98B4C');
              rect(x + 5 + i * 146, a + 5, 140, 24, 16, '#8A4B22');
            }
          if (n == 'c') for (let i = 0; i < 4; i++) ellipse(x + 50 + i * 110, a + 28 + rand(i + y) * 24, 24, 4, '#EAD5AC');
          y = a;
        }
        poly(
          [
            [x, y],
            [x + w, y],
            [x + w + dx, y + dy],
            [x + dx, y + dy],
          ],
          mix('#FFF1D6', '#7A3D1E', k),
        );
        for (let i = 0; i < 70 * k; i++) {
          const u = rand(i),
            v = rand(i + 200);
          ellipse(x + u * w + v * dx, y + v * dy, 5, 3, i % 2 ? '#5A2A13' : '#935028');
        }
        at(x + w * 0.62 + 40, y - 52, 0, 1, () => {
          for (const r of [-0.9, 0.1, 0.9])
            at(0, 20, r, 1, () => {
              c.fillStyle = '#4FA36B';
              c.beginPath();
              c.moveTo(0, 0);
              c.quadraticCurveTo(-34, -45, 0, -92);
              c.quadraticCurveTo(34, -45, 0, 0);
              c.fill();
              line(
                [
                  [0, -8],
                  [0, -72],
                ],
                4,
                '#2F7A4B',
              );
            });
        });
      });
    }

    const whiskTilt = (t, f = 9) => Math.sin(t * f) * 0.22,
      whiskX = (t, f = 9) => 540 + Math.sin(t * f + 0.6) * 130;
    const full = { b1: 1, s1: 1, c1: 1, h1: 1 };
    const iconList = [
      () => {
        egg(-24, 4, 0.75);
        egg(28, 10, 0.75);
      },
      () => {
        poly(
          [
            [-45, -10],
            [0, -32],
            [45, -10],
            [0, 12],
          ],
          '#fff',
        );
        poly(
          [
            [-45, -10],
            [0, 12],
            [0, 52],
            [-45, 28],
          ],
          '#E6E6E6',
        );
        poly(
          [
            [45, -10],
            [0, 12],
            [0, 52],
            [45, 28],
          ],
          '#CFCFCF',
        );
      },
      () => {
        c.strokeStyle = '#fff';
        c.lineWidth = 10;
        c.beginPath();
        c.arc(40, 0, 20, -1.5, 1.6);
        c.stroke();
        rect(-48, -32, 90, 76, [6, 6, 34, 34], '#fff');
        ellipse(-3, -30, 42, 11, CF);
      },
      () => {
        rect(-50, -12, 100, 58, [6, 6, 20, 20], '#6FB0C9');
        for (const [a, b, r] of [
          [-24, -14, 26],
          [22, -14, 28],
          [0, -30, 26],
        ])
          ellipse(a, b, r, r * 0.85, CR);
      },
      () => {
        for (let i = 0; i < 6; i++) rect(-48 + (i % 3) * 33, -34 + ((i / 3) | 0) * 36, 30, 33, 5, i % 2 ? CH : '#5B2D1A');
      },
      () => {
        at(0, 0, -0.5, 1, () => {
          ladyfinger(-56, -34, 112, 30, 0, 3);
          ladyfinger(-56, 4, 112, 30, 0, 8);
        });
      },
      () => {
        poly(
          [
            [-44, 42],
            [44, 42],
            [22, -6],
            [0, -28],
            [-22, -6],
          ],
          '#8B4A25',
        );
        for (let i = 0; i < 9; i++) ellipse(-28 + rand(i) * 56, 18 + rand(i + 3) * 20, 4, 3, '#B8764C');
      },
    ];
    return {
      icons: Object.fromEntries(
        ['egg', 'sugar', 'coffee', 'mascarpone', 'chocolate', 'ladyfinger', 'cocoa'].map((id, i) => [id, iconList[i]]),
      ),
      cover(t) {
        at(510, 1480, 0, lerp(0.9, 1.12, easeOut(seg(t, 0, 0.8))), () => slice(0, 0, 1, seg(t, 0.5, 2.6)));
        sprinkle(t, 0.1, 2.2, 620, 1010, 330, 800, 120);
      },
      done(t) {
        at(510, 1480, 0, lerp(0.85, 1.12, back(seg(t, 0, 0.7))), () => slice(0, 0, 1));
      },
      steps: [
        {
          title: 'قهوه رو آماده کن',
          text: '{coffee} درست کن و بذار کاملاً سرد بشه',
          duration: 5,
          draw(t) {
            const p = seg(t, 0.7, 2.5);
            mug(p);
            const e = easeOut(seg(t, 0.1, 0.7)),
              o = seg(t, 2.5, 3);
            alpha(e * (1 - o), () => {
              if (p > 0 && p < 1) stream(548, 722, 1045, 18, CF, t);
              coffeePot(733 + (1 - e) * 200, 720 - o * 80, -0.45);
            });
            alpha(seg(t, 2.6, 3.1) * (1 - seg(t, 4.5, 6.5)) * 0.7, () => steam(t));
          },
        },
        {
          title: 'سفیده‌ها رو بزن تا پف کنه',
          text: 'سفیده‌ی {egg} تخم‌مرغ رو جدا کن، بزن و بذار کنار',
          duration: 6,
          draw(t) {
            const p = seg(t, 0.5, 1.8),
              w = smooth(seg(t, 2.2, 4.8)),
              e = seg(t, 1.9, 2.3);
            bowl(() => {
              if (e > 0) whisk(whiskX(t, 13), lerp(900, 1420, easeOut(e)), whiskTilt(t, 13));
              if (p > 0) {
                alpha(lerp(0.55, 1, w), () =>
                  liquid(lerp(1475, lerp(1390, 1090, w), p), mix('#EAF0DD', '#FFFFFF', w), t, lerp(5, 10, w), w),
                );
              }
              if (w > 0.3)
                for (let i = 0; i < 7; i++)
                  alpha((w - 0.3) * 0.9, () => {
                    c.strokeStyle = '#DCE6E6';
                    c.lineWidth = 8;
                    c.beginPath();
                    c.arc(260 + i * 95, 1200 + rand(i) * 170, 26, 0, 3);
                    c.stroke();
                  });
            });
            const o = seg(t, 1.8, 2.1),
              op = smooth(seg(t, 0.2, 0.6));
            alpha(1 - o, () => {
              if (p > 0 && p < 1) stream(540, 800, 1440, 34, '#F4F7E6c0', t);
              if (op < 0.05) egg(540, 750, 1.7);
              else {
                at(540 + 120 * op, 750, 0, 1, () => {
                  ellipse(0, 2, 56, 46, YO);
                });
                eggHalf(540 + 120 * op, 760, -0.25 * op);
                eggHalf(540 - 120 * op, 740, 0.9 * op);
              }
            });
          },
        },
        {
          title: 'زرده و شکر رو بزن',
          text: '{egg} زرده با {sugar} شکر، تا کرم‌رنگ و فومی بشه',
          duration: 6,
          draw(t) {
            const w = smooth(seg(t, 2.7, 4.9)),
              e = seg(t, 2.3, 2.7);
            bowl(() => {
              for (let i = 0; i < 4; i++) {
                const q = seg(t, 0.15 + i * 0.25, 0.6 + i * 0.25);
                if (q > 0) {
                  const x = 390 + i * 100,
                    y = lerp(640, 1415, easeIn(q));
                  ellipse(x, y, 58, q < 1 ? 52 : 44, YO);
                  ellipse(x - 16, y - 16, 13, 9, '#ffffff90');
                }
              }
              const s = seg(t, 1.4, 2.3);
              if (s > 0) {
                c.fillStyle = '#fff';
                c.beginPath();
                c.moveTo(540 - 230 * s, 1475);
                c.quadraticCurveTo(540, 1475 - 190 * s, 540 + 230 * s, 1475);
                c.fill();
              }
              if (e > 0) whisk(whiskX(t, 13), lerp(900, 1420, easeOut(e)), whiskTilt(t, 13));
              if (t > 2.5)
                alpha(seg(t, 2.5, 3), () =>
                  liquid(lerp(1370, 1190, w), mix('#FFB22E', '#FFE7A3', w), t, 9, w * 0.5, mix('#FFC24E', '#FFEFBE', w)),
                );
            });
            const a = seg(t, 1.1, 1.4) * (1 - seg(t, 2.3, 2.6));
            alpha(a, () => {
              for (let i = 0; i < 60; i++) {
                const q = (t * 2.2 + rand(i)) % 1;
                if (t > 1.4 && t < 2.35) ellipse(540 + (rand(i + 7) - 0.5) * 50, lerp(790, 1390, q), 5, 5, '#fff');
              }
              measuringCup(620, 730);
            });
          },
        },
        {
          title: 'ماسکارپونه رو کم‌کم اضافه کن',
          text: '{mascarpone}؛ آروم بزن تا یکدست بشه',
          duration: 6,
          draw(t) {
            let g = 0;
            for (let i = 0; i < 4; i++) g += seg(t, 0.9 + i * 0.8, 1.5 + i * 0.8) / 4;
            bowl(() => {
              whisk(700 + Math.sin(t * 8) * 70, 1420, 0.16 + Math.sin(t * 8) * 0.12);
              for (let i = 0; i < 4; i++) {
                const q = seg(t, 0.3 + i * 0.8, 0.95 + i * 0.8);
                if (q > 0 && q < 1) {
                  const y = lerp(620, 1230, easeIn(q)),
                    x = 400 + (i % 2) * 60;
                  ellipse(x, y, 82, 60, CR);
                  ellipse(x + 30, y - 34, 50, 40, '#FFF9EA');
                  ellipse(x - 36, y - 22, 42, 34, '#FFF9EA');
                }
              }
              liquid(lerp(1190, 1100, g), mix('#FFE7A3', '#FFF1D0', g), t, 8, 0.35);
              for (let i = 0; i < 5; i++)
                alpha((1 - seg(t, 4.2, 5.2)) * g, () =>
                  ellipse(
                    300 + i * 120 + Math.sin(t * 3 + i) * 30,
                    1230 + rand(i) * 140,
                    46,
                    13,
                    '#FFFBF0',
                    Math.sin(t * 2 + i) * 0.4,
                  ),
                );
            });
          },
        },
        {
          title: 'سفیده رو آروم قاطی کن',
          text: 'با کفگیر هم بزن، نه همزن؛ پفش نخوابه',
          duration: 5.5,
          draw(t) {
            const q = easeIn(seg(t, 0.2, 1)),
              m = smooth(seg(t, 1.5, 4.6)),
              e = seg(t, 1.1, 1.5),
              a = t * 2.6;
            bowl(() => {
              if (e > 0) spatula(540 + Math.cos(a) * 170, lerp(900, 1370 + Math.sin(a) * 45, easeOut(e)), Math.cos(a) * 0.28);
              const ly = lerp(1100, 1020, seg(t, 0.9, 1.3));
              if (q < 1)
                for (const [x, y, r] of [
                  [0, 0, 120],
                  [-120, 30, 85],
                  [120, 30, 90],
                  [50, -60, 80],
                  [-60, -50, 75],
                ])
                  ellipse(540 + x, lerp(600, 1060, q) + y, r, r * 0.75, '#fff');
              liquid(ly, '#FFF1D0', t * 0.5, 7, 0.5, mix('#FFFFFF', '#FFF4DA', t > 0.9 ? m : 0));
              if (t > 0.9)
                for (let i = 0; i < 8; i++)
                  alpha((1 - m) * 0.95, () => {
                    c.strokeStyle = '#fff';
                    c.lineWidth = lerp(46, 12, m);
                    c.lineCap = 'round';
                    c.beginPath();
                    c.ellipse(540, 1235, 70 + i * 36, 40 + i * 18, 0, a + i * 0.8, a + i * 0.8 + 1.6);
                    c.stroke();
                  });
            });
          },
        },
        {
          title: 'بیسکویت‌ها رو بچین',
          text: 'یه لایه کف ظرف، بعد با قهوه خیسشون کن',
          duration: 6,
          draw(t) {
            dish({ b1: seg(t, 0.2, 1.7), s1: seg(t, 2.4, 4.7) });
            pourCoffee(t, 2.4, 4.6, Y.b1);
          },
        },
        {
          title: 'کرم و شکلات',
          text: 'یه لایه کرم، روش نصف شکلات رنده‌شده',
          duration: 6,
          continues: true,
          draw(t) {
            spreadCream(t, 0.3, 2.3, Y.c1);
            dish({ b1: 1, s1: 1, c1: smooth(seg(t, 0.3, 2.3)), h1: seg(t, 2.6, 4.8) });
          },
        },
        {
          title: 'یه دور دیگه تکرار کن',
          text: 'بیسکویت، قهوه، کرم و بقیه‌ی شکلات',
          duration: 8.5,
          continues: true,
          draw(t) {
            spreadCream(t, 4, 5.5, Y.c2);
            dish({ ...full, b2: seg(t, 0.2, 1.5), s2: seg(t, 2.1, 3.7), c2: smooth(seg(t, 4, 5.5)), h2: seg(t, 5.7, 7.4) });
            pourCoffee(t, 2.1, 3.6, Y.b2);
          },
        },
        {
          title: 'پودر کاکائو بپاش',
          text: 'کل سطحش رو یکدست بپوشون',
          duration: 5,
          continues: true,
          draw(t) {
            const x = 540 + Math.cos(t * 2.2) * 230;
            sprinkle(t, 0.5, 3, 800, 1030, 160, 920, 220);
            dish({ ...full, b2: 1, s2: 1, c2: 1, h2: 1, k: smooth(seg(t, 0.9, 3.4)) });
            alpha(seg(t, 0.1, 0.5) * (1 - seg(t, 3.5, 3.9)), () => sieve(x - 60, 730 + Math.sin(t * 22) * 5));
          },
        },
        {
          title: 'بذار توی یخچال',
          text: 'حداقل ۳ ساعت؛ یه شب کامل بمونه بهتره',
          duration: 7,
          bg: '#123F5A',
          timer: 180,
          draw(t) {
            fridge(smooth(seg(t, 0.9, 1.7)), () =>
              at(370, 1258 + lerp(-60, 0, easeOut(seg(t, 0.1, 0.7))), 0, 0.47, () => {
                c.translate(-540, -1485);
                dish({ ...full, b2: 1, s2: 1, c2: 1, h2: 1, k: 1 });
              }),
            );
            clock(835, 1110, smooth(seg(t, 1.8, 4.8)) * 3);
          },
        },
      ],
    };
  },
};

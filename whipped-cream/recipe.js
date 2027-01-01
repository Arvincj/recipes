// Sweetened whipped cream. Recipe data on top, this recipe's own drawings below.
import { COLORS } from '../engine/kit.js';
const INK = COLORS.ink;
const W = '#FFFFFF', SH = '#DCD5EA', LIQ = '#FFF8EA', PINK = '#F2789F', PINKD = '#C94F78', STEEL = '#C3CCD6', BLUE = '#8FD0E8', VAN = '#FFE3A0';
export default {
  title: 'خامه‌ی قنادی شیرین',
  tagline: 'فرم‌گرفته و پایدار، با پودر قند و وانیل',
  tags: ['پایه', 'شیرینی', 'بدون فر'],
  added: '2027-01-01',
  palette: { cover: '#A32C5B', bg: '#3F4AA0', list: '#7A2450', text: '#FFF7FA', accent: '#FFC2D4', onAccent: '#3A1026' },
  servings: { base: 500, step: 250, min: 250, max: 1500, unit: 'گرم' },
  ingredients: [
    { id: 'cream', name: 'خامه‌ی مایع ۳۰٪ (Schlagsahne)', amount: 500, unit: 'گرم' },
    { id: 'sugar', name: 'پودر قند', amount: 60, unit: 'گرم' },
    { id: 'vanilla', name: 'وانیل شکری', amount: 4, unit: 'گرم' },
    { id: 'stabilizer', name: 'تثبیت‌کننده (Sahnesteif)', amount: 2, unit: 'بسته' },
  ],
  done: { title: 'خامه‌ت آماده‌ست!', text: 'برای لای کیک، روی کیک یا قیف' },
  art(kit) {
    const { c, seg, easeOut, easeIn, smooth, lerp, mix, rand, ellipse, rect, at, alpha, line, poly, bowl, liquid, stream, label } = kit;
    const PI = Math.PI, BX = 540, BY = 1100;
    const clip = (path, fn) => {
      c.save();
      c.beginPath();
      path();
      c.clip();
      fn();
      c.restore();
    };
    const ring = (x, y, r, w, s, a = 0, b = 7, sy = 1) => {
      c.strokeStyle = s;
      c.lineWidth = w;
      c.lineCap = 'round';
      c.beginPath();
      c.ellipse(x, y, r, r * sy, 0, a, b);
      c.stroke();
    };

    // ---- tools
    // Balloon beater seen from the side, tip at 0,0; spin turns the wires
    function beater(x, y, spin = 0, s = 1, shaft = 130) {
      at(x, y, 0, s, () => {
        rect(-8, -200 - shaft, 16, shaft, 6, STEEL);
        for (const k of [1, 0]) {
          const w = lerp(18, 64, Math.abs(Math.sin(spin + (k * PI) / 2 + 0.35)));
          c.strokeStyle = k ? STEEL : '#F1F5F8';
          c.lineWidth = 9;
          for (const d of [-w, w]) {
            c.beginPath();
            c.moveTo(0, -215);
            c.bezierCurveTo(d * 1.3, -190, d * 1.3, -10, 0, 0);
            c.stroke();
          }
        }
      });
    }
    function mixerBody(x, y) {
      at(x, y, 0, 1, () => {
        rect(-150, -165, 330, 56, 28, PINKD);
        rect(-150, -165, 60, 120, 20, PINKD);
        rect(130, -165, 50, 120, 20, PINKD);
        rect(-180, -85, 380, 125, [60, 40, 30, 60], PINK);
        rect(-150, -66, 190, 16, 8, '#ffffff70');
        ellipse(150, -24, 20, 20, W);
      });
    }
    function handMixer(x, y, spin) {
      beater(x - 62, y, spin, 1, 260);
      beater(x + 62, y, -spin + 0.5, 1, 260);
      mixerBody(x, y - 480);
    }
    // Carton held by its spout at 0,0
    function carton(x, y, r, s = 1) {
      at(x, y, r, s, () => {
        poly([[0, 0], [40, -34], [134, -34], [174, 62], [0, 62]], '#E4EEF6');
        rect(38, -52, 98, 26, 5, '#C9D6E2');
        rect(0, 58, 174, 262, [0, 0, 10, 10], '#F7FBFE');
        rect(0, 200, 174, 120, [0, 0, 10, 10], PINK);
        ellipse(87, 190, 52, 40, W);
        ellipse(87, 158, 34, 28, W);
        ellipse(87, 132, 16, 18, W);
        ring(87, 186, 32, 6, SH, 0.2, 2.6, 0.6);
      });
    }
    function sachet(x, y, r, s, col, mark) {
      at(x, y, r, s, () => {
        rect(-36, -48, 72, 96, 5, col);
        rect(-36, -48, 72, 13, 3, '#00000020');
        rect(-36, 35, 72, 13, 3, '#00000020');
        mark();
      });
    }
    const flower = () => {
      for (let i = 0; i < 5; i++) at(0, 0, (i * PI * 2) / 5, 1, () => ellipse(0, -13, 8, 13, W));
      ellipse(0, 0, 6, 6, '#E59A1E');
    };
    const peakMark = () => {
      poly([[-22, 20], [-8, -4], [2, -24], [10, -2], [22, 20]], W);
      line([[-22, 22], [22, 22]], 6, '#2E7C9C');
    };

    // ---- cream
    // One piped swirl standing on y; p 0–1 pipes it bottom to top
    const TW = [350, 292, 226, 156, 88], TH = 84;
    const tierY = (i) => -i * 62;
    function swirl(x, y, s, p = 1) {
      at(x, y, 0, s, () => {
        ellipse(0, 4, 190 * Math.min(1, p * 5), 20, '#00000030');
        for (let i = 0; i < 5; i++) {
          const q = seg(p, i * 0.18, i * 0.18 + 0.18);
          if (q <= 0) continue;
          const w = TW[i] * (0.35 + 0.65 * q), b = tierY(i);
          at(0, b, -0.05, 1, () => {
            c.fillStyle = W;
            c.beginPath();
            c.roundRect(-w / 2, -TH, w, TH, TH / 2);
            c.fill();
            clip(
              () => c.roundRect(-w / 2, -TH, w, TH, TH / 2),
              () => {
                for (let k = -6; k <= 6; k++) {
                  c.strokeStyle = SH;
                  c.lineWidth = 10;
                  c.beginPath();
                  c.moveTo(k * 44 - 26, 6);
                  c.quadraticCurveTo(k * 44 + 2, -TH * 0.45, k * 44 + 34, -TH - 4);
                  c.stroke();
                }
                rect(-w / 2, -16, w, 30, 12, '#C9BFDD90');
              },
            );
          });
        }
        const q = seg(p, 0.9, 1);
        if (q > 0) {
          c.fillStyle = W;
          c.beginPath();
          c.moveTo(-36, -310);
          c.quadraticCurveTo(-26, -310 - 50 * q, 14 * q, -310 - 92 * q);
          c.quadraticCurveTo(8, -350, 36, -310);
          c.fill();
          line([[-4, -318], [6, -310 - 62 * q]], 7, SH);
        }
      });
    }
    const tipY = (p) => tierY(Math.min(4, p / 0.18)) - 78 - 30 * seg(p, 0.9, 1);
    // Piping bag, nozzle tip at 0,0
    function bag(x, y, r, s = 1) {
      at(x, y, r, s, () => {
        poly([[-24, 0], [-14, -12], [-5, 0], [5, -12], [14, 0], [24, -12], [44, -92], [-44, -92]], STEEL);
        c.fillStyle = PINK;
        c.beginPath();
        c.moveTo(-46, -84);
        c.bezierCurveTo(-90, -170, -125, -240, -96, -330);
        c.quadraticCurveTo(-60, -372, -26, -384);
        c.lineTo(26, -384);
        c.quadraticCurveTo(60, -372, 96, -330);
        c.bezierCurveTo(125, -240, 90, -170, 46, -84);
        c.fill();
        poly([[-26, -380], [26, -380], [58, -450], [0, -432], [-54, -456]], PINKD);
        rect(-34, -394, 68, 20, 10, W);
        line([[-58, -290], [-36, -160]], 14, '#ffffff70');
      });
    }

    // ---- bowl from straight above
    function bowlTop(fill, inner) {
      ellipse(BX + 10, BY + 22, 452, 452, '#00000030');
      ellipse(BX, BY, 448, 448, STEEL);
      ellipse(BX, BY, 424, 424, '#8E9AA8');
      ellipse(BX, BY, 392, 392, fill);
      clip(() => c.arc(BX, BY, 392, 0, 7), inner);
      ring(BX, BY, 436, 9, '#ffffffa0', 3.4, 4.4);
    }
    // Ridges left by the beaters; m 0 loose … 1 firm
    function ridges(m, turn) {
      for (let k = 0; k < 9; k++) {
        const r = 375 - k * 41, n = 11 - k;
        for (const [d, w, s] of [[9, 20, SH], [0, 15, W]]) {
          c.strokeStyle = s;
          c.lineWidth = w * lerp(0.35, 1.25, m);
          c.lineJoin = 'round';
          c.beginPath();
          for (let a = 0; a <= 6.3; a += 0.05) {
            const q = r + Math.abs(Math.sin((a * n) / 2 + k + turn)) * 24 * m - d * m;
            c.lineTo(BX + Math.cos(a) * q + d * 0.5 * m, BY + Math.sin(a) * q + d * m);
          }
          c.closePath();
          c.stroke();
        }
      }
    }
    // Beaters working from above, seen slightly from the front so the cream stays visible
    function topMixer(t, a, e) {
      const x = BX + Math.cos(a) * 170, y = BY + 40 + Math.sin(a) * 130;
      for (const d of [-72, 72]) {
        ring(x + d, y, 66, 10, '#B9AFCF90', t * 9, t * 9 + 2.2);
        ring(x + d, y, 66, 10, '#B9AFCF90', t * 9 + 3.1, t * 9 + 5.3);
        for (let i = 0; i < 4; i++) at(x + d, y, t * 14 * Math.sign(d) + (i * PI) / 4, 1, () => rect(-52, -5, 104, 10, 5, i % 2 ? '#EEF3F7' : '#9CA8B5'));
        ellipse(x + d, y, 13, 13, '#7F8B99');
        line([[x + d, y], [x + d * 0.9, y - 130]], 15, STEEL);
      }
      mixerBody(x, lerp(y - 320, y - 150, e));
    }

    // ---- small scenes
    function powderPile(x, y, r, col, dot) {
      ellipse(x + 5, y + 9, r, r * 0.9, '#00000018');
      for (let i = 0; i < 9; i++) ellipse(x + Math.cos(i * 0.7) * r * 0.45, y + Math.sin(i * 0.7) * r * 0.4, r * 0.55, r * 0.5, col);
      for (let i = 0; i < 16; i++) ellipse(x + (rand(i + r) - 0.5) * r * 1.3, y + (rand(i + 40 + r) - 0.5) * r * 1.1, 5, 4, dot);
    }
    function miniBowl(x, over) {
      ellipse(x, 1484, 130, 12, '#0003');
      over();
      c.fillStyle = STEEL;
      c.beginPath();
      c.moveTo(x - 148, 1300);
      c.bezierCurveTo(x - 140, 1420, x - 90, 1480, x - 50, 1480);
      c.lineTo(x + 50, 1480);
      c.bezierCurveTo(x + 90, 1480, x + 140, 1420, x + 148, 1300);
      c.fill();
      rect(x - 158, 1288, 316, 24, 12, '#EEF3F7');
      line([[x - 112, 1340], [x - 84, 1420]], 11, '#ffffff90');
    }

    return {
      icons: {
        cream: () => carton(-31, -44, 0, 0.36),
        sugar() {
          poly([[-48, 40], [48, 40], [26, -4], [4, -30], [-20, -10]], W);
          for (let i = 0; i < 9; i++) ellipse(-28 + rand(i) * 56, 16 + rand(i + 3) * 18, 4, 3, SH);
        },
        vanilla: () => sachet(0, 0, -0.12, 0.95, '#F0A93C', flower),
        stabilizer() {
          sachet(-16, 2, -0.2, 0.85, '#5FB0CC', () => {});
          sachet(14, 2, 0.12, 0.85, BLUE, peakMark);
        },
      },
      cover(t) {
        ellipse(540, 1478, 400, 44, '#00000030');
        ellipse(540, 1462, 400, 44, '#F7E3EA');
        ellipse(540, 1452, 320, 30, '#E8C6D3');
        const p = smooth(seg(t, 0.2, 2.6));
        swirl(540, 1452, 1.32, p);
        const o = smooth(seg(t, 2.7, 3.3));
        bag(540 + Math.sin(t * 7) * 26 * (1 - seg(p, 0.7, 1)) + o * 290, lerp(1452 + tipY(p) * 1.32, 1290, o), 0.1 + o * 0.08, 0.8);
      },
      done(t) {
        // a cake topped with a row of swirls
        ellipse(540, 1540, 450, 30, '#00000030');
        rect(110, 1512, 860, 30, 15, '#F7E3EA');
        rect(170, 1200, 740, 314, [26, 26, 8, 8], '#E9B872');
        rect(170, 1330, 740, 46, 0, W);
        for (let i = 0; i < 26; i++) ellipse(190 + rand(i) * 700, (i % 2 ? 1240 : 1400) + rand(i + 60) * 80, 7, 5, '#CF9648');
        c.fillStyle = W;
        c.beginPath();
        c.moveTo(160, 1180);
        c.lineTo(920, 1180);
        for (let k = 0; k <= 8; k++) c.quadraticCurveTo(920 - k * 84.5, 1250 + (k % 2) * 34, 920 - k * 95, 1222);
        c.fill();
        const q = seg(t, 0.2, 3.4) * 4, n = Math.min(3, Math.floor(q));
        for (let i = 0; i < 4; i++) swirl(825 - i * 190, 1196, 0.53, smooth(seg(q, i, i + 0.85)));
        const p = smooth(seg(q, n, n + 0.85)), o = smooth(seg(t, 3.5, 4.1));
        const bx = 825 - lerp(n, n + 1, n < 3 ? smooth(seg(q, n + 0.85, n + 1)) : 0) * 190;
        alpha(1 - o, () => bag(bx + Math.sin(t * 9) * 9 * (1 - p), 1196 + tipY(p) * 0.53 - o * 60, 0.12, 0.72));
      },
      steps: [
        {
          title: 'پودرها رو با هم قاطی کن',
          text: '{sugar} پودر قند، {vanilla} وانیل شکری، {stabilizer} تثبیت‌کننده',
          duration: 7,
          table: false,
          draw(t) {
            const m = smooth(seg(t, 2.6, 6)), a = -1.57 + Math.max(0, t - 2.4) * 2.4;
            const drop = (i) => easeOut(seg(t, 0.2 + i * 0.5, 0.8 + i * 0.5));
            ellipse(BX + 8, BY + 20, 420, 420, '#00000030');
            ellipse(BX, BY, 416, 416, '#F2A9BF');
            ellipse(BX, BY, 380, 380, '#D9809C');
            clip(
              () => c.arc(BX, BY, 380, 0, 7),
              () => {
                alpha(1 - seg(m, 0.5, 0.9), () => {
                  const spin = m * 2.2;
                  [[-0.6, 150, 185, W, SH], [1.75, 170, 105, VAN, '#C98A2C'], [3.5, 175, 125, '#CDEBF6', '#7DBBD4']].forEach(([b, r, s, col, d], i) =>
                    alpha(drop(i) * 2, () => powderPile(BX + Math.cos(b + spin) * r * (1 - m * 0.4), BY + Math.sin(b + spin) * r * (1 - m * 0.4), s * lerp(0.3, 1, drop(i)) * (1 + m * 0.3), col, d)),
                  );
                });
                alpha(seg(m, 0.1, 0.75), () => {
                  ellipse(BX, BY, 318, 310, '#FBF8F4');
                  for (let k = 0; k < 6; k++) ring(BX, BY, 270 - k * 45, 12, k % 2 ? '#F3E6C4' : '#DDE9F2', a + k * 0.5, a + k * 0.5 + 4.2);
                  for (let i = 0; i < 46; i++) ellipse(BX + Math.cos(i * 2.4) * rand(i) * 290, BY + Math.sin(i * 2.4) * rand(i) * 280, 5, 4, ['#C98A2C', '#7DBBD4', SH][i % 3]);
                });
              },
            );
            alpha(1 - seg(t, 2.3, 2.7), () => {
              alpha(drop(0), () => label(BX + 120, BY - 90, 'پودر قند', 44, '#FFFFFF', INK));
              alpha(drop(1), () => label(BX - 30, BY + 185, 'وانیل شکری', 44, '#FFFFFF', INK));
              alpha(drop(2), () => label(BX - 190, BY - 60, 'تثبیت‌کننده', 44, '#FFFFFF', INK));
            });
            // spoon
            alpha(seg(t, 2.3, 2.7), () =>
              at(BX + Math.cos(a) * 170, BY + Math.sin(a) * 160, 0.6 + Math.sin(a) * 0.15, 1, () => {
                rect(-13, -400, 26, 360, 13, STEEL);
                ellipse(0, 10, 58, 78, '#00000018');
                ellipse(0, 0, 56, 76, '#E6ECF1');
                ellipse(0, 6, 40, 56, '#F6F2EC');
              }),
            );
          },
        },
        {
          title: 'خامه‌ی سرد رو بریز',
          text: '{cream} خامه، مستقیم از یخچال',
          duration: 6,
          draw(t) {
            const e = easeOut(seg(t, 0.1, 0.8)), p = seg(t, 1, 4), o = smooth(seg(t, 4.2, 4.9));
            const y = lerp(1480, 1235, smooth(p));
            bowl(() => {
              if (p > 0 && p < 1) stream(470, 836, y + 20, 32, LIQ, t);
              if (p > 0) {
                liquid(y, LIQ, t * (1 - o * 0.6), lerp(9, 3, o));
                if (p < 1) for (let i = 0; i < 3; i++) ring(470, y + 6, 40 + ((t * 90 + i * 40) % 120), 5, '#E6DAC4', 0, 7, 0.12);
              }
            });
            alpha(e * (1 - o), () => carton(470 + (1 - e) * 220 + o * 160, 830 - o * 60, lerp(-0.6, -1.78, smooth(seg(t, 0.4, 1))) + o * 0.8));
            alpha(e, () =>
              at(880, 720, t * 0.25, 1, () => {
                for (let i = 0; i < 3; i++)
                  at(0, 0, (i * PI) / 3, 1, () => {
                    line([[0, -72], [0, 72]], 12, '#CFEFFF');
                    for (const s of [-1, 1]) line([[-20, s * 62], [0, s * 40], [20, s * 62]], 10, '#CFEFFF');
                  });
              }),
            );
          },
        },
        {
          title: 'یه دقیقه تنها بزنش',
          text: 'فقط خامه، تا سطحش کف کنه',
          duration: 6,
          timer: 1,
          table: false,
          draw(t) {
            const f = seg(t, 1, 5), a = t * 2, e = easeOut(seg(t, 0, 0.6));
            bowlTop(LIQ, () => {
              // soft ripples that close again behind the beaters
              for (let i = 0; i < 5; i++) ring(BX, BY, 90 + i * 62, 9, '#EADFC9', a + i * 0.5, a + i * 0.5 + 2.6);
              for (let i = 0; i < 95; i++) {
                const q = seg(f, rand(i) * 0.8, rand(i) * 0.8 + 0.2);
                if (!q) continue;
                const b = i * 2.4 + t * 0.35, r = Math.sqrt(rand(i + 7)) * 370, s = (9 + rand(i + 3) * 17) * q;
                const x = BX + Math.cos(b) * r, y = BY + Math.sin(b) * r;
                ellipse(x, y, s, s, '#FFFFFF');
                ring(x, y, s, 4, '#DCCFB6');
              }
            });
            alpha(e, () => topMixer(t, a, e));
          },
        },
        {
          title: 'مخلوط پودرها رو اضافه کن',
          text: 'روی خامه بریز و به زدن ادامه بده',
          duration: 6,
          draw(t) {
            const e = easeOut(seg(t, 0, 0.6)), p = seg(t, 0.9, 4), o = smooth(seg(t, 4.3, 5)), y = lerp(1235, 1190, p);
            const mx = 385 + Math.sin(t * 2.4) * 45;
            bowl(() => {
              handMixer(mx, 1390, t * 16);
              liquid(y, mix(LIQ, W, p), t, lerp(7, 4, p));
              // foam collar around the beaters
              for (let i = 0; i < 9; i++) ellipse(mx - 170 + i * 42, y + 4 + Math.sin(t * 9 + i) * 4, 30, 15, i % 2 ? W : '#F0EBF6');
              for (let i = 0; i < 4; i++) ring(mx, y + 70 + i * 42, 190 - i * 32, 8, SH, t * 5 + i, t * 5 + i + 2.2, 0.14);
              alpha(p * (1 - o), () => ellipse(735, y + 2, 120 * Math.min(1, p * 3), 20, '#F7EBD2'));
            });
            for (let i = 0; i < 150; i++) {
              const s = 0.9 + rand(i) * 3, q = (t - s) / 0.55;
              if (q < 0 || q > 1) continue;
              const r = 5 + rand(i + 5) * 6;
              ellipse(715 + (rand(i + 300) - 0.5) * lerp(40, 130, q), lerp(812, y, easeIn(q)), r, r, [W, W, VAN, '#CDEBF6'][i % 4]);
            }
            alpha(e * (1 - o), () =>
              at(820, 740 - o * 40, lerp(0, -0.85, smooth(seg(t, 0.4, 0.9))), 1, () => {
                ellipse(0, -18, 122, 26, '#D9809C');
                alpha(1 - p, () => ellipse(-14, -24, 96, 24, '#FBF4E6'));
                c.fillStyle = '#F2A9BF';
                c.beginPath();
                c.moveTo(-126, -18);
                c.bezierCurveTo(-116, 70, -60, 96, 0, 96);
                c.bezierCurveTo(60, 96, 116, 70, 126, -18);
                c.quadraticCurveTo(0, 26, -126, -18);
                c.fill();
              }),
            );
          },
        },
        {
          title: 'یه قاشق بچش',
          text: 'شیرینیش کمه؟ یه کم دیگه پودر قند بزن',
          duration: 6,
          table: false,
          draw(t) {
            const g = smooth(seg(t, 0.5, 1.7)), bite = smooth(seg(t, 1.9, 2.2)), out = smooth(seg(t, 2.3, 3)), ask = easeOut(seg(t, 3, 3.5));
            const FX = 440, FY = 1160, open = g * (1 - bite);
            const chew = bite * Math.sin(t * 9) * (1 - seg(t, 4.5, 5));
            ellipse(FX - 250, FY + 20, 46, 62, '#E8B48C');
            ellipse(FX + 250, FY + 20, 46, 62, '#E8B48C');
            ellipse(FX, FY, 262, 290, '#F5C9A3');
            // chef hat
            rect(FX - 190, FY - 330, 380, 120, 16, '#F1EDF7');
            for (const [x, y, r] of [[-150, -390, 95], [0, -430, 120], [150, -390, 95]]) ellipse(FX + x, FY + y, r, r * 0.9, W);
            rect(FX - 190, FY - 255, 380, 45, 10, '#DCD5EA');
            for (const s of [-1, 1]) {
              if (bite > 0.5) ring(FX + s * 100, FY - 42, 34, 12, INK, PI + 0.3, 2 * PI - 0.3);
              else ellipse(FX + s * 100, FY - 50, 17, 22, INK);
              ring(FX + s * 100, FY - 105 - bite * 14, 42, 10, '#8A5A3C', PI + 0.6, 2 * PI - 0.6);
              ellipse(FX + s * 158, FY + 52, 42, 28, '#F2998F80');
            }
            ring(FX, FY + 8, 20, 10, '#DB9C72', 0.3, PI - 0.3);
            if (open > 0.08) {
              ellipse(FX, FY + 128, 74, 62 * open, '#7A2436');
              ellipse(FX, FY + 128 + 34 * open, 46, 24 * open, '#F07C8A');
            } else ring(FX, FY + 92 + chew * 5, 68, 13, '#7A2436', 0.35, PI - 0.35, 0.72);
            alpha(out, () => ellipse(FX + 62, FY + 112, 17, 12, W));
            // spoon
            const sx = lerp(900, FX + 30, g) + out * 360, sy = lerp(1340, FY + 126, g) + out * 130;
            at(sx, sy, lerp(0.1, -0.12, g), 1, () => {
              rect(50, -12, 300, 24, 12, STEEL);
              ellipse(0, 0, 76, 34, '#E6ECF1');
              ellipse(0, -5, 60, 22, '#AEB9C5');
              if (bite < 0.6) {
                ellipse(0, -18, 62, 28, W);
                ellipse(-4, -42, 42, 24, W);
                poly([[-34, -48], [6, -92], [28, -46]], W);
                ring(0, -22, 40, 7, SH, 0.3, 2.6, 0.5);
              }
            });
            alpha(ask, () =>
              at(855, 790, 0, ask, () => {
                ellipse(0, 0, 165, 130, W);
                ellipse(-135, 128, 27, 24, W);
                ellipse(-172, 170, 14, 13, W);
                label(0, -62, 'شیرینه؟', 46, '#FFFFFF', INK);
                // spoon of sugar
                ellipse(-22, 54, 54, 24, STEEL);
                rect(20, 44, 110, 16, 8, STEEL);
                poly([[-70, 48], [-44, 18], [-20, 2], [6, 20], [28, 48]], '#E9E1F3');
                for (let i = 0; i < 7; i++) ellipse(-50 + rand(i) * 60, 28 + rand(i + 9) * 16, 4, 3, '#B7A8D0');
              }),
            );
          },
        },
        {
          title: 'بزن تا رد همزن بمونه',
          text: 'خامه سفت می‌شه و خط‌ها دیگه محو نمی‌شن',
          duration: 8,
          table: false,
          draw(t) {
            const m = smooth(seg(t, 0.6, 5.5)), a = t * lerp(2, 1.5, m) , o = smooth(seg(t, 6, 6.9));
            bowlTop(mix('#FBF5EA', '#F4F0FA', m), () => {
              ridges(m, 0);
              alpha(1 - m, () => {
                for (let i = 0; i < 24; i++) ellipse(BX + Math.cos(i * 2.4) * rand(i) * 360, BY + Math.sin(i * 2.4) * rand(i) * 360, 9, 9, '#E6DAC4');
              });
            });
            alpha(1 - o, () => at(0, -o * 120, 0, 1, () => topMixer(t, a, 1)));
          },
        },
        {
          title: 'نوکش وایستاد؟ دیگه نزن',
          text: 'زیادی بزنی، دون‌دون و کره‌ای می‌شه',
          duration: 8,
          draw(t) {
            const col = (x, i, name, body) => {
              const e = easeOut(seg(t, 0.1 + i * 0.7, 0.7 + i * 0.7)), up = smooth(seg(t, 0.8 + i * 0.7, 1.9 + i * 0.7));
              alpha(e, () => {
                miniBowl(x, () => body(up, x));
                label(x, 1545, name, 46, i === 1 ? '#FFC2D4' : '#FFFFFF', '#3A1026');
              });
            };
            const mound = (x, h, f) => {
              c.fillStyle = f;
              c.beginPath();
              c.moveTo(x - 142, 1310);
              c.bezierCurveTo(x - 120, 1300 - h, x + 120, 1300 - h, x + 142, 1310);
              c.fill();
            };
            const glow = seg(t, 3.2, 3.8);
            alpha(glow * 0.22, () => rect(375, 640, 330, 960, 44, '#FFC2D4'));
            // soft: runs off the beater
            col(870, 0, 'هنوز شله', (up, x) => {
              beater(x, lerp(1310, 1130, up), 0.4, 1);
              ellipse(x, lerp(1310, 1115, up), 34, 22, LIQ);
              stream(x, lerp(1310, 1120, up), 1300, 15, LIQ, t * 0.25);
              mound(x, 22, LIQ);
              ring(x, 1291, 34 + ((t * 34) % 55), 5, '#E6DAC4', 0, 7, 0.14);
            });
            // ready: a peak on the beater and one in the bowl, both standing
            col(540, 1, 'آماده‌ست', (up, x) => {
              const y = lerp(1300, 1060, up);
              beater(x, y, 0.4, 1);
              for (const [dx, dy, r] of [[-32, -42, 36], [32, -42, 36], [0, -76, 40], [0, -24, 42]]) ellipse(x + dx, y + dy, r, r * 0.9, W);
              poly([[x - 30, y - 8], [x + 30, y - 8], [x + 4, y + 62 * up]], W);
              ring(x, y - 40, 34, 7, SH, 0.3, 2.5, 0.8);
              mound(x, 78, W);
              c.fillStyle = W;
              c.beginPath();
              c.moveTo(x - 78, 1262);
              c.quadraticCurveTo(x - 22, 1240, x, 1250 - 100 * up);
              c.quadraticCurveTo(x + 22, 1240, x + 78, 1262);
              c.fill();
              line([[x - 46, 1268], [x - 14, 1236], [x - 3, 1250 - 62 * up]], 8, SH);
              line([[x + 20, 1276], [x + 66, 1284]], 8, SH);
            });
            // overbeaten: curdled, yellow lumps and whey
            col(210, 2, 'زیادی زدی', (up, x) => {
              const y = lerp(1300, 1090, up);
              beater(x, y, 0.4, 1);
              mound(x, 30, '#E9E3CF');
              for (let i = 0; i < 30; i++) ellipse(x - 112 + rand(i) * 224, 1296 - rand(i + 30) * 48 * (1 - Math.abs(rand(i) - 0.5) * 1.5), 14 + rand(i + 9) * 9, 12 + rand(i + 4) * 6, i % 3 ? '#FBE9A9' : '#F0D680');
              for (let i = 0; i < 13; i++) ellipse(x - 42 + rand(i + 70) * 84, y - 12 - rand(i + 80) * 105, 14 + rand(i) * 8, 13 + rand(i + 1) * 6, i % 3 ? '#FBE9A9' : '#F0D680');
            });
            alpha(glow, () =>
              at(540, 675, 0, glow, () => {
                ellipse(0, 0, 50, 50, '#FFC2D4');
                line([[-22, 2], [-6, 20], [24, -16]], 13, '#3A1026');
              }),
            );
          },
        },
      ],
    };
  },
};

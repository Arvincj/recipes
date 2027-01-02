// Sliced steak pizza: a memory aid for the right cut and the tricks that keep it tender.
import { CHEESE_AND_VEG, createPizza } from '../engine/pizza.js';
const INK = '#211C22',
  STEEL = '#CBD5DB',
  STEEL2 = '#93A3AE',
  RAW = '#C23E44',
  SEAR = '#8C5334',
  WOOD = '#C98F57',
  WOOD2 = '#A06A38';
export default {
  title: 'پیتزا استیک',
  tagline: 'ورقه‌های نازک و لطیف، با قارچ و سیر',
  tags: ['غذای اصلی', 'پیتزا', 'گوشت'],
  added: '2027-01-01',
  waitText: '۳۰ دقیقه فریزر، ۲ ساعت مرینیت',
  palette: { cover: '#22252E', bg: '#4A5163', list: '#5B2130', text: '#FFF7EC', accent: '#FF9F6B', onAccent: '#211C22' },
  servings: { base: 1, step: 1, min: 1, max: 4, unit: 'پیتزای ۳۰ سانتی' },
  ingredients: [
    { id: 'beef', name: 'گوشت (Rumpsteak)', amount: 200, unit: 'گرم' },
    { id: 'oil', name: 'روغن زیتون', amount: 1, unit: 'قاشق غذاخوری' },
    { id: 'soy', name: 'سس سویا', amount: 1, unit: 'قاشق غذاخوری' },
    { id: 'mustard', name: 'سس خردل', amount: 1, unit: 'قاشق چای‌خوری' },
    { id: 'pepper', name: 'فلفل سیاه', note: 'کمی' },
    { id: 'garlic', name: 'سیر', amount: 1, unit: 'حبه' },
    ...CHEESE_AND_VEG,
  ],
  warning: 'گوشت رو موقع خوابوندن تو مرینیت بذار یخچال بمونه.',
  done: { title: 'نوش جان!', text: 'یادت بمونه: فیله، برش نازک، تفت کوتاه' },
  art(kit) {
    const { c, clamp, seg, easeOut, easeIn, smooth, lerp, back, mix, rand, ellipse, rect, at, alpha, line, poly, bowl, liquid, whisk, stream, clock, label, knife, cow } = kit;
    const P = createPizza(kit);
    const PI = Math.PI;
    const clip = (path, fn) => {
      c.save();
      c.beginPath();
      path();
      c.clip();
      fn();
      c.restore();
    };
    const curve = (x0, y0, x1, y1, x2, y2, w, f) => {
      c.strokeStyle = f;
      c.lineWidth = w;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(x0, y0);
      c.quadraticCurveTo(x1, y1, x2, y2);
      c.stroke();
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
    // one 3x2 piece from above, about 126x84; cook 0 raw – 1 seared
    function piece(x, y, s, r, cook, sd = 0) {
      const base = mix(RAW, SEAR, cook);
      at(x, y, r, s, () => {
        rect(-61, -36, 126, 84, 20, '#00000038');
        rect(-63, -42, 126, 84, 20, mix(base, '#3A1B10', 0.28));
        rect(-63, -44, 126, 78, 20, base);
        for (let i = 0; i < 4; i++) curve(-44 + rand(i + sd) * 14, -28 + i * 15, 0, -34 + i * 15, 34 + rand(i + sd + 5) * 14, -27 + i * 15, 4, mix('#F2B9B0', '#B47A50', cook));
        alpha(cook * 0.8, () => {
          ellipse(-24, -8, 22, 10, '#5A2C18', 0.4);
          ellipse(28, 10, 20, 9, '#5A2C18', -0.3);
          ellipse(-14, -28, 24, 4, '#E0A878');
        });
      });
    }

    // ---- pizza straight from above
    const SPOTS = Array.from({ length: 14 }, (_, i) => {
      const a = i * 2.4 + 0.3, r = 0.74 * Math.sqrt((i + 0.45) / 14);
      return [Math.cos(a) * r, Math.sin(a) * r];
    });
    const drawMeat = (R, p, land) => land(SPOTS, p, 21, (x, y, s, i) => piece(x, y, s, rand(i + 3) * 3, 1, i * 5));
    const FULL = { garlic: 1, under: 1, meat: 1, mush: 1, veg: 1, slices: 1, cheddar: 1, drawMeat };
    const pizza = P.pizza;
    function peel() {
      rect(470, 1420, 140, 200, 30, WOOD2);
      ellipse(540, 1095, 484, 484, '#0003');
      ellipse(540, 1085, 484, 484, WOOD);
    }
    // finished pizza cut in six, one slice pulled out to the lower left
    function served(pull) {
      ellipse(540, 1096, 486, 486, '#0004');
      ellipse(540, 1086, 484, 484, '#3A404E');
      ellipse(540, 1086, 462, 462, '#454C5C');
      const cx = 560, cy = 1060, R = 400, o = { ...FULL, melt: 1, brown: 1 };
      const a0 = 1.72, a1 = a0 + PI / 3, m = (a0 + a1) / 2, d = pull * 62;
      const path = () => {
        c.moveTo(cx, cy);
        c.arc(cx, cy, R * 1.2, a0, a1);
        c.closePath();
      };
      const cuts = (list) => list.forEach((a) => {
        line([[cx, cy], [cx + Math.cos(a) * R * 0.99, cy + Math.sin(a) * R * 0.99]], 9, '#7A4420');
      });
      c.save();
      c.beginPath();
      c.rect(0, 400, 1080, 1300);
      path();
      c.clip('evenodd');
      pizza(cx, cy, R, o);
      cuts([0, 1, 2, 3, 4, 5].map((i) => a0 + (i * PI) / 3));
      c.restore();
      c.save();
      c.translate(Math.cos(m) * d, Math.sin(m) * d);
      for (let i = 0; i < 6 * pull; i++) {
        const u = 0.25 + i * 0.12, a = i % 2 ? a0 : a1, e = i % 2 ? -1 : 1;
        const x = cx + Math.cos(a) * R * u, y = cy + Math.sin(a) * R * u;
        curve(x, y, x + e * 10, y - 16, x - Math.cos(m) * d + Math.cos(a) * 8, y - Math.sin(m) * d + Math.sin(a) * 8, 11, '#FFE29A');
      }
      clip(path, () => pizza(cx, cy, R, o));
      cuts([a0, a1]);
      c.restore();
    }
    function pan(X, Y, R) {
      at(X, Y, -0.7, 1, () => rect(R - 20, -38, 210, 76, 36, '#15161A'));
      ellipse(X + 8, Y + 18, R, R, '#0003');
      ellipse(X, Y, R, R, '#8B94A3');
      ellipse(X, Y, R - 16, R - 16, '#1C1D22');
      ellipse(X, Y, R - 52, R - 52, '#2A2B32');
      alpha(0.5, () => arc(X, Y, R - 34, R - 34, 3.4, 4.5, 8, '#AEB6C2'));
    }
    function rack(t, g) {
      clip(
        () => c.roundRect(40, 590, 1000, 990, 60),
        () => {
          rect(40, 590, 1000, 990, 0, mix('#2A1D1D', '#6B2A14', g));
          for (let i = 0; i < 6; i++) alpha(g * (0.1 + 0.02 * Math.sin(t * 3 + i)), () => ellipse(540, 1085, 460 + i * 34, 460 + i * 34, '#FF8A2E'));
          for (let i = 0; i < 14; i++) rect(40, 612 + i * 74, 1000, 9, 4, '#A9A3A3');
          rect(150, 590, 12, 990, 4, '#C5BFBE');
          rect(918, 590, 12, 990, 4, '#C5BFBE');
        },
      );
    }
    function bottle(x, y, r, glass, tag, cap) {
      // lip at 0,0
      at(x, y, r, 1, () => {
        rect(-20, -4, 40, 90, 8, glass);
        poly([[-20, 76], [20, 76], [62, 140], [-62, 140]], glass);
        rect(-62, 134, 124, 210, [8, 8, 20, 20], glass);
        rect(-62, 180, 124, 100, 0, tag);
        rect(-46, 150, 12, 176, 6, '#ffffff50');
        rect(-25, -8, 50, 18, 6, cap);
      });
    }
    function shaker(x, y, r, s = 1) {
      at(x, y, r, s, () => {
        poly([[-46, 0], [46, 0], [58, 150], [-58, 150]], '#FFFFFF');
        rect(-50, -46, 100, 54, [28, 28, 4, 4], STEEL2);
        for (const k of [-22, 0, 22]) ellipse(k, -30, 5, 5, INK);
      });
    }

    const icons = {
      beef: () => {
        rect(-48, -26, 96, 56, [30, 24, 26, 30], '#8E262D');
        rect(-48, -32, 96, 54, [30, 24, 26, 30], RAW);
        for (let i = 0; i < 3; i++) curve(-34, -16 + i * 14, 0, -24 + i * 14, 34, -14 + i * 14, 4, '#F2B9B0');
      },
      oil: () => at(0, -46, 0, 0.27, () => bottle(0, 0, 0, '#A3AE3A', '#F3EBC8', '#3E4A1C')),
      soy: () => at(0, -46, 0, 0.27, () => bottle(0, 0, 0, '#3A1D16', '#E9483F', '#E9483F')),
      mustard: () => {
        rect(-28, -14, 56, 56, 12, '#F2B927');
        poly([[-12, -14], [12, -14], [4, -46], [-4, -46]], '#FFF1C4');
        rect(-28, 4, 56, 20, 0, '#FFF1C4');
      },
      pepper: () => {
        for (let i = 0; i < 14; i++) ellipse(Math.cos(i * 2.4) * 9 * Math.sqrt(i), 4 + Math.sin(i * 2.4) * 8 * Math.sqrt(i), 8, 8, i % 3 ? '#1D191C' : '#83726A');
      },
      ...P.icons,
      garlic: () => {
        for (const k of [-20, 20, 0]) ellipse(k, 12, 22, 30, k ? '#E9DCCB' : '#FFF8EC', k * 0.008);
        poly([[-12, -12], [12, -12], [5, -44], [-5, -44]], '#E9DCCB');
        curve(0, -8, -7, 12, 0, 38, 3, '#C9AFC0');
      },
    };

    const SX = 190, SY = 800, SH = 440; // steak slab in the slicing scene
    return {
      icons,
      cover(t) {
        served(smooth(seg(t, 0.7, 1.8)));
      },
      done(t) {
        served(smooth(seg(t, 0.7, 1.8)));
      },
      steps: [
        {
          title: 'گوشت درست رو بخر',
          text: 'فیله نرم‌ترینه، راسته خوش‌طعم‌تر؛ این اسم‌ها رو بسته‌ست',
          duration: 6,
          draw(t) {
            const a = seg(t, 0.5, 1), b = seg(t, 1.9, 2.4), d = seg(t, 3.1, 3.6);
            cow({ fillet: a, sirloin: b * 0.62, round: d * 0.3 }, '#E4373F', '#EFE3D6', '#AE9786');
            const tag = (k, x, y, tx, ty, s, de, size, bg) => alpha(k, () => {
              line([[x, y], [tx, ty]], 7, INK);
              ellipse(tx, ty, 11, 11, INK);
              at(x, y, 0, back(k), () => {
                label(0, -size * 0.87, s, size, bg, INK);
                label(0, size * 0.87, de, size * 0.86, INK, '#FFF7EC');
              });
            });
            tag(a, 645, 1300, 690, 1010, '۱. فیله', 'Rinderfilet', 50, '#FF9F6B');
            tag(b, 560, 690, 712, 890, '۲. راسته', 'Rumpsteak / Roastbeef', 46, '#FFF7EC');
            tag(d, 915, 690, 880, 930, 'ران', 'Oberschale', 38, '#C9C4C6');
            alpha(d, () => label(540, 1535, 'ارزون‌تر: Hüftsteak؛ ران رو خوب بکوب', 44, '#00000000', '#FFF7EC'));
          },
        },
        {
          title: 'بذار فریزر تا نیم‌بند بشه',
          text: '{beef} گوشت، ۳۰ دقیقه تا راحت نازک ببُره',
          duration: 6,
          timer: 30,
          draw(t) {
            const p = smooth(seg(t, 1, 5)), d = easeOut(seg(t, 0.2, 0.9));
            ellipse(540, 1492, 440, 20, '#0003');
            rect(100, 620, 880, 866, 40, '#DCE8EE');
            rect(140, 660, 800, 786, 26, '#86B4CC');
            rect(140, 660, 800, 120, [26, 26, 0, 0], '#9CC6DA');
            for (let i = 0; i < 9; i++) poly([[150 + i * 88, 660], [236 + i * 88, 660], [196 + i * 88, 690 + rand(i) * 46]], '#F2FAFD');
            rect(140, 1356, 800, 16, 0, '#DCE8EE');
            clock(760, 880, 0.5 * p);
            // tray and meat with a cut face: frozen rim, soft middle
            const y = lerp(900, 1356, d);
            alpha(d, () => at(470, y, 0, 1, () => {
              rect(-280, -20, 560, 20, 8, STEEL2);
              rect(-235, -262, 470, 244, [110, 90, 60, 70], mix(RAW, '#E3A9AE', p));
              rect(-235 + 30 * p, -262 + 30 * p, 470 - 60 * p, 244 - 60 * p, [90, 70, 46, 54], RAW);
              for (let i = 0; i < 15; i++) {
                const x = -170 + rand(i) * 260, yy = -205 + rand(i + 20) * 150;
                curve(x, yy, x + 32, yy - 14, x + 66, yy + 3, 6, '#F2B9B0');
              }
              for (let i = 0; i < 46; i++) {
                const a = rand(i) * PI * 2, k = seg(p, rand(i + 5) * 0.7, rand(i + 5) * 0.7 + 0.3);
                const x = clamp(Math.cos(a) * 250, -212, 212), yy = -140 + clamp(Math.sin(a) * 150, -106, 106);
                at(x, yy, i, k * 0.9, () => {
                  for (let j = 0; j < 3; j++) at(0, 0, (j * PI) / 3, 1, () => rect(-13, -2.5, 26, 5, 2.5, '#fff'));
                });
              }
            }));
            for (let i = 0; i < 18; i++) {
              const q = (rand(i) + t * 0.12) % 1;
              alpha(0.8 * Math.sin(q * PI), () => at(170 + rand(i + 9) * 740 + Math.sin(t + i) * 14, lerp(780, 1330, q), t * 0.4 + i, 1, () => {
                for (let j = 0; j < 3; j++) at(0, 0, (j * PI) / 3, 1, () => rect(-11, -2, 22, 4, 2, '#fff'));
              }));
            }
          },
        },
        {
          title: 'خلاف خط‌های گوشت ببُر',
          text: 'ورقه‌های نازک، حدود نیم سانت',
          duration: 7,
          table: false,
          draw(t) {
            // straight down on the board; fibres run left–right, the blade runs up–down
            rect(66, 640, 948, 912, 46, '#0000002e');
            rect(66, 626, 948, 912, 46, WOOD);
            for (let i = 0; i < 9; i++) curve(90, 690 + i * 98, 500, 670 + i * 98 + rand(i) * 40, 990, 690 + i * 98, 4, '#B67C46');
            const N = 7, W = 44, full = 500, p = seg(t, 1.5, 5.4) * N, done = Math.floor(p), f = p - done;
            const slab = (x0, x1, dx, r, flat) => {
              c.save();
              c.translate(dx, 0);
              if (flat) { c.translate((x0 + x1) / 2, SY + SH / 2); c.rotate(r); c.translate(-(x0 + x1) / 2, -SY - SH / 2); }
              clip(
                () => c.rect(x0, SY - 30, x1 - x0, SH + 70),
                () => {
                  rect(SX, SY + 16, full, SH, [150, 110, 90, 130], '#8E262D');
                  rect(SX, SY, full, SH, [150, 110, 90, 130], RAW);
                  for (let i = 0; i < 15; i++) {
                    const y = SY + 26 + i * 28;
                    c.strokeStyle = i % 2 ? '#E0817E' : '#F2B9B0';
                    c.lineWidth = 6;
                    c.beginPath();
                    for (let x = SX; x <= SX + full; x += 10) c.lineTo(x, y + Math.sin(x * 0.014 + i * 0.4) * 7);
                    c.stroke();
                  }
                },
              );
              c.restore();
            };
            const edge = SX + full - done * W;
            slab(SX, edge, 0, 0);
            for (let i = 0; i < done; i++) {
              const q = easeOut(i === done - 1 && done < N ? seg(f, 0, 0.5) : 1), x1 = SX + full - i * W;
              slab(x1 - W, x1, q * (262 - i * 22 - 0) , q * 0.04, true);
            }
            const arrows = seg(t, 0.4, 0.9);
            alpha(arrows, () => {
              line([[250, 1330], [630, 1330]], 10, INK);
              poly([[236, 1330], [270, 1310], [270, 1350]], INK);
              poly([[644, 1330], [610, 1310], [610, 1350]], INK);
              label(440, 1400, 'خط‌های گوشت', 48, '#FFF7EC', INK);
            });
            alpha(seg(t, 5.6, 6), () => {
              label(840, 1400, 'نیم سانت', 48, '#FF9F6B', INK);
            });
            const on = seg(t, 0.9, 1.3) * (1 - seg(t, 5.5, 5.9));
            alpha(on, () => {
              const kx = done < N ? lerp(edge, edge - W, smooth(seg(f, 0.35, 0.6))) : edge;
              const sl = Math.sin(seg(f, 0.5, 1) * PI) * (done < N ? 46 : 0);
              alpha(seg(t, 1, 1.4) * 0.9, () => { c.setLineDash([18, 16]); line([[kx, 690], [kx, 1290]], 5, '#FFF7EC'); c.setLineDash([]); });
              knife(kx, 1235 + sl, PI / 2, 1.05);
            });
          },
        },
        {
          title: 'کوچیکش کن و آروم بکوب',
          text: 'تکه‌های ۲ در ۳ سانت، تا تو فر جمع نشن',
          duration: 6,
          draw(t) {
            ellipse(540, 1492, 460, 20, '#0003');
            rect(90, 1440, 900, 46, 16, WOOD);
            rect(90, 1470, 900, 16, [0, 0, 16, 16], WOOD2);
            const hits = [1.5, 2.5, 3.5], X = [250, 540, 830];
            X.forEach((x, i) => {
              const k = easeOut(seg(t, hits[i] + 0.25, hits[i] + 0.4)), sep = smooth(seg(t, 0.3, 0.8));
              const px = lerp(540 + (i - 1) * 222, x, sep), w = lerp(222, 258, k), h = lerp(64, 40, k), y = 1440 - h;
              const top = 62;
              poly([[px - w / 2, y], [px - w / 2 + 34, y - top], [px + w / 2 - 6, y - top], [px + w / 2, y]], '#DB6A68');
              rect(px - w / 2, y - 2, w, h + 2, [6, 6, 16, 16], RAW);
              for (let j = 0; j < 3; j++) curve(px - w * 0.36, y + h * (0.25 + j * 0.25), px, y + h * (0.16 + j * 0.25), px + w * 0.36, y + h * (0.27 + j * 0.25), 5, '#F2B9B0');
              if (k > 0) for (let j = 0; j < 12; j++) alpha(k, () => ellipse(px - w / 2 + 50 + (j % 6) * (w - 92) / 5 + (j > 5 ? 8 : 0), y - (j > 5 ? 20 : 42), 9, 5, '#A9333A'));
            });
            // size marks on the first piece
            const mk = seg(t, 0.8, 1.2);
            alpha(mk, () => {
              line([[126, 1536], [376, 1536]], 7, '#FFF7EC');
              line([[126, 1520], [126, 1552]], 7, '#FFF7EC');
              line([[376, 1520], [376, 1552]], 7, '#FFF7EC');
              label(640, 1536, '۳ سانت در ۲ سانت', 44, '#FF9F6B', INK);
            });
            let mx = X[0], dn = 0;
            hits.forEach((s, i) => {
              if (t > s - 0.35) mx = lerp(mx, X[i], smooth(seg(t, s - 0.35, s)));
              dn = Math.max(dn, easeIn(seg(t, s, s + 0.3)) * (1 - smooth(seg(t, s + 0.34, s + 0.62))));
            });
            alpha(seg(t, 1, 1.3) * (1 - seg(t, 4.5, 4.9)), () => at(mx, lerp(1130, 1352, dn), lerp(0.16, 0, dn), 1, () => {
              rect(-86, -140, 172, 124, 14, STEEL);
              for (let j = 0; j < 7; j++) poly([[-86 + j * 24.6, -18], [-61.4 + j * 24.6, -18], [-73.7 + j * 24.6, 2]], STEEL2);
              rect(-70, -126, 20, 96, 8, '#ffffff90');
              rect(-20, -190, 40, 56, 6, STEEL2);
              rect(-26, -430, 52, 250, 24, WOOD2);
            }));
          },
        },
        {
          title: 'مرینیت رو قاطی کن',
          text: '{oil} روغن زیتون، {soy} سس سویا، {mustard} خردل و فلفل',
          duration: 7,
          draw(t) {
            const o = seg(t, 0.6, 1.5), s = seg(t, 2, 2.8), m = seg(t, 3.2, 3.5), w = smooth(seg(t, 4.5, 6)), on = easeOut(seg(t, 4.1, 4.5));
            const lv = 1400 - o * 90 - s * 70, a = t * 6;
            bowl(() => {
              if (o > 0 && o < 1) stream(430, 790, lv + 8, 20, '#C9CC4A', t);
              if (s > 0 && s < 1) stream(430, 790, lv + 8, 16, '#3A1D16', t);
              if (on > 0) whisk(560 + Math.cos(a) * 110 * w, lerp(1000, 1440, on), Math.cos(a) * 0.14);
              if (o > 0) {
                const soy = mix('#3A1D16', '#8A5A26', w);
                liquid(lv, mix('#C9CC4A', '#8A5A26', w), t, 7 * on);
                if (s > 0) alpha(0.95, () => liquid(lv + lerp(60, 0, w) + (1 - s) * 100, soy, t * 0.9, 9 * on));
                if (m > 0) {
                  const y = lerp(820, lv + 10, easeIn(m)), k = 1 - w;
                  ellipse(660, y, 62 * k, 32 * k, '#F2B927');
                  ellipse(648, y - 16 * k, 34 * k, 20 * k, '#FFD35A');
                }
                for (let i = 0; i < 46; i++) {
                  const q = seg(t, 3.4 + rand(i) * 0.6, 3.9 + rand(i) * 0.6), wx = Math.sin(t * 2 + i) * 16 * w;
                  if (q > 0) ellipse(290 + rand(i + 9) * 500 + wx, lerp(700, lv + 6 + rand(i + 4) * lerp(14, 120, w), q * q), 6, 6, '#171316');
                }
              }
            });
            const pour = (b0, b1, glass, tag, cap) => alpha(seg(t, b0 - 0.45, b0 - 0.1) * (1 - seg(t, b1, b1 + 0.3)), () =>
              bottle(430, 785, lerp(1, 1.95, smooth(seg(t, b0 - 0.4, b0))) * -1, glass, tag, cap));
            pour(0.6, 1.5, '#A3AE3A', '#F3EBC8', '#3E4A1C');
            pour(2, 2.8, '#3A1D16', '#E9483F', '#E9483F');
          },
        },
        {
          title: 'گوشت رو توش بخوابون',
          text: 'تو یخچال ۲ ساعت، یا سریع ۲۰ دقیقه؛ نمک نزن که سفت می‌شه',
          duration: 7,
          timer: 120,
          draw(t) {
            const p = smooth(seg(t, 1.6, 6)), L = 130, R = 950;
            ellipse(540, 1492, 460, 20, '#0003');
            clip(
              () => c.roundRect(L, 600, R - L, 872, [0, 0, 44, 44]),
              () => {
                for (let i = 0; i < 15; i++) {
                  const q = easeIn(seg(t, 0.1 + i * 0.07, 0.5 + i * 0.07)), row = (i / 5) | 0;
                  const x = 215 + (i % 5) * 158 + (row % 2) * 22, y = 1436 - row * 58;
                  at(x, lerp(700, y, q), (rand(i) - 0.5) * 0.16, 1, () => {
                    const f = mix(RAW, '#8B3A2C', p);
                    rect(-84, -25, 168, 58, 18, '#3E1712');
                    rect(-82, -28, 164, 56, 18, f);
                    // the marinade works in from the outside
                    rect(-82, -28, 164, 56, 18, '#6A351C' + Math.round(110 * p).toString(16).padStart(2, '0'));
                    rect(-82 + 26 * p, -28 + 10 * p, 164 - 52 * p, 56 - 20 * p, 12, f);
                    curve(-50, 2, 0, -12, 50, 4, 5, mix('#F2B9B0', '#C98560', p));
                  });
                }
                alpha(0.3, () => {
                  c.fillStyle = '#B07A34';
                  c.beginPath();
                  c.moveTo(L, 1480);
                  for (let x = L; x <= R; x += 10) c.lineTo(x, 1276 + Math.sin(x * 0.02 + t * 2) * 4);
                  c.lineTo(R, 1480);
                  c.fill();
                });
                line([[L, 1276], [R, 1276]], 5, '#E0B65Aa0');
                for (let i = 0; i < 40; i++) ellipse(L + 20 + rand(i) * 780, 1284 + rand(i + 7) * 170, 5, 5, '#171316');
              },
            );
            c.strokeStyle = '#ffffffb8';
            c.lineWidth = 12;
            c.beginPath();
            c.moveTo(L - 6, 1210);
            c.lineTo(L - 6, 1426);
            c.quadraticCurveTo(L - 6, 1478, L + 46, 1478);
            c.lineTo(R - 46, 1478);
            c.quadraticCurveTo(R + 6, 1478, R + 6, 1426);
            c.lineTo(R + 6, 1210);
            c.stroke();
            line([[L - 34, 1210], [L - 6, 1210]], 15, '#ffffffd0');
            line([[R + 6, 1210], [R + 34, 1210]], 15, '#ffffffd0');
            alpha(seg(t, 1.2, 1.6), () => clock(730, 880, 2 * p));
            alpha(seg(t, 1.8, 2.2), () => {
              shaker(350, 830, 0, 1);
              arc(350, 870, 150, 150, 0, 7, 20, '#FF5A4E');
              line([[246, 766], [454, 974]], 20, '#FF5A4E');
            });
          },
        },
        {
          title: 'تو تابه‌ی داغ شوکش بده',
          text: 'دو نوبت، هر طرف ۳۰ ثانیه؛ فقط تا رنگش عوض بشه',
          duration: 8,
          table: false,
          draw(t) {
            const X = 500, Y = 1150, R = 400;
            pan(X, Y, R);
            const S1 = [1.1, 3.4], F = 3.6, S2 = [4.3, 6.6];
            for (let i = 0; i < 9; i++) {
              const a = i * 2.4 + 0.5, r = i ? 250 * Math.sqrt((i + 0.4) / 9) + 20 : 0;
              const x = X + Math.cos(a) * r, y = Y + Math.sin(a) * r;
              const q = easeIn(seg(t, 0.3 + i * 0.07, 0.65 + i * 0.07)), fl = seg(t, F + i * 0.05, F + 0.4 + i * 0.05);
              if (!q) continue;
              const first = smooth(seg(t, S1[0], S1[1]));
              // top side stays raw until it is flipped; only its edge turns
              const cook = fl > 0.5 ? 1 : first * 0.22;
              alpha(q, () => {
                ellipse(x, y + 10, 92, 62, '#C98A3A50');
                c.save();
                c.translate(x, y - (1 - q) * 260 - Math.sin(fl * PI) * 90);
                c.rotate(rand(i) * 2.4 - 1.2);
                c.scale(1.18, 1.18 * Math.max(0.07, Math.abs(Math.cos(fl * PI))));
                piece(0, 0, 1, 0, cook, i * 4);
                c.restore();
              });
              const on = q * (1 - Math.sin(fl * PI));
              for (let j = 0; j < 7; j++) {
                const k = (rand(i * 9 + j) + t * 1.7) % 1, b = rand(i + j * 7) * 6.3;
                alpha(on * (1 - k), () => ellipse(x + Math.cos(b) * (80 + k * 26), y + Math.sin(b) * (56 + k * 26), 6, 6, '#FFD98A'));
              }
            }
            // 30 seconds a side
            const k = t < F ? seg(t, ...S1) : seg(t, ...S2);
            arc(X, Y, R + 26, R + 26, 0, 7, 16, '#ffffff22');
            if (k > 0) arc(X, Y, R + 26, R + 26, -PI / 2, -PI / 2 + k * PI * 2, 16, '#FF9F6B');
            alpha(seg(t, 0.7, 1), () => label(215, 660, t < F ? 'طرف اول' : 'طرف دوم', 50, '#FF9F6B', INK));
            for (let i = 0; i < 4; i++) {
              const p = [];
              for (let y = 930; y > 740; y -= 8) p.push([330 + i * 110 + Math.sin(y * 0.04 + t * 4 + i) * 18, y]);
              alpha(0.22 * seg(t, 1, 1.6), () => line(p, 15, '#fff'));
            }
          },
        },
        {
          title: 'موتزارلای توپی رو خشک کن',
          text: '{ball}، ورقه‌های نیم‌سانتی؛ ۱۵ تا ۳۰ دقیقه لای دستمال',
          duration: 7,
          timer: 15,
          table: false,
          draw(t) {
            // from above: slices on kitchen paper, a second sheet pressed on top
            rect(66, 640, 948, 912, 46, '#0000002e');
            rect(66, 626, 948, 912, 46, WOOD);
            P.paper(540, 1085, 820, 790, -0.02);
            const spot = Array.from({ length: 8 }, (_, i) => [i < 3 ? 290 + i * 250 : i < 5 ? 415 + (i - 3) * 250 : 290 + (i - 5) * 250, i < 3 ? 850 : i < 5 ? 1085 : 1320]);
            const down = smooth(seg(t, 2, 2.8)), press = smooth(seg(t, 2.9, 3.4)), up = smooth(seg(t, 5, 5.9)), wet = smooth(seg(t, 2.9, 4.8));
            spot.forEach(([x, y], i) => {
              const q = easeIn(seg(t, 0.2 + i * 0.17, 0.55 + i * 0.17));
              if (!q) return;
              alpha(wet * 0.55, () => ellipse(x + 6, y + 8, 128, 122, '#A9D8EC'));
              alpha(Math.min(1, q * 2), () => P.mozzSlice(x, y - (1 - q) * 240, 2.05 * lerp(1.3, 1, q), i));
            });
            const o = down * (1 - up);
            alpha(o, () => at(0, lerp(-170, 0, down) - up * 240, 0, 1, () => {
              P.paper(540, 1085, 800, 770, 0.025);
              spot.forEach(([x, y]) => {
                alpha(0.5, () => ellipse(x, y, 100, 98, '#EFEBDD'));
                alpha(wet * 0.9, () => ellipse(x, y, 30 + 78 * wet, 28 + 76 * wet, '#A9D8EC'));
              });
              alpha(press * (1 - seg(t, 4.7, 5)), () => {
                for (const s of [-1, 1]) at(540 + s * 190, 1100 + Math.sin(t * 5) * 8, s * 0.16, 1, () => {
                  for (let k = 0; k < 4; k++) rect(-80 + k * 42, -170 + Math.abs(k - 1.5) * 20, 36, 170, 18, '#E8B48C');
                  rect(-84, -50, 172, 150, 50, '#F0C29C');
                  at(s * -90, 10, s * 0.7, 1, () => rect(-18, -90, 38, 130, 19, '#E8B48C'));
                  rect(-66, 80, 136, 260, 30, '#F0C29C');
                });
              });
            }));
            for (let i = 0; i < 8; i++) alpha(seg(t, 5.6, 6.1), () => P.dropShape(spot[i][0] + 92, spot[i][1] + 88, 0.9, '#6FB9DA'));
          },
        },
        {
          title: 'قارچ‌ها رو تو همون تابه تفت بده',
          text: '{mushroom} قارچ، تا آبش بره؛ هالوپینو و ذرت رو هم آبکش کن',
          duration: 6,
          table: false,
          draw(t) {
            const X = 500, Y = 1120, p = smooth(seg(t, 1.6, 5)), s = lerp(1.28, 0.98, p);
            pan(X, Y, 400);
            // brown meat juices first, then the water from the mushrooms, which boils away
            ellipse(X, Y, 250, 230, '#4A2C1C90');
            alpha(smooth(seg(t, 1, 2.2)) * (1 - smooth(seg(t, 3, 4.8))) * 0.55, () => ellipse(X, Y, 330, 322, '#D8BE93'));
            for (let i = 0; i < 17; i++) {
              const q = easeIn(seg(t, 0.15 + i * 0.05, 0.5 + i * 0.05));
              if (!q) continue;
              const a = i * 2.4 + 0.4, d = 285 * Math.sqrt((i + 0.4) / 17), toss = Math.sin(t * 2.6 + i * 2) * 10 * seg(t, 1.2, 1.6);
              P.mushroom(X + Math.cos(a) * d + toss, Y + Math.sin(a) * d - (1 - q) * 260, s, rand(i) * 6 + toss * 0.02, p);
            }
            for (let i = 0; i < 5; i++) {
              const q = [];
              for (let y = 900; y > 690; y -= 8) q.push([300 + i * 100 + Math.sin(y * 0.04 + t * 4 + i) * 18, y]);
              alpha(0.4 * seg(t, 1.2, 1.8) * (1 - 0.7 * p), () => line(q, 15, '#fff'));
            }
          },
        },
        {
          title: 'سس رو بمال، تنها بپز',
          text: '{hollandaise} Hollandaise با سیر له‌شده؛ فر ۲۳۰ درجه، ۵ دقیقه',
          duration: 7,
          timer: 5,
          table: false,
          draw(t) {
            const u = seg(t, 0.4, 2.8), a = u * PI * 2 * 4.6, r = 430 * 0.8 * Math.min(1, u * 1.13), g = smooth(seg(t, 4.3, 5.2));
            alpha(1 - g, peel);
            alpha(g, () => rack(t, g));
            pizza(540, 1085, 430, { sauce: u, garlic: seg(t, 2.7, 3.9), brown: 0.35 * smooth(seg(t, 5, 7)) });
            alpha(seg(t, 0.1, 0.4) * (1 - seg(t, 2.8, 3.1)), () => at(540 + Math.cos(a) * r, 1085 + Math.sin(a) * r, 0.75, 1, () => {
              rect(-12, -330, 24, 300, 12, STEEL);
              ellipse(0, 0, 48, 64, STEEL2);
              ellipse(0, 0, 40, 55, P.HOLL);
            }));
            alpha(g, () => label(540, 655, '۲۳۰ درجه', 54, INK, '#FF9F6B'));
          },
        },
        {
          title: 'به این ترتیب بچین',
          text: 'پنیر رنده‌شده زیر، ورقه‌های توپی با فاصله رو',
          duration: 10,
          table: false,
          draw(t) {
            peel();
            pizza(540, 1085, 430, { garlic: 1, brown: 0.35, under: seg(t, 0.2, 1.5), meat: seg(t, 1.8, 3.2), mush: seg(t, 3.5, 4.4), veg: seg(t, 4.3, 5.8), slices: seg(t, 6.1, 7.4), cheddar: seg(t, 7.7, 8.7), drawMeat });
            const tag = (a, b, s, f) => alpha(seg(t, a, a + 0.25) * (b ? 1 - seg(t, b, b + 0.25) : 1), () => label(540, 655, s, 50, f, INK));
            tag(0.2, 1.6, '۱. رنده‌شده و گودا', '#FFF7EC');
            tag(1.85, 3.2, '۲. گوشت', '#FF9F6B');
            tag(3.45, 5.8, '۳. قارچ و سبزی', '#FFF7EC');
            tag(6.05, 7.4, '۴. موتزارلای توپی', '#FF9F6B');
            tag(7.65, 0, '۵. کمی چدار', '#FFF7EC');
          },
        },
        {
          title: 'دوباره بذارش تو فر',
          text: '۲۳۰ درجه، ۷ تا ۱۰ دقیقه تا پنیر طلایی بشه',
          duration: 7,
          timer: 7,
          table: false,
          draw(t) {
            rack(t, seg(t, 0.2, 1.2));
            pizza(540, 1085, 430, { ...FULL, melt: smooth(seg(t, 1, 3.6)), brown: lerp(0.35, 1, smooth(seg(t, 2.4, 6))), t });
          },
        },
      ],
    };
  },
};

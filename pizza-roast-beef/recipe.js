// Pulled roast beef pizza: a memory aid for the right cut and the tricks that keep it moist.
const INK = '#2A1A14',
  STEEL = '#CBD5DB',
  STEEL2 = '#93A3AE',
  RAW = '#B93A3C',
  DONE = '#85492B',
  STRANDS = ['#8A4B2A', '#A4633A', '#6E3820', '#BD7D4E'],
  CRUST = '#E3A857',
  DOUGH = '#F4DFB4',
  SAUCE = '#FFF6DF',
  CHEESE = '#FFDD7A',
  ONION = '#C9762A',
  WOOD = '#D09A5F',
  WOOD2 = '#A9733E';
export default {
  title: 'پیتزا رست‌بیف',
  tagline: 'گوشت ریش‌ریش و آب‌دار، زیر پنیر',
  tags: ['غذای اصلی', 'پیتزا', 'گوشت'],
  added: '2027-01-01',
  waitText: 'تا ۱٫۵ ساعت زودپز',
  palette: { cover: '#8A2C1A', bg: '#27486F', list: '#6B4406', text: '#FFF6E3', accent: '#FFD04A', onAccent: '#2A1A14' },
  ingredients: [
    { id: 'beef', name: 'گوشت', note: 'سردست' },
    { id: 'dough', name: 'خمیر پیتزا', note: 'خام' },
    { id: 'sauce', name: 'سس', note: 'آلفردو یا خردل' },
    { id: 'dip', name: 'دیپ پنیر', note: 'به دلخواه' },
    { id: 'mozzarella', name: 'موتزارلا', note: 'برای دو لایه' },
    { id: 'gouda', name: 'پنیر دوم', note: 'گودا یا چدار' },
    { id: 'onion', name: 'پیاز کاراملی', note: 'به دلخواه' },
    { id: 'butter', name: 'کره', note: 'کمی' },
    { id: 'pepper', name: 'فلفل سیاه', note: 'کمی' },
    { id: 'salt', name: 'نمک', note: 'فقط آخر پخت' },
  ],
  warning: 'در زودپز رو فقط وقتی باز کن که فشارش کامل خالی شده.',
  done: { title: 'نوش جان!', text: 'یادت بمونه: سردست، پخت طولانی، زیر پنیر' },
  art(kit) {
    const { c, clamp, seg, easeOut, easeIn, smooth, lerp, back, mix, rand, ellipse, rect, at, alpha, line, poly, steam, label, knife, cow } = kit;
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
    // thick cube of beef, about 190x150, standing on y 0
    function chunk(x, y, s, r, cook, sd = 0) {
      const base = mix(RAW, DONE, cook);
      at(x, y, r, s, () => {
        rect(-95, -150, 190, 150, [44, 34, 28, 36], base);
        poly([[-78, -138], [-40, -168], [92, -160], [70, -130], [-60, -120]], mix(base, '#FFC9B0', 0.22));
        for (let i = 0; i < 4; i++) {
          const yy = -108 + i * 27 + rand(i + sd) * 8;
          curve(-74 + rand(i + sd + 3) * 30, yy, -10, yy - 16, 50 + rand(i + sd + 9) * 26, yy + 5, 5, mix('#F2B7A8', '#B9784F', cook));
        }
      });
    }
    function strand(x, y, len, r, w, f, bend = 12) {
      at(x, y, r, 1, () => curve(-len / 2, 0, 0, -bend, len / 2, 0, w, f));
    }
    function heapY(x, top, floor, half) {
      const k = clamp(Math.abs(x - 540) / half);
      return lerp(top, floor, k * k * (3 - 2 * k));
    }
    // pile of pulled beef; wet 0–1 gives it a dark gloss from the top down
    function heap(top, floor, half, n, wet = 0, sd = 0) {
      c.fillStyle = mix('#6E3820', '#542512', wet);
      c.beginPath();
      c.moveTo(540 - half, floor);
      for (let x = -half; x <= half; x += 12) c.lineTo(540 + x, heapY(540 + x, top + 14, floor, half));
      c.fill();
      for (let i = 0; i < n; i++) {
        const u = rand(i + sd) * 2 - 1,
          x = 540 + u * half * 0.94,
          y = lerp(floor - 8, heapY(x, top, floor, half), rand(i * 3 + sd + 2)),
          w = smooth(seg(wet, ((y - top) / (floor - top)) * 0.55, ((y - top) / (floor - top)) * 0.55 + 0.4)),
          r = (rand(i + sd + 70) - 0.5) * 1.7;
        strand(x, y, 76 + rand(i + sd + 9) * 62, r, 12, mix(STRANDS[i % 4], '#7A3514', w * 0.6), 10 + rand(i) * 14);
        if (w > 0 && i % 4 === 0) alpha(w * 0.75, () => strand(x, y - 4, 36, r, 4, '#FFD9A0', 7));
      }
    }
    function flame(x, y, s, t) {
      for (const [k, f] of [[1, '#FF9A3C'], [0.55, '#FFE08A']]) {
        const h = 62 * s * k * (1 + 0.16 * Math.sin(t * 11 + x));
        c.fillStyle = f;
        c.beginPath();
        c.moveTo(x - 20 * s * k, y);
        c.quadraticCurveTo(x - 22 * s * k, y - h * 0.5, x + Math.sin(t * 7 + x) * 5, y - h);
        c.quadraticCurveTo(x + 22 * s * k, y - h * 0.5, x + 20 * s * k, y);
        c.fill();
      }
    }
    function stove(t, on = 1) {
      ellipse(540, 1520, 400, 18, '#0003');
      if (on) for (let i = 0; i < 9; i++) flame(300 + i * 60, 1478, on, t);
      rect(210, 1474, 660, 40, 12, INK);
      rect(250, 1462, 580, 14, 7, '#55464A');
    }
    function board(y = 1440) {
      ellipse(540, y + 52, 460, 20, '#0003');
      rect(90, y, 900, 46, 16, WOOD);
      rect(90, y + 30, 900, 16, [0, 0, 16, 16], WOOD2);
    }
    function shaker(x, y, r, f = '#FFFFFF') {
      at(x, y, r, 1, () => {
        poly([[-46, 0], [46, 0], [58, 150], [-58, 150]], f);
        rect(-50, -46, 100, 54, [28, 28, 4, 4], STEEL2);
        for (const k of [-22, 0, 22]) ellipse(k, -30, 5, 5, INK);
      });
    }

    // pressure cooker cut open. Inside x 230–850, floor 1420
    const CHUNKS = [[350, 1418, 0.95, 0.05], [545, 1420, 1, -0.04], [738, 1418, 0.95, 0.06], [445, 1290, 0.86, -0.1], [648, 1290, 0.86, 0.1]];
    function cooker(o) {
      const { t = 0, cook = 0, water = 1322, boil = 0, lid = 0, hiss = 0, drop = 1, soak = 0 } = o;
      rect(222, 1000, 636, 430, [0, 0, 60, 60], '#ffffff1c');
      clip(
        () => c.roundRect(230, 560, 620, 866, [0, 0, 54, 54]),
        () => {
          alpha(0.9, () => {
            c.fillStyle = mix('#8CC4DE', '#B8733A', cook);
            c.beginPath();
            c.moveTo(230, 1430);
            for (let x = 230; x <= 850; x += 10) c.lineTo(x, water + Math.sin(x * 0.04 + t * 9) * 5 * boil);
            c.lineTo(850, 1430);
            c.fill();
          });
          CHUNKS.forEach(([x, y, s, r], i) => {
            const q = easeIn(seg(drop, i * 0.14, i * 0.14 + 0.44));
            if (q > 0) chunk(x, lerp(700, y, q) + boil * Math.sin(t * 9 + i) * 2, s, r, clamp(cook * 1.1 - rand(i) * 0.1), i * 7);
          });
          alpha(0.45, () => rect(230, water + 6, 620, 140, 0, mix('#8CC4DE', '#B8733A', cook)));
          if (boil) for (let i = 0; i < 22; i++) {
            const q = (rand(i) + t * (0.7 + rand(i + 4) * 0.5)) % 1;
            alpha(boil * (1 - q * 0.5), () => arc(260 + rand(i + 20) * 560, lerp(1412, water + 6, q), 5 + q * 8, 5 + q * 8, 0, 7, 4, '#FFEBD0'));
          }
          if (boil) for (let i = 0; i < 3; i++) {
            const p = [];
            for (let y = 1160; y > 1030; y -= 8) p.push([340 + i * 200 + Math.sin(y * 0.05 + t * 4 + i) * 16, y]);
            alpha(boil * 0.4, () => line(p, 13, '#fff'));
          }
          // juice going back into the meat
          if (soak > 0) for (let i = 0; i < 16; i++) {
            const q = (rand(i) + t * 0.45) % 1, b = CHUNKS[i % 3], side = i % 2 ? 1 : -1;
            alpha(soak * Math.sin(q * PI), () => at(b[0] + side * lerp(100, 30, q), lerp(1395, 1335, q) - (i % 3) * 14, side * -1, 1, () => {
              ellipse(0, 6, 9, 10, '#FFD9A0');
              poly([[-8, 3], [0, -16], [8, 3]], '#FFD9A0');
            }));
          }
        },
      );
      c.strokeStyle = STEEL;
      c.lineWidth = 18;
      c.beginPath();
      c.moveTo(222, 1000);
      c.lineTo(222, 1370);
      c.quadraticCurveTo(222, 1434, 286, 1434);
      c.lineTo(794, 1434);
      c.quadraticCurveTo(858, 1434, 858, 1370);
      c.lineTo(858, 1000);
      c.stroke();
      rect(200, 980, 680, 26, 13, STEEL2);
      rect(120, 1040, 100, 44, 18, INK);
      rect(860, 1040, 100, 44, 18, INK);
      line([[262, 1050], [262, 1300]], 12, '#ffffff70');
      if (lid > 0) alpha(lid, () => {
        c.translate(0, lerp(-170, 0, smooth(lid)));
        c.fillStyle = STEEL;
        c.beginPath();
        c.moveTo(204, 984);
        c.bezierCurveTo(250, 880, 830, 880, 876, 984);
        c.fill();
        curve(290, 944, 400, 912, 520, 908, 11, '#ffffffa0');
        rect(640, 930, 380, 50, 24, INK);
        rect(190, 964, 700, 30, 15, STEEL2);
        rect(470, 842, 60, 66, 8, STEEL2);
        at(500, 842, Math.sin(t * 24) * 0.09 * hiss, 1, () => rect(-46, -52, 92, 58, 16, '#E4473C'));
        for (let i = 0; i < 9; i++) {
          const q = (i / 9 + t * 0.9) % 1;
          alpha(hiss * 0.6 * (1 - q), () => ellipse(500 + Math.sin(q * 7 + i) * 12 * q + (i % 2 ? 1 : -1) * q * 46, 780 - q * 165, 12 + q * 32, 12 + q * 30, '#fff'));
        }
      });
    }

    // ---- pizza seen from a low angle
    const TOP = Array.from({ length: 46 }, (_, i) => {
      const a = i * 2.4, r = 0.8 * Math.sqrt((i + 0.5) / 46);
      return [Math.cos(a) * r, Math.sin(a) * r, i];
    });
    function pizza(cx, cy, R, o) {
      const { sauce = 1, top = 0, melt = 1, brown = 1, k = 0.56, thick = 34, drizzle = 0 } = o;
      const cr = mix(DOUGH, CRUST, brown);
      ellipse(cx, cy + thick, R, R * k, mix('#D9BE8C', '#A9672B', brown));
      rect(cx - R, cy, R * 2, thick, 0, mix('#D9BE8C', '#A9672B', brown));
      ellipse(cx, cy, R, R * k, cr);
      for (let i = 0; i < 26; i++) alpha(brown * 0.6, () => {
        const a = i * 0.2417 + rand(i) * 0.1;
        ellipse(cx + Math.cos(a) * R * 0.945, cy + Math.sin(a) * R * k * 0.945, R * 0.05, R * 0.026, '#B9702E', 0);
      });
      const q = 0.87 * sauce;
      ellipse(cx, cy + 3, R * q, R * k * q, mix(SAUCE, '#F7E0A8', brown * 0.6));
      if (top > 0) clip(
        () => c.ellipse(cx, cy, R * 0.9, R * k * 0.9, 0, 0, 7),
        () => alpha(top, () => {
          for (const [x, y, i] of TOP) if (i % 2) strand(cx + x * R, cy + y * R * k, R * 0.24, rand(i) * 3, R * 0.034, STRANDS[i % 4], R * 0.03);
          for (let i = 0; i < 150; i++) if (melt < 1) {
            const a = i * 2.4, r = 0.84 * Math.sqrt(i / 150);
            alpha(1 - melt, () => strand(cx + Math.cos(a) * r * R, cy + Math.sin(a) * r * R * k, R * 0.13, rand(i + 5) * 3, R * 0.022, i % 3 ? '#FFF3CF' : '#FFC64F', 3));
          }
          alpha(melt, () => {
            ellipse(cx, cy, R * 0.845, R * k * 0.845, '#FFE29A');
            for (const [x, y, i] of TOP) ellipse(cx + x * R, cy + y * R * k, R * (0.1 + rand(i) * 0.05), R * k * (0.1 + rand(i + 3) * 0.04), i % 3 ? '#FFEDB8' : '#FFCF62');
            for (const [x, y, i] of TOP) {
              if (i % 3 === 0) for (let j = 0; j < 3; j++) strand(cx + x * R + (j - 1) * R * 0.05, cy + y * R * k + j * 5, R * 0.17, rand(i + j) * 3, R * 0.03, STRANDS[(i + j) % 4], R * 0.03);
              if (i % 5 === 1) strand(cx + x * R, cy + y * R * k, R * 0.16, rand(i) * 3, R * 0.026, ONION, R * 0.05);
              if (i % 4 === 2) alpha(brown, () => ellipse(cx + x * R, cy + y * R * k, R * 0.055, R * 0.03, '#D98A2E'));
            }
          });
          if (drizzle > 0) {
            const p = [];
            for (let i = 0; i <= 60 * drizzle; i++) p.push([cx - R * 0.72 + (i / 60) * R * 1.44, cy + Math.sin(i * 0.72) * R * k * 0.55 * Math.sqrt(1 - ((i - 30) / 34) ** 2)]);
            line(p, R * 0.03, '#FFB42E');
          }
        }),
      );
    }
    // served pizza, one slice pulled to the front with cheese strings
    function served(pull, t) {
      ellipse(540, 1420, 470, 110, '#0003');
      ellipse(540, 1330, 490, 246, WOOD2);
      ellipse(540, 1306, 490, 246, WOOD);
      for (const k of [0.94, 0.72]) alpha(0.35, () => arc(540, 1306, 490 * k, 246 * k, 0, 7, 5, WOOD2));
      const cx = 540, cy = 1190, R = 420, k = 0.56, a0 = 1.16, a1 = 1.98, D = pull * 150;
      const wedge = (d) => {
        c.moveTo(cx, cy + d);
        for (let i = 0; i <= 20; i++) {
          const a = lerp(a0, a1, i / 20);
          c.lineTo(cx + Math.cos(a) * R * 1.3, cy + d + Math.sin(a) * R * k * 1.4);
        }
        c.closePath();
      };
      const draw = () => pizza(cx, cy, R, { top: 1, drizzle: 1 });
      if (pull <= 0) return draw();
      clip(() => { c.rect(0, 500, 1080, 1200); wedge(0); c.clip('evenodd'); c.beginPath(); c.rect(0, 500, 1080, 1200); }, draw);
      // cut faces
      for (const a of [a0, a1]) poly([[cx, cy], [cx + Math.cos(a) * R, cy + Math.sin(a) * R * k], [cx + Math.cos(a) * R, cy + Math.sin(a) * R * k + 34], [cx, cy + 34]], '#E8C07A');
      for (let i = 0; i < 7; i++) {
        const u = (i - 3) / 3, y0 = cy + 16 + Math.abs(u) * R * k * 0.62, x = cx + u * R * 0.3 * 0.8;
        curve(x, y0, x + Math.sin(t * 2 + i) * 5, y0 + D * 0.8, x * 0.96 + cx * 0.04, y0 + D + 14, 13 - Math.abs(u) * 4, CHEESE);
      }
      c.save();
      c.translate(0, D);
      for (const d of [40, 20]) { c.fillStyle = d > 30 ? '#00000030' : '#C98A42'; c.beginPath(); c.moveTo(cx, cy + d);
        for (let i = 0; i <= 20; i++) c.lineTo(cx + Math.cos(lerp(a0, a1, i / 20)) * R, cy + d + 12 + Math.sin(lerp(a0, a1, i / 20)) * R * k); c.fill(); }
      clip(() => wedge(0), draw);
      c.restore();
    }

    // ---- oven, front view
    function oven(t, show, o) {
      ellipse(540, 1492, 440, 20, '#0003');
      rect(110, 620, 860, 866, 34, '#E6DDD0');
      rect(110, 620, 860, 150, [34, 34, 0, 0], '#CFC3B2');
      for (const x of [215, 865]) {
        ellipse(x, 695, 44, 44, INK);
        at(x, 695, x > 500 ? 0.4 : lerp(-2, 1.9, smooth(seg(t, 0, 0.8))), 1, () => rect(-5, -38, 10, 34, 5, '#FFD04A'));
      }
      label(540, 697, '۲۳۰ درجه', 62, INK, '#FFD04A');
      rect(170, 850, 740, 560, 26, '#3A2018');
      clip(
        () => c.roundRect(188, 868, 704, 524, 18),
        () => {
          rect(188, 868, 704, 524, 0, '#7A3212');
          alpha(0.5 + 0.12 * Math.sin(t * 3), () => ellipse(540, 870, 420, 190, '#FF8A2E'));
          alpha(0.45, () => ellipse(540, 1400, 420, 110, '#FF8A2E'));
          for (let i = 0; i < 8; i++) line([[230 + i * 88, 888], [300 + i * 88, 888]], 11, mix('#FF6A2A', '#FFD08A', 0.5 + 0.5 * Math.sin(t * 4 + i)));
          for (let i = 0; i < 9; i++) line([[188 + i * 88, 1262 + 50], [188 + i * 88, 1262 + 62]], 8, STEEL2);
          line([[188, 1312], [892, 1312]], 11, STEEL);
          at(540, lerp(1560, 1190, easeOut(show)), 0, 1, () => pizza(0, 0, 315, { k: 0.33, thick: lerp(26, 40, o.brown || 0), ...o }));
          for (let i = 0; i < 5; i++) {
            const p = [];
            for (let y = 1080; y > 950; y -= 8) p.push([320 + i * 110 + Math.sin(y * 0.05 + t * 4 + i) * 13, y]);
            alpha(show * 0.28, () => line(p, 11, '#FFE0B0'));
          }
        },
      );
      poly([[230, 870], [330, 870], [230, 1120]], '#ffffff18');
      rect(230, 798, 620, 26, 13, STEEL2);
    }

    const icons = {
      beef: () => chunk(0, 40, 0.5, 0, 0),
      dough: () => {
        ellipse(0, 14, 48, 28, '#D9BE8C');
        ellipse(0, 4, 46, 30, DOUGH);
        ellipse(-14, -6, 14, 7, '#fff8', -0.3);
      },
      sauce: () => {
        poly([[-44, -6], [44, -6], [28, 38], [-28, 38]], '#8FB6CF');
        ellipse(0, -6, 44, 15, '#fff');
        ellipse(0, -5, 37, 11, '#FFE9AE');
      },
      dip: () => {
        poly([[-40, -4], [40, -4], [30, 38], [-30, 38]], '#FFF6E3');
        ellipse(0, -4, 40, 14, '#FFB42E');
        curve(-12, -8, 0, -26, 10, -44, 10, '#FFB42E');
      },
      mozzarella: () => {
        ellipse(-14, 8, 32, 30, '#FFFDF5');
        ellipse(22, 14, 24, 22, '#F1E8D4');
        ellipse(-24, -2, 9, 6, '#fff', -0.5);
      },
      gouda: () => {
        poly([[-46, 22], [-46, 0], [40, -32], [46, 0], [46, 22]], '#FFC043');
        poly([[-46, 0], [40, -32], [46, 0]], '#FFDD7A');
        ellipse(-14, 13, 8, 6, '#D9902A');
        ellipse(20, 10, 10, 7, '#D9902A');
      },
      onion: () => {
        for (let i = 0; i < 4; i++) arc(-4 + i * 4, 16 - i * 9, 38 - i * 5, 20 - i * 2, 0.3 + i, 4.6 + i, 9, i % 2 ? '#E29A3E' : ONION);
      },
      butter: () => {
        poly([[-46, -6], [-20, -30], [50, -30], [24, -6]], '#FFF0AE');
        rect(-46, -6, 70, 38, 3, '#FFDE70');
        poly([[24, -6], [50, -30], [50, 8], [24, 32]], '#E8BD46');
      },
      pepper: () => {
        for (let i = 0; i < 14; i++) ellipse(Math.cos(i * 2.4) * 9 * Math.sqrt(i), 4 + Math.sin(i * 2.4) * 8 * Math.sqrt(i), 8, 8, i % 3 ? '#2B2326' : '#6A5850');
      },
      salt: () => at(0, -14, 0, 0.42, () => shaker(0, -30, 0)),
    };

    return {
      icons,
      cover(t) {
        served(smooth(seg(t, 0.7, 2.4)), t);
        alpha(seg(t, 1.2, 2) * 0.28, () => steam(t, 540, 930));
      },
      done(t) {
        served(smooth(seg(t, 0.7, 2.4)), t);
        alpha(seg(t, 1.2, 2) * 0.28, () => steam(t, 540, 930));
      },
      steps: [
        {
          title: 'گوشت درست رو بخر',
          text: 'اول سردست؛ نبود، مغز ران یا گردن',
          duration: 6,
          draw(t) {
            const a = seg(t, 0.5, 1), b = seg(t, 1.9, 2.4), d = seg(t, 3.1, 3.6);
            cow({ shoulder: a, round: b * 0.62, neck: d * 0.62 });
            const tag = (k, x, y, tx, ty, s, size, bg, fg) => alpha(k, () => {
              line([[x, y], [tx, ty]], 7, '#fff');
              ellipse(tx, ty, 11, 11, '#fff');
              at(x, y, 0, back(k), () => label(0, 0, s, size, bg, fg));
            });
            tag(a, 520, 690, 455, 960, '۱. سردست', 64, '#FFD04A', INK);
            tag(b, 850, 740, 875, 940, '۲. مغز ران', 46, '#FFF6E3', INK);
            tag(d, 180, 760, 320, 920, '۳. گردن', 46, '#FFF6E3', INK);
            alpha(a, () => label(540, 1535, 'سردست نرم‌تر و آب‌دارتره', 46, '#00000000', '#FFF6E3'));
          },
        },
        {
          title: 'درشت تکه‌ش کن',
          text: 'ریش‌ریش کردن مال بعد از پخته',
          duration: 5,
          draw(t) {
            board();
            const cut = [1.1, 2.3], g = cut.map((s) => smooth(seg(t, s + 0.35, s + 0.7)));
            const P = [[-205 - 75 * g[0], g[0]], [0, 1], [205 + 75 * g[1], g[1]]];
            const slab = (x0, x1, dx, sd) => {
              c.save();
              c.translate(dx, 0);
              clip(
                () => c.rect(x0, 1000, x1 - x0, 500),
                () => {
                  rect(220, 1160, 640, 282, [90, 70, 40, 50], RAW);
                  poly([[260, 1180], [330, 1135], [790, 1130], [830, 1180], [700, 1215], [350, 1215]], '#CE5F58');
                  for (let i = 0; i < 16; i++) {
                    const x = 250 + rand(i) * 480, y = 1240 + rand(i + 9) * 170;
                    curve(x, y, x + 45, y - 22, x + 90 + rand(i + 2) * 40, y + 4, 7, '#F2B7A8');
                  }
                },
              );
              c.restore();
            };
            slab(200, 433, -65 * g[0], 0);
            slab(433, 647, 0, 1);
            slab(647, 880, 65 * g[1], 2);
            alpha(seg(t, 0.2, 0.6) * (1 - seg(t, 3.6, 4)), () => {
              const i = t < 2 ? 0 : 1, x = lerp(433, 647, smooth(seg(t, 1.85, 2.2)));
              const d = smooth(seg(t, cut[i], cut[i] + 0.4)) * (1 - smooth(seg(t, cut[i] + 0.45, cut[i] + 0.75)));
              knife(x + 150, lerp(1090, 1440, d), lerp(0.14, 0, d), 0.85);
            });
          },
        },
        {
          title: 'تو زودپز، با آب کم',
          text: '۱ تا ۱٫۵ ساعت بپز؛ فعلاً نمک نزن',
          duration: 7,
          timer: 60,
          draw(t) {
            const on = seg(t, 2, 2.5);
            stove(t, on);
            cooker({ t, drop: seg(t, 0.1, 1.2), lid: seg(t, 1.3, 1.9), boil: on, hiss: seg(t, 2.6, 3.2), cook: smooth(seg(t, 2.4, 6)) });
          },
        },
        {
          title: 'فشارش خالی شد؟ نمک بزن',
          text: '۱۰ دقیقه تو همون آب بمونه، تا خشک نشه',
          duration: 6,
          timer: 10,
          continues: true,
          draw(t) {
            stove(t, 1 - seg(t, 0, 0.4));
            const s = seg(t, 0.9, 1.2) * (1 - seg(t, 2.8, 3.1));
            cooker({ t, cook: 1, lid: 1 - seg(t, 0.2, 0.9), soak: seg(t, 2.6, 3.4), water: lerp(1322, 1338, smooth(seg(t, 3, 6))) });
            for (let i = 0; i < 70; i++) {
              const a = 1.2 + rand(i) * 1.5, q = (t - a) / 0.55;
              if (q > 0 && q < 1) ellipse(430 + rand(i + 4) * 260, lerp(840, 1190, q * q), 6, 6, '#fff');
            }
            alpha(s, () => shaker(640 + Math.sin(t * 16) * 14, 800, -2.3));
            alpha(seg(t, 3, 3.6) * 0.5, () => steam(t * 0.6, 540, 940));
          },
        },
        {
          title: 'با دو تا چنگال ریش‌ریشش کن',
          text: 'اگه راحت از هم باز شد، پخته',
          duration: 7,
          draw(t) {
            board();
            const p = seg(t, 1, 5), N = 210, on = seg(t, 0.4, 0.8) * (1 - seg(t, 5.2, 5.6));
            const pull = (1 - Math.cos(Math.max(0, t - 0.9) * 4.6)) / 2;
            const core = 1 - smooth(seg(p, 0, 0.85));
            if (core > 0.02) rect(540 - 170, 1440 - 214 * core, 340, 214 * core, [50, 50, 20, 20], '#6E3820');
            for (let i = 0; i < N; i++) {
              const u = rand(i), v = rand(i + 300), side = u < 0.5 ? -1 : 1;
              const rel = (1 - v) * 0.7 + rand(i + 600) * 0.1, q = smooth(seg(p, rel, rel + 0.2));
              const x0 = 540 + (u - 0.5) * 130, y0 = 1428 - v * 200 * (1 - 0.0 * core);
              const hx = 540 + side * (40 + rand(i + 50) * 360), top = heapY(hx, 1270, 1432, 440);
              const hy = lerp(1430, top, rand(i + 80));
              const wob = (1 - q) * seg(p, rel - 0.12, rel) * pull * side * 60;
              strand(lerp(x0, hx, q) + wob, lerp(y0, hy, q) - Math.sin(q * PI) * 50, lerp(250, 90 + rand(i) * 50, q), lerp((rand(i + 9) - 0.5) * 0.1, (rand(i + 9) - 0.5) * 1.8, q), 12, STRANDS[i % 4], lerp(3, 16, q));
            }
            const y = lerp(1250, 1380, p);
            for (const s of [-1, 1]) alpha(on, () => at(540 + s * (70 + pull * 150), y, s * 0.72, 1, () => {
              for (const k of [-30, -10, 10, 30]) rect(k - 5, -125, 10, 130, 5, STEEL);
              rect(-35, -165, 70, 58, [6, 6, 26, 26], STEEL);
              rect(-12, -400, 24, 250, 12, STEEL);
              rect(-6, -385, 7, 215, 4, '#ffffffa0');
            }));
          },
        },
        {
          title: 'آب زودپز رو غلیظ کن',
          text: 'بجوشون تا کم بشه و به قاشق بچسبه',
          duration: 6,
          draw(t) {
            const p = smooth(seg(t, 0.4, 4.2)), y = lerp(1130, 1345, p), f = mix('#D2A063', '#743812', p), b = 1 - 0.5 * p;
            stove(t, 1);
            rect(244, 1060, 560, 368, [0, 0, 46, 46], '#ffffff1c');
            const e = smooth(seg(t, 3.9, 4.8));
            const spoon = () => alpha(seg(t, 3.5, 3.9), () => at(560, lerp(1385, 1010, e), 0.5, 1, () => {
              rect(-13, -400, 26, 360, 13, WOOD2);
              ellipse(0, 0, 62, 84, WOOD2);
              alpha(seg(t, 3.9, 4.2), () => {
                ellipse(0, 6, 56, 76, f);
                ellipse(-18, -20, 12, 26, '#E0A46A', 0.2);
              });
            }));
            clip(
              () => c.roundRect(252, 560, 544, 862, [0, 0, 40, 40]),
              () => {
                if (e < 0.5) spoon();
                c.fillStyle = f;
                c.beginPath();
                c.moveTo(252, 1430);
                for (let x = 252; x <= 796; x += 10) c.lineTo(x, y + Math.sin(x * 0.04 + t * 8) * 7 * b);
                c.lineTo(796, 1430);
                c.fill();
                for (let i = 0; i < 26; i++) {
                  const q = (rand(i) + t * (0.5 + rand(i + 4) * 0.5) * (1 - 0.4 * p)) % 1, r = 6 + q * (8 + p * 9);
                  arc(275 + rand(i + 20) * 500, lerp(1410, y + 8, q), r, r, 0, 7, 4, mix('#FFE9C4', '#C98A50', p));
                }
              },
            );
            if (p > 0.05) alpha(0.5 * p, () => { for (let k = 0; k < 4; k++) line([[262, 1130 + k * 52 * p], [292, 1130 + k * 52 * p]], 6, '#FFD04A'); });
            c.strokeStyle = STEEL;
            c.lineWidth = 16;
            c.beginPath();
            c.moveTo(244, 1060);
            c.lineTo(244, 1380);
            c.quadraticCurveTo(244, 1430, 294, 1430);
            c.lineTo(754, 1430);
            c.quadraticCurveTo(804, 1430, 804, 1380);
            c.lineTo(804, 1060);
            c.stroke();
            rect(226, 1046, 596, 22, 11, STEEL2);
            rect(806, 1076, 226, 40, 20, INK);
            if (e >= 0.5) {
              spoon();
              const q = ((t - 4.6) * 0.45) % 1;
              if (t > 4.8) ellipse(530, lerp(1092, y, easeIn(Math.max(0, q))), 9, 15, f);
            }
            alpha(0.3, () => steam(t, 400, 1000));
          },
        },
        {
          title: 'به خورد گوشت بده',
          text: 'چند قاشق از همون آب، کمی کره و فلفل',
          duration: 6,
          draw(t) {
            ellipse(540, 1492, 420, 20, '#0003');
            heap(1090, 1410, 350, 300, seg(t, 0.9, 3.4), 40);
            c.fillStyle = '#F7EEDF';
            c.beginPath();
            c.moveTo(90, 1370);
            c.bezierCurveTo(130, 1490, 330, 1486, 540, 1486);
            c.bezierCurveTo(750, 1486, 950, 1490, 990, 1370);
            c.fill();
            line([[90, 1370], [990, 1370]], 18, '#fff');
            rect(360, 1478, 360, 16, 8, '#DDD0BC');
            // ladle of thick stock
            const s = seg(t, 0.2, 0.5) * (1 - seg(t, 2.7, 3)), x = lerp(360, 640, smooth(seg(t, 0.8, 2.6)));
            alpha(s, () => {
              if (t > 0.7 && t < 2.6) line([[x - 62, 872], [x - 62, heapY(x - 62, 1085, 1410, 350)]], 24, '#743812');
              at(x, 850, -0.3, 1, () => {
                line([[60, -10], [240, -230]], 22, STEEL2);
                c.fillStyle = STEEL;
                c.beginPath();
                c.arc(0, -10, 78, 0, PI);
                c.fill();
                ellipse(0, -10, 78, 18, '#743812');
              });
            });
            // butter
            const d = easeIn(seg(t, 2.6, 3)), m = smooth(seg(t, 3.2, 5.4));
            if (d > 0) {
              alpha(0.85 * m, () => {
                ellipse(540, 1112, 56 + 26 * m, 14 + 8 * m, '#FFD65C');
                for (let i = 0; i < 22; i++) { const k = (rand(i + 7) - 0.5) * 330 * m, yy = heapY(540 + k, 1100, 1410, 350) + rand(i) * 70 * m; strand(540 + k, yy, 50, rand(i + 3) * 1.6 - 0.8, 9, '#FFD65C'); }
              });
              const h = lerp(74, 22, m);
              at(540, lerp(720, 1102, d), 0.06, 1, () => {
                rect(-62, -h, 124, h, 10, '#FFDE70');
                poly([[-62, -h], [-36, -h - 22], [86, -h - 22], [62, -h]], '#FFF0AE');
              });
            }
            for (let i = 0; i < 60; i++) {
              const a = 3.4 + rand(i) * 1.2, q = seg(t, a, a + 0.5), x = 540 + (rand(i + 30) - 0.5) * 480;
              if (q > 0) ellipse(x, lerp(720, Math.min(1355 - rand(i) * 30, heapY(x, 1092, 1410, 350) + 10 + rand(i + 60) * 130), q * q), 6, 6, '#1E1614');
            }
          },
        },
        {
          title: 'خمیر رو با سس تنها بپز',
          text: 'فر ۲۳۰ درجه، ۵ دقیقه تا خودش رو بگیره',
          duration: 6,
          timer: 5,
          draw(t) {
            oven(t, seg(t, 0.5, 1.6), { sauce: 1, brown: 0.35 * smooth(seg(t, 2, 5.5)) });
          },
        },
        {
          title: 'گوشت رو زیر پنیر قایم کن',
          text: 'پنیر، گوشت و پیاز، دوباره پنیر',
          duration: 8,
          draw(t) {
            // cutaway through the pizza, much enlarged
            ellipse(540, 1492, 460, 18, '#0003');
            const L = 130, R = 950, bump = (x, a = 1) => Math.sin(x * 0.023) * 7 * a + Math.sin(x * 0.061) * 4 * a;
            c.fillStyle = CRUST;
            c.beginPath();
            c.moveTo(L - 50, 1480);
            c.bezierCurveTo(L - 90, 1330, L + 10, 1290, L + 60, 1385);
            c.lineTo(R - 60, 1385);
            c.bezierCurveTo(R - 10, 1290, R + 90, 1330, R + 50, 1480);
            c.fill();
            rect(L + 20, 1400, R - L - 40, 66, 12, DOUGH);
            for (let i = 0; i < 26; i++) ellipse(L + 50 + rand(i) * (R - L - 100), 1415 + rand(i + 9) * 36, 8 + rand(i + 2) * 12, 5 + rand(i + 3) * 6, '#FFF3D8');
            rect(L + 50, 1364, R - L - 100, 30, 14, SAUCE);
            const shreds = (a, b, y, h, sd) => {
              for (let i = 0; i < 190; i++) {
                const s = lerp(a, b, rand(i + sd)), q = seg(t, s, s + 0.45);
                if (q <= 0) continue;
                const x = L + 80 + rand(i * 3 + sd) * (R - L - 160), yy = y - rand(i * 5 + sd) * h + bump(x);
                strand(x, lerp(560, yy, easeIn(q)), 78, (rand(i + sd + 7) - 0.5) * 0.9, 15, ['#FFF6DA', '#FFEBB0', '#FFC64F', '#FFF1C6'][i % 4], 6);
              }
            };
            shreds(0.2, 1.1, 1352, 58, 10);
            for (let i = 0; i < 230; i++) {
              const s = lerp(1.5, 2.5, rand(i + 400)), q = seg(t, s, s + 0.45);
              if (q <= 0) continue;
              const x = L + 95 + rand(i * 3 + 400) * (R - L - 190), y = 1276 - rand(i * 7 + 400) * 92 + bump(x);
              const on = i % 7 === 0;
              strand(x, lerp(560, y, easeIn(q)), on ? 74 : 96, (rand(i + 47) - 0.5) * 1.3, on ? 14 : 13, on ? '#E8A046' : STRANDS[i % 4], on ? 30 : 13);
            }
            shreds(3, 4, 1168, 62, 900);
            // heat stops at the cheese
            const hot = seg(t, 4.5, 5);
            for (let i = 0; i < 5; i++) {
              const x = 250 + i * 145, q = (t * 0.55 + i * 0.13) % 1, y = lerp(880, 1060, smooth(Math.min(1, q * 1.4)));
              alpha(hot * (1 - seg(q, 0.72, 1)), () => {
                const p = [];
                for (let k = 0; k <= 90; k += 8) p.push([x + Math.sin(k * 0.08 + t * 5) * 9, y - 90 + k]);
                line(p, 13, '#FF9A3C');
                poly([[x - 26, y - 4], [x + 26, y - 4], [x, y + 30]], '#FF9A3C');
              });
            }
            alpha(seg(t, 1.1, 1.4), () => label(890, 1322, 'پنیر', 40, '#FFF6E3', INK));
            alpha(seg(t, 2.5, 2.8), () => label(840, 1232, 'گوشت و پیاز', 40, '#FFD04A', INK));
            alpha(seg(t, 4, 4.3), () => label(890, 1136, 'پنیر', 40, '#FFF6E3', INK));
            alpha(hot, () => label(540, 760, 'حرارت به گوشت نمی‌رسه', 46, '#FF9A3C', INK));
          },
        },
        {
          title: 'دوباره بذارش تو فر',
          text: '۷ تا ۱۰ دقیقه، تا پنیر طلایی بشه',
          duration: 7,
          timer: 7,
          draw(t) {
            oven(t, seg(t, 0.5, 1.6), { top: 1, melt: smooth(seg(t, 2.2, 4.6)), brown: lerp(0.35, 1, smooth(seg(t, 3, 6.4))) });
          },
        },
      ],
    };
  },
};

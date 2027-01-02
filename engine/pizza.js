// Shared by the pizza recipes: the usual 30 cm pizza (toppings, amounts, drawings). y grows down, sizes in world units.
export const CHEESE_AND_VEG = [
  { id: 'dough', name: 'خمیر پیتزا', amount: 250, unit: 'گرم' },
  { id: 'hollandaise', name: 'سس Hollandaise', amount: 80, unit: 'میلی‌لیتر' },
  { id: 'shredded', name: 'موتزارلای رنده‌شده', amount: 40, unit: 'گرم' },
  { id: 'gouda', name: 'گودای رنده‌شده', amount: 30, unit: 'گرم' },
  { id: 'ball', name: 'موتزارلای توپی', amount: 125, unit: 'گرم' },
  { id: 'cheddar', name: 'چدار رنده‌شده', amount: 30, unit: 'گرم' },
  { id: 'mushroom', name: 'قارچ', amount: 100, unit: 'گرم' },
  { id: 'bell', name: 'فلفل دلمه‌ای', amount: 4, unit: 'حلقه' },
  { id: 'chili', name: 'هالوپینو یا Peperoni', amount: 2, unit: 'قاشق غذاخوری' },
  { id: 'corn', name: 'ذرت، اگه خواستی', amount: 2, unit: 'قاشق غذاخوری' },
];
const DOUGH = '#F4DFB4',
  CRUST = '#E0A150',
  HOLL = '#FFDF7E',
  MOZZ = '#FFFDF4',
  CHED = '#FF9F2E',
  PAPER = '#FBFAF6';

export function createPizza(kit) {
  const { c, clamp, seg, easeIn, easeOut, smooth, lerp, mix, rand, ellipse, rect, at, alpha, line, poly } = kit;
  const PI = Math.PI;
  const curve = (x0, y0, x1, y1, x2, y2, w, f) => {
    c.strokeStyle = f;
    c.lineWidth = w;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x0, y0);
    c.quadraticCurveTo(x1, y1, x2, y2);
    c.stroke();
  };
  const clip = (path, fn) => {
    c.save();
    c.beginPath();
    path();
    c.clip();
    fn();
    c.restore();
  };
  const shred = (x, y, len, r, w, f, bend = 6) => at(x, y, r, 1, () => curve(-len / 2, 0, 0, -bend, len / 2, 0, w, f));

  // ---- toppings, each about 100 across
  function mushroom(x, y, s, r, cook = 0) {
    const f = mix('#F6EBDC', '#DDB987', cook), d = mix('#CDB79E', '#94653C', cook);
    at(x, y, r, s, () => {
      const shape = (g) => {
        c.beginPath();
        c.moveTo(-15 - g, 46 + g);
        c.lineTo(-13 - g, 4 + g);
        c.bezierCurveTo(-62 - g, 14 + g, -60 - g, -50 - g, 0, -50 - g);
        c.bezierCurveTo(60 + g, -50 - g, 62 + g, 14 + g, 13 + g, 4 + g);
        c.lineTo(15 + g, 46 + g);
        c.closePath();
        c.fill();
      };
      c.fillStyle = d;
      shape(5);
      c.fillStyle = f;
      shape(0);
      curve(-36, -6, -22, -20, -12, -8, 6, d);
      curve(36, -6, 22, -20, 12, -8, 6, d);
    });
  }
  const PEPPERS = [['#D9302C', '#FF7A66'], ['#3F9A3C', '#8FD06A'], ['#F2A516', '#FFD869'], ['#D9302C', '#FF7A66']];
  function bellRing(x, y, s, r, col = 0) {
    const [f, hi] = PEPPERS[col % 4];
    at(x, y, r, s, () => {
      for (const [w, g, d] of [[17, f, 0], [5, hi, 3]]) {
        c.strokeStyle = g;
        c.lineWidth = w;
        c.lineJoin = 'round';
        c.beginPath();
        for (let a = 0; a <= 6.3; a += 0.1) {
          const q = (48 - d) * (1 - 0.17 * Math.pow(Math.abs(Math.cos(a * 2)), 6));
          c.lineTo(Math.cos(a) * q, Math.sin(a) * q);
        }
        c.closePath();
        c.stroke();
      }
      for (let i = 0; i < 4; i++) at(0, 0, (i * PI) / 2, 1, () => line([[0, -38], [0, -25]], 8, f));
    });
  }
  function chili(x, y, s, r, red = false) {
    at(x, y, r, s, () => {
      ellipse(0, 0, 48, 44, red ? '#C5281F' : '#2F8035');
      ellipse(0, 0, 38, 34, red ? '#F26A4B' : '#A9D977');
      for (let i = 0; i < 3; i++) at(0, 0, (i * PI * 2) / 3, 1, () => {
        ellipse(0, -18, 10, 12, red ? '#B93A26' : '#5FA548');
        ellipse(0, -18, 4, 6, '#FFF2C4');
      });
    });
  }
  function corn(x, y, s, r) {
    at(x, y, r, s, () => {
      c.fillStyle = '#E79A12';
      c.beginPath();
      c.moveTo(-10, 40);
      c.bezierCurveTo(-52, 10, -44, -44, 0, -44);
      c.bezierCurveTo(44, -44, 52, 10, 10, 40);
      c.fill();
      ellipse(0, -8, 34, 32, '#FFD23E');
      ellipse(-10, -18, 11, 8, '#FFF0A8', -0.4);
    });
  }
  // round slice of ball mozzarella; melt spreads it, brown toasts it
  function mozzSlice(x, y, s, sd = 0, melt = 0, brown = 0) {
    at(x, y, sd, s * (1 + 0.36 * melt), () => {
      const blob = (k, f) => {
        c.fillStyle = f;
        c.beginPath();
        for (let a = 0; a <= 6.3; a += 0.12) {
          const q = 48 * k * (1 + melt * (0.09 * Math.sin(a * 3 + sd) + 0.06 * Math.sin(a * 5 + sd * 3)));
          c.lineTo(Math.cos(a) * q, Math.sin(a) * q);
        }
        c.fill();
      };
      c.save();
      c.translate(2, 5);
      blob(1.02, '#0000002a');
      c.restore();
      blob(1, mix('#E8E0CC', '#F2D58C', melt));
      blob(0.9, mix(MOZZ, '#FFF7DC', melt));
      alpha(1 - melt, () => curve(-26, -14, -8, -32, 18, -28, 5, '#EFE7D4'));
      for (let i = 0; i < 6; i++) alpha(brown * 0.85, () => ellipse(Math.cos(i * 2.4 + sd) * 7 * (i + 0.6), Math.sin(i * 2.4 + sd) * 7 * (i + 0.6), 5 + rand(i + sd) * 7, 4 + rand(i + 3 + sd) * 4, i % 2 ? '#D08A34' : '#E5AE58', i));
    });
  }

  // ---- the whole pizza. k < 1 tilts it away from the viewer. Layers run 0–1 and land piece by piece
  const spiral = (i, n, k, m = 0.74) => {
    const a = i * 2.4 + k, r = m * Math.sqrt((i + 0.45) / n);
    return [Math.cos(a) * r, Math.sin(a) * r];
  };
  const spots = (n, k, m) => Array.from({ length: n }, (_, i) => spiral(i, n, k, m));
  const MUSH = spots(10, 1.7), CHILI = spots(9, 3.1, 0.76), CORN = spots(20, 5, 0.78),
    BELL = [0.5, 2.1, 3.6, 5.2].map((a, i) => [Math.cos(a) * (0.46 + (i % 2) * 0.06), Math.sin(a) * (0.46 + (i % 2) * 0.06)]),
    SLICES = [[0.03, -0.02], ...[0, 1, 2, 3, 4, 5].map((i) => [Math.cos(i * 1.047 + 0.25) * 0.56, Math.sin(i * 1.047 + 0.25) * 0.56])];
  function pizza(cx, cy, R, o) {
    const { k = 1, thick = 0, sauce = 1, garlic = 0, under = 0, meat = 0, mush = 0, veg = 0, slices = 0, cheddar = 0, melt = 0, brown = 0, t = 0, drawMeat } = o;
    if (thick) {
      const side = mix('#D9BE8C', '#A9672B', brown);
      ellipse(cx, cy + thick, R, R * k, side);
      rect(cx - R, cy, R * 2, thick, 0, side);
    } else ellipse(cx + 8, cy + 16, R * 1.02, R * 1.02 * k, '#0000003a');
    c.save();
    c.translate(cx, cy);
    c.scale(1, k);
    ellipse(0, 0, R, R, mix('#DCC18D', '#A8642A', brown));
    ellipse(0, -3, R * 0.985, R * 0.985, mix(DOUGH, CRUST, brown));
    for (let i = 0; i < 30; i++) alpha(brown * 0.55, () => {
      const a = i * 0.2094 + rand(i) * 0.12;
      ellipse(Math.cos(a) * R * 0.935, Math.sin(a) * R * 0.935, R * 0.045, R * 0.03, '#AE662B', a + 1.57);
    });
    ellipse(0, 0, R * 0.87, R * 0.87, mix('#E9D0A0', '#D99B4F', brown));
    if (sauce > 0) clip(
      () => c.ellipse(0, 0, R * 0.86, R * 0.86, 0, 0, 7),
      () => {
        c.strokeStyle = HOLL;
        c.lineWidth = R * 0.23;
        c.lineCap = 'round';
        c.beginPath();
        for (let j = 0; j <= 160 * sauce; j++) {
          const u = j / 160, a = u * PI * 2 * 4.6, r = R * 0.8 * Math.min(1, u * 1.13);
          c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        c.stroke();
      },
    );
    const land = (arr, p, size, fn) => arr.forEach(([x, y], i) => {
      const s = (i / arr.length) * 0.7, q = easeIn(seg(p, s, s + 0.3));
      if (q > 0) alpha(Math.min(1, q * 2), () => fn(x * R, y * R - (1 - q) * 260, (size * R * lerp(1.35, 1, q)) / 10000, i));
    });
    land(spots(30, 4, 0.8), garlic, 1, (x, y, s, i) => at(x, y, rand(i) * 3, 1, () => rect(-R * 0.02, -R * 0.013, R * 0.04, R * 0.026, 4, '#FFF8E2')));
    // grated mozzarella and gouda
    if (under > 0) {
      alpha(1 - melt, () => {
        for (let i = 0; i < 230; i++) {
          const s = rand(i + 31) * 0.75, q = easeIn(seg(under, s, s + 0.25)), [x, y] = spiral(i, 230, 0, 0.82);
          if (q) shred(x * R, y * R - (1 - q) * 300, R * 0.12, rand(i) * 3.1, R * 0.019, i % 5 < 3 ? '#FFFBEC' : '#F9C24A');
        }
      });
      alpha(melt * 0.9, () => {
        for (let i = 0; i < 34; i++) {
          const [x, y] = spiral(i, 34, 0.9, 0.78);
          ellipse(x * R, y * R, R * (0.11 + rand(i) * 0.04), R * (0.09 + rand(i + 4) * 0.04), i % 3 ? '#FFE9A8' : '#FFD873', rand(i) * 3);
        }
      });
    }
    if (meat > 0 && drawMeat) drawMeat(R, meat, land);
    const cook = Math.max(0.55, brown);
    land(MUSH, mush, 21, (x, y, s, i) => mushroom(x, y, s, rand(i + 8) * 6, cook));
    land(BELL, seg(veg, 0, 0.45), 27, (x, y, s, i) => bellRing(x, y, s, rand(i) * 2, i));
    land(CHILI, seg(veg, 0.3, 0.75), 11, (x, y, s, i) => chili(x, y, s, rand(i) * 6, i % 3 === 1));
    land(CORN, seg(veg, 0.6, 1), 6, (x, y, s, i) => corn(x, y, s, rand(i) * 6));
    land(SLICES, slices, 31, (x, y, s, i) => mozzSlice(x, y, s * (0.92 + rand(i) * 0.16), i + 1, melt, brown));
    if (cheddar > 0) for (let i = 0; i < 90; i++) {
      const s = rand(i + 77) * 0.75, q = easeIn(seg(cheddar, s, s + 0.25)), [x, y] = spiral(i, 90, 2, 0.8);
      if (!q) continue;
      alpha(1 - melt, () => shred(x * R, y * R - (1 - q) * 300, R * 0.1, rand(i + 2) * 3.1, R * 0.018, CHED));
      if (i % 3 === 0) alpha(melt * 0.8, () => ellipse(x * R, y * R, R * (0.02 + rand(i) * 0.025), R * (0.014 + rand(i + 1) * 0.016), '#FFAF3E', rand(i) * 3));
    }
    if (melt > 0) for (let i = 0; i < 26; i++) {
      const [x, y] = spiral(i, 26, 2.2), q = (t * 0.7 + rand(i + 50)) % 1;
      c.strokeStyle = '#FFFBEC';
      c.lineWidth = 4;
      alpha(t ? melt * (1 - q) * 0.8 : 0, () => {
        c.beginPath();
        c.arc(x * R, y * R, R * 0.03 * q, 0, 7);
        c.stroke();
      });
    }
    c.restore();
  }

  // ---- kitchen paper, seen from above; wet 0–1 is how much it soaked up
  function paper(x, y, w, h, r = 0) {
    at(x, y, r, 1, () => {
      rect(-w / 2 + 8, -h / 2 + 12, w, h, 10, '#00000026');
      rect(-w / 2, -h / 2, w, h, 10, PAPER);
      for (let i = 1; i < w / 42; i++) for (let j = 1; j < h / 42; j++) ellipse(-w / 2 + i * 42, -h / 2 + j * 42, 4, 4, '#E4E1D8');
    });
  }
  function dropShape(x, y, s, f = '#8FD0EC') {
    at(x, y, 0, s, () => {
      ellipse(0, 6, 13, 14, f);
      poly([[-12, 2], [0, -24], [12, 2]], f);
      ellipse(-4, 7, 4, 5, '#ffffffb0');
    });
  }

  const icons = {
    dough: () => {
      ellipse(0, 14, 48, 28, '#D9BE8C');
      ellipse(0, 4, 46, 30, DOUGH);
      ellipse(-14, -6, 14, 7, '#fff8', -0.3);
    },
    hollandaise: () => {
      rect(-27, -42, 54, 84, 5, '#FFF4CC');
      rect(-27, -42, 54, 20, [5, 5, 0, 0], '#F2B927');
      rect(-27, 24, 54, 18, [0, 0, 5, 5], '#F2B927');
      ellipse(0, 2, 19, 12, '#FFFFFF');
      ellipse(0, 0, 15, 8, HOLL);
    },
    shredded: () => {
      for (let i = 0; i < 26; i++) shred(-34 + rand(i) * 68, 30 - rand(i + 9) * 46 * (1 - Math.abs(rand(i) - 0.5) * 1.5), 26, rand(i + 4) * 3, 7, i % 3 ? MOZZ : '#E9DFC8', 4);
    },
    gouda: () => {
      poly([[-46, 22], [-46, 0], [40, -32], [46, 0], [46, 22]], '#F7BC3B');
      poly([[-46, 0], [40, -32], [46, 0]], '#FFDD7A');
      ellipse(-14, 13, 8, 6, '#D9902A');
      ellipse(20, 10, 10, 7, '#D9902A');
    },
    ball: () => {
      ellipse(-4, 4, 40, 37, '#E8E0CC');
      ellipse(-6, 0, 39, 35, MOZZ);
      ellipse(-20, -14, 10, 6, '#fff', -0.5);
      mozzSlice(26, 22, 0.42, 1);
    },
    cheddar: () => {
      poly([[-44, 26], [-44, -2], [30, -26], [46, -8], [46, 26]], '#F0821E');
      poly([[-44, -2], [30, -26], [46, -8]], '#FFB04D');
    },
    mushroom: () => mushroom(0, 2, 0.85, 0),
    bell: () => bellRing(0, 0, 0.82, 0.2, 0),
    chili: () => {
      chili(-18, -8, 0.58, 0);
      chili(22, 14, 0.5, 1, true);
    },
    corn: () => {
      corn(-20, 6, 0.55, -0.3);
      corn(20, 12, 0.5, 0.4);
      corn(2, -20, 0.5, 0);
    },
  };
  return { pizza, mushroom, bellRing, chili, corn, mozzSlice, shred, paper, dropShape, icons, HOLL, MOZZ, CHED, DOUGH, CRUST };
}

// No-knead pizza dough made in a food processor. One 30 cm pizza = 320 g of dough;
// flour = 320 / 1.6, water = the rest, and salt 2.5%, oil 1%, yeast 1% of the flour.
const INK = '#14294A',
  DOUGH = '#F6E2B8',
  SHADE = '#D8B97F',
  LIGHT = '#FFF4DA',
  FLOUR = '#FFFDF6',
  STEEL = '#D3DDE3',
  STEEL2 = '#93A3AE',
  WOOD = '#C98F57',
  SKIN = '#EDB994',
  SKIN2 = '#D99C76',
  BLUE = '#1F5FA6',
  YELLOW = '#FFD23F';
const BALL = 320,
  flour = BALL / 1.6;
export default {
  title: 'خمیر پیتزا',
  tagline: 'ایتالیایی، بدون ورز دادن، با غذاساز',
  tags: ['پایه', 'پیتزا', 'خمیر', 'ایتالیایی'],
  added: '2027-01-02',
  waitText: 'حدود ۲ ساعت استراحت',
  palette: { cover: '#1B559A', bg: '#96450F', list: '#123A6B', text: '#FFF8E8', accent: '#FFD23F', onAccent: '#14294A' },
  servings: { base: 1, step: 1, min: 1, max: 8, unit: 'پیتزای ۳۰ سانتی' },
  ingredients: [
    { id: 'flour', name: 'آرد', amount: flour, unit: 'گرم' },
    { id: 'water', name: 'آب هم‌دمای اتاق', amount: BALL - flour, unit: 'گرم' },
    { id: 'salt', name: 'نمک', amount: flour * 0.025, unit: 'گرم' },
    { id: 'oil', name: 'روغن زیتون فرابکر', amount: flour * 0.01, unit: 'گرم' },
    { id: 'yeast', name: 'مخمر خشک فوری', amount: flour * 0.01, unit: 'گرم' },
  ],
  done: { title: 'خمیرت آماده‌ست!', text: 'حالا بازش کن و برو سراغ پیتزا' },
  art(kit) {
    const { c, seg, easeOut, easeIn, smooth, lerp, mix, rand, ellipse, rect, at, alpha, line, poly, bowl, stream, clock, label } = kit;
    const PI = Math.PI;
    const fa = (n) => n.toLocaleString('fa-IR', { useGrouping: false });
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
    const curve = (x0, y0, x1, y1, x2, y2, w, f) => {
      c.strokeStyle = f;
      c.lineWidth = w;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(x0, y0);
      c.quadraticCurveTo(x1, y1, x2, y2);
      c.stroke();
    };

    // ---- dough
    // lump standing on y = by; rough 0 smooth – 1 shaggy
    function dough(x, by, w, h, rough = 0, sd = 0) {
      const path = () => {
        for (let a = 0; a < PI * 2; a += 0.06) {
          const n = 1 + rough * (0.05 * Math.sin(a * 5 + sd) + 0.045 * Math.sin(a * 9 + sd * 2) + 0.03 * Math.sin(a * 15 + sd));
          c.lineTo(x + Math.cos(a) * (w / 2) * n, by - h * 0.2 + Math.sin(a) * (Math.sin(a) < 0 ? h * 0.8 * n : h * 0.2));
        }
        c.closePath();
      };
      clip(path, () => {
        rect(x - w, by - h * 1.6, w * 2, h * 2, 0, SHADE);
        ellipse(x - w * 0.05, by - h * 0.6, w * 0.52, h * 0.52, DOUGH);
        ellipse(x - w * 0.17, by - h * 0.74, w * 0.2, h * 0.13, LIGHT, -0.25);
        for (let i = 0; i < 9; i++)
          alpha(rough, () => {
            const u = x + (rand(i + sd) - 0.5) * w * 0.75, v = by - h * (0.2 + rand(i + sd + 9) * 0.6);
            curve(u - w * 0.06, v, u, v - h * 0.06, u + w * 0.07, v + h * 0.02, w * 0.014 + 3, SHADE);
          });
      });
    }
    // ball from straight above
    function ballTop(x, y, r, rough = 0, turn = 0) {
      ellipse(x + r * 0.07, y + r * 0.12, r * 1.03, r * 1.03, '#00000030');
      at(x, y, turn, 1, () => {
        const blob = (k, f) => {
          c.fillStyle = f;
          c.beginPath();
          for (let a = 0; a < PI * 2; a += 0.08) {
            const q = r * k * (1 + rough * (0.05 * Math.sin(a * 5) + 0.05 * Math.sin(a * 8 + 1)));
            c.lineTo(Math.cos(a) * q, Math.sin(a) * q);
          }
          c.fill();
        };
        blob(1, SHADE);
        blob(0.93, DOUGH);
        alpha(rough, () => {
          for (let i = 0; i < 7; i++) {
            const a = i * 2.4, d = r * 0.62 * Math.sqrt((i + 0.5) / 7), u = Math.cos(a) * d, v = Math.sin(a) * d;
            curve(u - r * 0.14, v, u, v - r * 0.14, u + r * 0.15, v + r * 0.03, r * 0.05, SHADE);
          }
        });
      });
      ellipse(x - r * 0.32, y - r * 0.38, r * 0.3, r * 0.19, LIGHT, -0.7);
    }
    const dust = (n, x0, y0, w, h, sd = 0, s = 5) => {
      for (let i = 0; i < n; i++) alpha(0.85, () => ellipse(x0 + rand(i + sd) * w, y0 + rand(i + sd + 99) * h, 2 + rand(i) * s, 2 + rand(i) * s * 0.8, FLOUR));
    };
    // flour heap with its peak at y - h
    function heap(x, by, w, h, f = FLOUR) {
      c.fillStyle = f;
      c.beginPath();
      c.moveTo(x - w / 2, by);
      c.bezierCurveTo(x - w * 0.28, by - h * 0.25, x - w * 0.14, by - h, x, by - h);
      c.bezierCurveTo(x + w * 0.14, by - h, x + w * 0.28, by - h * 0.25, x + w / 2, by);
      c.fill();
    }
    const falling = (t, a, b, x, w, y0, y1, n, f, r = 5) => {
      for (let i = 0; i < n; i++) {
        const s = a + rand(i) * (b - a), q = (t - s) / 0.45;
        if (q > 0 && q < 1) ellipse(x + (rand(i + 40) - 0.5) * w, lerp(y0, y1, q * q), r, r, f);
      }
    };
    function ear(x, y, r, s) {
      at(x, y, r, s, () => {
        curve(0, 0, 8, -200, 0, -400, 9, '#C98A1E');
        for (let i = 0; i < 7; i++)
          for (const d of [-1, 1]) {
            curve(d * 16, -250 - i * 30, d * 40, -330 - i * 30, d * 50, -390 - i * 30, 3, '#E8B33C');
            ellipse(d * 17, -235 - i * 30, 12, 25, i % 2 ? '#F0BE45' : '#E2A52E', d * 0.42);
          }
        ellipse(0, -452, 11, 25, '#F0BE45');
      });
    }

    // ---- tools
    // lip at 0,0, standing upright below it
    function oilBottle(x, y, r) {
      at(x, y, r, 1, () => {
        rect(-18, -4, 36, 90, 8, '#6E7F22');
        poly([[-18, 76], [18, 76], [56, 140], [-56, 140]], '#6E7F22');
        rect(-56, 134, 112, 190, [8, 8, 18, 18], '#6E7F22');
        rect(-56, 178, 112, 92, 0, '#F7EFCF');
        ellipse(0, 224, 20, 28, '#8FA32E', 0.4);
        rect(-42, 148, 11, 160, 6, '#ffffff50');
        rect(-23, -8, 46, 18, 6, '#E7C54A');
      });
    }
    function sachet(x, y, r, s = 1) {
      at(x, y, r, s, () => {
        rect(-62, 0, 124, 158, 8, '#E9503A');
        rect(-62, 0, 124, 18, [8, 8, 0, 0], '#C93C29');
        rect(-44, 46, 88, 72, 10, '#FFF4DA');
        for (let i = 0; i < 12; i++) ellipse(-30 + rand(i) * 60, 62 + rand(i + 5) * 40, 6, 5, '#B98B52');
      });
    }
    function jug(x, y, r, lv = 1, s = 1) {
      // spout at 0,0
      at(x, y, r, s, () => {
        arc(212, 120, 52, 72, -1.5, 1.6, 20, '#ffffffa0');
        poly([[14, 60], [204, 60], [196, 232], [22, 232]], '#ffffff30');
        poly([[18, lerp(232, 84, lv)], [200, lerp(232, 84, lv)], [194, 228], [26, 228]], '#7CC4E8');
        line([[0, 0], [14, 40], [22, 234], [196, 234], [206, 4], [40, 4]], 11, '#ffffffc8');
      });
    }
    // food processor from the side; jar inside is x 280–800, y 830–1290
    const jarPath = () => {
      c.moveTo(262, 830);
      c.lineTo(290, 1272);
      c.quadraticCurveTo(292, 1296, 318, 1296);
      c.lineTo(762, 1296);
      c.quadraticCurveTo(788, 1296, 790, 1272);
      c.lineTo(818, 830);
    };
    function processor(inner) {
      ellipse(540, 1492, 330, 24, '#0003');
      arc(826, 1030, 76, 130, -1.4, 1.5, 32, '#ffffff70');
      c.fillStyle = '#ffffff24';
      c.beginPath();
      jarPath();
      c.fill();
      clip(() => { jarPath(); c.lineTo(818, 400); c.lineTo(262, 400); }, inner);
      c.strokeStyle = '#ffffffb8';
      c.lineWidth = 10;
      c.beginPath();
      jarPath();
      c.stroke();
      line([[246, 830], [834, 830]], 15, '#ffffffd8');
      line([[314, 890], [330, 1200]], 13, '#ffffff66');
      poly([[300, 1302], [780, 1302], [830, 1480], [250, 1480]], '#F3EFE6');
      poly([[262, 1436], [818, 1436], [830, 1480], [250, 1480]], '#D5CFC2');
      ellipse(540, 1380, 42, 42, STEEL2);
      ellipse(540, 1376, 36, 36, YELLOW);
      rect(535, 1346, 10, 28, 5, INK);
    }
    function blade() {
      rect(516, 1130, 48, 166, [20, 20, 4, 4], '#3D4650');
      poly([[520, 1268], [380, 1236], [362, 1246], [520, 1290]], STEEL);
      poly([[560, 1228], [700, 1196], [718, 1206], [560, 1252]], STEEL);
    }
    // food processor from above, centre 540,1085, inner radius 380
    const CX = 540, CY = 1085;
    function drum(turn, blur) {
      rect(CX + 340, CY - 60, 130, 120, 40, '#E4DED0');
      ellipse(CX + 8, CY + 14, 412, 412, '#0003');
      ellipse(CX, CY, 412, 412, '#F3EFE6');
      ellipse(CX, CY, 384, 384, '#5A6672');
      ellipse(CX, CY, 356, 356, '#6C7985');
      const wing = () => {
        for (const k of [0, PI]) at(0, 0, k, 1, () => {
          c.fillStyle = STEEL;
          c.beginPath();
          c.moveTo(30, -34);
          c.quadraticCurveTo(200, -70, 330, 24);
          c.quadraticCurveTo(190, 0, 30, 34);
          c.fill();
          curve(60, -32, 200, -56, 318, 18, 6, '#FFFFFF');
        });
      };
      for (let i = 5; i >= 0; i--) alpha(i ? blur * (0.3 - i * 0.045) : 1, () => at(CX, CY, turn - i * 0.17, 1, wing));
    }
    function hub(text, size = 74) {
      ellipse(CX, CY + 6, 84, 84, '#0004');
      ellipse(CX, CY, 84, 84, INK);
      if (!text) return ellipse(CX, CY, 34, 34, STEEL2);
      label(CX, CY, text, size, '#00000000', YELLOW);
    }
    // left hand cupped round something of radius R at 0,0, seen from above
    function hand(R) {
      line([[-R - 66, 130], [-R - 104, 330]], 128, SKIN2);
      line([[-R - 60, 120], [-R - 98, 325]], 118, SKIN);
      rect(-R - 196, 322, 192, 92, 26, BLUE);
      ellipse(-R - 42, 62, 88, 122, SKIN, 0.12);
      [[78, 0.62], [40, 0.86], [2, 0.92], [-36, 0.8]].forEach(([d, len]) => {
        arc(0, 0, R + d, R + d, PI * 0.99, PI + len, 46, SKIN2);
        arc(0, 0, R + d + 3, R + d + 3, PI * 0.99, PI + len - 0.02, 38, SKIN);
      });
      arc(0, 0, R - 18, R - 18, PI * 0.66, PI * 0.9, 54, SKIN2);
      arc(0, 0, R - 14, R - 14, PI * 0.66, PI * 0.9, 46, SKIN);
    }
    const hands = (x, y, R, r, gap) => {
      at(x - gap, y, r, 1, () => hand(R));
      c.save();
      c.translate(x + gap, y);
      c.scale(-1, 1);
      c.rotate(-r);
      hand(R);
      c.restore();
    };
    function board() {
      rect(66, 642, 948, 912, 46, '#0000002e');
      rect(66, 626, 948, 912, 46, WOOD);
      for (let i = 0; i < 9; i++) curve(90, 690 + i * 98, 500, 670 + i * 98 + rand(i) * 40, 990, 690 + i * 98, 4, '#B67C46');
    }

    const hero = (t) => {
      ear(262, 1400, -0.28, 1.02);
      ear(330, 1400, -0.07, 1.3);
      ear(812, 1400, 0.28, 1.05);
      ellipse(540, 1500, 470, 34, '#0003');
      rect(80, 1430, 920, 62, 22, WOOD);
      rect(80, 1470, 920, 22, [0, 0, 22, 22], '#A06A38');
      const g = easeOut(seg(t, 0, 1.6)), puff = lerp(0.84, 1, g) + Math.sin(Math.min(t, 40) * 1.6) * 0.006;
      heap(540, 1434, 860, 50);
      dough(540, 1300, 380 * puff, 290 * puff, 0, 2);
      dough(335, 1436, 410 * puff, 285 * puff, 0, 1);
      dough(745, 1436, 410 * puff, 285 * puff, 0, 3);
      for (let i = 0; i < 70; i++) {
        const q = (t - 0.2 - rand(i) * 2) / 1.1;
        if (q > 0 && q < 1) ellipse(230 + rand(i + 300) * 620, lerp(640, 1180 + rand(i + 7) * 180, q), 4 + rand(i) * 4, 4 + rand(i) * 4, FLOUR);
      }
      alpha(seg(t, 1, 2.6), () => {
        for (let i = 0; i < 46; i++) {
          const b = i % 3, a = -PI * (0.25 + rand(i) * 0.5), d = 0.55 + rand(i + 60) * 0.35;
          ellipse([540, 335, 745][b] + Math.cos(a) * 180 * d, [1242, 1378, 1378][b] + Math.sin(a) * 215 * d, 4 + rand(i + 2) * 6, 3 + rand(i + 2) * 3, FLOUR);
        }
      });
    };

    const icons = {
      flour: () => {
        poly([[-34, -36], [34, -36], [40, 44], [-40, 44]], '#FFF8E8');
        poly([[-34, -36], [-24, -50], [24, -50], [34, -36]], '#E3D6BC');
        rect(-38, -8, 76, 34, 0, BLUE);
        at(0, 24, 0, 0.1, () => ear(0, 0, 0, 1));
      },
      water: () => {
        poly([[-32, -44], [32, -44], [25, 44], [-25, 44]], '#ffffff40');
        poly([[-29, -14], [29, -14], [24, 40], [-24, 40]], '#7CC4E8');
        line([[-32, -44], [-25, 44], [25, 44], [32, -44]], 6, '#ffffffe0');
      },
      salt: () => {
        poly([[-26, -14], [26, -14], [34, 46], [-34, 46]], '#FFFFFF');
        rect(-28, -44, 56, 34, [18, 18, 4, 4], STEEL2);
        for (const k of [-12, 0, 12]) ellipse(k, -30, 3.5, 3.5, INK);
      },
      oil: () => at(0, -48, 0, 0.3, () => oilBottle(0, 0, 0)),
      yeast: () => sachet(0, -46, -0.1, 0.6),
    };

    return {
      icons,
      cover: hero,
      done: hero,
      steps: [
        {
          title: 'با ترازو وزن کن',
          text: '{flour} آرد و {water} آب؛ پیمانه خطا داره',
          duration: 6,
          draw(t) {
            const p = smooth(seg(t, 0.6, 3.6));
            // dial scale with a bowl on top
            ellipse(410, 1492, 300, 22, '#0003');
            poly([[260, 1180], [560, 1180], [640, 1480], [180, 1480]], YELLOW);
            poly([[196, 1420], [624, 1420], [640, 1480], [180, 1480]], '#E0AE1E');
            rect(385, 1120, 50, 70, 6, STEEL2);
            rect(200, 1100, 420, 26, 13, STEEL);
            ellipse(410, 1322, 122, 122, INK);
            ellipse(410, 1322, 110, 110, '#FFFDF6');
            for (let i = 0; i < 12; i++) at(410, 1322, (i * PI) / 6, 1, () => rect(-4, -100, 8, i % 3 ? 14 : 24, 4, INK));
            at(410, 1322, p * 3.5 + Math.sin(t * 20) * 0.03 * (p > 0 && p < 1 ? 1 : 0), 1, () => poly([[-7, 18], [7, 18], [0, -84]], '#E9503A'));
            ellipse(410, 1322, 14, 14, INK);
            const dish = () => {
              c.moveTo(170, 900);
              c.bezierCurveTo(180, 1060, 270, 1100, 320, 1100);
              c.lineTo(500, 1100);
              c.bezierCurveTo(550, 1100, 640, 1060, 650, 900);
            };
            if (p > 0) heap(410, 906, lerp(160, 470, p), 105 * p, '#FFFDF6');
            clip(dish, () => rect(150, 900, 520, 210, 0, '#8FB9DC'));
            clip(dish, () => rect(150, 1046, 520, 60, 0, '#6E9CC4'));
            line([[160, 902], [660, 902]], 18, '#B9D6EC');
            falling(t, 0.5, 3.4, 410, 90, 745, 860, 120, FLOUR, 7);
            // flour bag tipping
            const e = easeOut(seg(t, 0, 0.5)), o = smooth(seg(t, 3.6, 4.1));
            alpha(e * (1 - o), () => at(430, 742, -2.0, 1, () => {
              poly([[-70, -10], [70, -10], [82, 190], [-82, 190]], '#FFF8E8');
              poly([[-70, -10], [70, -10], [72, 24], [-72, 24]], '#E3D6BC');
              rect(-79, 76, 158, 66, 0, BLUE);
            }));
            // water waiting in its own jug
            ellipse(840, 1492, 130, 16, '#0003');
            at(0, 0, 0, 1, () => jug(735, 1246, 0, smooth(seg(t, 3.9, 5)), 1));
            if (t > 3.8 && t < 5.1) stream(840, 1000, lerp(1470, 1335, seg(t, 3.9, 5)), 20, '#9AD5F2', t);
            alpha(seg(t, 3.5, 3.8) * (1 - seg(t, 5, 5.4)), () => {
              rect(780, 890, 190, 44, 22, STEEL);
              rect(812, 900, 56, 100, [20, 20, 8, 8], STEEL);
              rect(806, 984, 68, 20, 8, STEEL2);
              rect(946, 862, 30, 100, 10, STEEL2);
            });
          },
        },
        {
          title: 'همه رو بریز تو غذاساز',
          text: 'با {salt} نمک، {oil} روغن زیتون و {yeast} مخمر؛ عجله داری؟ مخمر رو تا دو برابر کن',
          duration: 7,
          draw(t) {
            const f = easeOut(seg(t, 0.3, 1.3)), w = seg(t, 1.5, 2.6), o = seg(t, 4.1, 5), y = seg(t, 5.3, 6.2);
            processor(() => {
              blade();
              if (w > 0) alpha(0.85, () => rect(260, lerp(1296, 1212, w), 560, 120, 0, '#8CCDEC'));
              if (f > 0) {
                heap(540, 1298, 720 * f, 190 * f, '#F1E7D2');
                heap(530, 1298, 660 * f, 184 * f);
              }
              falling(t, 0.1, 1.2, 540, 240, 600, 1180, 170, FLOUR, 8);
              if (w > 0 && w < 1) stream(440, 792, 1200, 24, '#9AD5F2', t);
              falling(t, 2.9, 3.7, 560, 70, 800, 1110, 50, '#FFFFFF', 5);
              if (o > 0 && o < 1) stream(620, 790, 1180, 12, '#C9CC4A', t);
              alpha(Math.min(1, o * 2), () => { ellipse(622, 1186, 46 * o, 14, '#C9CC4A'); ellipse(650, 1214, 26 * o, 9, '#C9CC4A'); });
              falling(t, 5.2, 6, 470, 80, 800, 1140, 60, '#B98B52', 6);
              for (let i = 0; i < 40; i++) {
                if (y * 40 > i) { const u = rand(i + 3) * 2 - 1; ellipse(486 + u * 64, 1178 + Math.abs(u + 0.3) * 32 + rand(i) * 14, 6, 5, '#B98B52'); }
              }
            });
            const show = (a, b, fn) => alpha(seg(t, a - 0.35, a) * (1 - seg(t, b, b + 0.25)), fn);
            show(1.5, 2.6, () => jug(436, 780, -0.75, lerp(1, 0.3, w), 0.72));
            show(2.9, 3.9, () => at(560 + Math.sin(t * 24) * 7, 786, PI - 0.25, 1, () => {
              poly([[-44, 44], [44, 44], [56, 180], [-56, 180]], '#FFFFFF');
              rect(-48, 0, 96, 52, [28, 28, 4, 4], STEEL2);
            }));
            show(4.1, 5, () => oilBottle(620, 782, -1.95 + PI));
            show(5.2, 6.2, () => sachet(470, 790, 2.7));
          },
        },
        {
          title: 'روشنش کن تا توپ بشه',
          text: '۲۰ تا ۳۰ ثانیه، تا خمیر یه تیکه بشه',
          duration: 7,
          table: false,
          draw(t) {
            const on = smooth(seg(t, 0.3, 0.8)), p = smooth(seg(t, 1, 5));
            drum(t * 11 * on, on);
            const A = t * 3.6, bx = CX + Math.cos(A) * 232, by = CY + Math.sin(A) * 232;
            if (p < 0.98) alpha((1 - p) * 0.7, () => arc(CX, CY, 235, 235, 0, 7, 250, '#FFF6E0'));
            if (p > 0.15) ballTop(bx, by, 132 * smooth(seg(p, 0.15, 0.95)), lerp(1.4, 0.7, seg(p, 0.6, 1)), A * 1.3);
            for (let i = 0; i < 120; i++) {
              const s = rand(i + 11) * 0.75, q = smooth(seg(p, s, s + 0.25));
              if (q >= 1) continue;
              const a = rand(i) * 6.28 + t * (2.4 + rand(i + 5) * 1.6) * on, d = 110 + rand(i + 60) * 245, r = lerp(7, 24 + rand(i + 2) * 16, seg(t, 0.6, 2.6));
              ellipse(lerp(CX + Math.cos(a) * d, bx, q), lerp(CY + Math.sin(a) * d, by, q), r, r * 0.82, i % 3 ? mix('#FFFDF6', DOUGH, seg(t, 0.6, 2.2)) : mix('#F4EBD8', SHADE, seg(t, 0.6, 2.2)), a);
            }
            hub();
          },
        },
        {
          title: 'حالا فقط ۲۰ ثانیه‌ی دیگه',
          text: 'از وقتی توپ شد بشمار، نه بیشتر؛ این شمارنده واقعیه',
          duration: 22,
          table: false,
          continues: true,
          draw(t) {
            // runs in real time, so it can be used next to the machine
            const k = seg(t, 0, 20), T = Math.min(t, 20), A = T * 3.6;
            arc(CX, CY, 456, 456, 0, 7, 26, '#ffffff2e');
            drum(T * 11, 1 - seg(t, 19.8, 20.2));
            if (k > 0) arc(CX, CY, 456, 456, -PI / 2, -PI / 2 + k * PI * 2, 26, YELLOW);
            if (t < 20) for (let i = 1; i < 5; i++) alpha(0.13 - i * 0.02, () => ellipse(CX + Math.cos(A - i * 0.16) * 232, CY + Math.sin(A - i * 0.16) * 232, 128, 128, DOUGH));
            ballTop(CX + Math.cos(A) * 232, CY + Math.sin(A) * 232, 132, lerp(0.7, 0.15, k), A * 1.3);
            t < 20 ? hub(fa(Math.ceil(20 - t))) : hub('بسه!', 58);
          },
        },
        {
          title: 'با دست آردی گردش کن',
          text: 'ورز نمی‌خواد، فقط جمعش کن',
          duration: 6,
          table: false,
          draw(t) {
            board();
            dust(150, 190, 760, 700, 640, 5, 7);
            const p = smooth(seg(t, 0.8, 4)), m = seg(t, 0.2, 0.9), R = 205, sw = Math.sin(t * 3.2) * 0.2;
            at(540, 1080, 0, 1, () => {
              c.scale(lerp(1.16, 1, p), lerp(0.9, 1, p));
              ballTop(0, 0, R, lerp(1.7, 0, p), p * 2.2 + sw);
            });
            // clear of the dough at first, then round it
            hands(540, 1080, R, sw, lerp(70, 6, smooth(m)));
          },
        },
        {
          title: 'بذار دو برابر بشه',
          text: 'روش رو بپوشون؛ ۱ تا ۱٫۵ ساعت تو دمای اتاق',
          duration: 7,
          timer: 60,
          draw(t) {
            const p = smooth(seg(t, 1.3, 5.4)), w = lerp(430, 640, p), h = lerp(215, 400, p), by = 1468;
            bowl(
              () => {
                heap(540, 1476, 500, 26);
                dough(540, by, w, h, 0, 1);
                // look inside: gas bubbles in the gluten net
                for (let i = 0; i < 26; i++) {
                  const a = i * 2.4, d = Math.sqrt((i + 0.5) / 26), q = seg(p, rand(i) * 0.5, rand(i) * 0.5 + 0.5);
                  const x = 540 + Math.cos(a) * d * w * 0.4, y = by - h * 0.47 + Math.sin(a) * d * h * 0.36, r = (9 + rand(i + 4) * 20) * q;
                  ellipse(x, y, r * 1.12, r, '#E3C78F');
                  ellipse(x - r * 0.12, y - r * 0.12, r * 0.86, r * 0.76, '#FFF8E6');
                }
              },
              () => {
                const m = seg(t, 0.7, 1.1);
                alpha(m, () => {
                  c.setLineDash([16, 16]);
                  line([[206, 1253], [874, 1253]], 6, INK);
                  c.setLineDash([]);
                });
                // cloth over the rim
                const q = easeOut(seg(t, 0.1, 0.8)), y = lerp(-170, 0, q);
                alpha(q, () => {
                  const cloth = () => {
                    c.moveTo(104, 1010 + y);
                    c.quadraticCurveTo(108, 930 + y, 150, 908 + y);
                    c.lineTo(930, 908 + y);
                    c.quadraticCurveTo(972, 930 + y, 976, 1010 + y);
                    for (let i = 0; i <= 8; i++) c.quadraticCurveTo(976 - i * 109 + 54, (i % 2 ? 964 : 1000) + y, 976 - i * 109, (i % 2 ? 1016 : 982) + y);
                  };
                  clip(cloth, () => {
                    rect(90, 890 + y, 900, 150, 0, '#F7F4EA');
                    for (let i = 0; i < 9; i++) rect(150 + i * 96, 890 + y, 26, 150, 0, '#5E97D2');
                    rect(90, 962 + y, 900, 10, 0, '#5E97D280');
                  });
                });
              },
            );
            alpha(seg(t, 1, 1.4), () => at(540, 740, 0, 0.88, () => clock(0, 0, 1.5 * p)));
          },
        },
        {
          title: 'با ترازو چونه کن',
          text: 'برای هر پیتزا یه چونه‌ی حدوداً ۳۲۰ گرمی',
          duration: 7,
          draw(t) {
            const cuts = [0.9, 1.9], X = [622, 784, 940], sep = cuts.map((s) => easeOut(seg(t, s, s + 0.35)));
            const g = smooth(seg(t, 2.9, 3.9)), sx = 250;
            ellipse(sx, 1492, 220, 18, '#0003');
            // digital scale
            poly([[75, 1290], [425, 1290], [452, 1480], [48, 1480]], '#F3EFE6');
            rect(56, 1256, 388, 38, 19, STEEL);
            rect(56, 1276, 388, 18, [0, 0, 19, 19], STEEL2);
            rect(100, 1326, 300, 118, 18, INK);
            const on = seg(t, 3.9, 4.8);
            label(sx, 1385, `${fa(Math.round(320 * easeOut(on)))} گرم`, 68, '#00000000', on >= 1 ? YELLOW : '#FFF8E8');
            // floured table and the dough, cut in equal parts
            ellipse(770, 1482, 270, 12, '#FFFDF6c0');
            const pos = (i) => (i === 0 ? X[0] + 8 - 32 * sep[0] : i === 1 ? X[1] + 14 * (sep[0] - sep[1]) : X[2] - 8 + 24 * sep[1]);
            for (let i = 2; i >= 0; i--) {
              const k = i ? 0 : g;
              dough(lerp(pos(i), sx, k), lerp(1484, 1260, k) - Math.sin(k * PI) * 210, lerp(174, 152, i ? sep[i - 1] : sep[0]) * lerp(1, 1.5, k), lerp(178, 190, k), 0.35, i);
            }
            alpha(1 - sep[0], () => dough(703, 1484, 336, 178, 0.35, 0));
            alpha(1 - sep[1], () => dough(862, 1484, 326, 178, 0.35, 1));
            const down = (s) => easeIn(seg(t, s - 0.3, s)) * (1 - smooth(seg(t, s + 0.3, s + 0.6)));
            const bx = lerp(694, 868, smooth(seg(t, cuts[0] + 0.5, cuts[1] - 0.35))), d = Math.max(down(cuts[0]), down(cuts[1]));
            alpha(seg(t, 0.1, 0.4) * (1 - seg(t, 2.6, 2.9)), () => at(bx, lerp(1200, 1478, d), 0, 1, () => {
              // bench scraper, its face turned a little to the viewer
              poly([[-10, 0], [62, -46], [62, -270], [-10, -224]], STEEL);
              poly([[-10, 0], [62, -46], [62, -74], [-10, -28]], '#FFFFFF');
              line([[-10, -232], [62, -278]], 62, '#E9503A');
              line([[-8, -250], [58, -292]], 12, '#ffffff60');
            }));
          },
        },
        {
          title: 'لبه‌ها رو ببر زیرش',
          text: 'تا بزن و بچرخون تا روش صاف بشه؛ این‌طوری بعداً پاره نمی‌شه',
          duration: 8,
          draw(t) {
            const p = seg(t, 0.7, 5.3), n = 3, cyc = (p * n) % 1, push = p < 1 ? Math.sin(cyc * PI) : 0, d = (Math.floor(p * n) + smooth(cyc)) / n, k = p >= 1 ? 1 : d;
            ellipse(540, 1482, 430, 16, '#FFFDF6c0');
            const w = lerp(640, 500, k), h = lerp(300, 405, k);
            // loose edges, shorter after every fold
            for (const s of [-1, 1]) {
              const f = 1 - k;
              if (f > 0.02) {
                ellipse(540 + s * (w / 2 + 6 - push * 50), 1440, 92 * f + 10, 42 * f + 4, SHADE, -s * 0.15 + s * push * 0.5);
                ellipse(540 + s * (w / 2 + 2 - push * 50), 1434, 84 * f + 8, 34 * f + 3, DOUGH, -s * 0.15 + s * push * 0.5);
              }
            }
            dough(540, 1482, w, h, (1 - k) * 0.9, 2);
            // stretched skin: marks drift from the top down and under
            clip(() => c.ellipse(540, 1482 - h * 0.2, w / 2, h * 0.8, 0, PI, 0), () => {
              for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
                const q = (i / 3 + p * n * 0.5) % 1, a = -PI / 2 + s * lerp(0.25, 1.45, q);
                alpha(p > 0 && p < 1 ? Math.sin(q * PI) * 0.9 : 0, () => arc(540, 1482 - h * 0.2, w * 0.4, h * 0.64, a - 0.1, a + 0.1, 9, LIGHT));
              }
            });
            // arrows round the sides and under
            for (const s of [-1, 1]) alpha(seg(t, 0.3, 0.8) * (1 - seg(t, 5.6, 6.1)), () => {
              const x = 540 + s * (w / 2 + 128), y = 1230;
              curve(540 + s * (w / 2 - 30), 1090, x + s * 20, 1120, x, 1300, 15, YELLOW);
              poly([[x - 30, 1292], [x + 30, 1300], [x - s * 8, 1348]], YELLOW);
            });
            // fingertips pushing the edge under
            const on = seg(t, 0.4, 0.8) * (1 - seg(t, 5.4, 5.9));
            for (const s of [-1, 1]) alpha(on, () => {
              const x = 540 + s * (w / 2 + 92 - push * 96);
              for (let i = 2; i >= 0; i--) {
                line([[x + s * (150 + i * 10), 1396 - i * 20], [x + s * i * 14, 1462 - i * 22]], 48, SKIN2);
                line([[x + s * (150 + i * 10), 1393 - i * 20], [x + s * i * 14, 1459 - i * 22]], 40, SKIN);
              }
            });
            // turn it
            const r = seg(t, 0.8, 1.2) * (1 - seg(t, 5.6, 6.1));
            alpha(r, () => {
              const a = t * 2.2;
              c.setLineDash([46, 30]);
              c.lineDashOffset = -a * 60;
              arc(540, 900, 190, 52, 0.25, PI * 2 - 0.35, 15, '#FFF8E8');
              c.setLineDash([]);
              c.lineDashOffset = 0;
              poly([[700, 852], [764, 880], [700, 908]].map(([x, y]) => [x + 6, y - 4]), '#FFF8E8');
            });
            alpha(seg(t, 5.9, 6.4), () => label(540, 930, 'صاف و کشیده', 60, YELLOW, INK));
          },
        },
        {
          title: 'بذار استراحت کنن',
          text: 'تو سینی آردی، زیر حوله، ۲۰ تا ۲۵ دقیقه؛ عجله داری؟ حداقل ۵',
          duration: 7,
          timer: 20,
          table: false,
          draw(t) {
            const p = smooth(seg(t, 2.6, 6)), r = lerp(112, 136, p);
            rect(74, 916, 944, 640, 44, '#0000002e');
            rect(68, 900, 944, 640, 44, STEEL2);
            rect(92, 924, 896, 592, 30, STEEL);
            dust(130, 120, 950, 840, 540, 3, 7);
            const S = [[250, 1220], [540, 1220], [830, 1220]];
            S.forEach(([x, y], i) => {
              const q = easeOut(seg(t, 0.15 + i * 0.25, 0.6 + i * 0.25));
              if (q > 0) alpha(q, () => ballTop(x, y - (1 - q) * 200, r, 0, 0));
            });
            // towel drawn from the left, the last ball stays in view
            const q = smooth(seg(t, 1.4, 2.6)), edge = lerp(50, 676, q);
            if (q > 0) clip(
              () => {
                c.moveTo(50, 956);
                c.lineTo(edge, 956);
                for (let y = 956; y <= 1484; y += 12) c.lineTo(edge + Math.sin(y * 0.03) * 10, y);
                c.lineTo(50, 1484);
                c.closePath();
              },
              () => {
                rect(40, 940, 800, 560, 0, '#F7F4EA');
                for (let i = 0; i < 3; i++) { rect(40, 990 + i * 22, 800, 10, 0, '#5E97D2'); rect(40, 1400 + i * 22, 800, 10, 0, '#5E97D2'); }
                S.forEach(([x, y]) => {
                  ellipse(x + 10, y + 16, r * 1.1, r * 1.1, '#DCD5C2');
                  ellipse(x - 4, y - 4, r * 1.02, r * 1.02, '#FFFEF8');
                });
                rect(edge - 26, 940, 50, 560, 0, '#00000014');
              },
            );
            alpha(seg(t, 2, 2.4), () => at(540, 745, 0, 0.82, () => clock(0, 0, 0.34 * p)));
          },
        },
      ],
    };
  },
};

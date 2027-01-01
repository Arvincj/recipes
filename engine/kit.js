// Shared drawing kit. World: 1080 wide, objects stand on the table at y≈1480, visible box y 590–1580.
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)),
  seg = (t, a, b) => clamp((t - a) / (b - a)),
  easeOut = (x) => 1 - (1 - x) ** 3,
  easeIn = (x) => x * x,
  smooth = (x) => x * x * (3 - 2 * x),
  lerp = (a, b, x) => a + (b - a) * x;
const back = (x) => {
  const k = 1.5;
  return 1 + (k + 1) * (x - 1) ** 3 + k * (x - 1) ** 2;
};
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16)),
  mix = (a, b, x) => {
    a = hex(a);
    b = hex(b);
    return (
      '#' +
      a
        .map((v, i) =>
          Math.round(lerp(v, b[i], x))
            .toString(16)
            .padStart(2, '0'),
        )
        .join('')
    );
  };
const rand = (i) => {
  const s = Math.sin(i * 127.1 + 3.7) * 43758.5453;
  return s - Math.floor(s);
};

export const COLORS = {
  cream: '#FFF1D6',
  ink: '#2C1510',
  yolk: '#FFB22E',
  biscuit: '#E9B872',
  coffee: '#4A2413',
  chocolate: '#3A1B10',
};
export const mathKit = { clamp, seg, easeOut, easeIn, smooth, lerp, back, mix, rand };
export function createKit(c) {
  const CR = COLORS.cream,
    ES = COLORS.ink,
    YO = COLORS.yolk,
    BI = COLORS.biscuit,
    CF = COLORS.coffee,
    CH = COLORS.chocolate;
  function ellipse(x, y, a, b, f, r = 0) {
    c.fillStyle = f;
    c.beginPath();
    c.ellipse(x, y, Math.max(0, a), Math.max(0, b), r, 0, 7);
    c.fill();
  }
  function rect(x, y, w, h, r, f) {
    c.fillStyle = f;
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
  }
  function at(x, y, r, s, fn) {
    c.save();
    c.translate(x, y);
    c.rotate(r);
    c.scale(s, s);
    fn();
    c.restore();
  }
  function alpha(a, fn) {
    c.save();
    c.globalAlpha *= clamp(a);
    fn();
    c.restore();
  }
  function line(p, w, s) {
    c.strokeStyle = s;
    c.lineWidth = w;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.beginPath();
    p.forEach((q, i) => (i ? c.lineTo(...q) : c.moveTo(...q)));
    c.stroke();
  }
  function poly(p, f) {
    c.fillStyle = f;
    c.beginPath();
    p.forEach((q, i) => (i ? c.lineTo(...q) : c.moveTo(...q)));
    c.fill();
  }
  const BT = 930,
    BH = 540,
    BW = 780;
  function bowlPath() {
    const x = 540,
      w = BW / 2;
    c.beginPath();
    c.moveTo(x - w, BT);
    c.bezierCurveTo(x - w + 5, BT + BH * 0.7, x - w * 0.62, BT + BH, x - w * 0.35, BT + BH);
    c.lineTo(x + w * 0.35, BT + BH);
    c.bezierCurveTo(x + w * 0.62, BT + BH, x + w - 5, BT + BH * 0.7, x + w, BT);
  }
  function bowl(inner, over) {
    ellipse(540, BT + BH + 12, 330, 26, '#0003');
    c.fillStyle = '#ffffff1c';
    bowlPath();
    c.fill();
    c.save();
    bowlPath();
    c.lineTo(930, 300);
    c.lineTo(150, 300);
    c.clip();
    inner();
    c.restore();
    c.strokeStyle = '#ffffffa0';
    c.lineWidth = 9;
    bowlPath();
    c.stroke();
    line(
      [
        [136, BT],
        [944, BT],
      ],
      15,
      '#ffffffd0',
    );
    c.strokeStyle = '#ffffff75';
    c.lineWidth = 16;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(195, BT + 80);
    c.quadraticCurveTo(215, BT + 290, 300, BT + 410);
    c.stroke();
    over && over();
  }
  function liquid(y, f, t, amp = 8, foam = 0, top) {
    c.fillStyle = f;
    c.beginPath();
    c.moveTo(100, 1500);
    for (let x = 100; x <= 980; x += 10)
      c.lineTo(x, y + Math.sin(x * 0.016 + t * 7) * amp + Math.sin(x * 0.031 - t * 5) * amp * 0.5);
    c.lineTo(980, 1500);
    c.fill();
    if (foam > 0)
      for (let i = 0; i < 12; i++)
        ellipse(150 + i * 72, y + 10 + rand(i) * 20, foam * (50 + rand(i + 9) * 28), foam * (38 + rand(i + 4) * 30), top || f);
  }
  function whisk(x, y, r) {
    at(x, y, r, 1, () => {
      for (const w of [95, 58, 20]) {
        c.strokeStyle = '#DDE5E6';
        c.lineWidth = 8;
        c.beginPath();
        c.moveTo(-10, -290);
        c.bezierCurveTo(-w * 1.5, -120, -w, 0, 0, 0);
        c.bezierCurveTo(w, 0, w * 1.5, -120, 10, -290);
        c.stroke();
      }
      rect(-25, -360, 50, 85, 14, '#AEBBBD');
      rect(-29, -620, 58, 275, 29, '#D9482F');
      rect(-16, -600, 12, 220, 6, '#ffffff50');
    });
  }
  function spatula(x, y, r) {
    at(x, y, r, 1, () => {
      rect(-18, -620, 36, 440, 18, '#C98A4B');
      rect(-62, -210, 124, 230, [30, 30, 55, 20], '#D9482F');
      rect(-44, -180, 14, 150, 7, '#ffffff50');
    });
  }
  function egg(x, y, s = 1) {
    at(x, y, 0, s, () => {
      c.fillStyle = '#F6DCC0';
      c.beginPath();
      c.moveTo(0, -62);
      c.bezierCurveTo(38, -62, 50, -5, 50, 15);
      c.bezierCurveTo(50, 75, -50, 75, -50, 15);
      c.bezierCurveTo(-50, -5, -38, -62, 0, -62);
      c.fill();
      ellipse(-18, -14, 9, 19, '#ffffff90', 0.3);
    });
  }
  function eggHalf(x, y, r) {
    at(x, y, r, 1, () => {
      c.fillStyle = '#F6DCC0';
      c.beginPath();
      c.moveTo(-88, 0);
      for (let i = 0; i <= 8; i++) c.lineTo(-88 + i * 22, i % 2 ? -16 : 4);
      c.bezierCurveTo(88, 125, -88, 125, -88, 0);
      c.fill();
    });
  }
  function ladyfinger(x, y, w, h, soak, sd = 0) {
    rect(x, y, w, h, h * 0.48, BI);
    c.save();
    c.beginPath();
    c.roundRect(x, y, w, h, h * 0.48);
    c.clip();
    c.fillStyle = '#7A4220';
    c.fillRect(x, y, w, h * soak);
    rect(x, y + h * 0.72, w, h * 0.4, 0, '#00000018');
    for (let i = 0; i < 12; i++)
      ellipse(x + 18 + rand(i + sd) * (w - 36), y + 10 + rand(i + sd + 50) * h * 0.5, 4, 3, soak > 0.5 ? '#ffffff35' : '#fff6e0');
    c.restore();
  }
  function coffeePot(x, y, r) {
    at(x, y, r, 1, () => {
      c.strokeStyle = '#22100B';
      c.lineWidth = 24;
      c.beginPath();
      c.ellipse(118, -10, 58, 72, 0, -1.5, 1.6);
      c.stroke();
      poly(
        [
          [-100, -95],
          [100, -95],
          [125, 105],
          [-125, 105],
        ],
        '#C9D2D3',
      );
      poly(
        [
          [-100, -95],
          [-165, -85],
          [-108, -25],
        ],
        '#AEBBBD',
      );
      rect(-106, -122, 212, 32, 12, '#AEBBBD');
      ellipse(0, -132, 20, 20, '#22100B');
      poly(
        [
          [-78, -75],
          [-55, -75],
          [-72, 85],
          [-98, 85],
        ],
        '#ffffff80',
      );
    });
  }
  function stream(x, y0, y1, w, f, t) {
    if (y1 <= y0) return;
    const p = [];
    c.strokeStyle = f;
    c.lineWidth = w;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x, y0);
    for (let y = y0; y <= y1; y += 14) c.lineTo(x + Math.sin(y * 0.03 - t * 16) * 3, y);
    c.stroke();
  }
  function curl(x, y, s, r, f = CH) {
    at(x, y, r, s, () => {
      c.strokeStyle = f;
      c.lineWidth = 8;
      c.lineCap = 'round';
      c.beginPath();
      c.arc(0, 0, 13, 0, 3.6);
      c.stroke();
    });
  }
  function sprinkle(t, a, b, yT, yB, x0, x1, n = 90) {
    for (let i = 0; i < n; i++) {
      const s = a + rand(i) * (b - a),
        q = (t - s) / 0.7;
      if (q < 0 || q > 1) continue;
      ellipse(
        x0 + rand(i + 300) * (x1 - x0),
        lerp(yT, yB, q),
        4 + rand(i + 5) * 3,
        4 + rand(i + 5) * 3,
        i % 2 ? '#8B4A25' : '#A8623A',
      );
    }
  }
  function sieve(x, y) {
    c.fillStyle = '#AEBBBD';
    c.beginPath();
    c.arc(x, y, 130, 0, Math.PI);
    c.fill();
    c.fillStyle = '#8B4A25';
    c.beginPath();
    c.ellipse(x, y, 112, 30, 0, 0, 7);
    c.fill();
    rect(x - 142, y - 12, 284, 22, 11, '#DDE5E6');
    rect(x + 135, y - 13, 230, 26, 13, '#D9482F');
  }

  // Coffee mug on a saucer; level 0–1
  function mug(level) {
    c.fillStyle = '#0003';
    ellipse(540, 1492, 360, 30, '#0003');
    ellipse(540, 1470, 350, 42, '#DAD5CB');
    c.strokeStyle = '#F7F3EA';
    c.lineWidth = 42;
    c.beginPath();
    c.ellipse(790, 1210, 95, 110, 0, -1.6, 1.7);
    c.stroke();
    rect(290, 1030, 500, 430, [20, 20, 190, 190], '#F7F3EA');
    ellipse(540, 1035, 250, 52, '#DAD5CB');
    c.save();
    c.beginPath();
    c.ellipse(540, 1038, 232, 42, 0, 0, 7);
    c.clip();
    ellipse(540, 1085 - level * 40, 232 * (0.7 + 0.3 * level), 42, CF);
    ellipse(470, 1075 - level * 45, 70, 8, '#7A4220');
    c.restore();
  }
  function steam(t, x = 540, y = 960) {
    for (let i = 0; i < 3; i++) {
      const q = [];
      for (let k = 0; k < 170; k += 8) q.push([x - 90 + i * 90 + Math.sin(k * 0.04 + t * 4 + i) * 16, y - k]);
      line(q, 13, '#fff');
    }
  }
  function measuringCup(x, y, tilt = -0.9) {
    at(x, y, tilt, 1, () => {
      rect(-75, -70, 150, 150, [8, 8, 40, 40], '#6FB0C9');
      ellipse(0, -70, 75, 18, '#fff');
    });
  }
  // Fridge; closed 0–1, content() draws what stands on the lower shelf around x 370, y 1258
  function fridge(closed, content) {
    const k = closed;
    ellipse(370, 1560, 300, 24, '#0003');
    rect(110, 700, 520, 850, 40, '#C9D9DD');
    rect(140, 730, 460, 790, 24, mix('#F3FBFF', '#7FA3B0', k));
    for (const y of [985, 1260]) rect(140, y, 460, 12, 0, '#9FBCC5');
    content && content();
    ellipse(230, 945, 40, 40, '#D9482F');
    ellipse(325, 945, 40, 40, '#4FA36B');
    rect(430, 830, 80, 155, [30, 30, 8, 8], '#FFF9EA');
    const w = 520 * Math.abs(Math.cos((1 - k) * 1.9 + 0)),
      sd = Math.cos((1 - k) * 1.9);
    if (k > 0) {
      const g = w * (sd > 0 ? 1 : -1);
      const x = 110;
      poly(
        [
          [x, 700],
          [x + g, 700 - (1 - k) * 50],
          [x + g, 1550 + (1 - k) * 50],
          [x, 1550],
        ],
        '#E4EEF0',
      );
      if (k > 0.98) {
        rect(110, 700, 520, 850, 40, '#E4EEF0');
        rect(570, 980, 24, 260, 12, '#8FA9B0');
        rect(140, 735, 16, 500, 8, '#ffffff');
      }
    }
  }
  // Clock; hours = how far the hour hand has moved from 12, sweep shaded
  function clock(x, y, hours) {
    const h = hours;
    at(x, y, 0, 1, () => {
      ellipse(0, 0, 165, 165, CR);
      c.fillStyle = '#FFB22E';
      c.beginPath();
      c.moveTo(0, 0);
      c.arc(0, 0, 142, -1.5708, -1.5708 + (h * Math.PI) / 6);
      c.fill();
      for (let i = 0; i < 12; i++) at(0, 0, (i * Math.PI) / 6, 1, () => rect(-4, -150, 8, i % 3 ? 16 : 28, 4, ES));
      at(0, 0, (h * Math.PI) / 6, 1, () => rect(-8, -88, 16, 98, 8, ES));
      at(0, 0, h * Math.PI * 2, 1, () => rect(-5, -128, 10, 140, 5, '#D9482F'));
      ellipse(0, 0, 14, 14, ES);
    });
  }
  // Word on a pill, centred on x,y; canvas text uses the page font
  function label(x, y, text, size = 44, bg = '#FFFFFF', fg = ES) {
    c.save();
    c.font = `800 ${size}px Vazirmatn, Tahoma, sans-serif`;
    c.direction = 'rtl';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    const w = c.measureText(text).width + size;
    rect(x - w / 2, y - size * 0.85, w, size * 1.7, size * 0.85, bg);
    c.fillStyle = fg;
    c.fillText(text, x, y + size * 0.06);
    c.restore();
  }
  // Chef's knife lying flat: cutting edge along y 0 from x -440 to 0, handle to the right
  function knife(x, y, r = 0, s = 1) {
    at(x, y, r, s, () => {
      c.fillStyle = '#DDE5E6';
      c.beginPath();
      c.moveTo(-440, 0);
      c.quadraticCurveTo(-330, -92, -180, -96);
      c.lineTo(10, -96);
      c.lineTo(10, 0);
      c.fill();
      poly([[-440, 0], [-395, -30], [10, -30], [10, 0]], '#F7FAFA');
      rect(4, -100, 26, 92, 6, '#8F9DA0');
      rect(24, -96, 230, 62, [8, 26, 30, 12], '#2B2326');
      for (const k of [70, 130, 190]) ellipse(k, -65, 8, 8, '#AEBBBD');
    });
  }
  // Cow facing left, feet on y 1470. cuts: { neck, shoulder, round, sirloin, fillet }, each 0–1 lights that part up
  function cow(cuts = {}, lit = '#E4473C', body = '#F3E6D3', dark = '#B99F84') {
    const path = () => {
      c.beginPath();
      c.moveTo(262, 850);
      c.bezierCurveTo(330, 800, 420, 842, 520, 846);
      c.bezierCurveTo(640, 852, 760, 826, 860, 842);
      c.bezierCurveTo(930, 856, 946, 930, 940, 1040);
      c.bezierCurveTo(936, 1120, 905, 1180, 912, 1260);
      c.lineTo(905, 1462);
      c.lineTo(838, 1462);
      c.lineTo(828, 1290);
      c.bezierCurveTo(815, 1230, 780, 1200, 740, 1190);
      c.bezierCurveTo(660, 1222, 570, 1222, 492, 1200);
      c.lineTo(476, 1462);
      c.lineTo(410, 1462);
      c.lineTo(398, 1230);
      c.bezierCurveTo(350, 1200, 320, 1150, 306, 1085);
      c.bezierCurveTo(290, 1040, 260, 1020, 236, 990);
      c.closePath();
    };
    ellipse(560, 1472, 420, 20, '#0003');
    line([[934, 880], [978, 960], [972, 1120]], 15, dark);
    ellipse(970, 1140, 17, 36, dark);
    for (const x of [512, 770]) poly([[x, 1150], [x + 76, 1150], [x + 62, 1462], [x + 6, 1462]], dark);
    c.fillStyle = body;
    path();
    c.fill();
    c.save();
    path();
    c.clip();
    const parts = {
      neck: [[200, 780], [372, 780], [392, 960], [352, 1120], [290, 1120], [200, 1000]],
      shoulder: [[372, 780], [528, 780], [536, 1225], [380, 1225], [352, 1120], [392, 960]],
      sirloin: [[626, 780], [806, 780], [792, 958], [626, 958]],
      fillet: [[606, 976], [792, 966], [786, 1030], [690, 1046], [606, 1004]],
      round: [[806, 780], [960, 780], [960, 1240], [822, 1250], [786, 1180], [786, 1030]],
    };
    for (const [k, p] of Object.entries(parts)) {
      if (cuts[k] > 0) alpha(cuts[k], () => poly(p, lit));
      c.setLineDash([16, 14]);
      if (k in cuts) line([...p, p[0]], 6, cuts[k] > 0.5 ? '#fff' : dark);
      c.setLineDash([]);
    }
    c.restore();
    for (const x of [410, 838]) rect(x, 1440, 68, 32, 6, '#4A3A33');
    // head
    at(214, 905, 0.42, 1, () => {
      poly([[38, -66], [60, -128], [76, -60]], '#D9C9A8');
      ellipse(92, -34, 50, 21, dark, -0.35);
      rect(-62, -76, 128, 200, [54, 60, 50, 50], body);
      rect(-64, 66, 126, 72, 34, '#E2A99B');
      ellipse(-34, 98, 8, 11, '#7A4A42');
      ellipse(10, 104, 8, 11, '#7A4A42');
      ellipse(-22, -6, 10, 13, ES);
    });
  }
  return {
    c,
    ...mathKit,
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
    label,
    knife,
    cow,
  };
}

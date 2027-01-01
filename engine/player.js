// Plays one recipe: cover → ingredients → steps → done.
import { createKit, mathKit } from './kit.js';
const { seg, smooth, mix, clamp } = mathKit;
const fa = (n) => n.toLocaleString('fa-IR', { maximumFractionDigits: 1 });
const store = {
  get(k) {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set(k, v) {
    try {
      v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v);
    } catch {
      /* storage blocked */
    }
  },
};
const h = (tag, props = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) k in e && k !== 'list' ? (e[k] = v) : e.setAttribute(k, v);
  e.append(...kids);
  return e;
};
const ICON = {
  home: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
  again:
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.6-5.9M4 3.5V8h4.5"/></svg>',
};
const TABLE_Y = 1440; // world y where the table starts
const BOX = { x: 40, y: 585, w: 1000, h: 1000 }; // world box that must stay visible

export function play(recipe, id) {
  const p = recipe.palette;
  const root = document.documentElement.style;
  for (const [k, v] of [
    ['bg', p.bg],
    ['list', p.list],
    ['text', p.text],
    ['accent', p.accent],
    ['on-accent', p.onAccent],
  ])
    root.setProperty('--' + k, v);

  const canvas = h('canvas', { 'aria-hidden': 'true' });
  const ctx = canvas.getContext('2d');
  const art = recipe.art(createKit(ctx));
  const views = [
    { kind: 'cover', bg: p.cover, duration: 4, draw: art.cover },
    { kind: 'list', bg: p.list, duration: 8 },
    ...art.steps.map((s, i) => ({ kind: 'step', bg: p.bg, table: true, n: i + 1, ...s })),
    { kind: 'done', bg: p.cover, duration: 5, draw: art.done },
  ];
  const steps = art.steps.length;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scaled = !!recipe.servings; // recipes without amounts have no servings
  const { base, step: sStep, min, max } = recipe.servings || { base: 1, step: 1, min: 1, max: 1 };
  const per = recipe.servings?.unit || 'نفر'; // what the servings number counts: people, or e.g. grams
  let servings = clamp(+store.get(id + ':servings') || base, min, max);
  let at = 0,
    start = 0,
    from = p.cover,
    auto = false,
    raf = 0,
    lock = null;

  // ---- amounts
  const amount = (g) => (g.amount == null ? g.note : `${fa((g.amount * servings) / base)} ${g.unit}`);
  const fill = (s) =>
    s.replace(/\{(\w+)\}/g, (_, k) => {
      const g = recipe.ingredients.find((x) => x.id === k);
      return g.unit === 'عدد' ? fa((g.amount * servings) / base) : amount(g);
    });

  // ---- DOM
  const bars = h('div', { className: 'bars' });
  const barFills = art.steps.map((s, i) => {
    const b = h('b');
    bars.append(
      h('button', { type: 'button', 'aria-label': `مرحله‌ی ${fa(i + 1)}: ${s.title}`, onclick: () => go(i + 2) }, h('i', {}, b)),
    );
    return b;
  });
  const autoBtn = h('button', {
    type: 'button',
    className: 'auto',
    textContent: 'پخش خودکار',
    'aria-pressed': 'false',
    onclick: () => setAuto(!auto),
  });
  const words = h('div', { className: 'words', 'aria-live': 'polite' });
  const stage = h('div', { className: 'stage' });
  const list = h('div', { className: 'list' });
  const prev = h('button', { type: 'button', textContent: 'قبلی', onclick: () => go(at - 1) });
  const again = h('button', {
    type: 'button',
    className: 'again',
    innerHTML: ICON.again,
    'aria-label': 'پخش دوباره‌ی این مرحله',
    onclick: () => replay(),
  });
  const next = h('button', { type: 'button', className: 'next', onclick: () => go(at === views.length - 1 ? 0 : at + 1) });
  const player = h(
    'main',
    { className: 'player' },
    canvas,
    h('div', { className: 'top' }, h('a', { href: '../', innerHTML: ICON.home, 'aria-label': 'همه‌ی دستورها' }), bars, autoBtn),
    words,
    stage,
    list,
    h('div', { className: 'nav' }, prev, again, next),
  );
  const full = h('section', { className: 'full' });
  document.body.replaceChildren(player, full);

  function renderAmounts() {
    const change = (d) => () => {
      servings = clamp(servings + d, min, max);
      store.set(id + ':servings', servings);
      renderAmounts();
    };
    const keep = new Set([...list.querySelectorAll('[aria-pressed=true]')].map((b) => b.dataset.id));
    const ul = h('ul');
    for (const g of recipe.ingredients) {
      const ic = h('canvas', { width: 126, height: 126, 'aria-hidden': 'true' });
      const k = ic.getContext('2d');
      k.translate(63, 63);
      k.scale(1.02, 1.02);
      recipe.art(createKit(k)).icons[g.id]?.();
      const b = h(
        'button',
        { type: 'button', 'aria-pressed': String(keep.has(g.id)) },
        ic,
        h('span', { textContent: g.name }),
        h('b', { textContent: amount(g) }),
      );
      b.dataset.id = g.id;
      b.onclick = () => b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
      ul.append(h('li', {}, b));
    }
    const minus = h('button', {
      type: 'button',
      textContent: '−',
      'aria-label': 'مقدار کمتر',
      disabled: servings <= min,
      onclick: change(-sStep),
    });
    const plus = h('button', {
      type: 'button',
      textContent: '+',
      'aria-label': 'مقدار بیشتر',
      disabled: servings >= max,
      onclick: change(sStep),
    });
    list.replaceChildren(
      ...(scaled ? [h('div', { className: 'serv' }, plus, h('span', { textContent: `${fa(servings)} ${per}`, 'aria-live': 'polite' }), minus)] : []),
      ul,
    );
    if (recipe.warning) list.append(h('p', { className: 'warn', textContent: recipe.warning }));
    full.replaceChildren(
      h(
        'div',
        {},
        h('h2', { textContent: 'متن کامل دستور' }),
        h('h3', { textContent: scaled ? `مواد لازم برای ${fa(servings)} ${per}` : 'مواد لازم' }),
        h('ul', {}, ...recipe.ingredients.map((g) => h('li', { textContent: `${g.name}: ${amount(g)}` }))),
        h('h3', { textContent: 'طرز تهیه' }),
        h('ol', {}, ...art.steps.map((s) => h('li', { textContent: `${s.title}. ${fill(s.text)}` }))),
        ...(recipe.warning ? [h('p', { textContent: recipe.warning })] : []),
      ),
    );
  }

  // ---- timer (survives a reload)
  let tick = 0;
  function timerButton(v) {
    const key = `${id}:timer:${v.n}`;
    const b = h('button', { type: 'button', className: 'timer' });
    const label = v.timer % 60 ? `${fa(v.timer)} دقیقه` : `${fa(v.timer / 60)} ساعت`;
    const show = () => {
      const end = +store.get(key) || b.end || 0;
      b.classList.toggle('on', !!end);
      if (!end) return void (b.textContent = `شروع تایمر ${label}`);
      const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      if (!left) return void (b.textContent = 'آماده‌ست!');
      const two = (n) => n.toLocaleString('fa-IR', { minimumIntegerDigits: 2 });
      const clockAt = new Date(end).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' });
      b.textContent = `${fa(Math.floor(left / 3600))}:${two(Math.floor(left / 60) % 60)}:${two(left % 60)} مونده، ساعت ${clockAt} آماده‌ست`;
    };
    b.onclick = () => {
      const on = +store.get(key) || b.end;
      b.end = on ? 0 : Date.now() + v.timer * 60000;
      store.set(key, on ? null : b.end);
      show();
    };
    show();
    tick = setInterval(show, 1000);
    return b;
  }

  // ---- navigation
  function go(i, user = true) {
    if (i < 0 || i >= views.length) return;
    if (user && auto && i === 0) setAuto(false);
    from = views[at].bg;
    at = i;
    const v = views[i];
    clearInterval(tick);
    words.className = 'words' + (v.kind === 'cover' || v.kind === 'done' ? ' big' : '');
    if (v.kind === 'cover')
      words.replaceChildren(
        h('h1', { textContent: recipe.title }),
        h('p', { textContent: recipe.tagline }),
        h('p', {
          className: 'facts',
          textContent: [`${fa(steps)} مرحله`, scaled && `برای ${fa(servings)} ${per}`, recipe.waitText].filter(Boolean).join('، '),
        }),
      );
    if (v.kind === 'list') words.replaceChildren(h('h2', { textContent: 'مواد لازم' }));
    if (v.kind === 'step')
      words.replaceChildren(
        h('span', { className: 'num', textContent: fa(v.n) }),
        h('h2', { textContent: v.title }),
        h('p', { textContent: fill(v.text) }),
        ...(v.timer ? [timerButton(v)] : []),
      );
    if (v.kind === 'done')
      words.replaceChildren(h('h2', { textContent: recipe.done.title }), h('p', { textContent: recipe.done.text }));
    void words.offsetWidth;
    words.classList.add('in');
    stage.hidden = v.kind === 'list';
    list.hidden = v.kind !== 'list';
    prev.hidden = i === 0;
    again.hidden = v.kind !== 'step';
    bars.style.visibility = v.kind === 'step' ? '' : 'hidden';
    next.textContent =
      v.kind === 'cover'
        ? 'شروع'
        : v.kind === 'list'
          ? 'بریم آشپزی'
          : v.kind === 'done'
            ? 'از اول'
            : v.n === steps
              ? 'تموم شد'
              : 'مرحله‌ی بعد';
    history.replaceState(null, '', i ? '#' + i : location.pathname + location.search);
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', v.bg);
    wake();
    replay();
  }
  function replay() {
    start = performance.now();
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(frame);
  }
  function setAuto(on) {
    auto = on;
    autoBtn.setAttribute('aria-pressed', String(on));
    if (on) views[at].kind === 'done' ? go(0, false) : replay();
  }
  async function wake() {
    try {
      if (at && !lock && document.visibilityState === 'visible') {
        lock = await navigator.wakeLock.request('screen');
        lock.onrelease = () => (lock = null);
      }
    } catch {
      lock = null;
    }
  }

  // ---- drawing
  let W = 0,
    H = 0,
    view = { s: 1, x: 0, y: 0 };
  function measure() {
    const r = player.getBoundingClientRect(),
      b = stage.getBoundingClientRect(),
      d = Math.min(devicePixelRatio || 1, 2);
    if (W !== r.width || H !== r.height || canvas.d !== d) {
      W = r.width;
      H = r.height;
      canvas.d = d;
      canvas.width = W * d;
      canvas.height = H * d;
    }
    if (stage.hidden) return;
    const s = Math.min(b.width / BOX.w, b.height / BOX.h);
    view = {
      s,
      x: b.left - r.left + (b.width - BOX.w * s) / 2 - BOX.x * s,
      y: b.top - r.top + (b.height - BOX.h * s) / 2 - BOX.y * s,
    };
  }
  function paint(i, t) {
    const v = views[i],
      d = canvas.d;
    measure();
    ctx.setTransform(d, 0, 0, d, 0, 0);
    ctx.globalAlpha = 1;
    ctx.fillStyle = mix(from, v.bg, smooth(seg(t, 0, 0.45)));
    ctx.fillRect(0, 0, W, H);
    if (v.table) {
      const y = view.y + TABLE_Y * view.s;
      ctx.fillStyle = '#00000026';
      ctx.fillRect(0, y, W, H - y);
    }
    if (!v.draw) return;
    ctx.setTransform(d * view.s, 0, 0, d * view.s, d * view.x, d * view.y);
    ctx.globalAlpha = v.continues || reduced ? 1 : seg(t, 0, 0.3);
    v.draw(t);
  }
  function frame(now) {
    const v = views[at];
    const t = reduced && !auto ? v.duration : Math.max(0, (now - start) / 1000);
    paint(at, t);
    barFills.forEach((b, k) => {
      const n = at - 2;
      b.style.width = (v.kind === 'done' || k < n ? 100 : k === n ? (auto ? clamp(t / v.duration) * 100 : 100) : 0) + '%';
    });
    if (auto && t >= v.duration) {
      if (at < views.length - 1) return go(at + 1, false);
      setAuto(false);
    }
    // motion such as whisking keeps going for a while, then rests to save battery
    if (!(reduced && !auto) && t < v.duration + 20) raf = requestAnimationFrame(frame);
  }
  const redraw = () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(frame);
  };
  new ResizeObserver(redraw).observe(player);

  // ---- input (RTL: forward is to the left)
  addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowLeft') go(at + 1);
    if (e.key === 'ArrowRight') go(at - 1);
  });
  let sx = null,
    sy = 0;
  player.addEventListener('pointerdown', (e) => {
    sx = e.clientX;
    sy = e.clientY;
  });
  player.addEventListener('pointerup', (e) => {
    if (sx === null) return;
    const dx = e.clientX - sx,
      dy = e.clientY - sy;
    sx = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(at + (dx > 0 ? 1 : -1));
  });
  player.addEventListener('pointercancel', () => (sx = null));
  player.style.touchAction = 'pan-y';
  document.addEventListener('visibilitychange', () => wake());

  renderAmounts();
  go(clamp(parseInt(location.hash.slice(1)) || 0, 0, views.length - 1), false);
  // used by tools/build.py for cover pictures and by frame checks
  window.recipeTest = {
    views: views.length,
    still(i, t) {
      go(i, false);
      cancelAnimationFrame(raf);
      from = views[i].bg;
      paint(i, t);
    },
  };
}

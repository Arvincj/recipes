const grid = document.querySelector('.cards');
const search = document.querySelector('.search');
const norm = (s) =>
  s
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/\u200c/g, ' ')
    .toLowerCase();
const res = await fetch('recipes.json');
const recipes = await res.json();
function render(q = '') {
  const words = norm(q).split(/\s+/).filter(Boolean);
  const hit = recipes.filter((r) =>
    words.every((w) => norm([r.title, r.tagline, ...r.tags, ...r.ingredients].join(' ')).includes(w)),
  );
  grid.classList.toggle('single', recipes.length === 1);
  grid.replaceChildren(
    ...hit.map((r) => {
      const a = document.createElement('a');
      a.className = 'card';
      a.href = `${r.id}/`;
      a.style = `--card:${r.palette.cover};--card-text:${r.palette.text};--card-accent:${r.palette.accent}`;
      const box = document.createElement('div');
      for (const [tag, cls, text] of [
        ['h2', '', r.title],
        ['p', '', r.tagline],
        ['p', 'meta', r.facts],
      ]) {
        const e = document.createElement(tag);
        e.className = cls;
        e.textContent = text;
        box.append(e);
      }
      const img = new Image(800, 800);
      img.src = `${r.id}/cover.webp`;
      img.alt = '';
      a.append(box, img);
      const li = document.createElement('li');
      li.append(a);
      return li;
    }),
  );
  if (!hit.length) grid.textContent = 'دستوری با این اسم یا ماده پیدا نشد.';
}
search.hidden = recipes.length < 4; // pointless with a handful of cards
search.oninput = () => render(search.value);
render();

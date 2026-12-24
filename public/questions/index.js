// Kérdésbank: a témák adatfájljaiból állítja elő a kérdéseket.
// Az adatfájlok formátumát a README „Kérdések bővítése” része írja le.
export const TOPICS = {
  'Filmek': 'filmek', 'Földrajz': 'foldrajz', 'Állatok': 'allatok', 'Magyar történelem': 'magyar-tortenelem',
  'Zene': 'zene', 'Tudomány': 'tudomany', 'Étel és ital': 'etel-es-ital', 'Sport': 'sport',
  'Világtörténelem': 'vilagtortenelem', 'Irodalom': 'irodalom', 'Űrkutatás': 'urkutatas', 'Technika': 'technika',
  'Mesék és mondák': 'mesek-es-mondak', 'Mitológia': 'mitologia', 'Autók': 'autok', 'Nyelvek': 'nyelvek', 'Sorozatok': 'sorozatok',
  'Videójátékok': 'videojatekok', 'Emberi test': 'emberi-test', 'Művészet': 'muveszet', 'Magyarország': 'magyarorszag',
  'Szólások és szavak': 'szolasok-es-szavak',
};

const parse = (s) => s.trim().split('\n').map((l) => l.split('|').map((c) => c.trim()));
const uniq = (a) => [...new Set(a)];
const shuffle = (a) => {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
};
const hash = (s) => { let h = 5381; for (const c of s) h = (Math.imul(h, 33) ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
const upper = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const article = (s) => (/^[aáeéiíoóöőuúüű]/i.test(s) || /^(1$|5|1\d{3}$)/.test(s) ? 'az ' : 'a ') + s;
const year = (v) => (/^-\d+$/.test(v) ? 'i. e. ' + v.slice(1) : v);
// {0}: oszlop értéke, {a0}: névelővel, {A0}: nagybetűs névelővel
const fill = (t, row) => t.replace(/\{([aA]?)(\d)\}/g, (_, k, i) => {
  const v = year(row[i]);
  return k === 'a' ? article(v) : k === 'A' ? upper(article(v)) : v;
});
const columns = (t) => uniq([...t.matchAll(/\{[aA]?(\d)\}/g)].map((m) => +m[1]));
// Kiszűri, amikor a kérdés szövege elárulja a választ.
const leaks = (q, a) => { const w = a.toLowerCase(); return w.length > 3 && q.toLowerCase().includes(w.slice(0, Math.max(4, w.length - 2))); };

function tableItems(set, si) {
  const rows = parse(set.rows), out = [];
  (set.ask || []).forEach(([q, ansCol, expl, opt = {}], qi) => {
    const cols = columns(q);
    const usable = rows.filter((r) => r[ansCol] && cols.every((c) => r[c]) && (!opt.only || r[opt.only[0]]));
    const subject = (r) => (opt.only ? r[opt.only[0]] : cols.map((c) => r[c]).join('|'));
    const seen = new Set();
    usable.forEach((r) => {
      if (opt.only && r[opt.only[0]] !== opt.only[1]) return;
      const text = upper(fill(q, r)), id = subject(r) + '>' + r[ansCol];
      if (seen.has(id) || leaks(text, r[ansCol])) return;
      seen.add(id);
      const right = new Set(usable.filter((x) => subject(x) === subject(r)).map((x) => x[ansCol]));
      const others = usable.filter((x) => !right.has(x[ansCol]) && subject(x) !== subject(r));
      const all = uniq(others.map((x) => x[ansCol]));
      if (all.length < 3) return;
      out.push({key: `${si}.${qi}.${hash(id)}`, fact: `${si}.${hash(r[0])}`, set: si, make: () => {
        let pool;
        if (opt.near) pool = shuffle([...all].sort((a, b) => Math.abs(a - r[ansCol]) - Math.abs(b - r[ansCol])).slice(0, 6));
        else {
          const same = opt.group === undefined ? [] : uniq(others.filter((x) => x[opt.group] === r[opt.group]).map((x) => x[ansCol]));
          pool = uniq([...shuffle(same), ...shuffle(all)]);
        }
        return {question: text, options: [r[ansCol], ...pool.slice(0, 3)].map((o) => upper(year(o))), explanation: upper(fill(expl, r))};
      }});
    });
  });
  if (set.order) {
    const o = set.order, list = rows.filter((r) => r[o.value]).map((r) => ({label: r[o.label], v: +r[o.value], raw: r[o.value]}));
    const apart = (a, b) => (o.ratio ? Math.max(a, b) / Math.min(a, b) >= o.ratio : Math.abs(a - b) >= o.gap);
    const show = (x) => (o.unit ? (o.approx ? 'kb. ' : '') + x.v.toLocaleString('hu-HU') + o.unit : year(x.raw));
    ['min', 'max'].forEach((dir) => list.forEach((r) => {
      const others = list.filter((x) => x.label !== r.label && apart(x.v, r.v) && (dir === 'min' ? x.v > r.v : x.v < r.v));
      if (uniq(others.map((x) => x.label)).length < 3) return;
      out.push({key: `${si}.${dir}.${hash(r.label)}`, fact: `${si}.${hash(r.label)}`, set: si + dir, make: () => {
        const pick = [];
        for (const x of shuffle(others)) if (pick.length < 3 && !pick.some((p) => p.label === x.label)) pick.push(x);
        const sorted = [r, ...pick].sort((a, b) => (dir === 'min' ? a.v - b.v : b.v - a.v));
        const explanation = o.noval ? 'Sorrendben: ' + sorted.map((x) => x.label).join(', ') + '.'
          : sorted.map((x) => `${upper(x.label)}: ${show(x)}`).join('; ') + '.';
        return {question: o[dir], options: [r, ...pick].map((x) => upper(x.label)), explanation};
      }});
    }));
  }
  return out;
}

function neighborItems(set, si) {
  const rows = parse(set.neighbors).map(([name, list, group]) => ({name, list: list.split(','), group}));
  const out = [];
  rows.forEach((r) => {
    const far = rows.filter((x) => x.group === r.group && x.name !== r.name && !r.list.includes(x.name) && !x.list.includes(r.name)).map((x) => x.name);
    const explanation = `Szomszédai közé tartozik: ${r.list.join(', ')}.`;
    if (far.length >= 3) out.push({key: `${si}.y.${hash(r.name)}`, fact: `${si}.${hash(r.name)}`, set: si, make: () => ({
      question: set.q.replace('{0}', r.name), options: [shuffle(r.list)[0], ...shuffle(far).slice(0, 3)], explanation})});
    if (r.list.length >= 3 && far.length) out.push({key: `${si}.n.${hash(r.name)}`, fact: `${si}.${hash(r.name)}`, set: si, make: () => ({
      question: set.not.replace('{0}', r.name), options: [shuffle(far)[0], ...shuffle(r.list).slice(0, 3)], explanation})});
  });
  return out;
}

const quizItems = (set, si) => parse(set.quiz).map(([question, a, b, c, d, explanation = '']) => ({
  key: `${si}.k.${hash(question)}`, fact: `${si}.${hash(question)}`, set: si, quiz: true,
  make: () => ({question, options: [a, b, c, d], explanation}),
}));

export const buildItems = (sets) => sets.flatMap((s, i) => (s.quiz ? quizItems(s, i) : s.neighbors ? neighborItems(s, i) : tableItems(s, i)));

const cache = {};
export async function loadTopic(topic) {
  const file = TOPICS[topic];
  if (!file) throw new Error('Ismeretlen téma: ' + topic);
  return cache[file] ||= buildItems((await import(`./${file}.js`)).default);
}

// Választ egy még nem látott kérdést. A used tömb a téma már feltett kérdéseinek kulcsait tartja, és itt bővül.
// Ha a téma minden kérdése elfogyott, elölről kezdi.
export async function pickQuestion(topic, used) {
  const items = await loadTopic(topic);
  const seen = new Set(used);
  let left = items.filter((i) => !seen.has(i.key));
  if (!left.length) { used.length = 0; left = items; }
  const byKey = new Map(items.map((i) => [i.key, i]));
  const past = used.map((k) => byKey.get(k)).filter(Boolean);
  // Ugyanaz a tény más megfogalmazásban csak akkor jöjjön, ha már nincs új.
  const facts = new Set(past.map((i) => i.fact));
  const fresh = left.filter((i) => !facts.has(i.fact));
  if (fresh.length) left = fresh;
  // Ne jöjjön kétszer egymás után ugyanaz a kérdéstípus.
  const last = past.at(-1)?.set;
  const other = left.filter((i) => i.set !== last);
  if (other.length) left = other;
  const groups = Map.groupBy ? Map.groupBy(left, (i) => i.set) : left.reduce((m, i) => m.set(i.set, [...(m.get(i.set) || []), i]), new Map());
  const weighted = [...groups.values()].map((g) => [g, Math.sqrt(g.length) * (g[0].quiz ? 2 : 1)]);
  let n = Math.random() * weighted.reduce((s, [, w]) => s + w, 0);
  const group = (weighted.find(([, w]) => (n -= w) < 0) || weighted[0])[0];
  const item = group[Math.floor(Math.random() * group.length)];
  used.push(item.key);
  return {...item.make(), correctIndex: 0};
}

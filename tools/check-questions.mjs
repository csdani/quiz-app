// A kérdésbank ellenőrzése: node tools/check-questions.mjs [téma]
// A téma megadásakor a kérdéseket is kiírja, átolvasáshoz.
import {TOPICS, loadTopic, pickQuestion} from '../public/questions/index.js';

const only = process.argv[2];
let total = 0, bad = 0;
const fail = (t, m) => { bad++; console.error(`HIBA [${t}] ${m}`); };
for (const topic of Object.keys(TOPICS)) {
  if (only && topic !== only) continue;
  const items = await loadTopic(topic);
  const keys = new Set(items.map((i) => i.key));
  if (keys.size !== items.length) fail(topic, 'ismétlődő kulcs');
  for (const item of items) {
    for (let n = 0; n < (only ? 1 : 15); n++) {
      const q = item.make();
      if (only) console.log(`${q.question} -> ${q.options.join(' / ')}  (${q.explanation})`);
      const text = JSON.stringify(q);
      if (q.options.length !== 4 || q.options.some((o) => !o)) fail(topic, 'nem 4 válasz: ' + text);
      if (new Set(q.options.map((o) => String(o).toLowerCase())).size !== 4) fail(topic, 'azonos válaszok: ' + text);
      if (/undefined|NaN|\{\w?\d\}/.test(text)) fail(topic, 'hibás szöveg: ' + text);
      if (!q.question || q.question.length > 200) fail(topic, 'hiányzó vagy túl hosszú kérdés: ' + text);
      if (q.options.some((o) => o.length > 90)) fail(topic, 'túl hosszú válasz: ' + text);
      if (q.explanation.length > 300) fail(topic, 'túl hosszú magyarázat: ' + text);
    }
  }
  // Egy teljes kör alatt minden kérdés pontosan egyszer jöjjön elő.
  const used = [];
  for (let i = 0; i < items.length; i++) await pickQuestion(topic, used);
  if (new Set(used).size !== items.length) fail(topic, 'ismétlődés a téma kimerülése előtt');
  await pickQuestion(topic, used);
  if (used.length !== 1) fail(topic, 'nem kezdte újra a kimerült témát');
  total += items.length;
  if (!only) console.log(topic.padEnd(20), items.length);
}
console.log(`Összesen ${total} kérdés, ${bad} hiba.`);
process.exit(bad ? 1 : 0);

const {onCall, HttpsError} = require("firebase-functions/v2/https");
const {defineSecret} = require("firebase-functions/params");
const KEY = defineSecret("ANTHROPIC_API_KEY");

const GEN_MODEL = "claude-haiku-5-5";
const VERIFY_MODEL = "claude-sonnet-5-5";
const ANGLES = ["egy konkrét híres személyre", "egy évszámra vagy időpontra", "egy helyre vagy országra", "egy okra vagy magyarázatra", "egy számra vagy mennyiségre", "egy kevésbé ismert érdekességre", "egy fogalom jelentésére", "egy tárgyra vagy találmányra", "egy névre vagy elnevezésre", "egy összehasonlításra"];

async function ask(model, prompt) {
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {"content-type": "application/json", "x-api-key": KEY.value(), "anthropic-version": "2023-06-01"},
    // A gondolkodás alapból be van kapcsolva, és a max_tokens keretéből fogy, ezért kell a tartalék.
    body: JSON.stringify({model, max_tokens: 4000, output_config: {effort: "low"}, messages: [{role: "user", content: prompt}]}),
  });
  if (!r.ok) throw new HttpsError("internal", "API hiba: " + r.status);
  const j = await r.json();
  const text = (j.content || []).map((c) => c.text || "").join("");
  const m = text.match(/\{[\s\S]*\}/);
  if (!m) throw new HttpsError("internal", "Hibás válasz.");
  return JSON.parse(m[0]);
}

exports.generateQuestion = onCall(
  {region: "europe-west1", secrets: [KEY], maxInstances: 5, timeoutSeconds: 90},
  async (req) => {
    if (!req.auth) throw new HttpsError("unauthenticated", "Bejelentkezés szükséges.");
    const topic = String(req.data.topic || "").slice(0, 60);
    const difficulty = String(req.data.difficulty || "közepes").slice(0, 20);
    const seed = Number(req.data.seed) || 0;
    const used = (Array.isArray(req.data.used) ? req.data.used : []).slice(-60).map((u) => String(u).slice(0, 200));
    if (!topic) throw new HttpsError("invalid-argument", "Hiányzó téma.");
    const angle = ANGLES[Math.floor(Math.random() * ANGLES.length)];

    const g = await ask(GEN_MODEL, `Kvízmester vagy. Találj ki EGY ÚJ magyar nyelvű kvízkérdést a(z) "${topic}" témában, ${angle} kérdezve rá. Nehézség: ${difficulty}. Szabályok: csak általánosan ismert, ellenőrizhető, időtől független tényre kérdezz (ne változó adatra, ne véleményre); pontosan egy válasz legyen helyes, a 3 rossz válasz hihető, de egyértelműen hibás; a válaszok rövidek (max. 6 szó). Ezeket már feltettük, ne ismételd és ne kérdezz rájuk hasonlóan: ${used.join(" | ") || "(még nincs)"}. Véletlen mag: ${seed}. Csak JSON-t adj: {"question":"...","options":["a","b","c","d"],"correctIndex":0,"explanation":"egy rövid mondat a helyes válasz hátteréről"}`);

    const okShape = g && typeof g.question === "string" && Array.isArray(g.options) && g.options.length === 4 &&
      new Set(g.options.map((o) => String(o).trim().toLowerCase())).size === 4 &&
      Number.isInteger(g.correctIndex) && g.correctIndex >= 0 && g.correctIndex <= 3;
    if (!okShape) throw new HttpsError("aborted", "Hibás kérdés.");

    // Független ellenőrzés: erősebb modell, megkevert sorrend, a "hivatalos" választ nem látja.
    const perm = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
    const v = await ask(VERIFY_MODEL, `Ellenőrző vagy. Oldd meg önállóan, tényszerűen, a saját tudásod alapján ezt a kvízkérdést. Kérdés: ${g.question}\nVálaszlehetőségek:\n${perm.map((p, i) => `${i}) ${g.options[p]}`).join("\n")}\nAdd meg, melyik az egyetlen helyes válasz. Ha több is helyes lehet, vagy egyik sem biztosan helyes, vagy nem vagy biztos benne, jelezd. Csak JSON-t adj: {"correctIndex":0,"exactlyOneCorrect":true,"confident":true}`);
    if (!v || perm[v.correctIndex] !== g.correctIndex || v.exactlyOneCorrect !== true || v.confident !== true) {
      throw new HttpsError("aborted", "Az ellenőrzés nem igazolta a választ.");
    }
    return {question: g.question, options: g.options, correctIndex: g.correctIndex, explanation: String(g.explanation || "")};
  }
);

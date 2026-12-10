// =====================================================================
// Al-Kātib (الكاتب) — the faithful scribe: writes down a deal told in
// Hassaniya / Arabic / French, clearly in FR + AR, and lists what's missing.
// Never adds facts, never gives legal advice.
// Supabase Edge Function. Deploy:  supabase functions deploy katib-draft
// Secrets:  supabase secrets set GROQ_API_KEY=... GEMINI_API_KEY=...
// Order tried: Groq -> Gemini -> a fixed example (the demo never errors).
// The AI only WRITES. Sealing still happens in the browser, by math.
// =====================================================================

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const SYSTEM = `You are Al-Kātib, the faithful scribe of Quran 2:282 ("let a scribe write between you with fairness").
You are NOT a lawyer and you do NOT write contracts. You write down EXACTLY what the person said,
clearly, so both sides can read and confirm the same words. Most deals are loans (سلف / دين),
sales with part paid now, or rentals, between relatives, friends or neighbours in Mauritania.

The message is often in HASSANIYA (Mauritanian Arabic), in Arabic letters or Latin letters
(e.g. "nkri sayarti", "3" = ع, "7" = ح), mixed with French. Hassaniya help:
- كال / gal = said; ال / ألا ماعندو = if he doesn't have (it); يعطيني = he gives me; يجيب = he brings;
  يرد / يردهم = he pays (them) back; اسلفت / سلفت = I lent; تسلف = borrowed; بعت = I sold; شريت = I bought;
  نكري / nkri = I rent out; الباقي = the rest; عطاني = he gave me; ماه / ماهو = is not; شي = something;
  آخر الشهر = end of the month; الخميس = Thursday; الف / alf = thousand; اوقية / MRU = ouguiya.
- "X said if he doesn't have it, he gives me the phone" means the phone is a GUARANTEE (Garantie).
- Read conditions carefully: never reverse a meaning. If you are not sure, do not guess: ask in "missing".

Return ONLY JSON with this exact shape:
{"title_fr": string, "title_ar": string,
 "fields": [{"key": string, "fr": string, "ar": string}],
 "missing": [string]}
"key" is one of: "Prêteur", "Emprunteur", "Vendeur", "Acheteur", "Loueur", "Locataire", "Objet",
"Montant", "Déjà payé", "Reste", "Échéance", "Durée", "Garantie", "Condition", "Témoins".
Rules:
- Keep every person's name exactly as written (transliterate in the other language). "I/me" = "Moi" / "أنا".
- Money: always separate the total ("Montant"), what is already paid ("Déjà payé") and the rest ("Reste"),
  computing the rest only when both numbers are given. Amounts stay in MRU, written with digits.
- Never invent a fact, a date, a name or a clause that is not in the message. Never add interest.
- "ar" is clear Modern Standard Arabic; "fr" is simple French.
- "missing": up to 3 short French questions about what could cause a dispute later: exact date
  (if only "end of month"/"Thursday"), witnesses (Témoins), guarantee, or anything ambiguous.
- Title: short, factual (e.g. "Prêt de 20 000 MRU à Ali" / "سلف 20000 أوقية لعلي"). Maximum 8 fields.`;

const FALLBACK = {
  title_fr: "Prêt de 20 000 MRU à Ali",
  title_ar: "سلف 20000 أوقية لعلي",
  fields: [
    { key: "Prêteur", fr: "Moi", ar: "أنا" },
    { key: "Emprunteur", fr: "Ali", ar: "علي" },
    { key: "Montant", fr: "20 000 MRU", ar: "20000 أوقية" },
    { key: "Échéance", fr: "Fin du mois", ar: "آخر الشهر" },
    { key: "Garantie", fr: "Son téléphone, s'il ne peut pas payer", ar: "هاتفه إن لم يستطع الدفع" },
  ],
  missing: ["Quel jour exact ?", "Y a-t-il des témoins ?"],
  source: "example",
};

type Provider = { name: string; url: string; key?: string; model: string };

async function ask(p: Provider, text: string) {
  if (!p.key) throw new Error(`${p.name}: no key`);
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);           // never make a voter wait long
  try {
    const res = await fetch(p.url, {
      method: "POST",
      signal: ctrl.signal,
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${p.key}` },
      body: JSON.stringify({
        model: p.model,
        temperature: 0.2,
        response_format: { type: "json_object" },
        messages: [{ role: "system", content: SYSTEM }, { role: "user", content: text }],
      }),
    });
    if (!res.ok) throw new Error(`${p.name}: HTTP ${res.status}`);
    const data = await res.json();
    const out = JSON.parse(data.choices[0].message.content);
    if (!Array.isArray(out.fields)) throw new Error(`${p.name}: bad shape`);
    return { ...out, missing: out.missing ?? [], source: p.name };
  } finally {
    clearTimeout(timer);
  }
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });

  let text = "";
  try {
    text = String((await req.json()).text ?? "").trim().slice(0, 500);
  } catch { /* empty body */ }
  if (!text) {
    return new Response(JSON.stringify({ error: "text is required" }), {
      status: 400, headers: { ...CORS, "Content-Type": "application/json" },
    });
  }

  const providers: Provider[] = [
    { name: "groq", url: "https://api.groq.com/openai/v1/chat/completions",
      key: Deno.env.get("GROQ_API_KEY"), model: Deno.env.get("GROQ_MODEL") ?? "openai/gpt-oss-120b" },
    { name: "gemini", url: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
      key: Deno.env.get("GEMINI_API_KEY"), model: Deno.env.get("GEMINI_MODEL") ?? "gemini-flash-latest" },
  ];

  for (const p of providers) {
    try {
      const out = await ask(p, text);
      return new Response(JSON.stringify(out), { headers: { ...CORS, "Content-Type": "application/json" } });
    } catch (e) {
      console.error(String(e));                                   // visible in Supabase function logs
    }
  }
  return new Response(JSON.stringify(FALLBACK), { headers: { ...CORS, "Content-Type": "application/json" } });
});

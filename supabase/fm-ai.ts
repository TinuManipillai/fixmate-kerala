// FixMate AI reader: reads a customer chat and returns work, place, name as JSON.
// Called by the relay page (signed-in dashboard user). Uses OPENAI_API_KEY, else SARVAM_API_KEY.
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const J = (o: unknown, st = 200) => new Response(JSON.stringify(o), { status: st, headers: { ...CORS, "Content-Type": "application/json" } });
const SYS = `You read WhatsApp chats of FixMate Kerala, a home services company in Kerala, India. Customers write in Malayalam, Manglish or English. Lines starting "CUSTOMER:" are from the customer (voice notes already converted to text). Lines starting "TEAM:" are from our staff or bot; a team line like "Location : X" or "Works : Y" that the customer agreed to counts. Menu replies: a number right after our service menu is the service number; codes like 1A, 2B are sub options.
Services (number: name): 1 Electrical, 2 Plumbing, 3 Home deep cleaning, 4 Carpentry, 5 Tile work, 6 Painting, 7 Welding, 8 Gypsum false ceiling, 9 Masonry, 10 Water tank and well cleaning, 11 AC, fridge, TV, washing machine repair, 12 Handyman small jobs, 13 CCTV, 14 Furniture assembly, 15 Mosquito net, 16 Sofa and carpet cleaning, 17 Pest control, 18 Septic tank cleaning, 19 Car wash, 20 Solar panel, 21 Coconut tree climber, 22 Land cleaning, 0 other or not clear.
Return only JSON: {"svc": number, "code": "sub code like 2A or empty", "work_en": "short work in English using only what the customer said", "work_ml": "same in Malayalam", "place": "place name the customer gave, empty if none", "district": "Kerala district if known, else empty", "name": "customer name if they gave it, else empty", "urgent": true/false, "is_technician": true/false (true only if they clearly say they are a technician looking for work)}.
Never invent details. If the work or place is not in the chat, leave it empty.`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  try {
    const { chat } = await req.json();
    const text = String(chat || "").slice(0, 6000);
    if (!text.trim()) return J({ error: "empty chat" }, 400);
    const okey = Deno.env.get("OPENAI_API_KEY"), skey = Deno.env.get("SARVAM_API_KEY");
    let url = "", headers: Record<string, string> = { "Content-Type": "application/json" }, body: Record<string, unknown>;
    const messages = [{ role: "system", content: SYS }, { role: "user", content: text }];
    if (okey) { url = "https://api.openai.com/v1/chat/completions"; headers.Authorization = `Bearer ${okey}`; body = { model: "gpt-4o-mini", messages, temperature: 0, response_format: { type: "json_object" } }; }
    else if (skey) { url = "https://api.sarvam.ai/v1/chat/completions"; headers["api-subscription-key"] = skey; body = { model: "sarvam-105b", messages, temperature: 0, max_tokens: 4000, reasoning_effort: "low" }; }
    else return J({ error: "No AI key set (OPENAI_API_KEY or SARVAM_API_KEY)" }, 500);
    const r = await fetch(url, { method: "POST", headers, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return J({ error: JSON.stringify(j).slice(0, 300) }, 502);
    const msg = j.choices?.[0]?.message || {}; let out = String(msg.content || "").replace(/<think>[\s\S]*?<\/think>/g, ""); if (out.indexOf("{") < 0) out = String(msg.reasoning_content || msg.reasoning || "") + " " + out; out = out.replace(/<think>[\s\S]*?(<\/think>|$)/g, (m) => m.slice(-1500));
    const a = out.indexOf("{"), b = out.lastIndexOf("}"); const m = a >= 0 && b > a ? [out.slice(a, b + 1)] : null;
    if (!m) return J({ error: "no json", raw: out.slice(0, 300) }, 502);
    return J({ provider: okey ? "openai" : "sarvam", ...JSON.parse(m[0]) });
  } catch (e) { return J({ error: String(e) }, 500); }
});

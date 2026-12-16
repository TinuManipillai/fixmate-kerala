// FixMate Kerala WhatsApp Cloud API webhook (Supabase Edge Function "wa-webhook")
// Secrets needed: WA_TOKEN, WA_PHONE_ID, WA_VERIFY_TOKEN
import { createClient } from "npm:@supabase/supabase-js@2";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const TOKEN = Deno.env.get("WA_TOKEN") ?? "";
const PHONE_ID = Deno.env.get("WA_PHONE_ID") ?? "";
const VERIFY = Deno.env.get("WA_VERIFY_TOKEN") ?? "";

const AREAS: [string, string][] = [
  ["a1", "Aluva"], ["a2", "Varapuzha, Kottuvally"], ["a3", "Cherai, Vypin"],
  ["a4", "Kalamassery, Edappally"], ["a5", "Kochi city, Vyttila"], ["a6", "Kakkanad"],
  ["a7", "Tripunithura"], ["a8", "Fort Kochi, Palluruthy"], ["a9", "Angamaly, Perumbavoor"],
  ["a10", "Muvattupuzha, Piravom"],
];
const SERVICES: [string, string][] = [
  ["s1", "Electrical, plumbing"], ["s2", "Home deep cleaning"], ["s3", "Septic tank cleaning"],
  ["s4", "Water tank cleaning"], ["s5", "AC, fridge, appliances"], ["s6", "Carpentry"],
  ["s7", "Aluminium fabrication"], ["s8", "Painting, tile, masonry"], ["s9", "Sofa, mattress cleaning"],
  ["s10", "Other work"],
];

async function send(to: string, body: Record<string, unknown>) {
  const r = await fetch(`https://graph.facebook.com/v21.0/${PHONE_ID}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({ messaging_product: "whatsapp", recipient_type: "individual", to, ...body }),
  });
  const j = await r.json();
  await sb.from("wa_messages").insert({ wa_from: to, direction: "out", type: String(body.type), text: JSON.stringify(body).slice(0, 2000), payload: j });
  return j;
}
const text = (to: string, t: string) => send(to, { type: "text", text: { body: t } });
const buttons = (to: string, t: string, b: [string, string][]) =>
  send(to, { type: "interactive", interactive: { type: "button", body: { text: t }, action: { buttons: b.map(([id, title]) => ({ type: "reply", reply: { id, title } })) } } });
const list = (to: string, t: string, btn: string, rows: [string, string][]) =>
  send(to, { type: "interactive", interactive: { type: "list", body: { text: t }, action: { button: btn, sections: [{ title: "Choose one", rows: rows.map(([id, title]) => ({ id, title })) }] } } });

async function askService(to: string) {
  await list(to, "Which work do you need?\nഏത് ജോലിയാണ് വേണ്ടത്?", "Choose work", SERVICES);
}

async function saveBooking(from: string, name: string, s: Record<string, string>) {
  const d = new Date(Date.now() + 5.5 * 3600e3);
  const no = "API-" + d.toISOString().slice(2, 10).replace(/-/g, "") + "-" + Math.floor(1000 + Math.random() * 9000);
  await sb.from("bookings").insert({
    order_no: no, name: (s.service || "Enquiry") + (s.area ? ", " + s.area : ""), customer_name: name || null,
    phone: from, area: s.area || s.district || "", pincode: "", address: "", preferred_date: "", preferred_time: "",
    details: `Source: WhatsApp API. District: ${s.district || ""}. Area: ${s.area || ""}. Work: ${s.service || ""}. Details: ${s.details || ""}`,
    items: [], total: 0, status: "New", source: "Direct WhatsApp",
  });
  return no;
}

async function handle(from: string, name: string, msg: any) {
  const { data: sess } = await sb.from("wa_sessions").select("*").eq("phone", from).maybeSingle();
  const s: Record<string, string> = (sess?.data as Record<string, string>) || {};
  let step: string = sess?.step || "start";
  const reply = msg.interactive?.button_reply?.id || msg.interactive?.list_reply?.id || "";
  const replyTitle = msg.interactive?.button_reply?.title || msg.interactive?.list_reply?.title || "";
  const body = (msg.text?.body || "").trim();
  const save = (st: string) => sb.from("wa_sessions").upsert({ phone: from, step: st, data: s, updated_at: new Date().toISOString() });

  if (step === "start" || step === "done" || /^(hi|hello|menu|start)$/i.test(body)) {
    for (const k of Object.keys(s)) delete s[k];
    await buttons(from, "Welcome to FixMate Kerala. Where is the work?\nFixMate Kerala ലേക്ക് സ്വാഗതം. ജോലി എവിടെയാണ്?", [["d1", "Ernakulam district"], ["d2", "Other district"]]);
    return save("district");
  }
  if (step === "district") {
    if (reply === "d1") { s.district = "Ernakulam"; await buttons(from, "Which area in Ernakulam?\nഎറണാകുളത്ത് ഏത് സ്ഥലം?", [["e1", "North Paravur area"], ["e2", "Other area"]]); return save("ekm"); }
    if (reply === "d2") { await text(from, "Please type your district and place name.\nജില്ലയുടെയും സ്ഥലത്തിന്റെയും പേര് അയക്കുക."); return save("other_district"); }
    await buttons(from, "Please choose one option below.", [["d1", "Ernakulam district"], ["d2", "Other district"]]); return save("district");
  }
  if (step === "other_district") {
    s.district = body || replyTitle; s.area = body;
    await text(from, "Thank you. Right now we work in Ernakulam district. We will check if we have a technician near you and reply soon.\nനന്ദി. ഇപ്പോൾ ഞങ്ങൾ എറണാകുളം ജില്ലയിലാണ് ജോലി ചെയ്യുന്നത്. നിങ്ങളുടെ സ്ഥലത്ത് ടെക്നീഷ്യൻ ഉണ്ടോ എന്ന് നോക്കി ഉടൻ അറിയിക്കാം.");
    await askService(from); return save("service");
  }
  if (step === "ekm") {
    if (reply === "e1") { s.area = "North Paravur and nearby"; await askService(from); return save("service"); }
    if (reply === "e2") { await list(from, "Please choose your area. If it is not in the list, type the place name.\nസ്ഥലം തിരഞ്ഞെടുക്കുക. ലിസ്റ്റിൽ ഇല്ലെങ്കിൽ സ്ഥലത്തിന്റെ പേര് ടൈപ്പ് ചെയ്യുക.", "Choose area", AREAS); return save("area"); }
    await buttons(from, "Please choose one option below.", [["e1", "North Paravur area"], ["e2", "Other area"]]); return save("ekm");
  }
  if (step === "area") { s.area = replyTitle || body; await askService(from); return save("service"); }
  if (step === "service") {
    const w = replyTitle || body;
    s.service = s.service ? s.service + ", " + w : w;
    await buttons(from, "Selected: " + s.service + "\nDo you need any other work?\nവേറെ ജോലി കൂടി വേണോ?", [["m1", "Add another work"], ["m2", "No, continue"]]);
    return save("more");
  }
  if (step === "more") {
    if (reply === "m1") { await askService(from); return save("service"); }
    await text(from, "Please describe the work in a few words and send photos if possible.\nജോലിയെ കുറിച്ച് ചുരുക്കി എഴുതുക, പറ്റുമെങ്കിൽ ഫോട്ടോ അയക്കുക.");
    return save("details");
  }
  if (step === "details") {
    s.details = body || (msg.type === "image" ? "Photo sent" : msg.type === "audio" ? "Voice note sent" : msg.type);
    const no = await saveBooking(from, name, s);
    await text(from, `Thank you. Your request ${no} is noted. Our team will contact you shortly.\nനന്ദി. നിങ്ങളുടെ ആവശ്യം (${no}) രേഖപ്പെടുത്തി. ഞങ്ങളുടെ ടീം ഉടൻ ബന്ധപ്പെടും.\n\nFixMate Kerala`);
    return save("done");
  }
}

Deno.serve(async (req) => {
  const url = new URL(req.url);
  if (req.method === "GET" && url.searchParams.get("link_waba")) {
    const r = await fetch(`https://graph.facebook.com/v21.0/${url.searchParams.get("link_waba")}/subscribed_apps`, { method: "POST", headers: { Authorization: `Bearer ${TOKEN}` } });
    return new Response(await r.text(), { status: 200, headers: { "Access-Control-Allow-Origin": "*" } });
  }
  if (req.method === "GET") {
    if (url.searchParams.get("hub.mode") === "subscribe" && url.searchParams.get("hub.verify_token") === VERIFY)
      return new Response(url.searchParams.get("hub.challenge") ?? "", { status: 200 });
    return new Response("forbidden", { status: 403 });
  }
  try {
    const b = await req.json();
    for (const e of b.entry ?? []) for (const c of e.changes ?? []) {
      const v = c.value ?? {};
      const name = v.contacts?.[0]?.profile?.name ?? "";
      for (const m of v.messages ?? []) {
        await sb.from("wa_messages").insert({
          wa_from: m.from, name, direction: "in", type: m.type,
          text: m.text?.body ?? m.interactive?.button_reply?.title ?? m.interactive?.list_reply?.title ?? m.image?.caption ?? null,
          payload: m,
        });
        await handle(m.from, name, m);
      }
    }
  } catch (err) {
    console.error(err);
  }
  return new Response("ok", { status: 200 });
});

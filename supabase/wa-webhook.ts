// FixMate Kerala WhatsApp Cloud API webhook (Supabase Edge Function "wa-webhook") v2
// Flow: language -> district -> area -> group -> category -> work card (Book now / Add more work / Back) -> details -> booking
import { createClient } from "npm:@supabase/supabase-js@2";
const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const TOKEN = Deno.env.get("WA_TOKEN") ?? "", PHONE_ID = Deno.env.get("WA_PHONE_ID") ?? "", VERIFY = Deno.env.get("WA_VERIFY_TOKEN") ?? "";

const CATS: Record<string, { name: string; ml: string; works: [string, string | null][] }> = {"electrical": {"name": "Electrical", "ml": "ഇലക്ട്രിക്കൽ", "works": [["Fan installation or repair", "Rs 199"], ["Switch and socket repair", "Rs 199"], ["Wiring fault diagnosis", "Rs 398"], ["Light fitting installation", "Rs 199"]]}, "plumbing": {"name": "Plumbing", "ml": "പ്ലംബിംഗ്", "works": [["Tap and faucet repair", "Rs 199"], ["Flush tank repair", "Rs 199"], ["Pipe leak fixing", "Rs 199"], ["Water heater installation", "Rs 398"]]}, "carpentry": {"name": "Carpentry", "ml": "മരപ്പണി", "works": [["Door and hinge repair", "Rs 199"], ["Cupboard repair", "Rs 398"], ["Furniture repair", "Rs 199"]]}, "tile": {"name": "Tile work", "ml": "ടൈൽ", "works": [["Tile fixing or repair", "Rs 398"], ["New tile laying, per room", "Rs 796"]]}, "painting": {"name": "Painting", "ml": "പെയിന്റിംഗ്", "works": [["Wall touch up", "Rs 398"], ["Full room painting", "Rs 796"]]}, "welding": {"name": "Welding", "ml": "വെൽഡിംഗ്", "works": [["Gate and grill repair", "Rs 398"], ["New grill fabrication", "Rs 796"]]}, "aluminium": {"name": "Aluminium fabrication", "ml": "അലുമിനിയം", "works": [["Aluminium window or door repair", "Price after visit"], ["New aluminium window or door", "Price after visit"], ["Aluminium partition or cupboard", "Price after visit"], ["Mosquito mesh aluminium frame", "Price after visit"]]}, "gypsum": {"name": "Gypsum work", "ml": "ജിപ്സം സീലിംഗ്", "works": [["False ceiling repair", "Rs 398"], ["New false ceiling, per room", "Rs 1194"]]}, "masonry": {"name": "Masonry", "ml": "കൽപ്പണി", "works": [["Wall crack patching", "Rs 199"], ["Small civil repair", "Rs 398"]]}, "interlock": {"name": "Water tank and well", "ml": "വാട്ടർ ടാങ്ക്, കിണർ", "works": [["Water tank cleaning", "Price after visit"], ["Well cleaning", "Rs 796"]]}, "appliance": {"name": "Appliance repair", "ml": "എസി, ഫ്രിഡ്ജ്, ടിവി, വാഷിംഗ് മെഷീൻ", "works": [["AC general service", "Rs 199"], ["AC gas refill", "Rs 398"], ["Fridge troubleshooting", "Rs 199"], ["Fridge gas or compressor issue", "Rs 398"], ["Washing machine repair", "Rs 199"], ["TV repair", "Rs 199"]]}, "handyman": {"name": "Handyman (small jobs)", "ml": "ചെറിയ പണികൾ", "works": [["Drill and hang (frames, clocks)", "Rs 199"], ["Curtain rod or blinds fitting", "Rs 199"], ["Shelf, mirror, holder fitting", "Rs 199"], ["Ceiling cloth hanger fitting", "Rs 199"], ["Door or cupboard lock, handle", "Rs 199"], ["TV wall mounting", "Rs 398"], ["Multiple small jobs, per visit", "Rs 597"], ["Other small job", "Rs 199"]]}, "cctv": {"name": "CCTV camera", "ml": "സിസിടിവി", "works": [["CCTV camera installation, per camera", "Rs 398"], ["CCTV troubleshooting", "Rs 199"]]}, "furniture": {"name": "Furniture assembly", "ml": "ഫർണിച്ചർ", "works": [["Flat pack furniture assembly", "Rs 398"], ["Furniture disassembly for moving", "Rs 199"]]}, "mosquito": {"name": "Mosquito net", "ml": "കൊതുകുവല", "works": [["Mosquito net installation, per window", "Rs 199"], ["Mosquito net repair", "Rs 199"]]}, "sofa": {"name": "Sofa cleaning", "ml": "സോഫ ക്ലീനിംഗ്", "works": [["Sofa shampoo cleaning, per seat", "Rs 199"]]}, "carpet": {"name": "Carpet cleaning", "ml": "കാർപ്പറ്റ് ക്ലീനിംഗ്", "works": [["Carpet cleaning", "Rs 199"]]}, "mattress": {"name": "Mattress cleaning", "ml": "മെത്ത ക്ലീനിംഗ്", "works": [["Mattress cleaning", "Rs 199"]]}, "cleaning": {"name": "Home deep cleaning", "ml": "വീട് ഡീപ് ക്ലീനിംഗ്", "works": [["Full home deep cleaning", "Rs 5.5 per sq ft"], ["Kitchen or bathroom cleaning", "Price after visit"]]}, "pest": {"name": "Pest control", "ml": "കീടനിയന്ത്രണം", "works": [["General pest control, per visit", "Rs 398"], ["Mosquito fogging", "Rs 199"], ["Rodent control", "Rs 199"]]}, "septic": {"name": "Septic tank cleaning", "ml": "സെപ്റ്റിക് ടാങ്ക്", "works": [["Septic tank cleaning and emptying", "From Rs 4,000 (rate by location)"], ["Septic tank blockage clearing", "Price after visit"], ["Soak pit cleaning", "Price after visit"], ["Toilet line and outlet pipe unblocking", "Price after visit"], ["New septic tank or soak pit construction", "Price after visit"]]}, "carwash": {"name": "Car wash and detailing", "ml": "കാർ വാഷ്", "works": [["Exterior foam wash at home", "Price after visit"], ["Interior vacuum and cleaning", "Price after visit"], ["Full car detailing", "Price after visit"], ["Car polish and wax", "Price after visit"], ["Seat and upholstery shampoo", "Price after visit"], ["Engine bay cleaning", "Price after visit"], ["Bike wash at home", "Price after visit"]]}, "solar": {"name": "Solar panel", "ml": "സോളാർ", "works": [["New rooftop solar system (on grid)", "Price after visit"], ["Off grid or hybrid solar with battery", "Price after visit"], ["Solar water heater installation", "Price after visit"], ["Solar panel cleaning", "Price after visit"], ["Solar inverter and wiring check", "Price after visit"], ["Solar system repair and service", "Price after visit"]]}, "coconut": {"name": "Coconut tree climbing", "ml": "തെങ്ങുകയറ്റം", "works": [["Coconut plucking", "Price after visit"], ["Tender coconut plucking", "Price after visit"], ["Tree top cleaning (dry leaves, old bunches)", "Price after visit"], ["Pest treatment for coconut trees", "Price after visit"], ["Mango and jackfruit plucking", "Price after visit"]]}, "land": {"name": "Plot and land clearing", "ml": "പറമ്പ് വൃത്തിയാക്കൽ", "works": [["Grass and weed cutting", "Price after visit"], ["Bush and shrub clearing", "Price after visit"], ["Plot clearing before construction", "Price after visit"], ["Compound and yard cleaning", "Price after visit"], ["Small tree and branch cutting", "Price after visit"], ["Garden and green waste removal", "Price after visit"], ["Drain side and canal side clearing", "Price after visit"]]}};
const GROUPS: [string, string, string, string[]][] = [
  ["g1", "Electrical and plumbing", "ഇലക്ട്രിക്കൽ, പ്ലംബിംഗ്, ചെറിയ പണികൾ", ["electrical", "plumbing", "handyman"]],
  ["g2", "Deep clean, sofa, carpet", "ഡീപ് ക്ലീനിംഗ്, സോഫ, കാർപ്പറ്റ്, കാർ വാഷ്", ["cleaning", "sofa", "carpet", "mattress", "carwash"]],
  ["g3", "Septic, water tank, well", "സെപ്റ്റിക്, വാട്ടർ ടാങ്ക്, കിണർ", ["septic", "interlock"]],
  ["g4", "Appliance repair", "എസി, ഫ്രിഡ്ജ്, ടിവി, വാഷിംഗ് മെഷീൻ", ["appliance"]],
  ["g5", "CCTV and solar", "സിസിടിവി, സോളാർ പാനൽ", ["cctv", "solar"]],
  ["g6", "Aluminium, welding work", "അലുമിനിയം, വെൽഡിംഗ്", ["aluminium", "welding"]],
  ["g7", "Carpentry and furniture", "മരപ്പണി, ഫർണിച്ചർ", ["carpentry", "furniture"]],
  ["g8", "Painting, tile, masonry", "പെയിന്റിംഗ്, ടൈൽ, കൽപ്പണി, ജിപ്സം", ["painting", "tile", "masonry", "gypsum"]],
  ["g9", "Pest & mosquito control", "കീടനിയന്ത്രണം, കൊതുകുവല", ["pest", "mosquito"]],
  ["g10", "Other works", "തെങ്ങുകയറ്റം, പറമ്പ്, മറ്റ് ജോലികൾ", ["coconut", "land", "other"]],
];
const AREAS: [string, string][] = [["a1", "Aluva"], ["a2", "Varapuzha, Kottuvally"], ["a3", "Cherai, Vypin"], ["a4", "Kalamassery, Edappally"], ["a5", "Kochi city, Vyttila"], ["a6", "Kakkanad"], ["a7", "Tripunithura"], ["a8", "Fort Kochi, Palluruthy"], ["a9", "Angamaly, Perumbavoor"], ["a10", "Muvattupuzha, Piravom"]];

const T: Record<string, [string, string]> = {
  where: ["Where is the work?", "ജോലി എവിടെയാണ്?"],
  ekm: ["Which area in Ernakulam?", "എറണാകുളത്ത് ഏത് സ്ഥലം?"],
  dist: ["Please type your district and place name.", "ജില്ലയുടെയും സ്ഥലത്തിന്റെയും പേര് അയക്കുക."],
  outside: ["Thank you. Right now we work in Ernakulam district. We will check if we have a technician near you and reply soon.", "നന്ദി. ഇപ്പോൾ ഞങ്ങൾ എറണാകുളം ജില്ലയിലാണ് ജോലി ചെയ്യുന്നത്. നിങ്ങളുടെ സ്ഥലത്ത് ടെക്നീഷ്യൻ ഉണ്ടോ എന്ന് നോക്കി ഉടൻ അറിയിക്കാം."],
  area: ["Please choose your area. If it is not in the list, type the place name.", "സ്ഥലം തിരഞ്ഞെടുക്കുക. ലിസ്റ്റിൽ ഇല്ലെങ്കിൽ സ്ഥലത്തിന്റെ പേര് ടൈപ്പ് ചെയ്യുക."],
  group: ["Which work do you need?", "ഏത് ജോലിയാണ് വേണ്ടത്?"],
  cat: ["Please choose the type of work.", "ജോലിയുടെ തരം തിരഞ്ഞെടുക്കുക."],
  work: ["Please choose the work.", "ജോലി തിരഞ്ഞെടുക്കുക."],
  confirm: ["The technician confirms the final price after seeing the job.", "ടെക്നീഷ്യൻ ജോലി കണ്ട ശേഷം അന്തിമ വില ഉറപ്പിക്കും."],
  other: ["Please type the work you need.", "എന്ത് ജോലിയാണ് വേണ്ടതെന്ന് ടൈപ്പ് ചെയ്യുക."],
  details: ["Please describe the work in a few words and send photos if possible.", "ജോലിയെ കുറിച്ച് ചുരുക്കി എഴുതുക, പറ്റുമെങ്കിൽ ഫോട്ടോ അയക്കുക."],
  thanks: ["Thank you. Your request {no} is noted. Our team will contact you shortly.", "നന്ദി. നിങ്ങളുടെ ആവശ്യം ({no}) രേഖപ്പെടുത്തി. ഞങ്ങളുടെ ടീം ഉടൻ ബന്ധപ്പെടും."],
  added: ["Your booking so far:", "ഇതുവരെ തിരഞ്ഞെടുത്ത ജോലികൾ:"],
  choose: ["Please choose one option below.", "താഴെയുള്ള ഒന്ന് തിരഞ്ഞെടുക്കുക."],
};
const B: Record<string, [string, string]> = {
  ekm: ["Ernakulam district", "എറണാകുളം ജില്ല"], other: ["Other district", "മറ്റ് ജില്ല"],
  np: ["North Paravur area", "നോർത്ത് പറവൂർ ഭാഗം"], oa: ["Other area", "മറ്റ് സ്ഥലം"],
  book: ["Book now", "ബുക്ക് ചെയ്യുക"], add: ["Add more work", "വേറെ ജോലി ചേർക്കുക"], back: ["Back", "തിരികെ"],
  list: ["Choose", "തിരഞ്ഞെടുക്കുക"],
};
const tx = (s: Record<string, string>, k: string) => (s.lang === "ml" ? T[k][1] : T[k][0]);
const bt = (s: Record<string, string>, k: string) => (s.lang === "ml" ? B[k][1] : B[k][0]).slice(0, 20);
const cut = (t: string, n: number) => (t.length <= n ? t : t.slice(0, n - 1).replace(/[ ,]+\S*$/, "") || t.slice(0, n));

async function send(to: string, body: Record<string, unknown>) {
  const r = await fetch(`https://graph.facebook.com/v21.0/${PHONE_ID}/messages`, { method: "POST", headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" }, body: JSON.stringify({ messaging_product: "whatsapp", recipient_type: "individual", to, ...body }) });
  const j = await r.json();
  await sb.from("wa_messages").insert({ wa_from: to, direction: "out", type: String(body.type), text: JSON.stringify(body).slice(0, 2000), payload: j });
  return j;
}
const text = (to: string, t: string) => send(to, { type: "text", text: { body: t } });
const buttons = (to: string, t: string, b: [string, string][]) => send(to, { type: "interactive", interactive: { type: "button", body: { text: t }, action: { buttons: b.map(([id, title]) => ({ type: "reply", reply: { id, title } })) } } });
const list = (to: string, t: string, btn: string, rows: { id: string; title: string; description?: string }[]) => send(to, { type: "interactive", interactive: { type: "list", body: { text: t }, action: { button: btn, sections: [{ title: "FixMate Kerala", rows: rows.slice(0, 10).map((r) => ({ id: r.id, title: cut(r.title, 24), ...(r.description ? { description: cut(r.description, 72) } : {}) })) }] } } });

const cartText = (s: Record<string, string>) => { const c: string[] = JSON.parse(s.cart || "[]"); return c.length ? "\n\n" + tx(s, "added") + "\n" + c.map((x, i) => `${i + 1}. ${x}`).join("\n") : ""; };
const addCart = (s: Record<string, string>, item: string) => { const c: string[] = JSON.parse(s.cart || "[]"); c.push(item); s.cart = JSON.stringify(c); };

async function askGroup(to: string, s: Record<string, string>) {
  await list(to, tx(s, "group") + cartText(s), bt(s, "list"), GROUPS.map(([id, en, ml]) => ({ id, title: en, description: ml })));
}
async function askCat(to: string, s: Record<string, string>, g: string) {
  const grp = GROUPS.find((x) => x[0] === g)!;
  if (grp[3].length === 1) return askWork(to, s, grp[3][0]);
  const rows = grp[3].map((c) => c === "other" ? { id: "c_other", title: s.lang === "ml" ? "മറ്റ് ജോലി" : "Something else", description: s.lang === "ml" ? "ജോലി ടൈപ്പ് ചെയ്യുക" : "Type the work you need" } : { id: "c_" + c, title: CATS[c].name, description: CATS[c].ml });
  rows.push({ id: "back_g", title: bt(s, "back"), description: "" });
  s.group = g;
  await list(to, tx(s, "cat"), bt(s, "list"), rows);
  return "cat";
}
async function askWork(to: string, s: Record<string, string>, c: string) {
  s.cat = c;
  const rows = CATS[c].works.map(([n, p], i) => ({ id: `w_${c}_${i}`, title: n, description: (p || "").replace("Rs ", "₹") + (p ? "" : "") }));
  rows.splice(9);
  rows.push({ id: "back_c", title: bt(s, "back"), description: "" });
  await list(to, tx(s, "work") + " (" + CATS[c].name + ")", bt(s, "list"), rows);
  return "work";
}

async function saveBooking(from: string, name: string, s: Record<string, string>) {
  const d = new Date(Date.now() + 5.5 * 3600e3);
  const no = "API-" + d.toISOString().slice(2, 10).replace(/-/g, "") + "-" + Math.floor(1000 + Math.random() * 9000);
  const cart: string[] = JSON.parse(s.cart || "[]");
  await sb.from("bookings").insert({
    order_no: no, name: (cart[0] || "Enquiry").split(" | ")[0] + (cart.length > 1 ? " + " + (cart.length - 1) + " more" : "") + (s.area ? ", " + s.area : ""), customer_name: name || null,
    phone: from, area: s.area || s.district || "", pincode: "", address: "", preferred_date: "", preferred_time: "",
    details: `Source: WhatsApp API. Language: ${s.lang === "ml" ? "Malayalam" : "English"}. District: ${s.district || ""}. Area: ${s.area || ""}. Works: ${cart.join("; ")}. Details: ${s.details || ""}`,
    items: cart.map((x) => { const [n, p] = x.split(" | "); const m = (p || "").match(/Rs ([\d,]+)$/); return { name: n, qty: 1, unit: m ? Number(m[1].replace(/,/g, "")) : 0, tbc: !m }; }),
    total: 0, status: "New", source: "Direct WhatsApp",
  });
  return no;
}

async function handle(from: string, name: string, msg: any) {
  const { data: sess } = await sb.from("wa_sessions").select("*").eq("phone", from).maybeSingle();
  const s: Record<string, string> = (sess?.data as Record<string, string>) || {};
  const step: string = sess?.step || "start";
  const reply = msg.interactive?.button_reply?.id || msg.interactive?.list_reply?.id || "";
  const replyTitle = msg.interactive?.button_reply?.title || msg.interactive?.list_reply?.title || "";
  const body = (msg.text?.body || "").trim();
  const save = (st: string) => sb.from("wa_sessions").upsert({ phone: from, step: st, data: s, updated_at: new Date().toISOString() });

  if (step === "start" || step === "done" || /^(hi|hello|menu|start|hai)$/i.test(body)) {
    for (const k of Object.keys(s)) delete s[k];
    await buttons(from, "Welcome to FixMate Kerala. Please choose your language.\nFixMate Kerala ലേക്ക് സ്വാഗതം. ഭാഷ തിരഞ്ഞെടുക്കുക.", [["l_en", "English"], ["l_ml", "മലയാളം"]]);
    return save("lang");
  }
  if (step === "lang") {
    if (reply !== "l_en" && reply !== "l_ml") { await buttons(from, "Please choose your language.\nഭാഷ തിരഞ്ഞെടുക്കുക.", [["l_en", "English"], ["l_ml", "മലയാളം"]]); return save("lang"); }
    s.lang = reply === "l_ml" ? "ml" : "en";
    await buttons(from, tx(s, "where"), [["d1", bt(s, "ekm")], ["d2", bt(s, "other")]]); return save("district");
  }
  if (step === "district") {
    if (reply === "d1") { s.district = "Ernakulam"; await buttons(from, tx(s, "ekm"), [["e1", bt(s, "np")], ["e2", bt(s, "oa")]]); return save("ekm"); }
    if (reply === "d2") { await text(from, tx(s, "dist")); return save("other_district"); }
    await buttons(from, tx(s, "choose"), [["d1", bt(s, "ekm")], ["d2", bt(s, "other")]]); return save("district");
  }
  if (step === "other_district") { s.district = body; s.area = body; await text(from, tx(s, "outside")); await askGroup(from, s); return save("group"); }
  if (step === "ekm") {
    if (reply === "e1") { s.area = "North Paravur and nearby"; await askGroup(from, s); return save("group"); }
    if (reply === "e2") { await list(from, tx(s, "area"), bt(s, "list"), AREAS.map(([id, t]) => ({ id, title: t }))); return save("area"); }
    await buttons(from, tx(s, "choose"), [["e1", bt(s, "np")], ["e2", bt(s, "oa")]]); return save("ekm");
  }
  if (step === "area") { s.area = replyTitle || body; await askGroup(from, s); return save("group"); }
  if (step === "group") {
    if (!/^g\d+$/.test(reply)) { await askGroup(from, s); return save("group"); }
    return save(await askCat(from, s, reply));
  }
  if (step === "cat") {
    if (reply === "back_g") { await askGroup(from, s); return save("group"); }
    if (reply === "c_other") { await text(from, tx(s, "other")); return save("other_text"); }
    if (reply.startsWith("c_") && CATS[reply.slice(2)]) return save(await askWork(from, s, reply.slice(2)));
    return save(await askCat(from, s, s.group));
  }
  if (step === "other_text") {
    s.pending = body + " | Price after visit";
    await buttons(from, `*${body}*\n${s.lang === "ml" ? "വില: സന്ദർശനത്തിന് ശേഷം" : "Price after visit"}\n${tx(s, "confirm")}`, [["b_book", bt(s, "book")], ["b_add", bt(s, "add")], ["b_back", bt(s, "back")]]);
    return save("card");
  }
  if (step === "work") {
    if (reply === "back_c") { const g = GROUPS.find((x) => x[3].includes(s.cat)); if (g && g[3].length > 1) return save(await askCat(from, s, g[0])); await askGroup(from, s); return save("group"); }
    const m = reply.match(/^w_([a-z]+)_(\d+)$/);
    if (!m || !CATS[m[1]]) return save(await askWork(from, s, s.cat));
    const [n, p] = CATS[m[1]].works[Number(m[2])];
    const price = p || "Price after visit";
    s.pending = n + " | " + price;
    const pr = /^Rs /.test(price) ? (s.lang === "ml" ? "തുടക്ക വില: " : "Starting price: ") + price.replace("Rs ", "₹") : price.replace("Rs ", "₹");
    await buttons(from, `*${n}*\n${pr}\n${tx(s, "confirm")}`, [["b_book", bt(s, "book")], ["b_add", bt(s, "add")], ["b_back", bt(s, "back")]]);
    return save("card");
  }
  if (step === "card") {
    if (reply === "b_back") { s.pending = ""; if (s.cat) return save(await askWork(from, s, s.cat)); await askGroup(from, s); return save("group"); }
    if (reply === "b_add") { addCart(s, s.pending); s.pending = ""; await askGroup(from, s); return save("group"); }
    if (reply === "b_book") { addCart(s, s.pending); s.pending = ""; await text(from, tx(s, "details") + cartText(s)); return save("details"); }
    await buttons(from, tx(s, "choose"), [["b_book", bt(s, "book")], ["b_add", bt(s, "add")], ["b_back", bt(s, "back")]]); return save("card");
  }
  if (step === "details") {
    s.details = body || (msg.type === "image" ? "Photo sent" : msg.type === "audio" ? "Voice note sent" : msg.type);
    const no = await saveBooking(from, name, s);
    await text(from, tx(s, "thanks").replace("{no}", no) + cartText(s) + "\n\nFixMate Kerala");
    return save("done");
  }
}

Deno.serve(async (req) => {
  const url = new URL(req.url);
  if (req.method === "GET") {
    if (url.searchParams.get("hub.mode") === "subscribe" && url.searchParams.get("hub.verify_token") === VERIFY) return new Response(url.searchParams.get("hub.challenge") ?? "", { status: 200 });
    return new Response("forbidden", { status: 403 });
  }
  try {
    const b = await req.json();
    for (const e of b.entry ?? []) for (const c of e.changes ?? []) {
      const v = c.value ?? {};
      const name = v.contacts?.[0]?.profile?.name ?? "";
      for (const m of v.messages ?? []) {
        await sb.from("wa_messages").insert({ wa_from: m.from, name, direction: "in", type: m.type, text: m.text?.body ?? m.interactive?.button_reply?.title ?? m.interactive?.list_reply?.title ?? m.image?.caption ?? null, payload: m });
        await handle(m.from, name, m);
      }
    }
  } catch (err) { console.error(err); }
  return new Response("ok", { status: 200 });
});

/* FixMate Kerala WhatsApp Web auto-reply bot v2 (no AI). v7: customer place checked by pincode, location pin or place name (asks once for pincode or location if not clear); jobs never sent automatically to last-priority or All-areas-only technicians or when the place is not clear; technicians register inside WhatsApp (district, work, team, experience, full or part time, districts they work in, then exact place and pincode last; no link needed; Technician button reads old messages and asks only what is missing), saved to dashboard as registration and partner; rules are sent later, only when there is a job.
   Customer: menu -> sub-menu -> location -> name and landmark -> thank you, booking saved to dashboard, best technician asked.
   Technician: join link once. Half-way customers: one reminder after 3 hours. Night: morning note.
   Voice notes from customers: converted to text, bot confirms the work and place with the customer. Technician replies Okay to the rules: marked Confirmed in Partners. Lists: Work added (booking saved, number sent to customer), Action needed (team must reply). Uses quick replies 1..22, 15a, loc, ekm, ekmotherarea, District, Jointechnician. */
(function(){
if(window.fmBot&&window.fmBot.on){alert('FixMate bot is already running.');return;}
var GEN=(window.fmBotGen=(window.fmBotGen||0)+1);function live(){return GEN===window.fmBotGen&&window.fmBot&&window.fmBot.on;}
var R=window.require; if(!R){alert('Open web.whatsapp.com first and wait until chats load.');return;}
var C,S,W;try{C=R('WAWebCollections');S=R('WAWebSendTextMsgChatAction');W=R('WAWebWidFactory');}catch(e){alert('WhatsApp is still loading. Try again in a few seconds.');return;}
var TINU='919003545783';
var MENU="Thank you for contacting FixMate Kerala! Which service do you need? Please reply with the number below.\n\nFixMate Keralaയെ ബന്ധപ്പെട്ടതിന് നന്ദി! നിങ്ങൾക്ക് ഏത് സേവനമാണ് വേണ്ടത്? താഴെ കൊടുത്തിരിക്കുന്ന നമ്പർ അയച്ചാൽ മതി.\n\n01) Electrical work / ഇലക്ട്രിക്കൽ ജോലികൾ\n02) Plumbing / പ്ലംബിംഗ് ജോലികൾ\n03) Home deep cleaning / വീട് ഡീപ് ക്ലീനിംഗ്\n04) Carpentry / മരപ്പണി\n05) Tile work / ടൈൽ പണി\n06) Painting / പെയിന്റിംഗ്\n07) Welding / വെൽഡിംഗ്\n08) Gypsum false ceiling / ജിപ്സം ഫാൾസ് സീലിംഗ്\n09) Masonry / കൽപ്പണി\n10) Water tank and well cleaning / വാട്ടർ ടാങ്കും കിണറും വൃത്തിയാക്കൽ\n11) AC, fridge, TV and washing machine repair / എസി, ഫ്രിഡ്ജ്, ടിവി, വാഷിംഗ് മെഷീൻ അറ്റകുറ്റപ്പണി\n12) Handyman services / വീട്ടിലെ ചെറിയ അറ്റകുറ്റപ്പണികൾ\n13) CCTV installation / സിസിടിവി ക്യാമറ സ്ഥാപിക്കൽ\n14) Furniture assembly / ഫർണിച്ചർ കൂട്ടിച്ചേർക്കൽ\n15) Mosquito net fitting / കൊതുകുവല സ്ഥാപിക്കൽ\n16) Sofa and carpet cleaning / സോഫയും കാർപ്പറ്റും വൃത്തിയാക്കൽ\n17) Pest control / കീടനിയന്ത്രണം\n18) Septic tank cleaning / സെപ്റ്റിക് ടാങ്ക് വൃത്തിയാക്കൽ\n19) Car washing and detailing / കാർ വാഷും ഡീറ്റെയിലിംഗും\n20) Solar panel services / സോളാർ പാനൽ സേവനങ്ങൾ\n21) Coconut tree climbing / തെങ്ങുകയറ്റം\n22) Plot clearing / പറമ്പ് വൃത്തിയാക്കൽ\n23) Other works / മറ്റ് ജോലികൾ";
var SVC=[null,['electrical','Electrical work','ഇലക്ട്രിക്കൽ'],['plumbing','Plumbing','പ്ലംബിംഗ്'],['cleaning','Home deep cleaning','ഡീപ് ക്ലീനിംഗ്'],['carpentry','Carpentry','മരപ്പണി'],['tile','Tile work','ടൈൽ പണി'],['painting','Painting','പെയിന്റിംഗ്'],['welding','Welding','വെൽഡിംഗ്'],['gypsum','Gypsum false ceiling','ജിപ്സം'],['masonry','Masonry','കൽപ്പണി'],['interlock','Water tank and well cleaning','വാട്ടർ ടാങ്ക്, കിണർ ക്ലീനിംഗ്'],['appliance','Appliance repair','എസി, ഫ്രിഡ്ജ്, ടിവി, വാഷിംഗ് മെഷീൻ'],['handyman','Handyman','ചെറിയ പണികൾ'],['cctv','CCTV installation','സിസിടിവി'],['furniture','Furniture assembly','ഫർണിച്ചർ'],['mosquito','Mosquito net fitting','കൊതുകുവല'],['sofa','Sofa and carpet cleaning','സോഫ, കാർപ്പറ്റ് ക്ലീനിംഗ്'],['pest','Pest control','കീടനിയന്ത്രണം'],['septic','Septic tank cleaning','സെപ്റ്റിക് ടാങ്ക് ക്ലീനിംഗ്'],['carwash','Car washing','കാർ വാഷ്'],['solar','Solar panel','സോളാർ'],['coconut','Coconut tree climbing','തെങ്ങുകയറ്റം'],['land','Plot clearing','പറമ്പ് വൃത്തിയാക്കൽ']];
var AREAS=[null,'Aluva','Varapuzha, Kottuvally, Ezhikkara','Cherai, Vypin','Kalamassery, Eloor','Edappally, Palarivattom','Kochi city, Vyttila','Kakkanad','Tripunithura','Fort Kochi, Mattancherry','Palluruthy, Edakochi','Angamaly, Kalady, Nedumbassery','Perumbavoor','Muvattupuzha, Kothamangalam','Piravom','Chottanikkara'];
var DISTS=[null,'Thiruvananthapuram','Kollam','Pathanamthitta','Alappuzha','Kottayam','Idukki','Thrissur','Palakkad','Malappuram','Kozhikode','Wayanad','Kannur','Kasaragod','Outside Kerala'];
var ASKNAME="Thank you. Please send your name, exact place and pincode. If possible, also share your location (tap the 📎 button, choose Location, then Send your current location) and a photo of the work.\n\nനന്ദി. നിങ്ങളുടെ പേരും കൃത്യമായ സ്ഥലവും പിൻ കോഡും അയക്കുക. പറ്റുമെങ്കിൽ ലൊക്കേഷനും (📎 ബട്ടൺ അമർത്തി Location, Send your current location) ജോലിയുടെ ഒരു ഫോട്ടോയും അയക്കുക.";
var DONE="Thank you. We will check with our technician and get back to you shortly.\n\nനന്ദി. ഞങ്ങൾ ടെക്നീഷ്യനുമായി സംസാരിച്ച് ഉടൻ അറിയിക്കാം.";
function doneMsg(no){return no?"Thank you. Your work details are added. Your booking number is "+no+". We will check with our technician and get back to you shortly.\n\nനന്ദി. നിങ്ങളുടെ ജോലി വിവരങ്ങൾ ചേർത്തു. ബുക്കിംഗ് നമ്പർ "+no+". ഞങ്ങൾ ടെക്നീഷ്യനുമായി സംസാരിച്ച് ഉടൻ അറിയിക്കാം.":DONE;}
var NIGHT="\n\nIt is late now, so our team will reply in the morning.\nഇപ്പോൾ രാത്രി ആയതിനാൽ രാവിലെ മറുപടി നൽകാം.";
var NUDGE="Hi, this is FixMate Kerala. Your request is not complete yet. Please reply to the last question above, or send hi to start again.\n\nനമസ്കാരം, നിങ്ങളുടെ ആവശ്യം പൂർത്തിയായിട്ടില്ല. മുകളിലെ ചോദ്യത്തിന് മറുപടി അയക്കുക, അല്ലെങ്കിൽ hi അയച്ച് വീണ്ടും തുടങ്ങാം.\n\nFixMate Kerala";
var FALLBACK={loc:"Please share your location:\n1) Ernakulam district\n2) Other district\nReply with 1 or 2.\n\nനിങ്ങളുടെ സ്ഥലം അറിയിക്കുക:\n1) എറണാകുളം ജില്ല\n2) മറ്റ് ജില്ല\n1 അല്ലെങ്കിൽ 2 എന്ന് മറുപടി നൽകുക.",jointechnician:"https://fixmatekerala.com/join\nഈ ലിങ്കിൽ രജിസ്റ്റർ ചെയ്താൽ മാത്രമേ ഞങ്ങൾക്ക് നിങ്ങൾക്ക് വർക്ക് തരാൻ പറ്റുകയുള്ളൂ. ദയവായി രജിസ്റ്റർ ചെയ്യുക."};
var STARTQ="Welcome to FixMate Kerala! 🙏\nWhich district is the work in?\n1) Ernakulam\n2) Other district\n\nFixMate Kerala യിലേക്ക് സ്വാഗതം! 🙏\nജോലി ചെയ്യേണ്ട സ്ഥലം ഏത് ജില്ലയിലാണ്?\n1) എറണാകുളം\n2) മറ്റ് ജില്ല";
var SORRYQ={ml:"ക്ഷമിക്കണം, മനസ്സിലായില്ല. എന്ത് ജോലിയാണ് വേണ്ടത് എന്ന് ചുരുക്കി എഴുതുക, അല്ലെങ്കിൽ വോയ്സ് നോട്ട് അയക്കുക. മെനുവിലെ നമ്പറും അയക്കാം (ഉദാ: 1E).",en:"Sorry, we could not understand. Please type in short what work you need, or send a voice note. You can also send the menu number (e.g. 1E)."};
var WHOQ="നിങ്ങൾ ടെക്നീഷ്യൻ ആണോ, അതോ സർവീസ് വേണ്ട കസ്റ്റമർ ആണോ?\n1) ടെക്നീഷ്യൻ (ജോലിക്ക് വേണ്ടി)\n2) കസ്റ്റമർ (സർവീസ് വേണം)\n\nAre you a technician or a customer?\n1) Technician (looking for work)\n2) Customer (need a service)";
var PREFILL=/^(hi,? i am interested in your service|hi fixmate kerala,? (i need a home service|i saw your ad))/i;
var NOTECH="Sorry, right now we do not have a technician for this work in your area. We have saved your request, and we will update you as soon as we get a technician.\n\nക്ഷമിക്കണം, ഇപ്പോൾ നിങ്ങളുടെ സ്ഥലത്ത് ഈ ജോലിക്ക് ടെക്നീഷ്യൻ ഇല്ല. നിങ്ങളുടെ ആവശ്യം ഞങ്ങൾ സേവ് ചെയ്തിട്ടുണ്ട്. ടെക്നീഷ്യനെ കിട്ടിയാൽ ഉടൻ അറിയിക്കാം.";
var LANG="Please choose your language.\nഭാഷ തിരഞ്ഞെടുക്കുക.\n\n1) English\n2) മലയാളം\n\nReply with 1 or 2 / 1 അല്ലെങ്കിൽ 2 അയക്കുക.";
var DCRATE="Home deep cleaning rate: Rs 5.5 per sq ft. Homes up to 650 sq ft are a fixed Rs 3,500 (minimum). Full house including kitchen and bathrooms. The final price is confirmed after checking the house size.\n\nവീട് ഡീപ് ക്ലീനിംഗ് നിരക്ക്: ഒരു സ്ക്വയർ ഫീറ്റിന് 5.5 രൂപ. 650 സ്ക്വയർ ഫീറ്റ് വരെയുള്ള വീടിന് 3,500 രൂപ (മിനിമം). അടുക്കളയും ബാത്ത്റൂമും ഉൾപ്പെടെ മുഴുവൻ വീട്. വീടിന്റെ വലിപ്പം നോക്കിയ ശേഷം അന്തിമ വില ഉറപ്പിക്കും.";
var RATEQ=/(rate|price|charge|cost|how much|ethra|ethrayaa|എത്ര|റേറ്റ്|നിരക്ക്|ചാർജ്)/i,DCQ=/(deep|clean|cleaning|ക്ലീൻ|ക്ലീനിംഗ്|വൃത്തിയാക്ക)/i;
var MLC=/[\u0D00-\u0D7F]/;
function tr(lang,text){if(!lang||!text)return text;var NUM=/^\s*\d{1,2}[A-Za-z]?\)/,LL=String(text).split('\n'),mlL=LL.some(function(l){return NUM.test(l)&&l.indexOf(' / ')<0&&MLC.test(l);}),enL=LL.some(function(l){return NUM.test(l)&&l.indexOf(' / ')<0&&!MLC.test(l)&&/[A-Za-z]{3,}/.test(l);}),both=mlL&&enL;var out=LL.map(function(l){var m=l.match(/^(\s*\d{1,2}[A-Za-z]?\)\s*)?(.*?)\s+\/\s+(.*)$/);if(m&&(MLC.test(m[3])||MLC.test(m[2]))){var en=MLC.test(m[2])?m[3]:m[2],ml=MLC.test(m[2])?m[2]:m[3];return (m[1]||'')+(lang==='ml'?ml:en);}if(/^\s*$/.test(l))return l;if(NUM.test(l)){if(!both)return l;return (lang==='ml')===MLC.test(l)?l:null;}if(/^https?:/.test(l.trim())||/^FixMate Kerala$/i.test(l.trim()))return l;var hasML=MLC.test(l);return (lang==='ml')===hasML?l:null;}).filter(function(l){return l!==null;}).join('\n').replace(/\n{3,}/g,'\n\n').trim();if(lang==='ml'&&!MLC.test(out))return text;if(lang==='en'&&!/[A-Za-z]{3,}/.test(out.replace(/FixMate Kerala/g,'')))return text;return out;}
var LBL={newq:'4',details:'5',booking:'6',tech:'12',notech:'13',techasg:'14',outside:'18',added:'22',action:'23',cust:'20'};
function lid(name,def){try{var l=C.Label.getModelsArray().find(function(x){return String(x.name).toLowerCase()===name;});return l?String(l.id):def;}catch(e){return def;}}
LBL.added=lid('work added','22');LBL.cust=lid('customer','20');LBL.tech=lid('technician','12');LBL.action=lid('action needed','23');
var START=Date.now()/1000,KEY='fmbot_state',sending={},partners=null,relay=null,pend={};
var st={};try{st=JSON.parse(localStorage.getItem(KEY)||'{}');}catch(e){}
Object.keys(st).forEach(function(k){if(st[k]&&st[k].s==='lang'&&!(st[k].works&&st[k].works.length))delete st[k];}); /* v5: old chats stuck on the language question start fresh with the location question */
function save(){try{localStorage.setItem(KEY,JSON.stringify(st));}catch(e){}}
function qr(k){var q=C.QuickReply&&C.QuickReply.getModelsArray().find(function(x){return String(x.shortcut).toLowerCase()===String(k).toLowerCase();});return q?q.message:(FALLBACK[String(k).toLowerCase()]||'');}
function lab(chat,add,rem){try{var a=[];(add||[]).forEach(function(i){a.push({id:i,type:'add'});});(rem||[]).forEach(function(i){a.push({id:i,type:'remove'});});if(a.length)C.Label.addOrRemoveLabels(a,[chat]);}catch(e){}}
function log(t){console.log('[FixMate bot] '+t);var b=document.getElementById('fmbotlog');if(b)b.textContent=new Date().toLocaleTimeString()+' '+t;}
function phoneOf(chat){return String((chat.contact&&chat.contact.phoneNumber&&chat.contact.phoneNumber.user)||(chat.id.server==='c.us'?chat.id.user:'')||'').replace(/\D/g,'');}
function send(chat,text){var k=chat.id._serialized;sending[k]=(sending[k]||0)+1;return new Promise(function(r){setTimeout(function(){S.sendTextMsgToChat(chat,text).then(r,r);},2000+Math.random()*2000);});}
function navTxt(lang){return lang==='en'?'\n\nSend 0 for main menu\nSend 99 to talk to our team\nഭാഷ മലയാളത്തിലേക്ക് മാറ്റാൻ 00 അയക്കുക':'\n\n0 അയച്ചാൽ പ്രധാന മെനു\n99 അയച്ചാൽ ഞങ്ങളുടെ ടീമുമായി സംസാരിക്കാം\nTo change the language to English, send 00';}
function rtTxt(s){return s.retry>=2?'ദയവായി ലിസ്റ്റിലെ നമ്പർ മാത്രം അയക്കുക. ഞങ്ങളുടെ ടീമുമായി സംസാരിക്കാൻ 99 അയക്കുക.\n\n':'ക്ഷമിക്കണം, മനസ്സിലായില്ല. താഴെയുള്ള ലിസ്റ്റിൽ നിന്ന് നമ്പർ മാത്രം അയക്കുക (ഉദാഹരണം: 1).\n\n';}
async function toTeam(chat,s,k,ph,auto){var en=s.lang==='en';var prev=chat.msgs.getModelsArray().filter(function(x){return !x.id.fromMe&&x.type==='chat'&&!/^\s*99\s*$/.test(x.body||'');}).slice(-1)[0];var who=(s.s==='treg'||s.s==='tech'||isTechChat(chat))?'Technician':'Customer';s.s='human';save();lab(chat,[LBL.action]);await send(chat,en?'Okay, someone from our team will reply here soon.':'ശരി, ഞങ്ങളുടെ ടീമിലെ ഒരാൾ ഉടൻ ഇവിടെ മറുപടി നൽകും.');var tc=await chatFor(TINU);var p10=String(ph||'').replace(/^91/,'');if(tc)await send(tc,[(auto?'FixMate: bot could not understand this chat, please reply':'FixMate: someone wants to talk to the team'),'','Number: '+(ph?'+'+ph:'not known'),'Name: '+((chat.contact&&(chat.contact.pushname||chat.contact.name))||'-'),'Type: '+who,'Booking: '+(s.booking||'none yet'),'Last message: '+(prev?String(prev.body).replace(/\s+/g,' ').slice(0,150):'-'),'','Chat: https://wa.me/'+(ph||'')].join('\n'));log('99 team request '+k);}
var STARTQ_ML="FixMate Kerala യിലേക്ക് സ്വാഗതം! 🙏\nജോലി ചെയ്യേണ്ട സ്ഥലം ഏത് ജില്ലയിലാണ്?\n1) എറണാകുളം\n2) മറ്റ് ജില്ല\n\nജോലി അന്വേഷിക്കുന്ന ടെക്നീഷ്യൻ ആണെങ്കിൽ 8 അയക്കുക.\n\nTo change the language to English, send 00",STARTQ_EN="Welcome to FixMate Kerala! 🙏\nWhich district is the work in?\n1) Ernakulam\n2) Other district\n\nTechnician looking for work? Send 8.\n\nഭാഷ മലയാളത്തിലേക്ക് മാറ്റാൻ 00 അയക്കുക";
function csend(chat,s,text){if(text===STARTQ){return send(chat,(s&&s.lang==='en')?STARTQ_EN:STARTQ_ML);}var nav=s&&s.s!=='done'&&s.s!=='lang'&&text!==DCRATE&&text!==NOTECH&&!(typeof T!=='undefined'&&text===T.notund);return send(chat,tr((s&&s.lang)||'ml',text)+(nav?navTxt(s.lang):''));}
async function chatFor(ph){ph=String(ph).replace(/\D/g,'');if(ph.length===10)ph='91'+ph;var c=C.Chat.getModelsArray().find(function(x){return phoneOf(x)===ph;});if(c)return c;try{return await C.Chat.find(W.createWid(ph+'@c.us'));}catch(e){return null;}}
function istHour(){return new Date(Date.now()+5.5*3600e3).getUTCHours();}
/* relay tab on fixmatekerala.com saves to the dashboard and converts voice notes */
function openRelay(){try{relay=window.open('','fmrelay');var blank=false;try{blank=relay.location.href==='about:blank';}catch(e){}if(blank)relay.location='https://fixmatekerala.com/relay.html';}catch(e){relay=null;}}
window.addEventListener('message',function(e){var d=e.data||{};if((d.t==='fm-db-res'||d.t==='fm-voice-res'||d.t==='fm-geo-res'||d.t==='fm-ai-res'||d.t==='fm-media-res')&&pend[d.id]){pend[d.id](d.res);delete pend[d.id];}});
function ask(msg,ms){return new Promise(function(r){if(!relay||relay.closed){openRelay();}if(!relay){r({error:'relay blocked'});return;}var id=Math.random().toString(36).slice(2);msg.id=id;pend[id]=r;var tries=0,iv=setInterval(function(){if(!pend[id]){clearInterval(iv);return;}tries++;if(tries*2000>(ms||30000)){clearInterval(iv);delete pend[id];r({error:'timeout'});return;}try{if(!relay||relay.closed)openRelay();relay.postMessage(msg,'https://fixmatekerala.com');}catch(e){}},2000);try{relay.postMessage(msg,'https://fixmatekerala.com');}catch(e){}});}
function db(op,table,o){return ask(Object.assign({t:'fm-db',op:op,table:table},o||{}));}
async function loadPartners(){var r=await db('select','partners',{select:'id,company,contact,phone,msg_phone,services,service_area,location,district,svc_priority,priority,sort_order,confirmed,rules_sent,active'});if(r&&r.data){partners=r.data;log('partners loaded '+partners.length);}}
function d10(x){return String(x||'').replace(/\D/g,'').slice(-10);}function hasMsg(p){return d10(p&&p.msg_phone).length===10&&d10(p.msg_phone)!==d10(p.phone);}function mPh(p){return hasMsg(p)?p.msg_phone:p.phone;}
function partnerByPhone(ph){var d=String(ph).slice(-10);return (partners||[]).find(function(p){return d10(p.phone)===d||d10(p.msg_phone)===d;});}
var OKRE=/^\s*(ok+a*y*|okey|okk+|okay+|ഓക്കേ|ഓക്കെ|ശരി|sari|shari|yes|സമ്മതം|agreed|done|👍|👌)[\s.!🙏👍]*$/i;
async function checkRulesOk(ph,t){var p=partnerByPhone(ph);if(!p||!p.rules_sent||p.confirmed||!OKRE.test(t))return;var r=await db('update','partners',{match:{id:p.id},data:{confirmed:true,updated_at:new Date().toISOString()}});if(!r.error){p.confirmed=true;log('confirmed rules: '+p.company);}}
function isPartnerPhone(ph){return !!partnerByPhone(ph);}
var TECH=/technician|technicion|service provider|njan (electrician|plumber|painter|carpenter|welder)|ഞാൻ (ഒരു )?(ഇലക്ട്രീഷ്യൻ|പ്ലംബർ|പെയിന്റർ|ആശാരി|വെൽഡർ|ടെക്നീഷ്യൻ)|jobs? vend|ജോലി വേണം|പണി വേണം|ടെക്നീഷ്യൻ|register|രജിസ്റ്റർ|\bjoin\b|\bjob\b|work (undo|undenkil|venam|tharumo|kittumo)|പണി (ഉണ്ടോ|തരുമോ|കിട്ടുമോ)|ജോലി (ഉണ്ടോ|തരുമോ|കിട്ടുമോ)|vacancy|വേക്കൻസി|ഒഴിവ്/i;
var TECHAD=/technician|ടെക്നീഷ്യൻ|\bjoin\b|രജിസ്റ്റർ|partner|പാർട്ണർ|ഒഴിവ്|work with us|ജോലി ചെയ്യാൻ താല്പര്യ/i;
var START_RE=/interested in your service|more info on this|need a home service|^(hi+|hai+|hello+|helo|hey|good (morning|evening|afternoon))\b/i;
function isTechChat(chat){var l=(chat.labels||[]).map(String);return l.indexOf(LBL.tech)>=0||l.indexOf(LBL.techon)>=0;}
function recentOut(chat,days){var t0=Date.now()/1000-days*86400;return chat.msgs.getModelsArray().some(function(m){return m.id.fromMe&&m.t>t0&&m.type!=='notification_template'&&m.type!=='e2e_notification'&&!/automated_greeting/.test(m.type);});}
function subOf(w){var r={en:'',ml:''};if(!w||!w.svc||!w.code)return r;var q=qr(String(w.svc))||'';var re=new RegExp('^\\s*'+String(w.code).replace(/[^0-9a-z]/gi,'')+'\\)\\s*(.+)$','im');var m=q.match(re);if(!m)return r;var p=m[1].split(/\s+\/\s+/);p.forEach(function(x){if(MLC.test(x))r.ml=x.trim();else r.en=x.trim();});return r;}
function workName(w){if(!w)return 'Work not given';var sv=SVC[w.svc]||null,sb=subOf(w);return sb.en||(sv?sv[1]+(w.code?' '+w.code:''):'')||w.text||'Work not given';}
function workNameMl(w){if(!w)return '';var sv=SVC[w.svc]||null,sb=subOf(w);return sb.ml||(sb.en?(sv?sv[2]+' : ':'')+sb.en:'')||(sv?sv[2]:'')||w.text||'';}
function placeOf(s){return s.place||(s.area?AREAS[s.area]:'')||(s.np?'North Paravur':'')||(s.dist?DISTS[s.dist]:'')||'';}
function hasPlace(s){return !!(s.place||s.area||s.np||s.dist);}
/* words in a voice note or typed text -> service, sub-work and place */
var KW=[[18,/septic|soak ?pit|സെപ്റ്റിക്|കുഴി/i],[10,/water tank|tank clean|well clean|\bwell\b|കിണർ|ടാങ്ക്/i],[15,/mosquito|കൊതുക്/i],[16,/sofa|carpet|mattress|സോഫ|കാർപ്പറ്റ്/i],[17,/pest|termite|cockroach|bed ?bug|ചിതൽ|പാറ്റ/i],[11,/\ba\.?c\b|air ?condition|fridge|refrigerator|\btv\b|television|washing machine|microwave|geyser|ഫ്രിഡ്ജ്|ടിവി|വാഷിംഗ്|എസി/i],[13,/cctv|camera|ക്യാമറ/i],[20,/solar|സോളാർ/i],[21,/coconut|തെങ്ങ്/i],[22,/plot|grass|bush|land clear|weed|പറമ്പ്|കാട്/i],[19,/car wash|car clean|detailing/i],[3,/deep ?clean|house clean|home clean|full clean|cleaning|ക്ലീനിംഗ്|ക്ലീൻ/i],[5,/\btiles?\b|ടൈൽ/i],[6,/paint|പെയിന്റ്/i],[7,/weld|\bgate\b|grill|വെൽഡ|ഗേറ്റ്/i],[8,/gypsum|false ceiling|ജിപ്സം/i],[1,/electric|wiring|\bwire|switch|socket|\bfan\b|light|bulb|tube|power|mcb|inverter|current|ഇലക്ട്രി|ഫാൻ|ലൈറ്റ്|സ്വിച്ച്|വയറിംഗ്|കറന്റ്/i],[2,/plumb|\btap\b|leak|pipe|motor|toilet|closet|basin|drain|block|flush|പ്ലംബ|ടാപ്പ്|ലീക്ക്|പൈപ്പ്|മോട്ടോർ|ക്ലോസറ്റ്|ബ്ലോക്ക്/i],[4,/carpent|\bdoor|cupboard|wood|chair|table|wardrobe|മരപ്പണി|വാതിൽ|അലമാര|കസേര/i],[9,/mason|plaster|brick|concrete|കൽപ്പണി|തേപ്പ്/i],[14,/assembl/i],[12,/handyman|small work|repair work/i]];
var PLACES=['Fort Kochi','Mattancherry','North Paravur','Paravur','Aluva','Angamaly','Kalady','Nedumbassery','Perumbavoor','Muvattupuzha','Kothamangalam','Piravom','Chottanikkara','Tripunithura','Thripunithura','Kakkanad','Edappally','Palarivattom','Kaloor','Kadavanthra','Vennala','Vyttila','Kochi','Ernakulam','Kalamassery','Eloor','Cherai','Vypin','Varapuzha','Kottuvally','Ezhikkara','Palluruthy','Edakochi','Thrissur','Kottayam','Alappuzha','Palakkad','Malappuram','Kozhikode','Kollam','Idukki'];
function parseText(en,ml){var t=(en||'')+' \n '+(ml||''),r={};var best=null,bs=0;KW.forEach(function(x){var mm=t.match(new RegExp(x[1].source,'gi'));var sc=mm?mm.length:0;if(sc>bs){bs=sc;best=x[0];}});if(best){r.svc=best;var q=qr(String(best))||'',bc=null,bsc=0;q.split('\n').forEach(function(l){var m=l.match(/^\s*(\d{1,2}[A-Za-z])\)\s*(.+)$/);if(!m)return;var sc=0;m[2].split(/[\s,\/()]+/).forEach(function(w){if(w.length>=3&&!/^(and|the|for|new|old|any|with|work|repair|fitting|or)$/i.test(w)&&new RegExp('(^|[^a-z])'+w.replace(/[.*+?^${}()|[\]\\]/g,'')+'','i').test(t))sc++;});if(sc>bsc){bsc=sc;bc=m[1].toUpperCase();}});}
 for(var i=0;i<PLACES.length;i++){if(new RegExp('\\b'+PLACES[i]+'\\b','i').test(t)){r.place=PLACES[i].replace('Thripunithura','Tripunithura');break;}}
 if(r.place){for(var a=1;a<AREAS.length;a++){if(AREAS[a].toLowerCase().split(/,\s*/).indexOf(r.place.toLowerCase())>=0){r.area=a;break;}}if(/paravur/i.test(r.place))r.np=1;}
 return r;}
async function voiceText(m){
 try{var IM=R('WAWebMediaInMemoryBlobCache').InMemoryMediaBlobCache;var b=IM.get(m.mediaData&&m.mediaData.filehash);
  if(!b){try{await m.downloadMedia({downloadEvenIfExpensive:true,rmrReason:1,isUserInitiated:true});}catch(e){}await new Promise(function(r){setTimeout(r,3000);});b=IM.get(m.mediaData&&m.mediaData.filehash);}
  if(!b)return null;var ac=new AudioContext({sampleRate:16000});var ab=await ac.decodeAudioData(await b.arrayBuffer());var sr=ab.sampleRate,ch=ab.getChannelData(0),seg=25*sr,en=[],ml=[];
  for(var x=0;x<ch.length;x+=seg){var r=await ask({t:'fm-voice',buf:wav(ch.subarray(x,Math.min(ch.length,x+seg)),sr),mime:'audio/wav'},60000);try{var j=JSON.parse(r.body);en.push(j.en||'');ml.push(j.text||'');}catch(e){}}
  var o={en:en.join(' ').trim(),ml:ml.join(' ').trim()};return (o.en||o.ml)?o:null;}catch(e){log('voice error '+e);return null;}}
var T={confirm:function(w,pl){return "From your message we understood:\nWork : "+workName(w)+(pl?"\nPlace : "+pl:"")+"\nIs this correct?\n1) Yes\n2) No\n\nനിങ്ങൾ പറഞ്ഞത് ഇങ്ങനെയാണ് മനസ്സിലായത്:\nജോലി : "+workNameMl(w)+(pl?"\nസ്ഥലം : "+pl:"")+"\nഇത് ശരിയാണോ?\n1) ശരി\n2) അല്ല";},
 more:"Do you need any other work also?\n1) No\n2) Yes\n\nവേറെ എന്തെങ്കിലും ജോലി കൂടി വേണോ?\n1) വേണ്ട\n2) വേണം",
 other:"Please type the work you need in short, or send a voice note.\n\nഏത് ജോലിയാണ് വേണ്ടത് എന്ന് ചുരുക്കി എഴുതുക, അല്ലെങ്കിൽ വോയ്സ് നോട്ട് അയക്കുക.",
 notund:"Sorry, we did not understand. Please reply with the number only (for example: 1). To talk to our team, send 99.\n\nക്ഷമിക്കണം, മനസ്സിലായില്ല. താഴെയുള്ള ലിസ്റ്റിൽ നിന്ന് നമ്പർ മാത്രം അയക്കുക (ഉദാഹരണം: 1). ഞങ്ങളുടെ ടീമുമായി സംസാരിക്കാൻ 99 അയക്കുക."};
function addWork(s,w){s.works=s.works||[];if(w&&PREFILL.test(String(w.text||'').trim()))w.text='';if(w&&(w.svc||w.text)){var ex=w.svc&&s.works.find(function(o){return o.svc===w.svc&&!o.code;});if(ex){if(w.code)ex.code=w.code;if(w.text&&!ex.text)ex.text=w.text;}else s.works.push({svc:w.svc||null,code:w.code||null,text:w.text||''});}s.cur=null;}
async function askMore(chat,s){if(s.queue&&s.queue.length){var nx=s.queue.shift();save();return startPick(chat,s,nx);}return afterMore(chat,s);} /* v7.6: no 'any other work?' step, location asked right after the work */
function codesIn(t){var out=[],re=/(\d{1,2})\s*[-.)_]?\s*([a-z])(?![a-z])/gi,m;while((m=re.exec(String(t||''))))if(+m[1]>=1&&+m[1]<=22){var c=m[1]+m[2].toUpperCase();if(qr(c.toLowerCase())&&out.indexOf(c)<0)out.push(c);}return out;}
async function startPick(chat,s,x){if(x===23){s.cur={};s.s='other';save();return csend(chat,s,T.other);}s.cur={svc:x};s.s='sub';save();if(x===3)await csend(chat,s,DCRATE);await csend(chat,s,qr(String(x)));log('sub-menu '+x+' '+chat.id._serialized);}

/* Bot take this chat: read the customer's earlier messages and voice notes, then ask only what is missing */
/* v9.2: 8 pm reminder (India time) for work scheduled tomorrow, to customer and technician */
var MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
async function remindLoop(){if(!live())return;try{var now=new Date(Date.now()+5.5*3600e3),h=now.getUTCHours();if(h<20||h>=21)return;
 var tm=new Date(now.getTime()+86400e3),tds=tm.toISOString().slice(0,10),dl=tm.getUTCDate()+' '+MON[tm.getUTCMonth()];
 var r=await db('select','bookings',{select:'id,order_no,name,customer_name,phone,area,address,details,partner_name,preferred_date,preferred_time,lang,notes,items,status',match:{status:'Work scheduled',preferred_date:tds}});
 var L=(r&&r.data)||[];for(var i=0;i<L.length;i++){var b=L[i];var tag='Reminder sent for '+tds;if(String(b.notes||'').indexOf(tag)>=0||!b.partner_name)continue;
  var IT=(b.items||[]).filter(function(x){return x&&String(x.name||'').trim()&&!x.isDiscount;}),tids=[];IT.forEach(function(x){var n=Number(x.tech);if(n&&tids.indexOf(n)<0)tids.push(n);});
  var techs=tids.length?tids.map(function(id){return {p:(partners||[]).find(function(x){return x.id===id;}),items:IT.filter(function(x){return Number(x.tech)===id;})};}):[{p:(partners||[]).find(function(x){return x.company===b.partner_name||x.contact===b.partner_name;}),items:IT}];
  techs=techs.filter(function(o){return o.p&&o.p.phone;});if(!techs.length){log('reminder: technician not found for '+b.order_no);continue;}
  var wn=function(L){return (L.length?L.map(function(x){return String(x.name||'').replace(/^[^-]*-\s*/,'');}).filter(Boolean).join(', '):'')||String(b.name||'').replace(/^URGENT\s+/,'');};
  var cph=String(b.phone||'').replace(/\D/g,'').slice(-10),pl=String(b.area||'').trim()||'-',tmL=b.preferred_time?String(b.preferred_time):'',id='Work ID : '+b.order_no;
  var tl=techs.map(function(o){return String(o.p.contact||o.p.company||'').trim()+', '+String(o.p.phone).replace(/\D/g,'').slice(-10)+(techs.length>1?' ('+wn(o.items)+')':'');});
  var en=b.lang==='en';var cm=(en?[id,'Hello, this is FixMate Kerala. Our technician'+(techs.length>1?'s':'')+' will come tomorrow ('+dl+') for your work.','Work : '+wn(IT),(techs.length>1?'Technicians :':'Technician : '+tl[0])]:[id,'നമസ്കാരം, FixMate Kerala-യിൽ നിന്നാണ്. നാളെ ('+dl+') നിങ്ങളുടെ ജോലിക്ക് ഞങ്ങളുടെ ടെക്നീഷ്യൻ വരും.','ജോലി : '+wn(IT),(techs.length>1?'ടെക്നീഷ്യൻമാർ :':'ടെക്നീഷ്യൻ : '+tl[0])]).concat(techs.length>1?tl:[]).concat(tmL?[(en?'Time : ':'സമയം : ')+tmL]:[]).concat([en?'If there is any change, please let us know here.':'എന്തെങ്കിലും മാറ്റം ഉണ്ടെങ്കിൽ ഇവിടെ അറിയിക്കുക.']);
  await db('update','bookings',{match:{id:b.id},data:{notes:((b.notes||'')+' | '+tag+'.').trim()}});
  var cc=cph?await chatFor(cph):null;if(cc)await send(cc,cm.join('\n'));
  for(var j=0;j<techs.length;j++){var o=techs[j],tn=String(o.p.contact||o.p.company||'').trim();var tmsg=[id,tn+', നാളെ ('+dl+') ഷെഡ്യൂൾ ചെയ്ത ജോലിയുടെ ഓർമ്മപ്പെടുത്തൽ:','ജോലി : '+wn(o.items),'കസ്റ്റമർ : '+(b.customer_name?b.customer_name+', ':'')+cph,'സ്ഥലം : '+pl].concat(tmL?['സമയം : '+tmL]:[]).concat(['പോകുന്നതിന് മുൻപ് കസ്റ്റമറെ വിളിക്കുക. പറ്റില്ലെങ്കിൽ ഉടൻ ഇവിടെ അറിയിക്കുക.']);var tc=await chatFor(d10(mPh(o.p)));if(tc)await send(tc,tmsg.join('\n'));}
  log('reminder sent '+b.order_no+' to customer and '+techs.length+' technician(s)');}
 }catch(e){log('reminder error '+e);}}
setInterval(remindLoop,15*60e3);setTimeout(remindLoop,60e3);
/* v11.2: after a technician is assigned: 30 min no reply -> send the same work to the next nearest technician; 2 h -> ask if they called the customer */
var FUK='fm_fu';function fuGet(){try{return JSON.parse(localStorage.getItem(FUK)||'{}');}catch(e){return {};}}function fuSet(o){try{localStorage.setItem(FUK,JSON.stringify(o));}catch(e){}}
async function geoName(q){q=String(q||'').replace(/\s+/g,' ').trim();if(!q)return null;var c={};try{c=JSON.parse(localStorage.getItem('fm_geo')||'{}');}catch(e){}var key=q.toLowerCase();if(key in c)return c[key];var r=null;try{r=await geo({kind:'name',q:q});}catch(e){}if(!r||r.error==='timeout')return null;var v=(r.ok&&r.lat)?{lat:+r.lat,lng:+r.lng}:null;c[key]=v;try{localStorage.setItem('fm_geo',JSON.stringify(c));}catch(e){}await new Promise(function(z){setTimeout(z,1100);});return v;}
function kmB(a,b){var R=6371,t=function(x){return x*Math.PI/180;},dl=t(b.lat-a.lat),dn=t(b.lng-a.lng),h=Math.pow(Math.sin(dl/2),2)+Math.cos(t(a.lat))*Math.cos(t(b.lat))*Math.pow(Math.sin(dn/2),2);return 2*R*Math.asin(Math.sqrt(h));}
function pPlc(p){var pl=String(p.location||'').split(/[(\n]/)[0].replace(/near|അടുത്ത്|po\b|p\.o\.?/gi,' ').replace(/\s+/g,' ').trim();return pl?(p.district&&pl.toLowerCase().indexOf(String(p.district).toLowerCase())<0?pl+', '+p.district:pl):'';}
function pByName(n){return (partners||[]).find(function(x){return x.company===n||x.contact===n;});}
function istHM(){var d=new Date(Date.now()+5.5*3600e3);return ('0'+d.getUTCHours()).slice(-2)+':'+('0'+d.getUTCMinutes()).slice(-2);}
function istDay(add){var d=new Date(Date.now()+5.5*3600e3+(add||0)*86400e3);return d.toISOString().slice(0,10);}
async function addNote(b,txt){b.notes=((b.notes||'')+' | '+txt).replace(/^\s*\|\s*/,'');try{await db('update','bookings',{match:{id:b.id},data:{notes:b.notes}});}catch(e){}}
async function toTinu(lines){try{var tc=await chatFor(TINU);if(tc)await send(tc,lines.join('\n'));}catch(e){log('alert error '+e);}}
var RULES_TXT=['FixMate Kerala ൽ രജിസ്റ്റർ ചെയ്തതിന് നന്ദി.','','FixMate പാർട്ണർ ടെക്നീഷ്യൻമാർക്കുള്ള നിയമങ്ങൾ:','1. FixMate വഴി കിട്ടുന്ന ഓരോ ജോലിക്കും ആകെ തുകയുടെ 10% FixMate ന് ആണ്. ഇത് ഭാവിയിൽ കൂടുകയോ കുറയുകയോ ചെയ്യാം, മാറ്റം ഉണ്ടെങ്കിൽ മുൻകൂട്ടി അറിയിക്കും.','2. FixMate കസ്റ്റമർമാർക്ക് നിങ്ങളുടെ ഫോൺ നമ്പർ കൊടുക്കരുത്, അവരിൽ നിന്ന് നേരിട്ട് ജോലി എടുക്കരുത്. എല്ലാ ജോലിയും പേയ്മെന്റും FixMate വഴി മാത്രം.','3. റീ വിസിറ്റ് ഗ്യാരണ്ടി: ജോലി കഴിഞ്ഞ് 15 ദിവസത്തിനുള്ളിൽ അതേ പ്രശ്നം വീണ്ടും വന്നാൽ, നിങ്ങൾ വന്ന് സൗജന്യമായി ശരിയാക്കി കൊടുക്കണം. വിസിറ്റും പണിക്കൂലിയും ഫ്രീ, പുതിയ പാർട്സിന് മാത്രം പണം വാങ്ങാം. വേറെ പ്രശ്നം ആണെങ്കിൽ ഇത് ബാധകമല്ല.','','ഈ നിയമങ്ങൾ സമ്മതമാണെങ്കിൽ Okay എന്ന് മറുപടി അയക്കുക.','FixMate Kerala'].join('\n');
var DPK='fm_dp';function dpGet(){try{return JSON.parse(localStorage.getItem(DPK)||'{}');}catch(e){return {};}}function dpSet(o){try{localStorage.setItem(DPK,JSON.stringify(o));}catch(e){}}
var YESRE=/^\s*(0?1|ok+a*y*|okey|okk+|yes|ready|done|cheyyam|cheyyaam|cheyam|ചെയ്യാം|ചെയ്യാമല്ലോ|ശരി|sari|shari|പറ്റും|pattum|free|ഫ്രീ|ആവാം|aavam|👍|👌)/i,NORE=/(^\s*0?2\s*$|^\s*no\b|ഇല്ല|പറ്റില്ല|pattilla|busy|cannot|can'?t|not free|illa\b|sadhikkilla|സാധിക്കില്ല)/i;
function pPh(p){return '91'+d10(p.phone);}function pMPh(p){return '91'+d10(mPh(p));}
async function nearList(b,exclude){var key=((b.items||[]).find(function(x){return x&&x.catId;})||{}).catId||'';if(!key)return [];var bp=await geoName(String(b.area||'').split(/[,\n]/)[0]+(b.district?', '+b.district:''))||await geoName(b.area);if(!bp)return [];
 var cand=(partners||[]).filter(function(x){var ph=pPh(x);return x.active!==false&&ph.length===12&&exclude.indexOf(ph)<0&&ph!==TINU&&(x.services||[]).indexOf(key)>=0;});
 var res=[];for(var i=0;i<cand.length;i++){var pl=pPlc(cand[i]);if(!pl)continue;var g=await geoName(pl);if(g)res.push({p:cand[i],km:kmB(bp,g)});}res.sort(function(a,c){return a.km-c.km;});return res;}
async function offerSet(bid,ph,name,pid,status,extra){try{var r=await db('select','bookings',{select:'offers',match:{id:bid}});var L=(r&&r.data&&r.data[0]&&r.data[0].offers)||[];if(!Array.isArray(L))L=[];var o=L.find(function(x){return x.phone===ph;});if(!o){o={phone:ph,name:name,pid:pid||null,sent:new Date().toISOString()};L.push(o);}o.status=status;o.at=new Date().toISOString();if(extra)Object.assign(o,extra);await db('update','bookings',{match:{id:bid},data:{offers:L}});}catch(e){log('offer save error '+e);}}
function whyTxt(w){return /said no/.test(w)?'Said no':/rules/.test(w)?'Did not accept rules':/no reply/.test(w)?'No reply in 30 min':w;}
async function dpNext(d,why){await offerSet(d.bid,d.cur,d.cn,d.pid,whyTxt(why));var b={id:d.bid,order_no:d.no,area:d.area,district:d.district,items:d.items,notes:d.notes};
 if(d.tried.length>=3){d.stop=1;await toTinu(['FixMate: no technician accepted yet ('+d.tried.length+' tried)','','Work ID : '+d.no,'Last : '+d.cn+' ('+why+')','Please assign by hand.']);return;}
 var L=await nearList(b,d.tried),best=L[0];var c2=null;while(best&&!(c2=await chatFor(mPh(best.p)))){d.tried.push(pPh(best.p));L.shift();best=L[0];}
 if(!best){d.stop=1;await toTinu(['FixMate: '+d.cn+' '+why+', no other technician found','','Work ID : '+d.no,'Please assign by hand.']);return;}
 var prev=d.cn;d.cur=pMPh(best.p);d.cn=best.p.company||best.p.contact;d.pid=best.p.id;d.tried.push(pPh(best.p));if(d.cur!==pPh(best.p))d.tried.push(d.cur);d.alt=hasMsg(best.p)?pPh(best.p):'';d.step='offer';d.at=Date.now();
 await send(c2,String(d.text).replace(/(\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}\b/g,''));await offerSet(d.bid,d.cur,d.cn,d.pid,'Work sent');await addNote(b,'Auto: '+prev+' '+why+', work sent to '+d.cn+' ('+best.km.toFixed(1)+' km) '+istHM());d.notes=b.notes;log('work '+d.no+' sent to '+d.cn);
 await toTinu(['FixMate: '+prev+' '+why+', work sent to the next technician','','Work ID : '+d.no,'Sent to : '+d.cn+' ('+best.km.toFixed(1)+' km)','Phone : +'+d.cur]);}
async function dpReply(d,chat,t,isV){var p=(partners||[]).find(function(x){return x.id===d.pid;})||partnerByPhone(d.cur)||{};
 if(d.step==='offer'){if(!isV&&NORE.test(t)){await dpNext(d,'said no');return true;}
  if(!isV&&YESRE.test(t)){if(p.confirmed&&d.auto6){await autoShare(d,chat);return true;}if(p.confirmed){d.step='cost';d.at=Date.now();await offerSet(d.bid,d.cur,d.cn,d.pid,'Said yes, cost asked');await send(chat,'Work ID : '+d.no+'\nഈ ജോലിക്ക് ഏകദേശം എത്ര രൂപ ആകും? പറയാൻ പറ്റുമെങ്കിൽ അയക്കുക.');return true;}
   d.step='rules';d.at=Date.now();await offerSet(d.bid,d.cur,d.cn,d.pid,'Said yes, rules sent');await send(chat,RULES_TXT);if(p.id){p.rules_sent=true;try{await db('update','partners',{match:{id:p.id},data:{rules_sent:true}});}catch(e){}}log('rules sent to '+d.cn+' for '+d.no);return true;}
  d.stop=1;await offerSet(d.bid,d.cur,d.cn,d.pid,'Replied, check chat',{reply:(isV?'(voice note)':String(t).slice(0,120))});await toTinu(['FixMate: technician replied, please check','','Work ID : '+d.no,'Technician : '+d.cn,'Reply : '+(isV?'(voice note)':String(t).slice(0,120))]);return false;}
 if(d.step==='rules'){if(!isV&&OKRE.test(t)&&d.auto6){if(p.id){try{await db('update','partners',{match:{id:p.id},data:{confirmed:true}});p.confirmed=true;}catch(e){}}await autoShare(d,chat);return true;}if(!isV&&OKRE.test(t)){d.step='cost';d.at=Date.now();await offerSet(d.bid,d.cur,d.cn,d.pid,'Accepted rules, cost asked');await send(chat,'Work ID : '+d.no+'\nഈ ജോലിക്ക് ഏകദേശം എത്ര രൂപ ആകും? പറയാൻ പറ്റുമെങ്കിൽ അയക്കുക.');return true;}
  if(!isV&&NORE.test(t)){await dpNext(d,'did not accept the rules');return true;}
  d.stop=1;await offerSet(d.bid,d.cur,d.cn,d.pid,'Replied to rules, check chat',{reply:(isV?'(voice note)':String(t).slice(0,120))});await toTinu(['FixMate: technician replied to the rules, please check','','Work ID : '+d.no,'Technician : '+d.cn,'Reply : '+(isV?'(voice note)':String(t).slice(0,120))]);return false;}
 if(d.step==='cost'){d.step='done';d.done=Date.now();var b={id:d.bid,notes:d.notes};var ct=isV?'(voice note)':String(t).slice(0,120);await addNote(b,'Accepted by '+d.cn+', cost said: '+ct);await offerSet(d.bid,d.cur,d.cn,d.pid,'Accepted',{cost:ct});d.notes=b.notes;try{await db('update','bookings',{match:{id:d.bid},data:{partner_name:d.cn}});}catch(e){}
  await toTinu(['FixMate: technician accepted the work','','Work ID : '+d.no,'Technician : '+d.cn,'Phone : +'+d.cur,'Cost : '+ct]);return true;}
 return false;}
async function dpIn(chat,ph,t,isV){var D=dpGet();for(var id in D){var d=D[id];if(d.cur===ph&&!d.stop&&d.step!=='done'){var r=await dpReply(d,chat,t,isV);dpSet(D);return r;}}return false;}
async function followLoop(){if(!live()||!partners)return;try{var h=istHour(),day=(h>=8&&h<21);
 var r=await db('select','bookings',{select:'id,order_no,name,area,district,notes,status,partner_name,partner_forwarded_at,items'});
 var L=((r&&r.data)||[]).filter(function(b){return b.partner_forwarded_at&&!/scheduled|done|closed|not interested|cancel|payment|paid|completed|feedback/i.test(String(b.status||''));}),now=Date.now(),D=dpGet(),FU=fuGet();
 for(var i=0;i<L.length;i++){var b=L[i];if(!b.partner_forwarded_at||!b.partner_name)continue;var ft=Date.parse(b.partner_forwarded_at);if(!(ft>0)||ft<Date.parse('2026-12-29T08:00:00Z')||now-ft>24*3600e3)continue;
  var d=D[b.id];
  if(!d||d.ft!==ft){var p=pByName(b.partner_name);if(!p||!p.phone)continue;var jm=null,tc=null,curP='';var tryL=hasMsg(p)?[mPh(p),p.phone]:[p.phone];for(var q=0;q<tryL.length&&!jm;q++){tc=await chatFor(tryL[q]);if(!tc)continue;jm=tc.msgs.getModelsArray().filter(function(m){return m.id.fromMe&&m.type==='chat'&&String(m.body||'').indexOf(b.order_no)>=0;}).slice(-1)[0];if(jm)curP='91'+d10(tryL[q]);}if(!jm)continue;
   d=D[b.id]={bid:b.id,no:b.order_no,area:b.area,district:b.district,items:b.items,notes:b.notes,ft:ft,text:jm.body,cur:curP,cn:p.company||p.contact,pid:p.id,tried:[pPh(p)].concat(curP!==pPh(p)?[curP]:[]),alt:(hasMsg(p)&&curP!==pPh(p))?pPh(p):'',step:'offer',at:ft};
   await offerSet(b.id,d.cur,d.cn,d.pid,'Work sent',{sent:new Date(ft).toISOString()});
   var rp=tc.msgs.getModelsArray().filter(function(m){return !m.id.fromMe&&m.t*1000>ft&&(m.type==='chat'||m.type==='ptt'||m.type==='audio');}).slice(-1)[0];
   if(rp)await dpReply(d,tc,String(rp.body||'').trim(),rp.type!=='chat');dpSet(D);}
  if(d.stop)continue;
  if(day&&d.step==='offer'&&d.alt&&now-d.at>=30*60e3){var ac=await chatFor(d.alt);var was=d.cur;if(ac){await send(ac,String(d.text).replace(/(\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}\b/g,''));await offerSet(d.bid,was,d.cn,d.pid,'No reply in 30 min on messages number');d.cur=d.alt;d.at=now;await offerSet(d.bid,d.cur,d.cn,d.pid,'Work sent to main number');var bb={id:d.bid,notes:d.notes};await addNote(bb,'Auto: no reply in 30 min on '+d.cn+' messages number, sent to main number '+istHM());d.notes=bb.notes;log('work '+d.no+' sent to main number of '+d.cn);}d.alt='';dpSet(D);continue;}
  if(day&&(d.step==='offer'||d.step==='rules')&&now-d.at>=30*60e3){await dpNext(d,d.step==='offer'?'no reply in 30 min':'did not accept the rules in 30 min');dpSet(D);continue;}
  if(day&&d.step==='done'&&!d.asked&&now-d.done>=30*60e3){var tc2=await chatFor(d.cur);if(tc2){await send(tc2,'Work ID : '+d.no+'\nകസ്റ്റമറെ വിളിച്ചോ?');FU[d.cur]={bid:d.bid,no:d.no,tn:d.cn,step:'called',at:now,n:1};fuSet(FU);}d.asked=1;dpSet(D);log('follow-up asked '+d.no);}}
 for(var k in FU){var f=FU[k];if(f.step==='called'&&day&&now-f.at>=30*60e3&&(f.n||0)<3){var tc3=await chatFor(k);if(tc3){await send(tc3,'Work ID : '+f.no+'\nകസ്റ്റമറെ വിളിച്ചോ?');}f.n=(f.n||0)+1;f.at=now;fuSet(FU);continue;}
  if(f.step==='called'&&(f.n||0)>=3&&now-f.at>=30*60e3){f.al=1;fuSet(FU);await offerSet(f.bid,k,f.tn,null,'No reply to did you call');await toTinu(['FixMate: technician not answering if he called the customer','','Work ID : '+f.no,'Technician : '+f.tn,'Asked 3 times. Please call him or assign another.']);delete FU[k];fuSet(FU);continue;}
  if(f.step!=='called'&&!f.al&&now-f.at>3*3600e3){f.al=1;fuSet(FU);await offerSet(f.bid,k,f.tn,null,'No reply to follow-up');await toTinu(['FixMate: technician not confirmed','','Work ID : '+f.no,'Technician : '+f.tn,'Please call him.']);delete FU[k];fuSet(FU);}}
}catch(e){log('follow-up error '+e);}}
async function fuIn(chat,ph,t,isV){var FU=fuGet(),f=FU[ph];if(!f)return false;
 if(f.step==='called'){if(/^\s*0?1\s*$/.test(t)||/വിളിച്ചു|^yes\b|^called/i.test(t)){f.step='day';f.at=Date.now();fuSet(FU);await offerSet(f.bid,ph,f.tn,null,'Accepted, called customer');await send(chat,'ഏത് ദിവസം പോകും? (ഉദാ: ഇന്ന്, നാളെ, 31 Dec)');return true;}
  if(/^\s*0?2\s*$/.test(t)||/ഇല്ല|^no\b|not yet/i.test(t)){delete FU[ph];fuSet(FU);await offerSet(f.bid,ph,f.tn,null,'Accepted, not called customer yet');await toTinu(['FixMate: technician has not called the customer yet','','Work ID : '+f.no,'Technician : '+f.tn,'Please check.']);return true;}return false;}
 if(f.step==='day'){delete FU[ph];fuSet(FU);var d=null,x=String(t||'').toLowerCase();if(/ഇന്ന്|today|innu/.test(x))d=istDay(0);else if(/നാളെ|tomorrow|naale|nale/.test(x))d=istDay(1);else{var m=x.match(/(\d{1,2})\s*[\/\-.\s]?\s*(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|\d{1,2})?/);if(m){var dd=+m[1],now=new Date(Date.now()+5.5*3600e3),mo=m[2]?(isNaN(+m[2])?MON.map(function(z){return z.toLowerCase();}).indexOf(m[2]):+m[2]-1):now.getUTCMonth(),yy=now.getUTCFullYear();if(dd>=1&&dd<=31&&mo>=0&&mo<=11){var dt=new Date(Date.UTC(yy,mo,dd));if(dt.getTime()<Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate()))dt=new Date(Date.UTC(yy+1,mo,dd));d=dt.toISOString().slice(0,10);}}}
  if(d&&!isV){try{await db('update','bookings',{match:{id:f.bid},data:{preferred_date:d,status:'Work scheduled'}});}catch(e){}await offerSet(f.bid,ph,f.tn,null,'Scheduled for '+d);await toTinu(['FixMate: work scheduled by technician','','Work ID : '+f.no,'Technician : '+f.tn,'Day : '+d,'Please share contacts with the customer and technician.']);log('scheduled '+f.no+' '+d);}
  else await toTinu(['FixMate: technician replied about the day, please check','','Work ID : '+f.no,'Technician : '+f.tn,'Reply : '+(isV?'(voice note)':String(t).slice(0,100))]);
  return true;}
 return false;}
setInterval(followLoop,5*60e3);setTimeout(followLoop,90e3);

/* v8.8: send messages typed in the dashboard from this tab (no new WhatsApp tab, so the bot keeps running) */
window.__fmSentIds=window.__fmSentIds||{};var sentIds=window.__fmSentIds;
window.addEventListener('message',async function(e){var d=e.data||{};if(d.t!=='fm-send'||e.origin!=='https://fixmatekerala.com'||!d.id)return;if(!live())return;if(sentIds[d.id])return;sentIds[d.id]=1;var res={ok:false};
 try{var ph=String(d.phone||'').replace(/\D/g,'');if(ph.length===10)ph='91'+ph;var chat=C.Chat.getModelsArray().find(function(x){var ct=x.contact||{};return String((ct.phoneNumber&&ct.phoneNumber.user)||x.id.user)===ph;});
  if(!chat){var W=R('WAWebWidFactory').createWid(ph+'@c.us');var fr=await R('WAWebFindChatAction').findOrCreateLatestChat(W);chat=fr&&(fr.chat||fr);}
  await S.sendTextMsgToChat(chat,String(d.text||''));var nf=0;if(d.media&&d.media.length){await new Promise(function(r){setTimeout(r,1500);});nf=await fwdMedia(d.media,chat);}res={ok:true,media:nf};log('dashboard message sent to '+ph+(nf?' with '+nf+' media':''));}catch(err){res={ok:false,error:String(err).slice(0,200)};log('dashboard send error '+err);}
 try{e.source.postMessage({t:'fm-send-res',id:d.id,res:res},e.origin);}catch(x){}});
function hello(){if(!live())return;try{if(!relay||relay.closed)openRelay();if(relay)relay.postMessage({t:'fm-hello'},'https://fixmatekerala.com');}catch(e){}}
setInterval(hello,30000);setTimeout(hello,3000);
/* v8.7: AI reads the whole chat (texts, voice notes, team lines), confirms work, place and name with the customer */
var AIQ={work:{ml:"ഏത് ജോലിയാണ് വേണ്ടത്? ചുരുക്കി എഴുതുക, അല്ലെങ്കിൽ വോയ്സ് നോട്ട് അയക്കുക.",en:"What work do you need? Please type it in short, or send a voice note."},place:{ml:"ജോലി ചെയ്യേണ്ട സ്ഥലം ഏതാണ്? സ്ഥലപ്പേരോ പിൻകോഡോ അയക്കുക, അല്ലെങ്കിൽ ലൊക്കേഷൻ ഷെയർ ചെയ്യുക.",en:"Where is the work? Please send the place name or pincode, or share your location."},fix:{ml:"ശരിയായ വിവരം ഇവിടെ അയക്കുക. എഴുതുകയോ വോയ്സ് നോട്ട് അയക്കുകയോ ചെയ്യാം.",en:"Please send the correct details here. You can type or send a voice note."}};
function aiSum(s){var w=(s.works||[]).map(function(x){return s.lang==='en'?(x.text||workName(x)):(x.ml||workNameMl(x)||x.text);}).join(', '),pl=placeOf(s),nm=s.info||s.pname||'';
 return s.lang==='en'?"From your messages we understood:\nWork : "+w+(s.sqft?"\nArea : "+s.sqft+" sq ft":"")+"\nPlace : "+pl+(nm?"\nName : "+nm:"")+"\nIs this correct?\n1) Yes\n2) No":"നിങ്ങൾ പറഞ്ഞത് ഇങ്ങനെയാണ് മനസ്സിലായത്:\nജോലി : "+w+(s.sqft?"\nവിസ്തീർണം : "+s.sqft+" സ്ക്വയർ ഫീറ്റ്":"")+"\nസ്ഥലം : "+pl+(nm?"\nപേര് : "+nm:"")+"\nഇത് ശരിയാണോ?\n1) ശരി\n2) അല്ല";}
async function aiTake(c,k,s){
 var t0=Date.now()/1000-7*86400,ms=c.msgs.getModelsArray().filter(function(m){return m.t>t0;}),L=[];s.vt=s.vt||{};
 for(var i=0;i<ms.length;i++){var m=ms[i],who=m.id.fromMe?'TEAM: ':'CUSTOMER: ';
  if(m.type==='chat'){var b=String(m.body||'').trim();if(!b)continue;if(!m.id.fromMe&&PREFILL.test(b))continue;L.push(who+(m.id.fromMe?b.replace(/\s+/g,' ').slice(0,/\n\s*\d{1,2}\s*[).]/.test(b)?1500:300):b.slice(0,500)));}
  else if(!m.id.fromMe&&(m.type==='ptt'||m.type==='audio')){var id=m.id._serialized;if(!(id in s.vt)){var v=await voiceText(m);s.vt[id]=v?(v.ml||v.en):'';}if(s.vt[id])L.push('CUSTOMER (voice note): '+s.vt[id]);}
  else if(!m.id.fromMe&&m.type==='location'){L.push('CUSTOMER: (shared location pin)');s.pin={lat:m.lat,lng:m.lng};}}
 if(!L.some(function(x){return /^CUSTOMER/.test(x);}))return false;
 var r=await ask({t:'fm-ai',chat:L.join('\n').slice(-6000)},60000),a=r&&r.res?r.res:r;
 if(!a||a.error||a.svc===undefined){log('ai no result '+JSON.stringify(a||{}).slice(0,150));return false;}
 if(a.is_technician&&!(s.works&&s.works.length)){log('ai: technician '+k);await startTreg(c,k);return true;}
 s.works=[];var sv=+a.svc||0,cd=String(a.code||'').toUpperCase().replace(/\s/g,'');if(cd&&!(sv>=1&&sv<=22&&(subOf({svc:sv,code:cd}).en)))cd='';if(cd&&!L.some(function(x){return /^CUSTOMER: /.test(x)&&codesIn(x.slice(10)).indexOf(cd)>=0;}))cd='';
 L.filter(function(x){return /^CUSTOMER: /.test(x)&&x.length<90;}).forEach(function(x){codesIn(x.slice(10)).forEach(function(c){var sv3=parseInt(c,10);var ex=s.works.find(function(o){return o.svc===sv3&&(!o.code||o.code===c);});if(ex){ex.code=c;}else s.works.push({svc:sv3,code:c,text:''});});});
 if(sv>=1&&sv<=22)s.works.push({svc:sv,code:cd||null,text:String(a.work_en||'').slice(0,160),ml:String(a.work_ml||'').slice(0,160)});else if(a.work_en||a.work_ml)s.works.push({svc:null,code:null,text:String(a.work_en||a.work_ml).slice(0,160),ml:String(a.work_ml||'').slice(0,160)});
 var VT=L.filter(function(x){return /^CUSTOMER \(voice note\): /.test(x);}).map(function(x){return x.replace(/^CUSTOMER \(voice note\): /,'').trim();}).filter(Boolean).join(' / ');if(VT){var w0=s.works.find(function(o){return !o.code;})||s.works[0];if(w0){w0.text=VT.slice(0,300);w0.ml=VT.slice(0,300);}}
 if(a.urgent)s.urgent=1;if(a.name)s.info=String(a.name).slice(0,80);
 if(!s.info&&!s.pname){try{var ct=c.contact||{},pn=String(ct.pushname||ct.name||ct.verifiedName||'').trim();if(pn&&!/^[+\d\s()-]+$/.test(pn)&&/[a-z\u0D00-\u0D7F]{2,}/i.test(pn))s.pname=pn.slice(0,60);}catch(e){}}
 if(s.pin){try{await checkPlace(s,'',s.pin);}catch(e){}}
 var distOnly=a.place&&(/^(ernakulam|എറണാകുളം|kerala)$/i.test(String(a.place).trim())||DISTS.some(function(x){return x&&String(x).toLowerCase()===String(a.place).trim().toLowerCase();}));
 if(distOnly&&(s.area||s.np||(s.place&&!/^(ernakulam|എറണാകുളം)$/i.test(s.place)))){a.place='';}
 if(a.place){var ap=String(a.place).slice(0,60);s.place=ap;try{await checkPlace(s,a.place+(a.district?', '+a.district:''),null);}catch(e){}s.place=ap;}else if(s.area&&s.place&&/^(ernakulam|എറണാകുളം)$/i.test(s.place.trim())){delete s.place;}
 s.askedPin=1;s.taken=1;save();log('ai: '+JSON.stringify(a).slice(0,200));
 var miss=!(s.works&&s.works.length)?'work':(!hasPlace(s)?'place':'');
 s.aiAsks=(s.aiAsks||0)+1;if(s.aiAsks>4){await toTeam(c,s,k,phoneOf(c),true);return true;}
 if(s.works&&s.works.length&&!s.bid){var eno=null;try{eno=await saveBooking(c,s,true);lab(c,[LBL.added]);}catch(e){log('early booking error '+e);}if(eno&&!s.toldNo){await bookConfirm(c,s,eno);return true;}}
 if(s.bkFix&&s.bid&&s.works&&s.works.length){s.bkFix=0;try{await saveBooking(c,s,'upd');}catch(e){log('booking update error '+e);}await bookConfirm(c,s,s.booking);return true;}
 if(miss==='work'&&!(s.works&&s.works.length)){log('ai: no work found '+k);return false;}
 if(miss){s.s='aiask';save();await send(c,AIQ[miss][s.lang==='en'?'en':'ml']);return true;}
 s.aiFlow=1;if(!s.sqft&&!s.sqAsked&&(s.works||[]).some(function(w){return w.svc===3&&String(w.code||'').toUpperCase()==='3A';})){s.sqAsked=1;s.s='sqft';save();await send(c,s.lang==='en'?'What is the approximate area of the house in square feet? (for example: 1200)':'വീടിന്റെ ഏകദേശ വിസ്തീർണം എത്ര സ്ക്വയർ ഫീറ്റ് ആണ്? (ഉദാഹരണം: 1200)');return true;}
 s.s='aiok';save();await send(c,aiSum(s));return true;}
var OLDST={};
async function takeSmart(c,k,ad){OLDST[k]=st[k]?JSON.parse(JSON.stringify(st[k])):{};
 try{var LE=R('WAWebChatLoadMessages');for(var li=0;li<4;li++){await LE.loadEarlierMsgs(c);}}catch(e){}
 var t0=Date.now()/1000-7*86400;var ins=c.msgs.getModelsArray().filter(function(m){return !m.id.fromMe&&m.t>t0;});
 var txt=ins.filter(function(m){return m.type==='chat'&&!/^(hi,? i am interested in your service|hi fixmate kerala,? (i need a home service|i saw your ad))/i.test(String(m.body||'').trim());}).map(function(m){return String(m.body||'');}).join(' \n ');
 var s={s:'loc',lang:(txt&&!MLC.test(txt)&&/[a-z]{3,}/i.test(txt))?'en':'ml',ts:Date.now(),last:Date.now(),ad:ad};st[k]=s;
 var o0=OLDST[k]||{};['place','area','np','dist','pincode','lat','lng','info','urgent','bid','booking','photo','sqft','vt','pname','alerted','toldNo','mediaDone','sqAsked'].forEach(function(f){if(o0[f]!=null&&o0[f]!=='')s[f]=o0[f];});if(o0.lang)s.lang=o0.lang;if(o0.works&&o0.works.length)s.works=o0.works.slice();
 s.taken=1;save();try{var aiDone=await aiTake(c,k,s);if(aiDone)return;}catch(e){log('ai error '+e);}
 var p=parseText(txt,txt),en=txt,ml=txt;
 {var vs=ins.filter(function(m){return m.type==='ptt'||m.type==='audio';}).slice(-8);for(var i=0;i<vs.length;i++){var v=await voiceText(vs[i]);if(v){s.voice=((s.voice?s.voice+' | ':'')+(v.ml||v.en)).slice(0,600);en+=' '+v.en;ml+=' '+v.ml;}}if(s.voice){p=parseText(en,ml);if(!txt)s.lang=MLC.test(ml)?'ml':'en';}}
 if(p.place){s.place=p.place;if(p.area)s.area=p.area;if(p.np)s.np=1;}
 var d=distFromText(en+' '+ml);if(d&&!/ernakulam|എറണാകുളം/i.test(en+' '+ml)){s.dist=d;}
 save();log('took chat '+(c.formattedTitle||k)+': work '+(p.svc?SVC[p.svc][1]:'?')+', place '+(placeOf(s)||'?'));
 /* v8.5: use menu codes the customer sent and the team's own Location / Works / Name lines */
 var tm=c.msgs.getModelsArray().filter(function(m){return m.id.fromMe&&m.t>t0&&m.type==='chat';}).map(function(m){return String(m.body||'');});
 var tLoc='',tWork='',tName='';tm.forEach(function(b){var a=b.match(/(?:location|place|സ്ഥലം)\s*:\s*([^\n,]+)/i);if(a)tLoc=a[1].trim();var w=b.match(/works?\s*:\s*([\s\S]+?)(?:\n\s*\n|correct|ശരി|$)/i);if(w)tWork=w[1].trim();var nm=b.match(/(?:^|\n)\s*name\s*:\s*([^\n]+)/i);if(nm)tName=nm[1].trim();});
 var codes=(txt.match(/\b\d{1,2}\s*[-.)_]?\s*[a-z]\b/gi)||[]).map(function(x){return x.replace(/[\s\-.)_]/g,'').toUpperCase();});
 if(tWork){for(var sv=1;sv<=22;sv++){(String(qr(String(sv))||'').split('\n')).forEach(function(l){var lm=l.match(/^\s*(\d{1,2}[a-z])\)\s*(.+)$/i);if(!lm)return;var en1=lm[2].split(/\s+\/\s+/)[0].trim().toLowerCase();if(en1.length>3&&tWork.toLowerCase().indexOf(en1)>=0)codes.push(lm[1].toUpperCase());});}}
 codes.filter(function(x,i,a){return a.indexOf(x)===i;}).forEach(function(cd){var sv2=+cd.slice(0,-1);var sb2=subOf({svc:sv2,code:cd});if(sv2>=1&&sv2<=22&&(sb2.en||sb2.ml))addWork(s,{svc:sv2,code:cd});});
 if(!(s.works&&s.works.length)&&tWork){var pw=parseText(tWork,tWork);addWork(s,{svc:pw.svc||null,text:tWork.slice(0,160)});}
 if(!(s.works&&s.works.length)&&p.svc)addWork(s,{svc:p.svc,code:p.code||null,text:(s.voice||txt).slice(0,160)});
 if(tLoc&&!hasPlace(s)){s.place=tLoc.slice(0,60);try{await checkPlace(s,tLoc,null);}catch(e){}if(!s.place)s.place=tLoc.slice(0,60);}
 if(tName)s.info=tName.slice(0,80);
 s.taken=1;s.askedPin=1;save();log('take: works '+(s.works||[]).map(workName).join(', ')+' | place '+(placeOf(s)||'?')+' | name '+(s.info||'?'));
 if(!(s.works&&s.works.length)){s.s=hasPlace(s)?'menu':'loc';save();return csend(c,s,hasPlace(s)?MENU:STARTQ);}
 if(!hasPlace(s)){s.s='loc';save();return csend(c,s,STARTQ);}
 if(!s.info){if(!s.bid){try{await saveBooking(c,s,true);lab(c,[LBL.added]);}catch(e){log('early booking error '+e);}}var pn='';try{var ct=c.contact||{};pn=String(ct.pushname||ct.name||ct.verifiedName||c.formattedTitle||'').trim();}catch(e){}if(!pn||/^[+\d\s()-]+$/.test(pn)||!/[a-z\u0D00-\u0D7F]{2,}/i.test(pn))pn='';
 if(pn){s.pname=pn.slice(0,60);s.s='nameok';s.askedName=1;save();return send(c,s.lang==='en'?'Is your name *'+s.pname+'*?\nIf yes, send 1. If not, please send your correct name.':'നിങ്ങളുടെ പേര് *'+s.pname+'* എന്ന് തന്നെ അല്ലേ?\nശരിയാണെങ്കിൽ 1 അയക്കുക. അല്ലെങ്കിൽ ശരിയായ പേര് അയക്കുക.');}
 s.s='name';s.askedName=1;save();return csend(c,s,s.lang==='en'?'Thank you. Please send your name.':'നന്ദി. നിങ്ങളുടെ പേര് അയക്കാമോ?');}
 return finish(c,s);
}

/* customer sends more after the booking: add it to the booking on the dashboard */
async function addMore(chat,s,m){try{var txt='';
 if(m.type==='chat')txt=String(m.body||'').trim();
 else if(m.type==='ptt'||m.type==='audio'){var v=await voiceText(m);txt=v?'(voice) '+(v.ml||v.en):'(voice note, could not convert)';}
 else if(m.type==='image'||m.type==='video'||m.type==='document')txt='('+m.type+' sent'+(m.caption?': '+String(m.caption).trim():'')+')';
 else if(m.type==='location')txt='(location shared'+(m.lat?': https://maps.google.com/?q='+m.lat+','+m.lng:'')+')';
 if(!txt)return;
 var r=await db('select','bookings',{select:'id,details',match:{order_no:s.booking},limit:1});var b=r&&r.data&&r.data[0];if(!b)return;
 var d=new Date(Date.now()+5.5*3600e3),stamp=d.getUTCDate()+' '+['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getUTCMonth()];
 await db('update','bookings',{match:{id:b.id},data:{details:String(b.details||'')+' | More from customer ('+stamp+'): '+txt.slice(0,400)}});log('more details added to '+s.booking);
}catch(e){log('add more error '+e);}}
/* v9.0: one Ernakulam list, North Paravur first */
function ekmList(lang){var L=['North Paravur (Chendamangalam, Kedamangalam, Vadakkekara, Moothakunnam)'].concat(AREAS.slice(1)).map(function(a,i){return (i+1)+') '+a;});L.push((AREAS.length+1)+(lang==='en'?') Other (please type the place)':') മറ്റ് സ്ഥലം (സ്ഥലത്തിന്റെ പേര് ടൈപ്പ് ചെയ്യുക)'));return (lang==='en'?'Which area in Ernakulam? Please send the number:\n':'എറണാകുളത്ത് ഏത് സ്ഥലം? നമ്പർ അയക്കുക:\n')+L.join('\n');}
/* v10.0: save customer photos and videos to the booking; forward them to the technician when asked */
async function mediaBlob(m){try{var IM=R('WAWebMediaInMemoryBlobCache').InMemoryMediaBlobCache;var fh=m.mediaData&&m.mediaData.filehash;var b=fh&&IM.get(fh);if(!b){try{await m.downloadMedia({downloadEvenIfExpensive:true,rmrReason:1,isUserInitiated:true});}catch(e){}await new Promise(function(r){setTimeout(r,3000);});b=fh&&IM.get(fh);}
 if(!b&&m.mediaData&&m.mediaData.renderableUrl){try{b=await (await fetch(m.mediaData.renderableUrl)).blob();}catch(e){}}return b||null;}catch(e){return null;}}
function mid(m){try{return m.id._serialized||(m.id.toString&&m.id.toString())||m.id.id||'';}catch(e){return '';}}
async function mediaUp(chat,s,m){try{s.mediaDone=s.mediaDone||{};var id=mid(m);if(!id)return;if(s.mediaDone[id])return;if(!s.bid){s.pendMedia=s.pendMedia||[];if(s.pendMedia.indexOf(id)<0)s.pendMedia.push(id);save();return;}
 s.mediaDone[id]=1;save();var b=await mediaBlob(m);if(!b){log('media not downloaded '+id);delete s.mediaDone[id];save();return;}if(b.size>20e6){log('media too big '+b.size);return;}
 var r=await ask({t:'fm-media',bid:s.bid,buf:await b.arrayBuffer(),mime:b.type||m.mimetype||'',kind:m.type,msg:id,chat:chat.id._serialized,caption:String(m.caption||'').slice(0,200)},90000);
 if(r&&r.ok){s.photo=1;save();log('media saved to booking '+(s.booking||s.bid));}else{delete s.mediaDone[id];save();log('media save failed '+JSON.stringify(r||{}).slice(0,120));}}catch(e){log('media error '+e);}}
async function mediaFlush(chat,s){try{if(!s.bid)return;var t0=Date.now()/1000-7*86400;var ms=chat.msgs.getModelsArray().filter(function(m){return !m.id.fromMe&&m.t>t0&&(m.type==='image'||m.type==='video');});for(var i=0;i<ms.length;i++)await mediaUp(chat,s,ms[i]);s.pendMedia=[];save();}catch(e){log('media flush error '+e);}}
async function fwdMedia(list,to){var done=0;for(var i=0;i<list.length;i++){try{var it=list[i],src=C.Chat.get(it.chat),m=src&&src.msgs.get(it.msg);if(!m&&src){try{await R('WAWebCmd').Cmd.openChatBottom({chat:src});}catch(e){}m=src.msgs.get(it.msg)||src.msgs.getModelsArray().find(function(x){return x.id._serialized===it.msg;});}if(!m&&src){var at=Date.parse(it.at||'')/1000||0,ML=src.msgs.getModelsArray().filter(function(x){return !x.id.fromMe&&(x.type==='image'||x.type==='video')&&(!it.kind||x.type===it.kind);});m=ML.find(function(x){return it.msg&&(mid(x)===it.msg||x.id.id===it.msg);})||ML.filter(function(x){return !at||Math.abs(x.t-at)<6*3600;}).sort(function(a,b){return Math.abs(a.t-at)-Math.abs(b.t-at);})[0]||(list.length===1&&ML.length===1?ML[0]:null);}
 if(!m){log('media message not found '+it.msg);continue;}
 var ok=false;try{var LB=R('WAWebForwardMessageFlowLoadable');if(LB&&LB.requireBundle)await LB.requireBundle();}catch(e){}var FM=R('WAWebChatForwardMessage');try{if(FM&&FM.forwardMessages){await FM.forwardMessages({chat:to,msgs:[m],multicast:true,includeCaption:true});ok=true;}}catch(e){log('forward error 1 '+e);}if(!ok){try{var FT=R('WAWebForwardMessagesToChat');if(FT&&FT.forwardMessagesToChats){await FT.forwardMessagesToChats({msgs:[m],chats:[to],includeCaption:true});ok=true;}}catch(e){log('forward error 2 '+e);}}if(!ok)log('photo could not be forwarded, please forward it by hand');if(ok){done++;await new Promise(function(r){setTimeout(r,1500);});}}catch(e){log('forward error '+e);}}return done;}
/* v9.8: chats from the deep cleaning or septic tank ad get one short question instead of the full menu */
var ADQ={3:{ml:"നിങ്ങൾക്ക് ഡീപ് ക്ലീനിംഗ് ആണോ വേണ്ടത്?\n1) അതെ, ഡീപ് ക്ലീനിംഗ്\n2) വേറെ ജോലി",en:"Do you need deep cleaning?\n1) Yes, deep cleaning\n2) Other work"},18:{ml:"നിങ്ങൾക്ക് സെപ്റ്റിക് ടാങ്ക് ക്ലീനിംഗ് ആണോ വേണ്ടത്?\n1) അതെ\n2) വേറെ ജോലി",en:"Do you need septic tank cleaning?\n1) Yes\n2) Other work"}};
function adSvcOf(s){var a=String(s&&s.ad||'');if(/ഡീപ്\s*ക്ലീനിംഗ്|deep\s*clean/i.test(a))return 3;if(/സെപ്റ്റിക്|septic/i.test(a))return 18;return 0;}
async function afterLoc(chat,s){if(s.works&&s.works.length)return afterMore(chat,s);var av=adSvcOf(s);if(av&&!s.adAsked){s.adAsked=1;s.adSvc=av;s.s='adq';save();return csend(chat,s,ADQ[av][s.lang==='en'?'en':'ml']);}s.s='menu';save();await csend(chat,s,MENU);}
async function askStep(chat,s){var q={loc:STARTQ,ekm:ekmList(s.lang),area:qr('ekmotherarea'),dist:qr('District'),menu:MENU,other:T.other,more:T.more,name:ASKNAME}[s.s];if(s.s==='sub'&&s.cur&&s.cur.svc)q=qr(String(s.cur.svc));if(s.s==='confirm'&&s.cur)q=T.confirm(s.cur,placeOf(s));if(s.s==='adq'&&ADQ[s.adSvc])q=ADQ[s.adSvc][s.lang==='en'?'en':'ml'];if(s.s==='bkconf'&&s.booking)return send(chat,bookSum(s,s.booking,chat));if(!q){s.s=hasPlace(s)?'menu':'loc';save();q=hasPlace(s)?MENU:STARTQ;}return csend(chat,s,q);}
var DISTML=[null,'തിരുവനന്തപുരം','കൊല്ലം','പത്തനംതിട്ട','ആലപ്പുഴ','കോട്ടയം','ഇടുക്കി','തൃശ','പാലക്കാട്','മലപ്പുറം','കോഴിക്കോട്','വയനാട്','കണ്ണൂർ','കാസർ'];
function distFromText(t){for(var i=1;i<=13;i++){if(new RegExp(DISTS[i],'i').test(t)||t.indexOf(DISTML[i])>=0)return i;}if(/trichur|kodungallur|chalakudy|irinjalakuda|guruvayur/i.test(t))return 7;if(/calicut/i.test(t))return 10;if(/alleppey|cherthala/i.test(t))return 4;if(/trivandrum/i.test(t))return 1;return 0;}
var EKMRE=/ernakulam|eranakulam|ernakulm|kochi|cochin|paravur|aluva|kalamassery|kakkanad|edappally|vyttila|tripunithura|angamaly|perumbavoor|muvattupuzha|kothamangalam|piravom|vypin|cherai|varapuzha|eloor|kalady|palarivattom|kaloor|fort kochi|all areas/i;
function pDist(p,d){var x=[p.service_area,p.location,p.latest].join(' ');if(/all of kerala|anywhere in kerala/i.test(x))return true;if(d==='Ernakulam')return EKMRE.test(x)||!DISTS.slice(1,14).some(function(o){return new RegExp(o,'i').test(x);});return new RegExp(d,'i').test(x);}
function techOk(s){if(!partners)return true;var keys=(s.works||[]).map(function(w){return SVC[w.svc]&&SVC[w.svc][0];}).filter(Boolean);if(!keys.length)return true;var d=s.dist?DISTS[s.dist]:'Ernakulam';return keys.some(function(key){return partners.some(function(p){return p.confirmed&&p.active!==false&&(p.services||[]).indexOf(key)>=0&&pDist(p,d);});});}
function dedupW(s){var seen={},o=[];(s.works||[]).forEach(function(w){var key=(w.svc||'')+'|'+String(w.code||'').toUpperCase()+'|'+(w.code?'':String(w.text||'').toLowerCase());if(!seen[key]){seen[key]=1;o.push(w);}});s.works=o;return o;}
/* v10.1: booking message shows work, place and name and asks the customer to confirm */
function has3A(s){return (s.works||[]).some(function(w){return w.svc===3&&String(w.code||'').toUpperCase()==='3A';});}
function bookSum(s,no,chat){dedupW(s);if(!s.info&&!s.pname&&chat&&chat.contact){var pn=String(chat.contact.pushname||chat.contact.verifiedName||'').trim();if(pn&&!/^[+\d\s]+$/.test(pn)){s.pname=pn.slice(0,60);save();}}var en=s.lang==='en',W=s.works||[],nm=s.info||s.pname||'',pl=placeOf(s);
 var wl=W.map(function(w,i){var n=en?(w.text&&!w.code?w.text:workName(w)):(w.ml&&!w.code?w.ml:(workNameMl(w)||w.text||workName(w)));var said=String(w.text||'').trim();if(w.code&&said&&said!==n&&said!==workName(w)&&n.indexOf(said)<0)n+=' ('+said+')';return (i+1)+') '+n;});
 var L=[en?'Thank you. Your booking details:':'നന്ദി. നിങ്ങളുടെ ബുക്കിംഗ് വിവരങ്ങൾ:','','Work ID : '+no];
 if(nm)L.push((en?'Name : ':'പേര് : ')+nm);if(pl)L.push((en?'Place : ':'സ്ഥലം : ')+pl);if(s.sqft)L.push((en?'Area : ':'വിസ്തീർണം : ')+s.sqft+(en?' sq ft':' സ്ക്വയർ ഫീറ്റ്'));
 L.push(en?'Work :':'ജോലി :');L=L.concat(wl);
 return L.concat(['',en?'Is this correct?':'ഇത് ശരിയാണോ?',en?'1) Yes':'1) ശരി',en?'2) Need to correct':'2) തിരുത്തണം']).join('\n');}
async function bookConfirm(chat,s,no){s.toldNo=1;s.s='bkconf';save();await send(chat,bookSum(s,no||s.booking,chat));}
async function afterBkOk(chat,s){if(!s.info&&s.pname)s.info=s.pname;save();if(!s.sqft&&!s.sqAsked&&has3A(s)){s.sqAsked=1;s.s='sqft';save();return send(chat,s.lang==='en'?'What is the approximate area of the house in square feet? (for example: 1200)':'വീടിന്റെ ഏകദേശ വിസ്തീർണം എത്ര സ്ക്വയർ ഫീറ്റ് ആണ്? (ഉദാഹരണം: 1200)');}
 if(hasPlace(s)&&(s.pincode||s.lat)&&s.info)return finish(chat,s);return afterSq(chat,s);}
async function afterMore(chat,s){if(!techOk(s)){s.notech=1;save();log('no technician in area '+chat.id._serialized);}var eno=null;if(!s.bid&&s.works&&s.works.length){try{eno=await saveBooking(chat,s,true);lab(chat,[LBL.added]);}catch(e){log('early booking error '+e);}}
 if(eno&&!s.toldNo){return bookConfirm(chat,s,eno);}
 if(!s.sqft&&!s.sqAsked&&(s.works||[]).some(function(w){return w.svc===3&&String(w.code||'').toUpperCase()==='3A';})){s.sqAsked=1;s.s='sqft';save();return send(chat,s.lang==='en'?'What is the approximate area of the house in square feet? (for example: 1200)':'വീടിന്റെ ഏകദേശ വിസ്തീർണം എത്ര സ്ക്വയർ ഫീറ്റ് ആണ്? (ഉദാഹരണം: 1200)');}
 return afterSq(chat,s);}
async function afterSq(chat,s){if(hasPlace(s)){s.s='name';save();await csend(chat,s,ASKNAME);}else{s.s='loc';save();await csend(chat,s,qr('loc'));}}
async function understood(chat,s,en,ml,raw){var p=parseText(en,ml);if(TECH.test(String(raw||'')+' '+(en||''))&&!(s.works&&s.works.length)){return startTreg(chat,chat.id._serialized);}if(!p.svc){if(!s.unc){s.unc=1;save();await send(chat,SORRYQ[s.lang==='en'?'en':'ml']);log('unclear, asked again '+chat.id._serialized);return;}try{if(await aiTake(chat,chat.id._serialized,s)){s.unc=0;save();return;}}catch(e){log('ai error '+e);}s.unc=0;save();return toTeam(chat,s,chat.id._serialized,phoneOf(chat),true);}
 var rw=String(raw||en||ml||'');if(PREFILL.test(rw.trim()))rw='';s.cur={svc:p.svc,code:p.code||null,text:rw.slice(0,160)};if(p.place&&!hasPlace(s)){s.place=p.place;if(p.area)s.area=p.area;if(p.np)s.np=1;}
 s.s='confirm';save();if(p.svc===3)await csend(chat,s,DCRATE);await csend(chat,s,T.confirm(s.cur,placeOf(s)));log('understood '+workName(s.cur)+' '+chat.id._serialized);}
/* v7: place check through the relay (pincode, location pin, place name) */
function geo(o){return ask(Object.assign({t:'fm-geo'},o),20000);}
function distIdx(name){name=String(name||'');if(!name||/ernakulam|എറണാകുളം/i.test(name))return 0;return distFromText(name)||0;}
function placeKnown(s){if(s.placeOk||s.area||s.np)return true;var pl=String(s.place||'');return !!pl&&PLACES.some(function(x){return new RegExp('\\b'+x+'\\b','i').test(pl);});}
function applyGeo(s,r){var di=distIdx(r.district);if(r.place&&!s.area&&!s.np)s.place=String(r.place).slice(0,60);if(di)s.dist=di;else if(s.dist&&/ernakulam/i.test(r.district||''))delete s.dist;if(r.pincode&&!s.pincode)s.pincode=String(r.pincode);}
async function checkPlace(s,t,loc){
 try{
  if(loc&&loc.lat){s.lat=+loc.lat;s.lng=+loc.lng;s.placeOk=1;var r=await geo({kind:'rev',lat:s.lat,lng:s.lng});if(r&&r.ok)applyGeo(s,r);return true;}
  var pm=String(t||'').match(/\b6[789]\d{4}\b/);
  if(pm){var r2=await geo({kind:'pin',q:pm[0]});if(r2&&r2.ok){s.pincode=pm[0];applyGeo(s,r2);s.placeOk=1;return true;}}
  var p=parseText(t,t);if(p.place){if(!s.area&&!s.np){s.place=p.place;if(p.area)s.area=p.area;if(p.np)s.np=1;}s.placeOk=1;return true;}
 }catch(e){log('place check error '+e);}
 return placeKnown(s);}
var ASKPIN="Please send your pincode, or share your location (tap the 📎 button, choose Location, then Send your current location).\n\nനിങ്ങളുടെ പിൻ കോഡ് അയക്കുക, അല്ലെങ്കിൽ ലൊക്കേഷൻ അയക്കുക (📎 ബട്ടൺ അമർത്തി Location, Send your current location).";
var ASKNAMEONLY="Thank you. Please also send your name.\n\nനന്ദി. നിങ്ങളുടെ പേരും അയക്കുക.";
async function nameStep(chat,s,info,placeTxt,loc){
 if(loc){await checkPlace(s,'',loc);save();if(!s.info&&!s.askedName){s.askedName=1;save();return csend(chat,s,ASKNAMEONLY);}return finish(chat,s);}
 s.info=((s.info?s.info+' | ':'')+info).slice(0,240);var ok=await checkPlace(s,placeTxt||info,null);save();
 if(!ok&&!s.askedPin){s.askedPin=1;save();return csend(chat,s,ASKPIN);}
 return finish(chat,s);}

/* v7: technician registration inside WhatsApp (6 questions, Malayalam) */
var TSV=[null,['electrical','Electrical work'],['plumbing','Plumbing'],['carpentry','Carpentry'],['painting','Painting'],['tile','Tile work'],['appliance','AC, fridge, TV and washing machine repair'],['cleaning','Home deep cleaning'],['septic','Septic tank cleaning'],['interlock','Water tank and well cleaning'],['welding','Welding and fabrication'],['aluminium','Aluminium fabrication'],['masonry','Masonry'],['cctv','CCTV installation'],['mosquito','Mosquito net fitting']];
var TDML=['എറണാകുളം','തൃശൂർ','കോട്ടയം','ആലപ്പുഴ','ഇടുക്കി','മലപ്പുറം','പാലക്കാട്','കോഴിക്കോട്','തിരുവനന്തപുരം','കൊല്ലം','പത്തനംതിട്ട','വയനാട്','കണ്ണൂർ','കാസർഗോഡ്'],TDEN=['Ernakulam','Thrissur','Kottayam','Alappuzha','Idukki','Malappuram','Palakkad','Kozhikode','Thiruvananthapuram','Kollam','Pathanamthitta','Wayanad','Kannur','Kasaragod'];
var DMENU=TDML.map(function(d,i){return (i+1)+') '+d;}).join('\n');
var TINTRO="FixMate Kerala ൽ ടെക്നീഷ്യൻ ആയി രജിസ്റ്റർ ചെയ്യാൻ കുറച്ച് ചെറിയ ചോദ്യങ്ങൾ ചോദിക്കാം. ഓരോന്നിനും മറുപടി അയക്കുക.\n\n";
var TQK=['dist','work','subs','confirm','rates','team','exp','time','areas','name','place','final'];
var TQM={dist:"നിങ്ങൾ ഏത് ജില്ലയിലാണ്? നമ്പർ അയക്കുക.\n\n"+DMENU,
work:"നിങ്ങൾ ചെയ്യുന്ന ജോലി ഏതൊക്കെയാണ്? നമ്പർ അയക്കുക. ഒന്നിൽ കൂടുതൽ ആകാം (ഉദാ: 1, 2)\n\n1) ഇലക്ട്രിക്കൽ\n2) പ്ലംബിംഗ്\n3) മരപ്പണി / ഇന്റീരിയർ\n4) പെയിന്റിംഗ്\n5) ടൈൽ പണി\n6) AC, ഫ്രിഡ്ജ്, TV, വാഷിംഗ് മെഷീൻ റിപ്പയർ\n7) ഡീപ് ക്ലീനിംഗ്\n8) സെപ്റ്റിക് ടാങ്ക് ക്ലീനിംഗ്\n9) വാട്ടർ ടാങ്ക് / കിണർ ക്ലീനിംഗ്\n10) വെൽഡിംഗ്\n11) അലുമിനിയം ഫാബ്രിക്കേഷൻ\n12) മേസൺ പണി\n13) CCTV\n14) കൊതുക് വല\n15) മറ്റ് ജോലി",
team:"നിങ്ങൾ ഒറ്റയ്ക്കാണോ ടീം ആണോ?\n1) ഒറ്റയ്ക്ക്\n2) ടീം (2 മുതൽ 5 പേർ)\n3) കമ്പനി / ഏജൻസി",
exp:"എത്ര വർഷത്തെ പരിചയം ഉണ്ട്?\n1) 2 വർഷത്തിൽ താഴെ\n2) 2 മുതൽ 5 വർഷം\n3) 5 മുതൽ 10 വർഷം\n4) 10 വർഷത്തിൽ കൂടുതൽ",
time:"ഫുൾ ടൈം ആണോ പാർട്ട് ടൈം ആണോ?\n1) ഫുൾ ടൈം\n2) പാർട്ട് ടൈം",
areas:"ഏതൊക്കെ ജില്ലകളിൽ ജോലി ചെയ്യാൻ പറ്റും? നമ്പറുകൾ അയക്കുക. ഒന്നിൽ കൂടുതൽ ആകാം (ഉദാ: 1, 2)\n\n"+DMENU,
name:"നിങ്ങളുടെ പേര് എന്താണ്?",
place:"അവസാനമായി, നിങ്ങളുടെ കൃത്യമായ സ്ഥലവും പിൻ കോഡും അയക്കുക (ഉദാ: കാക്കനാട്, 682030). പറ്റുമെങ്കിൽ ലൊക്കേഷനും അയക്കുക (📎 ബട്ടൺ അമർത്തി Location).",
phone:"നിങ്ങളുടെ ഫോൺ നമ്പർ അയക്കുക (10 അക്കം)."};
var TEAMS=[null,'An individual technician','A team of 2 to 5','A company or agency'],EXPS=[null,'Less than 2 years','2 to 5 years','5 to 10 years','More than 10 years'],TIMES=[null,'Full time','Part time'];
var TREGDONE="നന്ദി, രജിസ്ട്രേഷൻ പൂർത്തിയായി. നിങ്ങളുടെ സ്ഥലത്തിന് അടുത്ത് ജോലി വരുമ്പോൾ ഞങ്ങൾ അറിയിക്കാം.\nFixMate Kerala";
var KWS=[['electrical',/electric|ഇലക്ട്രി|wiring|വയറിംഗ്/i],['plumbing',/plumb|പ്ലംബ/i],['carpentry',/carp|karap|asari|ആശാരി|മരപ്പണി|interior|ഇന്റീരിയർ/i],['painting',/paint|പെയിന്റ/i],['tile',/\btile|ടൈൽ/i],['appliance',/\bac\b|fridge|washing|appliance|ഫ്രിഡ്ജ്|വാഷിംഗ്/i],['cleaning',/cleaning|ക്ലീനിംഗ്/i],['septic',/septic|സെപ്റ്റിക്/i],['interlock',/water tank|well|കിണർ/i],['welding',/weld|വെൽഡ/i],['aluminium',/alumin|അലുമിനി/i],['masonry',/mason|മേസൺ/i],['cctv',/cctv|camera/i],['mosquito',/mosquito|കൊതുക്/i],['land',/grass|weed|bush|plot clear|പുല്ല്|കാട് വെട്ട|പറമ്പ്/i],['coconut',/coconut|തെങ്ങ്/i],['gypsum',/gypsum|false ceiling|ജിപ്സം/i],['solar',/solar|സോളാർ/i],['pest',/pest|termite|ചിതൽ/i],['carwash',/car wash|കാർ വാഷ്/i]];
function goodPh(x){x=String(x||'').replace(/\D/g,'');if(x.length===12&&x.indexOf('91')===0)x=x.slice(2);return /^[6-9]\d{9}$/.test(x)?x:'';}
function tAns(key,r){if(key==='dist')return !!r.district;if(key==='work')return !!((r.svcs&&r.svcs.length)||r.other);if(key==='team')return !!r.team;if(key==='exp')return r.exp!==undefined;if(key==='time')return r.time!==undefined;if(key==='areas')return !!(r.areas&&r.areas.length);if(key==='subs')return !nextSubSvc(r);if(key==='confirm')return !!r.confirmed||!workLines(r).length;if(key==='rates')return r.ratesText!==undefined||!workLines(r).length;if(key==='final')return !!r.finalOk;if(key==='name')return !!r.name;if(key==='place')return !!(r.place||r.placeText||r.lat);return true;}
function tNext(r){for(var i=0;i<TQK.length;i++)if(!tAns(TQK[i],r))return TQK[i];return null;}
/* sub-works of a service, read from the customer menu quick reply (e.g. 1A) Switch repair / സ്വിച്ച് റിപ്പയർ) */
function svcIdx(id){for(var i=1;i<SVC.length;i++)if(SVC[i]&&SVC[i][0]===id)return i;return 0;}
function subList(id){var ix=svcIdx(id);if(!ix)return [];var q=qr(String(ix))||'';var out=[];q.split('\n').forEach(function(l){var m=l.match(/^\s*(\d{1,2}[A-Za-z])\)\s*(.+)$/);if(!m)return;var en=m[2],ml=m[2];var pr=m[2].split(/\s+\/\s+/);pr.forEach(function(x){if(MLC.test(x))ml=x.trim();else en=x.trim();});out.push({code:m[1].toUpperCase(),en:en,ml:ml});});return out;}
function svcName(id,ml){var x=TSV.filter(function(y){return y&&y[0]===id;})[0];var ix=svcIdx(id);return ml?(ix?SVC[ix][2]:(x?x[1]:id)):(x?x[1]:(ix?SVC[ix][1]:id));}
function nextSubSvc(r){var sv=r.svcs||[];r.subs=r.subs||{};for(var i=0;i<sv.length;i++){if(r.subs[sv[i]]===undefined){if(subList(sv[i]).length)return sv[i];r.subs[sv[i]]=[];}}return null;}
function workLines(r){var L=[];(r.svcs||[]).forEach(function(id){var sl=subList(id),pick=(r.subs||{})[id]||[];if(!sl.length||!pick.length){L.push({id:id,code:'',ml:svcName(id,true),en:svcName(id,false)});return;}sl.forEach(function(x){if(pick.indexOf(x.code)>=0)L.push({id:id,code:x.code,ml:svcName(id,true)+': '+x.ml,en:svcName(id,false)+': '+x.en});});});if(r.other)L.push({id:'other',code:'',ml:r.other,en:r.other});return L;}
function subQ(r){var id=nextSubSvc(r);if(!id)return '';var sl=subList(id);return svcName(id,true)+': ഇതിൽ ഏതൊക്കെ ജോലികൾ ചെയ്യും? കോഡ് അയക്കുക, ഒന്നിൽ കൂടുതൽ ആകാം (ഉദാ: '+sl[0].code+', '+(sl[1]?sl[1].code:sl[0].code)+')\n\n'+sl.map(function(x){return x.code+') '+x.ml;}).join('\n')+'\n\nഎല്ലാം ചെയ്യുമെങ്കിൽ 0 അയക്കുക.';}
function confirmQ(r){return 'നിങ്ങൾ ചെയ്യുന്ന ജോലികൾ:\n'+workLines(r).map(function(x){return '- '+x.ml;}).join('\n')+'\n\nഇത് ശരിയാണോ?\n1) ശരി\n2) മാറ്റണം';}
function ratesQ(r){var L=workLines(r);return 'ഓരോ ജോലിക്കും നിങ്ങളുടെ റേറ്റ് (ചാർജ്) അയക്കുക. ഒറ്റ മെസ്സേജിൽ നമ്പർ ഇട്ട് അയച്ചാൽ മതി (ഉദാ: 1) 300, 2) 500)\n\n'+L.map(function(x,i){return (i+1)+') '+x.ml;}).join('\n');}
var TEAMML=[null,'ഒറ്റയ്ക്ക്','ടീം (2 മുതൽ 5 പേർ)','കമ്പനി / ഏജൻസി'],EXPML=[null,'2 വർഷത്തിൽ താഴെ','2 മുതൽ 5 വർഷം','5 മുതൽ 10 വർഷം','10 വർഷത്തിൽ കൂടുതൽ'],TIMEML=[null,'ഫുൾ ടൈം','പാർട്ട് ടൈം'];
function dML(d){var i=TDEN.indexOf(d);return i>=0?TDML[i]:(d||'-');}
function finalQ(r){var WL=workLines(r);return 'നിങ്ങൾ തന്ന വിവരങ്ങൾ:\n\nപേര് : '+(r.name||'-')+'\nജില്ല : '+dML(r.district)+'\nസ്ഥലം : '+(r.place||r.placeText||'-')+(r.pincode?' ('+r.pincode+')':'')+'\nജോലികളും റേറ്റും :\n'+(WL.length?WL.map(function(w,i){var rt=(r.rates||{})[i];return '- '+w.ml+(rt?' : '+rt:'');}).join('\n'):'-')+(r.ratesText&&!(r.rates&&Object.keys(r.rates).length)?'\nറേറ്റ് : '+r.ratesText:'')+'\nടീം : '+(TEAMML[r.team]||'-')+'\nപരിചയം : '+(EXPML[r.exp]||'-')+'\nസമയം : '+(TIMEML[r.time]||'-')+'\nജോലി ചെയ്യുന്ന ജില്ലകൾ : '+((r.areas||[]).map(dML).join(', ')||'-')+'\n\nഇതെല്ലാം ശരിയാണോ? ശരിയാണെങ്കിൽ രജിസ്റ്റർ ചെയ്യാം.\n1) ശരി, രജിസ്റ്റർ ചെയ്യൂ\n2) മാറ്റണം';}
var TCHG="ഏതാണ് മാറ്റേണ്ടത്? നമ്പർ അയക്കുക.\n1) പേര്\n2) ജില്ല\n3) സ്ഥലം\n4) ജോലികൾ\n5) റേറ്റ്\n6) ടീം\n7) പരിചയം\n8) സമയം\n9) ജോലി ചെയ്യുന്ന ജില്ലകൾ";
function tQText(key,r){if(key==='final')return finalQ(r);if(key==='subs')return subQ(r);if(key==='confirm')return confirmQ(r);if(key==='rates')return ratesQ(r);return TQM[key];}
var TEAMLN='\n\n99 അയച്ചാൽ ഞങ്ങളുടെ ടീമുമായി സംസാരിക്കാം';
function distIdxIn(t){var di=TDML.findIndex(function(d){return String(t).indexOf(d)>=0;});if(di<0)di=TDEN.findIndex(function(d){return new RegExp(d,'i').test(t);});if(di<0&&EKMRE.test(t))di=0;return di;}
async function askNextT(chat,s,intro){var key=tNext(s.r||{});s.key=key;s.retry=0;save();if(!key)return finishTreg(chat,chat.id._serialized,s);return send(chat,(intro?TINTRO:'')+tQText(key,s.r||{})+TEAMLN);}
var TOPEN="FixMate Kerala ൽ നിന്നാണ്. നിങ്ങൾ ടെക്നീഷ്യൻ ആണോ? ഞങ്ങൾക്ക് ഇപ്പോൾ ജോലികൾ വരുന്നുണ്ട്. ജോലി കിട്ടാൻ FixMate ൽ രജിസ്റ്റർ ചെയ്യണം. രണ്ട് വഴിയുണ്ട്:\n1) ഈ ലിങ്കിൽ സ്വയം രജിസ്റ്റർ ചെയ്യാം: https://fixmatekerala.com/join\n2) അല്ലെങ്കിൽ ഇവിടെ തന്നെ കുറച്ച് ചെറിയ ചോദ്യങ്ങൾക്ക് മറുപടി തന്നാൽ ഞങ്ങൾ രജിസ്റ്റർ ചെയ്തു തരാം.\nഇവിടെ ചെയ്യാൻ 2 എന്ന് അയക്കൂ.";
function tOpener(chat,r){var ms=chat.msgs.getModelsArray().filter(function(m){return m.type==='chat'||m.type==='ptt';});var prev=ms.length>1?ms[ms.length-2]:null;var last=ms.length?ms[ms.length-1]:null;var gap=last&&prev?(last.t-prev.t):0;var hi=(gap>3*86400||ms.length<=1)?'ഹലോ, സുഖമാണോ? ':'ഹലോ, ';var known=[];r=r||{};try{if(r.svcs&&r.svcs.length)known.push(r.svcs.map(function(x){var f=SVC.find(function(y){return y&&y[0]===x;});return f?f[2]:x;}).join(', '));}catch(e){}if(r.place)known.push(r.place);return hi+TOPEN+(known.length?'\n\nനിങ്ങൾ മുൻപ് പറഞ്ഞത് : '+known.join(', '):'');}
async function tregAskStep(chat,k,s,m,t,isV){var x=String(t||'').trim();
 if(/^\s*0?1\b|link|ലിങ്ക്/i.test(x)){s.s='tech';s.tregTried=1;save();await send(chat,'ശരി, ലിങ്കിൽ രജിസ്റ്റർ ചെയ്തു കഴിഞ്ഞാൽ ഇവിടെ ഒന്ന് അറിയിക്കണേ.');log('technician chose the link '+k);return;}
 if(/വേണ്ട|താല്പര്യമില്ല|not interested|^\s*no\b/i.test(x)){s.s='tech';s.tregTried=1;save();await send(chat,'ശരി, നന്ദി. പിന്നീട് വേണമെങ്കിൽ ഇവിടെ മെസ്സേജ് അയച്ചാൽ മതി.');log('technician said no '+k);return;}
 if(!isV&&m.type==='chat'&&/^(hi+|hello|hai|ഹായ്|ഹലോ)[\s.!]*$/i.test(x))return;
 try{await techIn(chat,phoneOf(chat),m,t,isV);}catch(e){}
 return startTreg(chat,k,s.pre,true,true);}
async function startTreg(chat,k,pre,force,direct){
 if(!direct){var ph0=goodPh(phoneOf(chat));if(ph0&&!force)try{var rg0=await db('select','bookings',{select:'id',match:{phone:ph0},limit:1});if(rg0&&rg0.data&&rg0.data.length){st[k]={s:'tech',ts:Date.now(),tregTried:1};save();lab(chat,[LBL.tech],[LBL.cust,LBL.newq]);return false;}}catch(e){}
  var r0=pre||{};if(!r0.name&&chat.contact&&chat.contact.pushname)r0.name=String(chat.contact.pushname).slice(0,60);
  st[k]={s:'tregAsk',ts:Date.now(),last:Date.now(),pre:r0,tregTried:1};save();lab(chat,[LBL.tech],[LBL.cust,LBL.newq,LBL.action]);await send(chat,tOpener(chat,r0));log('technician asked if he wants to register '+k);return true;}
 var ph=goodPh(phoneOf(chat));
 if(ph&&!force)try{var rg=await db('select','bookings',{select:'id',match:{phone:ph},limit:1});if(rg&&rg.data&&rg.data.length){st[k]={s:'tech',ts:Date.now(),tregTried:1};save();lab(chat,[LBL.tech],[LBL.cust,LBL.newq]);log('already registered, no questions '+k);return false;}}catch(e){}
 var r=pre||{};if(!r.name&&chat.contact&&chat.contact.pushname)r.name=String(chat.contact.pushname).slice(0,60);
 st[k]={s:'treg',ts:Date.now(),last:Date.now(),r:r,tregTried:1};save();lab(chat,[LBL.tech],[LBL.cust,LBL.newq,LBL.action]);await askNextT(chat,st[k],true);log('technician registration started '+k);return true;}
/* read the chat's earlier messages for district, work, place and pincode */
async function techFromChat(c){try{var LE=R('WAWebChatLoadMessages');for(var li=0;li<4;li++){await LE.loadEarlierMsgs(c);}}catch(e){}var t0=Date.now()/1000-30*86400;var inc=c.msgs.getModelsArray().filter(function(m){return !m.id.fromMe&&m.t>t0;});var txt=inc.filter(function(m){return m.type==='chat'&&!PREFILL.test(String(m.body||'').trim());}).map(function(m){return String(m.body||'');}).join(' \n ');var r={},vtx=[];
 var vs=inc.filter(function(m){return m.type==='ptt'||m.type==='audio';}).slice(-8);for(var vi=0;vi<vs.length;vi++){try{var vv=await voiceText(vs[vi]);if(vv){txt+=' \n '+(vv.en||'')+' \n '+(vv.ml||'');vtx.push(vv.ml||vv.en);}}catch(e){}}if(vtx.length)r.voice=vtx.join(' | ').slice(0,600);
 var di=distIdxIn(txt);if(di>=0)r.district=TDEN[di];
 var ids=[];KWS.forEach(function(x){if(x[1].test(txt))ids.push(x[0]);});if(ids.length)r.svcs=ids;
 var pm=txt.match(/\b6[789]\d{4}\b/);if(pm){var g=await geo({kind:'pin',q:pm[0]});if(g&&g.ok){r.pincode=pm[0];r.place=g.place;r.district=r.district||g.district;}}
 if(!r.place){for(var i=0;i<PLACES.length;i++){if(new RegExp('\\b'+PLACES[i]+'\\b','i').test(txt)){r.place=PLACES[i];if(!r.district)r.district='Ernakulam';break;}}}
 var loc=c.msgs.getModelsArray().filter(function(m){return !m.id.fromMe&&m.type==='location';}).slice(-1)[0];if(loc){r.lat=+loc.lat;r.lng=+loc.lng;var g2=await geo({kind:'rev',lat:r.lat,lng:r.lng});if(g2&&g2.ok){r.place=r.place||g2.place;r.district=r.district||g2.district;}}
 return r;}
async function tregStep(chat,k,s,m,t,isV){
 var r=s.r||(s.r={}),key=s.key,ans=t,en='';s.last=Date.now();
 if(!key||(key!=='phone'&&tAns(key,r))){return askNextT(chat,s,false);}
 if(isV){var v=await voiceText(m);ans=v?(v.ml||v.en||''):'';en=v?(v.en||''):'';}
 if(m.type==='location'){r.lat=+m.lat;r.lng=+m.lng;var g=await geo({kind:'rev',lat:r.lat,lng:r.lng});if(g&&g.ok){r.place=r.place||g.place;r.district=r.district||g.district;r.pincode=r.pincode||g.pincode;}save();return askNextT(chat,s,false);}
 if(!ans)return send(chat,tQText(key,r));
 var n=(String(ans).match(/\d{1,2}/g)||[]).map(Number);
 if(key==='phone'){r.phone=goodPh(ans);save();return finishTreg(chat,k,s);}
 if(key==='dist'){var x0=n[0];if(x0>=1&&x0<=14)r.district=TDEN[x0-1];else{var di=distIdxIn(ans+' '+en);if(di>=0)r.district=TDEN[di];else if((s.retry||0)<2){s.retry=(s.retry||0)+1;save();return send(chat,rtTxt(s)+TQM.dist);}else r.district='not given';}}
 else if(key==='work'){
  if(s.wantOther){r.other=String(ans).slice(0,80);s.wantOther=0;}
  else{var ids=[];n.forEach(function(x){if(TSV[x]&&ids.indexOf(TSV[x][0])<0)ids.push(TSV[x][0]);});
   if(!n.length){var tw=String(ans)+' '+en;KWS.forEach(function(x){if(x[1].test(tw)&&ids.indexOf(x[0])<0)ids.push(x[0]);});if(!ids.length)r.other=String(ans).slice(0,80);}
   else if(n.indexOf(15)>=0){var tx=String(ans).replace(/[\d,\s.&/+-]+/g,' ').trim();if(tx)r.other=tx.slice(0,80);else if(!ids.length){s.wantOther=1;save();return send(chat,'മറ്റ് ജോലി ഏതാണെന്ന് ടൈപ്പ് ചെയ്യുക.');}}
   else if(!ids.length){return send(chat,TQM.work);}
   r.svcs=ids;}
 }
 else if(key==='final'){var xf=n[0];
  if(s.chg){s.chg=0;var cl={1:['name'],2:['district'],3:['place','placeText','pincode','lat','lng'],4:['svcs','subs','other','confirmed','ratesText','rates'],5:['ratesText','rates'],6:['team'],7:['exp'],8:['time'],9:['areas']}[xf];if(!cl){s.chg=1;save();return send(chat,TCHG);}cl.forEach(function(f){delete r[f];});s.askedPin=0;save();return askNextT(chat,s,false);}
  if(xf===1||/^(ok|okay|sari|shari|ശരി|yes|അതെ)/i.test(ans)){r.finalOk=1;save();return askNextT(chat,s,false);}
  if(xf===2||/മാറ്റ|change/i.test(ans)){s.chg=1;save();return send(chat,TCHG);}
  return send(chat,finalQ(r));}
 else if(key==='subs'){var sid=nextSubSvc(r);if(sid){var sl=subList(sid),codes=sl.map(function(x){return x.code;}),ix=svcIdx(sid),pick=[];var ta=String(ans)+' '+en;
   if(/^\s*0\s*$/.test(ans)||/എല്ലാം|all/i.test(ta))pick=codes.slice();
   else{(ta.match(/\d{1,2}\s*[A-Za-z]\b/g)||[]).forEach(function(c){c=c.replace(/\s/g,'').toUpperCase();if(codes.indexOf(c)>=0&&pick.indexOf(c)<0)pick.push(c);});
    if(!pick.length)(ta.match(/\b[A-Za-z]\b/g)||[]).forEach(function(l){var c=String(ix)+l.toUpperCase();if(codes.indexOf(c)>=0&&pick.indexOf(c)<0)pick.push(c);});}
   if(!pick.length){if(!s.retry){s.retry=1;save();return send(chat,'കോഡ് മാത്രം അയക്കുക (ഉദാ: '+codes[0]+'). എല്ലാം ചെയ്യുമെങ്കിൽ 0 അയക്കുക.\n\n'+subQ(r));}pick=codes.slice();}
   s.retry=0;r.subs[sid]=pick;}}
 else if(key==='confirm'){var x1=n[0];if(x1===1||/^(ok|okay|sari|shari|ശരി|yes|അതെ)/i.test(ans))r.confirmed=1;else if(x1===2||/മാറ്റ|change|no\b/i.test(ans)){r.svcs=[];r.subs={};delete r.other;s.wantOther=0;save();return send(chat,TQM.work);}else{return send(chat,confirmQ(r));}}
 else if(key==='rates'){r.ratesText=String(ans).slice(0,600);var L=workLines(r),nums=String(ans).split(/\n|,|;/).map(function(x){return x.replace(/^\s*\d{1,2}\s*[).:-]\s*/,'').trim();}).filter(Boolean);r.rates={};if(nums.length===L.length)L.forEach(function(w,i){r.rates[i]=nums[i].slice(0,40);});}
 else if(key==='areas'){var ar=[];n.forEach(function(x){if(x>=1&&x<=14&&ar.indexOf(TDEN[x-1])<0)ar.push(TDEN[x-1]);});if(!ar.length){TDEN.forEach(function(d,i){if(new RegExp(d,'i').test(ans+' '+en)||String(ans).indexOf(TDML[i])>=0)ar.push(d);});}if(!ar.length&&/all|എല്ലാ/i.test(ans))ar=TDEN.slice();if(!ar.length){if((s.retry||0)<2){s.retry=(s.retry||0)+1;save();return send(chat,rtTxt(s)+TQM.areas);}ar=[r.district||'not given'];}r.areas=ar;}
 else if(key==='name'){r.name=String(ans).slice(0,60);}
 else if(key==='place'){
  r.placeText=String(ans).slice(0,80);var pm=String(ans+' '+en).match(/\b6[789]\d{4}\b/);var g2=null;
  if(pm){g2=await geo({kind:'pin',q:pm[0]});if(g2&&g2.ok){r.pincode=pm[0];r.district=r.district&&r.district!=='not given'?r.district:g2.district;r.place=String(ans).replace(pm[0],'').replace(/[,\s]+$/,'').trim()||g2.place;}}
  if(!(g2&&g2.ok)){var pq=String(en||ans).replace(/\b\d+\b/g,'').trim();if(pq){g2=await geo({kind:'name',q:pq.slice(0,60)+(r.district&&r.district!=='not given'?', '+r.district:'')});if(g2&&g2.ok)r.place=String(ans).slice(0,60);}}
  if(!(g2&&g2.ok)&&!s.askedPin){s.askedPin=1;save();return send(chat,'സ്ഥലം കൃത്യമായി മനസ്സിലായില്ല. പിൻ കോഡ് കൂടി അയക്കാമോ? അല്ലെങ്കിൽ ലൊക്കേഷൻ അയക്കുക (📎 ബട്ടൺ അമർത്തി Location).');}
  if(!r.place)r.place=String(ans).slice(0,60);
 }
 else{var lim={team:3,exp:4,time:2}[key],x=n[0];
  if(!(x>=1&&x<=lim)){if((s.retry||0)<2){s.retry=(s.retry||0)+1;save();return send(chat,rtTxt(s)+TQM[key]);}x=0;}
  if(key==='team')r.team=x||1;else if(key==='exp')r.exp=x;else r.time=x;
 }
 save();return askNextT(chat,s,false);}
/* start registration questions for technicians who got the join link but did not register (one question at a time) */
async function startRegList(phones){var done=0,skip=0;for(var i=0;i<phones.length;i++){var c=await chatFor(phones[i]);if(!c||isPartnerPhone(phones[i])){skip++;continue;}var k=c.id._serialized;if(st[k]&&(st[k].s==='treg'||st[k].regDone)){skip++;continue;}try{var ok=await startTreg(c,k);if(ok)done++;else skip++;}catch(e){skip++;}await new Promise(function(r){setTimeout(r,5000+Math.random()*3000);});}log('registration questions sent '+done+', skipped '+skip);return {done:done,skip:skip};}
async function finishTreg(chat,k,s){
 var r0=s.r||{},ph0=goodPh(phoneOf(chat))||goodPh(r0.phone);if(!ph0&&!s.askedPhone){s.askedPhone=1;s.key='phone';save();return send(chat,TQM.phone);}
 var r=s.r||{},ph=ph0||String(phoneOf(chat)).slice(-10),d=new Date(Date.now()+5.5*3600e3),MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
 var ymd=String(d.getUTCFullYear()).slice(2)+String(d.getUTCMonth()+1).padStart(2,'0')+String(d.getUTCDate()).padStart(2,'0');
 var place=String(r.place||r.placeText||'').slice(0,60),dist=String(r.district||'').replace(/ district$/i,'');if(dist==='not given')dist='';
 var areas=(r.areas||[]).filter(function(x){return x&&x!=='not given';});if(!areas.length&&dist)areas=[dist];
 var wa='Districts: '+(areas.join(', ')||'not given')+(place||dist?' (based at '+[place,dist].filter(Boolean).join(', ')+')':'');
 var det='Source: Technician form (WhatsApp bot). Work area: '+wa+'. Type: '+(TEAMS[r.team]||TEAMS[1])+'. Experience: '+(EXPS[r.exp]||'not given')+'. Available: '+(TIMES[r.time]||'not given')+'.'+(r.other?' Other work: '+r.other+'.':'')+(r.pincode?' Pincode: '+r.pincode+'.':'')+(r.lat?' Location pin: https://maps.google.com/?q='+r.lat+','+r.lng+'.':'')+(r.placeText?' Place as typed: '+r.placeText+'.':'')+(r.voice?' Voice notes: '+r.voice+'.':'');
 var WL=workLines(r);var items=WL.filter(function(w){return w.id!=='other';}).map(function(w,i){var rt=(r.rates||{})[WL.indexOf(w)]||'';return {name:w.en,catId:w.id,price:0,rate:rt};});var srate={};WL.forEach(function(w,i){if(w.id==='other')return;var rt=(r.rates||{})[i];if(rt)srate[w.id]=(srate[w.id]?srate[w.id]+'; ':'')+w.en.replace(/^[^:]+:\s*/,'')+': '+rt;});
 det+=(WL.length?' Works: '+WL.map(function(w){return w.en;}).join('; ')+'.':'')+(r.ratesText?' Rates as sent: '+String(r.ratesText).replace(/\s+/g,' ')+'.':'');
 var no='TECH-'+ymd+'-'+String(Math.floor(Math.random()*9000)+1000),nm=String(r.name||'Technician').slice(0,60);
 var b=await db('insert','bookings',{data:{order_no:no,name:nm,phone:ph,area:place||null,district:dist||null,details:det,items:items,total:0,status:'Added as partner',notes:'Registered on WhatsApp (bot). Rules not sent yet.'}});
 if(!b||b.error){log('registration save failed '+(b&&b.error));lab(chat,[LBL.action]);s.s='human';save();return send(chat,'നന്ദി. നിങ്ങളുടെ വിവരങ്ങൾ കിട്ടി. ഞങ്ങൾ ഉടൻ ബന്ധപ്പെടാം.');}
 var latest='Area: '+(place||dist)+'. Registered on WhatsApp '+d.getUTCDate()+' '+MON[d.getUTCMonth()]+'. '+det.replace(/^Source: [^.]+\.\s*/,'');
 latest=latest.replace(/\.\s+(?=(Registered on|Work area|Type|Experience|Available|Other work|Pincode|Location pin|Place as typed|Voice notes|Works|Rates as sent)\b)/g,'.\n');var ex=partnerByPhone(ph),pr;
 if(ex){pr=await db('update','partners',{match:{id:ex.id},data:{location:place?place+(dist?', '+dist:''):ex.location,latest:latest}});}
 else pr=await db('insert','partners',{data:{company:nm,contact:nm,phone:ph,services:r.svcs||[],svc_rate:srate,team_size:r.team===2?5:r.team===3?10:1,informed:true,rules_sent:false,confirmed:false,latest:latest,location:place?place+(dist?', '+dist:''):(dist||null),service_area:areas.join(', ')||null,sort_order:1000,active:true}});
 if(pr&&pr.error){log('partner save failed '+pr.error);lab(chat,[LBL.action]);}
 s.s='tech';s.regDone=no;save();
 await send(chat,no?'നന്ദി, രജിസ്ട്രേഷൻ പൂർത്തിയായി.\nരജിസ്ട്രേഷൻ നമ്പർ : '+no+'\nനിങ്ങളുടെ സ്ഥലത്തിന് അടുത്ത് ജോലി വരുമ്പോൾ ഞങ്ങൾ അറിയിക്കാം.\nFixMate Kerala':TREGDONE);
 log('technician registered on WhatsApp '+no+' '+nm);loadPartners();}

async function onIn(m){
 var chat=C.Chat.get(m.id.remote);if(!chat||chat.isGroup||chat.id.server==='broadcast'||chat.id.server==='newsletter')return;
 var k=chat.id._serialized,s=st[k],t=String(m.type==='chat'?(m.body||''):'').trim(),ph=phoneOf(chat),isV=(m.type==='ptt'||m.type==='audio');
 if(s&&t&&!m.id.fromMe){if(/urgent|urgently|emergency|asap|immediately|അത്യാവശ്യ|അടിയന്തര|ഉടനെ|ഇന്ന് തന്നെ/i.test(t))s.urgent=1;if(t.length>8&&!PREFILL.test(t)&&!/^\d{1,2}\s*[a-z]?$/i.test(t)){var nl=(s.notes||'');if(nl.indexOf(t.slice(0,60))<0)s.notes=(nl?nl+' / ':'')+t.slice(0,160);if(s.notes.length>500)s.notes=s.notes.slice(-500);}}
 if(ph===TINU&&!m.id.fromMe&&m.type==='chat'&&/^\s*(WA-\S+\s*)?[0-3]\s*$/i.test(t)){try{if(await tinuIn(t))return;}catch(e){log('Tinu reply error '+e);}}
 if(m.type==='chat'&&partners)checkRulesOk(ph,t);
 if(!m.id.fromMe&&(m.type==='chat'||isV)){try{if(fuGet()[ph]&&await fuIn(chat,ph,t,isV))return;if(await dpIn(chat,ph,t,isV))return;}catch(e){log('follow-up reply error '+e);}}
 if(!m.id.fromMe&&(m.type==='chat'||isV)&&ph!==TINU&&(!s||s.s==='tech')&&(isTechChat(chat)||isPartnerPhone(ph))){try{if(await techIn(chat,ph,m,t,isV))return;}catch(e){log('technician reply error '+e);}}
 if(s&&s.booking&&!m.id.fromMe&&m.type==='chat'&&/urgent|urgently|emergency|asap|immediately|അത്യാവശ്യ|അടിയന്തര|ഉടനെ|ഇന്ന് തന്നെ/i.test(t)){var UA=lget('fm_ua');if(UA[k]!==t.slice(0,40)){UA[k]=t.slice(0,40);lset('fm_ua',UA);toTinu(['FixMate: customer says it is urgent','','Work ID : '+s.booking,'Message : '+t.slice(0,150),'Chat : https://wa.me/'+ph]);}}
 if(s&&!m.id.fromMe&&(m.type==='image'||m.type==='video')){var ms0=m;setTimeout(function(){mediaUp(chat,st[k]||s,ms0);},2000);}
 /* v10.4: once a booking exists, every customer message is added to it (menu numbers skipped) */
 if(s&&s.booking&&!m.id.fromMe&&((m.type==='chat'&&!/^\s*(\d{1,2}\s*[a-z]?([\s,]+\d{1,2}\s*[a-z]?)*|0+|99|yes|no|ok|okay|sari|shari|ശരി|അതെ|hi|hello)\s*$/i.test(t)&&!PREFILL.test(t))||m.type==='ptt'||m.type==='audio'||m.type==='location'||m.type==='image'||m.type==='video'||m.type==='document')){var mm0=m;setTimeout(function(){addMore(chat,st[k]||s,mm0);},1500);}
 if(m.type==='chat'&&RATEQ.test(t)&&DCQ.test(t)&&!isTechChat(chat)&&!isPartnerPhone(ph)&&(!s||['human','tech'].indexOf(s.s)<0)){await send(chat,tr(s&&s.lang,DCRATE));log('deep clean rate sent '+k);if(!s){st[k]={s:'loc',lang:'ml',ts:Date.now(),last:Date.now()};save();lab(chat,[LBL.newq,LBL.cust]);await csend(chat,st[k],STARTQ);}return;}
 var ad=m.ctwaContext?String(m.ctwaContext.title||''):''; /* only the ad title: the customer ad text also says 'technicians' */
 if(!s){
  if(m.type!=='chat'&&!isV)return;
  if(isPartnerPhone(ph))return;
  if(isTechChat(chat)){var lj=chat.msgs.getModelsArray().filter(function(x){return x.id.fromMe&&x.type==='chat';}).slice(-1)[0];if(lj&&/fixmatekerala\.com\/join/.test(lj.body||'')&&(m.type==='chat'||isV)){await startTreg(chat,k);}return;}
  var lastQ=chat.msgs.getModelsArray().filter(function(x){return x.id.fromMe&&x.type==='chat';}).slice(-1)[0];
  if(m.type==='chat'&&lastQ&&/Are you a technician or a customer/.test(lastQ.body||'')&&/^\s*0?[12]\b|technician|customer|ടെക്നീഷ്യൻ|കസ്റ്റമർ/i.test(t)){
   if(/^\s*0?1\b|technician|ടെക്നീഷ്യൻ/i.test(t)){await startTreg(chat,k);return;}
   st[k]={s:'loc',lang:'ml',ts:Date.now(),last:Date.now()};s=st[k];save();lab(chat,[LBL.cust,LBL.newq],[LBL.tech]);await csend(chat,s,STARTQ);log('customer chose '+k);return;}
  if((m.type==='chat'&&TECH.test(t))||TECHAD.test(ad)){if(!recentOut(chat,7)){await startTreg(chat,k);}return;}
  var lastMe=chat.msgs.getModelsArray().filter(function(x){return x.id.fromMe&&x.type==='chat';}).slice(-1)[0];
  var hiOnly=(hiSent[k]&&Date.now()-hiSent[k]<30*60e3)||(m.type==='chat'&&START_RE.test(t)&&lastMe&&/reply Hi|send hi|Hi എന്ന് മറുപടി|hi അയച്ച്/i.test(lastMe.body||''));
  if(!hiOnly&&recentOut(chat,1))return;
  if(!hiOnly&&m.type==='chat'&&!START_RE.test(t)&&recentOut(chat,7))return;
  st[k]={s:'loc',lang:'ml',ts:Date.now(),last:Date.now(),ad:m.ctwaContext?String(m.ctwaContext.title||'').slice(0,80):''};s=st[k];save();lab(chat,[LBL.newq,LBL.cust]);
  if(!isV){await csend(chat,s,STARTQ);log('location asked '+k+(s.ad?' (ad: '+s.ad+')':''));return;}
  s.s='menu';
 }
 if(m.type==='chat'&&/^\s*99\s*$/.test(t)&&s.s!=='human'){await toTeam(chat,s,k,ph);return;}
 if(s.s==='done'){if(!s.after){s.after=1;save();}if(s.booking)addMore(chat,s,m);lab(chat,[LBL.action]);return;} /* customer wrote again after booking: team to reply */
 if(s.s==='treg'){if(m.type==='chat'||isV||m.type==='location')return tregStep(chat,k,s,m,t,isV);return;}
 if(s.s==='tregAsk'){if(m.type==='chat'||isV)return tregAskStep(chat,k,s,m,t,isV);return;}
 if(s.s==='tech'&&!s.regDone&&!s.tregTried&&!isPartnerPhone(ph)&&(m.type==='chat'||isV)){await startTreg(chat,k);return;}
 if(['human','tech'].indexOf(s.s)>=0)return;
 if(s.s==='who'&&m.type==='chat'){if(/^\s*0?1\b|technician|ടെക്നീഷ്യൻ/i.test(t)){await startTreg(chat,k);return;}if(/^\s*0?2\b|customer|കസ്റ്റമർ/i.test(t)){s.s='loc';s.lang='ml';save();lab(chat,[LBL.cust,LBL.newq],[LBL.tech]);await csend(chat,s,STARTQ);return;}if(!s.whoRe){s.whoRe=1;save();await send(chat,'ദയവായി 1 അല്ലെങ്കിൽ 2 മാത്രം അയക്കുക.\n\n'+WHOQ);return;}return toTeam(chat,s,k,ph,true);}
 s.last=Date.now();s.nudged=0;
 if(s.s==='aiok'||s.s==='aiask'){
  if(m.type==='chat'&&/^0{2}$/.test(t)){s.lang=s.lang==='en'?'ml':'en';save();return send(chat,s.s==='aiok'?aiSum(s):AIQ.fix[s.lang]);}
  if(s.s==='aiok'&&m.type==='chat'&&(/^\s*0?1\s*$/.test(t)||/^(yes|ok|okay|correct|sari|shari|athe|ശരി|അതെ)\b/i.test(t))){if(!s.info&&s.pname)s.info=s.pname;s.taken=1;save();log('ai confirmed '+k);return finish(chat,s);}
  if(s.s==='aiok'&&m.type==='chat'&&/^\s*0?2\s*$/.test(t)){s.s='aiask';save();return send(chat,AIQ.fix[s.lang==='en'?'en':'ml']);}
  if(m.type==='chat'||isV||m.type==='location'){var okA=false;try{okA=await aiTake(chat,k,s);}catch(e){log('ai error '+e);}if(!okA){await toTeam(chat,s,k,ph,true);}return;}
  return;
 }
 if(s.s==='name'&&m.type==='image'){s.photo=1;save();return;}
 if(s.s==='name'&&m.type==='location'){return nameStep(chat,s,'','',{lat:m.lat,lng:m.lng});}
 if(isV){
  var v=await voiceText(m);if(!v){lab(chat,[LBL.action]);log('voice note not converted '+k);return;}
  s.voice=((s.voice?s.voice+' | ':'')+(v.ml||v.en)).slice(0,600);
  if(s.s==='lang'){s.lang=MLC.test(v.ml)?'ml':'en';}
  if(!s.lang)s.lang=MLC.test(v.ml)?'ml':'en';
  if(['lang','menu','sub','confirm','more','adq'].indexOf(s.s)>=0)return understood(chat,s,v.en,v.ml,v.ml||v.en);
  if(s.s==='other'){addWork(s,{text:(v.ml||v.en).slice(0,160)});return askMore(chat,s);}
  if(['loc','ekm','area','dist'].indexOf(s.s)>=0){var pp=parseText(v.en,v.ml);if(pp.svc&&!(s.works&&s.works.length)){if(pp.place){s.place=pp.place;if(pp.area)s.area=pp.area;}return understood(chat,s,v.en,v.ml,v.ml||v.en);}s.place=pp.place||(v.en||v.ml).slice(0,60);if(pp.area)s.area=pp.area;return afterLoc(chat,s);}
  if(s.s==='bkconf'){s.bkFix=1;s.aiAsks=0;var okV=false;try{okV=await aiTake(chat,k,s);}catch(e){}if(!okV)await toTeam(chat,s,k,ph,true);return;}
  if(s.s==='sqft'){var sq2=(String(v.en||v.ml).replace(/,/g,'').match(/\d{3,5}/)||[])[0];s.sqft=sq2||String(v.ml||v.en).slice(0,40);save();return afterSq(chat,s);}
  if(s.s==='name'){return nameStep(chat,s,(v.ml||v.en),(v.en||'')+' '+(v.ml||''),null);}
  return;
 }
 if(m.type!=='chat')return;
 if(/^0{2}$/.test(t)){s.lang=s.lang==='en'?'ml':'en';if(s.s==='lang')s.s='menu';save();log('language now '+s.lang+' '+k);return askStep(chat,s);}
 if(/^0$/.test(t)){s.cur=null;s.queue=[];if(!hasPlace(s)){s.s='loc';save();await csend(chat,s,STARTQ);}else{s.s='menu';save();await csend(chat,s,MENU);}log('main menu '+k);return;}
 var n=t.replace(/^0+(\d)/,'$1');
 if(/^\d{1,2}\s*[).]\s*\S/.test(t))n=String(+t.match(/^\d{1,2}/)[0]);
 if(s.s==='lang'){s.lang=(n==='2'||MLC.test(t)||/mal|മലയാ/i.test(t))?'ml':'en';s.s='menu';save();await csend(chat,s,MENU);log('menu sent '+s.lang+' '+k);return;}
 if(s.s==='adq'){
  if(n==='1'){var sv=s.adSvc||3;s.cur={svc:sv};s.s='sub';save();if(sv===3)await csend(chat,s,DCRATE);await csend(chat,s,qr(String(sv)));log('ad question: yes '+sv+' '+k);return;}
  if(n==='2'){s.s='menu';save();await csend(chat,s,MENU);return;}
  return understood(chat,s,t,t,t);
 }
 if((s.s==='menu'||s.s==='sub')&&t.length<80){var cz=codesIn(t);if(cz.length&&t.replace(/(\d{1,2})\s*[-.)_]?\s*([a-z])(?![a-z])/gi,'').replace(/[\s,.&/+\-]|and/gi,'')===''){if(cz.length===1&&s.s==='sub'){s.cur=s.cur||{};s.cur.code=cz[0];save();await csend(chat,s,qr(cz[0].toLowerCase()));return;}cz.forEach(function(c){addWork(s,{svc:parseInt(c,10),code:c});});log('codes '+cz.join(',')+' '+k);return askMore(chat,s);}}
 if(s.s==='menu'){
  var picks=(t.match(/\d{1,2}/g)||[]).map(Number).filter(function(x,i,a){return x>=1&&x<=23&&a.indexOf(x)===i;});
  if(picks.length>1&&/^[\d\s,.&/+-]+$/.test(t)){s.queue=picks.slice(1);save();return startPick(chat,s,picks[0]);}
  if(n==='23'){s.cur={};s.s='other';save();await csend(chat,s,T.other);return;}
  if(/^\d{1,2}$/.test(n)&&+n>=1&&+n<=22&&qr(n)){s.cur={svc:+n};s.s='sub';save();if(+n===3)await csend(chat,s,DCRATE);await csend(chat,s,qr(n));log('sub-menu '+n+' '+k);return;}
  return understood(chat,s,t,t,t);
 }
 if(s.s==='sub'){
  if(/^\d{1,2}[a-z]$/i.test(t)&&qr(t)&&!/^\d{1,2}$/.test(t)){s.cur=s.cur||{};s.cur.code=t.toUpperCase();save();await csend(chat,s,qr(t.toLowerCase()));return;}
  var cs=t.match(/\d{1,2}\s*[a-z]\b/gi);if(cs&&cs.length>1&&s.cur&&s.cur.svc){var sv0=s.cur.svc;cs.forEach(function(c){addWork(s,{svc:sv0,code:c.replace(/\s/g,'').toUpperCase()});});return askMore(chat,s);}
  s.cur=s.cur||{};if(/^\d{1,2}\s*[a-z]$/i.test(t))s.cur.code=s.cur.code?s.cur.code+'/'+t.replace(/\s/g,'').toUpperCase():t.replace(/\s/g,'').toUpperCase();else if(/^[a-z]$/i.test(t)&&s.cur.svc)s.cur.code=s.cur.svc+t.toUpperCase();else s.cur.text=t.slice(0,160);
  addWork(s,s.cur);return askMore(chat,s);
 }
 if(s.s==='other'){addWork(s,{text:t.slice(0,160)});return askMore(chat,s);}
 if(s.s==='confirm'){if(n==='1'||/^(yes|ok|sari|shari|ശരി|അതെ)/i.test(t)){addWork(s,s.cur);return askMore(chat,s);}s.cur=null;s.s='menu';save();await csend(chat,s,MENU);return;}
 if(s.s==='more'){if(n==='2'||/^(yes|venam|വേണം)/i.test(t)){s.s='menu';save();await csend(chat,s,MENU);return;}return afterMore(chat,s);}
 if(s.s==='loc'){
  if(/^\s*0?8\s*$/.test(t)){log('technician chose 8 '+k);return startTreg(chat,k);}
  if(PREFILL.test(t)||(START_RE.test(t)&&t.length<40)){await csend(chat,s,STARTQ);return;}
  var dt=distFromText(t);if(dt&&!/ernakulam|എറണാകുളം/i.test(t)){s.dist=dt;var pd=parseText(t,t);if(pd.svc&&!(s.works&&s.works.length))return understood(chat,s,t,t,t);return afterLoc(chat,s);}
  if(n==='1'){s.s='ekm';save();await csend(chat,s,ekmList(s.lang));return;}
  if(n==='2'){s.s='dist';save();await csend(chat,s,qr('District'));return;}
  var pl0=parseText(t,t);if(pl0.svc&&!(s.works&&s.works.length)){if(pl0.place){s.place=pl0.place;if(pl0.area)s.area=pl0.area;}return understood(chat,s,t,t,t);}
  s.place=t.slice(0,60);return afterLoc(chat,s);
 }
 if(s.s==='ekm'){
  var na=AREAS.length+1;
  if(n==='1')s.np=1;else if(/^\d{1,2}$/.test(n)&&+n>=2&&+n<na)s.area=+n-1;else if(n===String(na)){if(!s.asked){s.asked=1;save();await csend(chat,s,s.lang==='en'?'Please type your place name.':'സ്ഥലത്തിന്റെ പേര് ടൈപ്പ് ചെയ്യുക.');return;}}else s.place=t.slice(0,60);
  return afterLoc(chat,s);
 }
 if(s.s==='area'){
  if(/^\d{1,2}$/.test(n)&&+n>=1&&+n<=15)s.area=+n;else if(n!=='16')s.place=t.slice(0,60);
  if(n==='16'&&!s.asked){s.asked=1;save();await csend(chat,s,"Please type your place name.\nസ്ഥലത്തിന്റെ പേര് ടൈപ്പ് ചെയ്യുക.");return;}
  return afterLoc(chat,s);
 }
 if(s.s==='dist'){
  if(/^\d{1,2}$/.test(n)&&+n>=1&&+n<=14)s.dist=+n;else if(distFromText(t))s.dist=distFromText(t);else s.place=t.slice(0,60);
  return afterLoc(chat,s);
 }
 if(s.s==='nameok'){s.info=(n==='1'||/^(yes|ok|okay|correct|sari|shari|athe|ശരി|അതെ)\b/i.test(t))?s.pname:t.slice(0,80);save();log('name '+s.info+' '+k);return finish(chat,s);}
 if(s.s==='bkconf'){
  if(m.type==='chat'&&(/^\s*0?1\s*$/.test(t)||/^(yes|ok|okay|correct|sari|shari|athe|ശരി|അതെ)\b/i.test(t))){log('booking confirmed by customer '+k);return afterBkOk(chat,s);}
  if(m.type==='chat'&&/^\s*0?2\s*$/.test(t)){s.s='aiask';s.bkFix=1;s.aiAsks=0;save();return send(chat,s.lang==='en'?'What needs to be corrected? Please send the correct details here. You can type or send a voice note.':'എന്താണ് തിരുത്തേണ്ടത്? ശരിയായ വിവരം ഇവിടെ അയക്കുക. എഴുതുകയോ വോയ്സ് നോട്ട് അയക്കുകയോ ചെയ്യാം.');}
  s.bkFix=1;s.aiAsks=0;var okB=false;try{okB=await aiTake(chat,k,s);}catch(e){log('ai error '+e);}if(!okB){await toTeam(chat,s,k,ph,true);}return;
 }
 if(s.s==='sqft'){var sq=(t.replace(/,/g,'').match(/\d{3,5}/)||[])[0];s.sqft=sq||t.slice(0,40);save();log('sqft '+s.sqft+' '+k);if(s.bid&&s.works&&s.works.length){try{await saveBooking(chat,s,'upd');}catch(e){}if(s.info&&hasPlace(s)&&(s.pincode||s.lat))return finish(chat,s);}return afterSq(chat,s);}
 if(s.s==='name'){return nameStep(chat,s,t,t,null);}
}
async function tinuAlert(chat,s,no,kind){dedupW(s);var AK='fm_alerted';var al={};try{al=JSON.parse(localStorage.getItem(AK)||'{}');}catch(e){}var tagA=(no||'')+'|'+(kind==='new'?'new':'done');if(al[tagA])return;al[tagA]=Date.now();try{localStorage.setItem(AK,JSON.stringify(al));}catch(e){}try{var tc=await chatFor(TINU);if(!tc)return;var ph=phoneOf(chat),nm=s.info||s.pname||((chat.contact&&(chat.contact.pushname||chat.contact.name))||'');var w=(s.works||[]).map(function(x,i){return (i+1)+') '+workName(x)+(x.text&&x.text!==workName(x)?' ('+x.text+')':'');}).join('\n');
 await send(tc,[kind==='new'?'FixMate: new booking (name and full place may come later), please assign':(s.alerted?'FixMate: booking details complete':'FixMate: new booking, please assign'),'','Work ID : '+(no||'-'),'Name : '+(nm||'-'),'Phone : '+(ph?'+'+ph:'-'),'Place : '+(placeOf(s)||'-')+(s.pincode?' '+s.pincode:''),'Work :',w||'-'].concat(s.sqft?['Area : '+s.sqft+' sq ft']:[]).concat(s.urgent?['URGENT']:[]).concat(s.lat?['Location : https://maps.google.com/?q='+s.lat+','+s.lng]:[]).concat(['','Chat : https://wa.me/'+ph]).join('\n'));log('booking alert sent to Tinu '+no);}catch(e){log('alert error '+e);}}
async function finish(chat,s){
 s.s='done';save();lab(chat,[LBL.booking],[LBL.newq,LBL.details]);
 var h=istHour(),night=(h>=21||h<7),no=null;
 try{no=await saveBooking(chat,s);}catch(e){log('booking error '+e);}
 if(no)lab(chat,[LBL.added]);else lab(chat,[LBL.action]);
 if(s.taken){await csend(chat,s,(s.lang==='en'?'Thank you. Your work details are added.\nBooking number : '+(no||'')+'\nOur team will contact you soon.':'നന്ദി. നിങ്ങളുടെ ജോലി വിവരങ്ങൾ ചേർത്തു.\nബുക്കിംഗ് നമ്പർ : '+(no||'')+'\nഞങ്ങളുടെ ടീം ഉടൻ നിങ്ങളെ ബന്ധപ്പെടും.')+'\n\nFixMate Kerala');log('done (taken) '+chat.id._serialized+(no?' '+no:''));delete s.techPending;save();await tinuAlert(chat,s,no);return;}
 await csend(chat,s,(s.notech?NOTECH+(no?'\n\nBooking number : '+no+'\nബുക്കിംഗ് നമ്പർ : '+no:''):doneMsg(no))+(night?NIGHT:'')+'\n\nFixMate Kerala');
 if(s.notech){lab(chat,[LBL.action,LBL.notech].concat(s.dist?[LBL.outside]:[]));await tinuAlert(chat,s,no);return;}
 log('done '+chat.id._serialized+(no?' '+no:''));await tinuAlert(chat,s,no);
 if(no&&s.techPending){var tp=s.techPending;delete s.techPending;save();try{await askTinu(tp.bid,tp.rec,SVC[tp.svc],s,tp.wn,tp.pl);}catch(e){log('tech error '+e);}}
}
function placeFromHist(chat,s){try{var t0=Date.now()/1000-7*86400,ms=chat.msgs.getModelsArray().filter(function(m){return m.t>t0&&(m.type==='chat');});
 for(var i=ms.length-1;i>=0;i--){var m=ms[i];if(m.id.fromMe)continue;var b=String(m.body||'').trim();if(!b||b.length>80||/^[\d\s,.\-]+$/.test(b)||PREFILL.test(b)||START_RE.test(b)||codesIn(b).length)continue;
  var pp=parseText(b,b);if(pp.place){s.place=pp.place;if(pp.area)s.area=pp.area;if(pp.np)s.np=1;log('place from chat: '+s.place);return true;}
  var prev=null;for(var j=i-1;j>=0;j--){if(ms[j].id.fromMe){prev=ms[j];break;}}
  if(prev&&/location|district|place|area|pincode|സ്ഥല|ജില്ല|പിൻകോഡ്/i.test(String(prev.body||''))&&!pp.svc){s.place=b.replace(/\s*(is the (area|place)|area|ആണ്)\s*$/i,'').slice(0,60);log('place from chat: '+s.place);return true;}
  if(/\b(is the area|is my place|my place is|area is|place is)\b/i.test(b)){s.place=b.replace(/\b(is the area|is my place|my place is|area is|place is)\b/ig,'').trim().slice(0,60);log('place from chat: '+s.place);return true;}}
}catch(e){log('place scan error '+e);}return false;}
function codesFromHist(chat,s){try{var t1=Date.now()/1000-7*86400,n=0;chat.msgs.getModelsArray().filter(function(m){return !m.id.fromMe&&m.type==='chat'&&m.t>t1;}).forEach(function(m){codesIn(m.body).forEach(function(cd){var sv3=parseInt(cd,10);s.works=s.works||[];if(s.works.some(function(o){return o.code===cd;}))return;var ex=s.works.find(function(o){return o.svc===sv3&&!o.code;});if(ex){ex.code=cd;ex.text='';ex.ml='';}else s.works.push({svc:sv3,code:cd,text:''});n++;});});if(n){s.works=s.works.filter(function(o){return o.code||!s.works.some(function(q){return q!==o&&q.code&&q.svc===o.svc;});});log('work codes from chat added: '+n);}}catch(e){log('code scan error '+e);}}
async function saveBooking(chat,s,early){codesFromHist(chat,s);dedupW(s);if(!hasPlace(s))placeFromHist(chat,s);
 var W=(s.works&&s.works.length)?s.works:[{svc:null,code:null,text:'Work not given'}];
 var ph=phoneOf(chat),pl=placeOf(s),w0=W[0],wn=workName(w0),sv=SVC[w0.svc]||null;
 var d=new Date(Date.now()+5.5*3600e3),ymd=String(d.getUTCFullYear()).slice(2)+String(d.getUTCMonth()+1).padStart(2,'0')+String(d.getUTCDate()).padStart(2,'0');
 var title=((pl?pl.split(',')[0]+' ':'')+wn.toLowerCase()+(W.length>1?' and more':'')).replace(/\s+/g,' ').trim();title=title.charAt(0).toUpperCase()+title.slice(1);if(s.urgent)title='URGENT '+title;
 var wl=W.map(function(w,i){var s2=SVC[w.svc];return (i+1)+') '+(s2?s2[1]:'Other')+(w.code?' '+w.code:'')+': '+workName(w)+(w.text&&w.text!==workName(w)?' ('+w.text+')':'');}).join('; ');
 var det='Source: WhatsApp bot'+(s.ad?', ad: '+s.ad:'')+(s.urgent?'. URGENT':'')+(s.notes?'. Customer messages: '+s.notes:'')+'. Works: '+wl+'. Place: '+(pl||'not given')+(s.dist?' district':'')+'. Customer said: '+(s.info||'-')+(s.voice?'. Voice note: '+s.voice:'')+(s.sqft?'. Area: '+s.sqft+' sq ft':'')+(s.photo?'. Photo sent.':'.')+(s.pincode?' Pincode: '+s.pincode+'.':'')+(s.lat?' Location pin: https://maps.google.com/?q='+s.lat+','+s.lng+'.':'')+(placeKnown(s)?'':' Place not confirmed.');
 var items=W.filter(function(w){return SVC[w.svc];}).map(function(w){var s2=SVC[w.svc];return {name:s2[1]+(w.code?' - '+workName(w):''),catId:s2[0],price:0};});
 var cnm=String(s.info||'').split(/[,\n]/)[0].trim();if(!cnm||/\d/.test(cnm)||cnm.length>40)cnm=s.pname||'';
 var rec={customer_name:cnm||undefined,order_no:'WA-'+ymd+'-B'+String(Math.floor(Math.random()*900)+100),name:title,phone:ph,area:pl,pincode:s.pincode||'',address:pl+(s.lat?' (location pin: https://maps.google.com/?q='+s.lat+','+s.lng+')':''),preferred_date:'',preferred_time:'',details:det,items:items,total:0,district:s.dist?DISTS[s.dist]:'Ernakulam',lang:s.lang||'ml',status:s.notech?'Technician not assigned':'Work and location got',notes:s.notech?'Bot: no confirmed technician in this district for this work. Customer told we will update.':''};
 if(early){rec.status='Replied, waiting for details';rec.notes='Bot: work details got, waiting for name and place.';}
 var r,bid;
 if(early&&!s.bid){try{var ex=await db('select','bookings',{select:'id,order_no,status,created_at,items,details',match:{phone:ph},limit:20});var myS=(rec.items||[]).map(function(i){return i.catId;}).filter(Boolean),myW=(W||[]).map(function(w){return String(w.code||'').toUpperCase();}).filter(Boolean),sameWork=function(x){var xs=(x.items||[]).map(function(i){return i.catId;}).filter(Boolean);if(!myS.length||!xs.length)return false;if(!myS.some(function(c){return xs.indexOf(c)>=0;}))return false;if(myW.length){var codes=(String(x.details||'').match(/\b\d{1,2}[A-Z]\b/g)||[]);if(codes.length&&!myW.some(function(c){return codes.indexOf(c)>=0;}))return false;}return true;};var cut=Date.now()-3*86400e3,ob=((ex&&ex.data)||[]).filter(function(x){return !/^TECH-/.test(x.order_no||'')&&new Date(x.created_at).getTime()>cut&&sameWork(x)&&['Work closed','Not interested','Work done','Payment settled','Not service area'].indexOf(x.status)<0;}).sort(function(a,b){return new Date(b.created_at)-new Date(a.created_at);})[0];if(ob){s.bid=ob.id;s.booking=ob.order_no;var up0=Object.assign({},rec);delete up0.order_no;delete up0.status;delete up0.notes;await db('update','bookings',{match:{id:ob.id},data:up0});save();log('early booking reused '+ob.order_no);setTimeout(function(){mediaFlush(chat,s);},3000);return ob.order_no;}}catch(e){log('dup check error '+e);}}
 if(s.bid&&(!early||early==='upd')){rec.order_no=s.booking;var up=Object.assign({},rec);delete up.order_no;try{var cu=await db('select','bookings',{select:'status,notes,partner_name',match:{id:s.bid},limit:1});var c0=cu&&cu.data&&cu.data[0];if(c0){if(c0.partner_name||['Replied, waiting for details','Work and location got','Technician not assigned','New'].indexOf(c0.status)<0)delete up.status;if(c0.notes&&!/^Bot:/.test(c0.notes))delete up.notes;}}catch(e){}r=await db('update','bookings',{match:{id:s.bid},data:up});bid=s.bid;}
 else{r=await db('insert','bookings',{data:rec});bid=r&&r.data&&r.data[0]&&r.data[0].id;}
 if(!r||r.error){log('dashboard save failed: '+(r&&r.error));return null;}
 s.booking=rec.order_no;if(early){s.bid=bid;save();log('early booking saved '+rec.order_no);setTimeout(function(){mediaFlush(chat,s);},3000);if(!s.alerted){s.alerted=1;save();try{await tinuAlert(chat,s,rec.order_no,'new');}catch(e){}}return rec.order_no;}save();log('booking saved '+rec.order_no);
 if(!sv||s.dist){lab(chat,[LBL.action].concat(s.dist?[LBL.outside]:[]));return rec.order_no;} /* outside Ernakulam or unknown work: team picks the technician */
 s.techPending={bid:bid,rec:rec,wn:W.map(function(w){var e=workName(w),m=workNameMl(w);return e+(m&&m!==e?' ('+m+')':'');}).join(', '),pl:pl,svc:w0.svc};save();
 return rec.order_no;
}
function areaMatch(p,s,strict){var sa=String(p.service_area||'')+' ; '+String(p.location||'');var pl=s.area?AREAS[s.area]:(s.np?'Paravur':(s.place||''));var hit=!!pl&&pl.split(/,\s*/).some(function(x){x=x.trim();return x&&sa.toLowerCase().indexOf(x.toLowerCase())>=0;});if(hit)return true;if(strict)return false;return /all areas|all of ernakulam/i.test(sa);}
function prio(p,svc){var m=p.svc_priority||{};var v=m[svc];if(v==null||v==='')v=p.priority;var n=parseInt(v,10);return isNaN(n)?99:n;}
async function askTechnician(bid,rec,sv,s,wn,pl,cchat){
 if(!partners)await loadPartners();if(!partners)return;
 var base=partners.filter(function(p){return p.confirmed&&p.active!==false&&(p.sort_order||0)<999&&(p.services||[]).indexOf(sv[0])>=0&&p.phone;});
 var list=base.filter(function(p){return areaMatch(p,s,true);}).sort(function(a,b){return prio(a,sv[0])-prio(b,sv[0])||(a.sort_order||0)-(b.sort_order||0);});
 if(!list.length||!placeKnown(s)){var wide=base.filter(function(p){return areaMatch(p,s,false);}).map(function(p){return p.company;}).slice(0,6);log('not sent automatically for '+sv[0]);if(cchat)lab(cchat,[LBL.action,LBL.notech]);await db('update','bookings',{match:{id:bid},data:{status:'Technician not assigned',notes:'Bot: '+(placeKnown(s)?'no confirmed technician based near '+(pl||'this place'):'place not clear ('+(pl||'-')+')')+' for '+sv[1]+'. Not sent automatically, team to pick.'+(wide.length?' All-area technicians: '+wide.join(', ')+'.':'')}});return;}
 var p=list[0],nm=(p.contact&&!/^\(|ref /i.test(p.contact)?p.contact:p.company)||'';
 var msg='Work ID : '+rec.order_no+'\n\n'+(nm?nm+', ':'')+'FixMate ൽ ഒരു പുതിയ ജോലി ഉണ്ട്:\n\nജോലി : '+wn+'\nസ്ഥലം : '+(pl||'-')+(s.voice?'\n\nകസ്റ്റമർ വോയ്സ് നോട്ടിൽ പറഞ്ഞത് : "'+String(s.voice).slice(0,400)+'"':'')+'\n\nഈ ജോലി എടുക്കാമോ? എപ്പോൾ പോകാൻ പറ്റും, ഏകദേശ റേറ്റ് എത്ര എന്നും അറിയിക്കണം. ഓക്കേ ആണെങ്കിൽ കസ്റ്റമറുടെ വിവരം അയച്ചു തരാം.\n\nFixMate Kerala';
 var c=await chatFor(mPh(p));if(!c){log('could not open technician chat');return;}
 await send(c,msg);
 await db('update','bookings',{match:{id:bid},data:{partner_name:p.company,status:'Technician assigned',notes:'Bot: job sent to '+p.company+' (asked if he can take it, time and rate). Customer number not shared yet.'}});
 if(cchat)lab(cchat,[LBL.techasg],[LBL.notech]);log('asked '+p.company+' for '+rec.order_no);
}
function wav(s,sr){var n=s.length,buf=new ArrayBuffer(44+n*2),v=new DataView(buf);function w(o,t){for(var i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i));}w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);for(var i=0;i<n;i++){var x=Math.max(-1,Math.min(1,s[i]));v.setInt16(44+i*2,x<0?x*0x8000:x*0x7fff,true);}return buf;}
function nudgeLoop(){var now=Date.now();Object.keys(st).forEach(async function(k){var s=st[k];if(['menu','sub','loc','ekm','area','dist','name','confirm','more','other','adq','bkconf'].indexOf(s.s)<0||s.nudged)return;var h=istHour();if(h>=21||h<8)return;if(now-(s.last||s.ts)<3*3600e3)return;var c=C.Chat.get(k);if(!c)return;s.nudged=1;save();await send(c,tr(s.lang,NUDGE));log('reminder sent '+k);});}
function onAdd(m){
 try{
  if(!m||!m.isNewMsg||m.t<START)return;
  if(m.id.fromMe){
   var k=m.id.remote&&m.id.remote._serialized;if(!k||!st[k])return;
   if(sending[k]>0){sending[k]--;return;}
   if(m.type==='chat'&&['done','tech'].indexOf(st[k].s)<0){st[k].s='human';save();log('team replied, bot stops for '+k);}
   return;
  }
  if(m.type==='ciphertext'){waitCipher(m);return;}
  onIn(m);
 }catch(e){console.log('[FixMate bot] error',e);}
}
/* message shows 'Waiting for this message. Check your phone': send Hi so it loads, then handle it when it arrives */
var hiSent={};
function waitCipher(m){var done=false;function go(){if(done)return;if(m.type&&m.type!=='ciphertext'){done=true;try{m.off&&m.off('change:type',go);}catch(e){}log('message loaded '+m.id.remote._serialized);onIn(m);}}
 try{m.on('change:type',go);}catch(e){}
 setTimeout(async function(){if(done||m.type!=='ciphertext')return go();var chat=C.Chat.get(m.id.remote);if(!chat)return;var k=chat.id._serialized;if(hiSent[k]&&Date.now()-hiSent[k]<30*60e3)return;hiSent[k]=Date.now();await send(chat,'Hi');log('Hi sent to load message '+k);},15000);
 setTimeout(function(){if(!done){done=true;try{m.off&&m.off('change:type',go);}catch(e){}}},30*60e3);}
openRelay();(function lp(){loadPartners().then(function(){if(!partners)setTimeout(lp,60000);});})();setInterval(loadPartners,30*60e3);
var _nl=0;var nl=setInterval(nudgeLoop,10*60e3);
C.Msg.on('add',onAdd);
/* v13.1: technician registration starts with a polite question (register by link, or answer questions here: send 2); greeting if quiet 3+ days; repeats the work and place he already gave */
/* v13.0: daily summary, ask Tinu before sending a job, technician replies saved, customer messages after booking, schedule confirm reminders, did-you-call every 30 min, nothing after 9 pm IST */
function quiet(){var h=istHour();return h>=21||h<8;}
function sgtNow(){return new Date(Date.now()+8*3600e3);}
function dLbl(d){return d.getUTCDate()+' '+MON[d.getUTCMonth()];}
function lget(k){try{return JSON.parse(localStorage.getItem(k)||'{}');}catch(e){return {};}}function lset(k,o){try{localStorage.setItem(k,JSON.stringify(o));}catch(e){}}
function d10(x){return String(x||'').replace(/\D/g,'').slice(-10);}
function svcMl(id){var s=SVC.find(function(x){return x&&x[0]===id;});return s?s[2]:id;}
async function placeTxt(t){var segs=String(t||'').split(/[\/,\n|]+/);for(var i=0;i<segs.length;i++){var sg=segs[i];KWS.forEach(function(x){sg=sg.replace(new RegExp(x[1].source+'\\S*','gi'),' ');});sg=sg.replace(/work|ജോലി|പണി|ആണ്|aanu|njan|ഞാൻ|ചെയ്യും|cheyyum|technician|ടെക്നീഷ്യൻ|i am|my place|place|സ്ഥലം|location|ലൊക്കേഷൻ|\d+/gi,' ').replace(/[^\u0D00-\u0D7FA-Za-z .\-]/g,' ').replace(/\s+/g,' ').trim();if(sg.length<3||sg.length>40)continue;var r=null;try{r=await geo({kind:'name',q:sg});}catch(e){}if(r&&r.ok&&r.lat)return {place:sg,district:String(r.district||'').replace(/ district$/i,''),lat:+r.lat,lng:+r.lng};}return null;}
/* A + 5 + 6: technician replies */
var TQK='fm_tq',OFK='fm_of';
async function techIn(chat,ph,m,t,isV){var txt=t;if(isV){var v=await voiceText(m);txt=v?(v.ml||v.en||''):'';}
 txt=String(txt||'').trim();if(!txt||PREFILL.test(txt)||START_RE.test(txt)||/^(hi+|hello|ok+|okay|sari|shari|ശരി|👍|🙏|thanks?|thank you|nanni|നന്ദി)[\s.!]*$/i.test(txt))return false;
 var svcs=[];KWS.forEach(function(x){if(x[1].test(txt))svcs.push(x[0]);});var pl=await placeTxt(txt);
 var p=partnerByPhone(ph),dl=dLbl(new Date(Date.now()+5.5*3600e3)),note=dl+': '+(isV?'(voice) ':'')+txt.slice(0,200);
 if(p){var cur=null;try{var rr=await db('select','partners',{select:'latest,services,location,district',match:{id:p.id},limit:1});cur=rr&&rr.data&&rr.data[0];}catch(e){}cur=cur||p;
  var up={latest:((cur.latest||'')+'\n'+note).trim().slice(-3000),updated_at:new Date().toISOString()};var sv=(cur.services||[]).slice();svcs.forEach(function(x){if(sv.indexOf(x)<0)sv.push(x);});if(sv.length!==(cur.services||[]).length)up.services=sv;
  if(pl&&!String(cur.location||'').trim())up.location=pl.place;if(pl&&pl.district&&!cur.district)up.district=pl.district;
  await db('update','partners',{match:{id:p.id},data:up});['services','location','district'].forEach(function(f){if(up[f])p[f]=up[f];});if(!up.services)p.services=cur.services||p.services;if(!up.location)p.location=cur.location||p.location;if(!up.district)p.district=cur.district||p.district;log('partner updated from chat '+(p.company||ph));}
 else if(svcs.length||pl){var nm=String((chat.contact&&(chat.contact.pushname||chat.contact.name))||ph.slice(-10)).slice(0,60);var r=await db('insert','partners',{data:{company:nm,contact:nm,phone:ph.slice(-10),services:svcs,location:pl?pl.place:null,district:pl&&pl.district?pl.district:null,latest:'Added by bot from WhatsApp. '+note,rules_sent:false,confirmed:false,informed:true,active:true,sort_order:1000,source:'WhatsApp'}});
  if(r&&!r.error){await loadPartners();p=partnerByPhone(ph);lab(chat,[LBL.tech],[LBL.cust,LBL.newq]);log('partner added by bot '+nm);}}
 else return false;
 if(!p)return true;
 var Q=lget(TQK),q=Q[ph]||{};
 if(!quiet()){
  if(!(p.services||[]).length&&!q.work){q.work=Date.now();Q[ph]=q;lset(TQK,Q);await send(chat,'നിങ്ങൾ ഏത് ജോലിയാണ് ചെയ്യുന്നത്?');return true;}
  if((!String(p.location||'').trim()||!p.district)&&!q.place){q.place=Date.now();Q[ph]=q;lset(TQK,Q);await send(chat,'നിങ്ങളുടെ സ്ഥലം ഏതാണ്?');return true;}}
 try{await offerOpen(chat,p);}catch(e){log('offer error '+e);}
 return true;}
async function offerOpen(chat,p){if(quiet()||!(p.services||[]).length||p.active===false)return;var O=lget(OFK),ph='91'+d10(mPh(p));if(O[ph]&&Date.now()-O[ph].at<24*3600e3)return;var D=dpGet();for(var k in D){if(D[k].cur===ph&&!D[k].stop&&D[k].step!=='done')return;}
 var pg=await geoName(pPlc(p));if(!pg)return;
 var r=await db('select','bookings',{select:'id,order_no,name,area,district,items,status,partner_name,created_at,notes'});
 var L=((r&&r.data)||[]).filter(function(b){return !b.partner_name&&!/^TECH-/.test(b.order_no||'')&&/Technician not assigned|No technician|Work and location got/i.test(b.status||'')&&Date.now()-Date.parse(b.created_at)<7*86400e3&&(b.items||[]).some(function(i){return i&&(p.services||[]).indexOf(i.catId)>=0;});});
 for(var i=0;i<L.length;i++){var b=L[i];if(D[b.id]&&(D[b.id].tried||[]).indexOf(ph)>=0)continue;var bg=await geoName(String(b.area||'').split(/[,\n(]/)[0]+(b.district?', '+b.district:''));if(!bg)continue;var km=kmB(pg,bg);if(km>25)continue;
  var it=(b.items||[]).find(function(x){return x&&(p.services||[]).indexOf(x.catId)>=0;});var pl=String(b.area||'').split(/[,(]/)[0].trim()||'-';var sm=svcMl(it.catId);
  var txt='Work ID : '+b.order_no+'\nനിങ്ങൾ '+sm+' ജോലി ചെയ്യുന്ന ആളാണല്ലോ. '+pl+' ഭാഗത്ത് ഒരു '+sm+' ജോലി ഉണ്ട്. ചെയ്യാൻ പറ്റുമോ?\nജോലി : '+String(it.name||sm).replace(/^[^-]*-\s*/,'');
  var c=await chatFor(mPh(p));if(!c)return;await send(c,txt);
  D[b.id]={bid:b.id,no:b.order_no,area:b.area,district:b.district,items:b.items,notes:b.notes,ft:Date.now(),text:txt,cur:ph,cn:p.company||p.contact,pid:p.id,tried:[ph],step:'offer',at:Date.now(),auto6:1};dpSet(D);
  O[ph]={at:Date.now(),bid:b.id};lset(OFK,O);await offerSet(b.id,ph,p.company||p.contact,p.id,'Work offered (new technician)');
  await toTinu(['FixMate: open job offered to a technician','','Work ID : '+b.order_no,'Technician : '+(p.company||p.contact)+' ('+km.toFixed(1)+' km)','The bot sends the rules and customer details if he says yes.']);log('offered '+b.order_no+' to '+(p.company||ph));return;}}
async function autoShare(d,chat){try{var r=await db('select','bookings',{select:'customer_name,phone,area,address,notes',match:{id:d.bid},limit:1});var b=r&&r.data&&r.data[0];if(!b)return;
 var cph=d10(b.phone);await send(chat,['Work ID : '+d.no,'കസ്റ്റമർ : '+(b.customer_name?b.customer_name+', ':'')+cph,'സ്ഥലം : '+(b.area||'-'),'','കസ്റ്റമറെ വിളിച്ച് സമയം ഉറപ്പിക്കുക. ജോലി കഴിഞ്ഞാലും ഇടയ്ക്ക് ഇവിടെ അപ്ഡേറ്റ് ചെയ്യണം.'].join('\n'));
 await db('update','bookings',{match:{id:d.bid},data:{partner_name:d.cn,status:'Contacts shared',notes:((b.notes||'')+' | Auto: '+d.cn+' accepted, customer details sent '+istHM()).replace(/^\s*\|\s*/,'')}});
 d.step='done';d.done=Date.now();d.asked=1;await offerSet(d.bid,d.cur,d.cn,d.pid,'Accepted, customer details sent');
 var FU=fuGet();FU[d.cur]={bid:d.bid,no:d.no,tn:d.cn,step:'called',at:Date.now(),n:0};fuSet(FU);
 await toTinu(['FixMate: technician accepted, customer details sent','','Work ID : '+d.no,'Technician : '+d.cn,'Phone : +'+d.cur]);}catch(e){log('auto share error '+e);}}
/* 2: ask Tinu before sending a new booking to a technician, wait for his reply */
var TAK='fm_ta';
async function askTinu(bid,rec,sv,s,wn,pl){try{if(!partners)await loadPartners();var b={id:bid,order_no:rec.order_no,area:rec.area,district:rec.district,items:rec.items};var L=(await nearList(b,[])).slice(0,3);
 var T=lget(TAK);T[rec.order_no]={bid:bid,no:rec.order_no,wn:wn,pl:pl,voice:s.voice||'',list:L.map(function(o){return {pid:o.p.id,km:Math.round(o.km*10)/10};}),at:Date.now()};T._last=rec.order_no;lset(TAK,T);
 var msg=['New booking '+rec.order_no,'Work : '+wn,'Place : '+(pl||'-')];
 if(L.length){msg.push('Nearest technicians:');L.forEach(function(o,i){msg.push((i+1)+') '+(o.p.company||o.p.contact)+' '+o.km.toFixed(1)+' km'+(o.p.confirmed?'':' (rules not accepted yet)'));});msg.push('Reply '+(L.length===1?'1':L.length===2?'1 or 2':'1, 2 or 3')+' to send the job, or 0 to skip.');}
 else msg.push('No technician found near this place. Please assign in the dashboard.');
 await toTinu(msg);await db('update','bookings',{match:{id:bid},data:{status:'Technician not assigned'}});log('asked Tinu for '+rec.order_no);}catch(e){log('ask Tinu error '+e);}}
async function tinuIn(t){var m=String(t).trim().match(/^(WA-\S+)?\s*([0-3])$/i);if(!m)return false;var T=lget(TAK),no=m[1]?m[1].toUpperCase():T._last,e=no&&T[no];if(!e){await toTinu(['FixMate: no booking is waiting for your choice.']);return true;}
 var n=+m[2];if(n===0){e.skip=1;lset(TAK,T);await toTinu(['OK, '+no+' skipped. Assign it in the dashboard when ready.']);return true;}
 var o=e.list[n-1];if(!o){await toTinu(['FixMate: there is no technician '+n+' for '+no+'.']);return true;}
 e.pick=n;lset(TAK,T);if(quiet()){await toTinu(['OK, '+no+' will go to technician '+n+' at 8 am India time.']);return true;}
 await sendPick(no);return true;}
async function sendPick(no){var T=lget(TAK),e=T[no];if(!e||!e.pick||e.sent)return;var o=e.list[e.pick-1],p=(partners||[]).find(function(x){return x.id===o.pid;});if(!p){await toTinu(['FixMate: technician not found for '+no+'.']);e.sent=1;lset(TAK,T);return;}
 var nm=(p.contact&&!/^\(|ref /i.test(p.contact)?p.contact:p.company)||'';
 var msg='Work ID : '+no+'\n\n'+(nm?nm+', ':'')+'FixMate ൽ ഒരു പുതിയ ജോലി ഉണ്ട്:\n\nജോലി : '+e.wn+'\nസ്ഥലം : '+(e.pl||'-')+(e.voice?'\n\nകസ്റ്റമർ വോയ്സ് നോട്ടിൽ പറഞ്ഞത് : "'+String(e.voice).slice(0,400)+'"':'')+'\n\nഈ ജോലി എടുക്കാമോ? എപ്പോൾ പോകാൻ പറ്റും, ഏകദേശ റേറ്റ് എത്ര എന്നും അറിയിക്കണം. ഓക്കേ ആണെങ്കിൽ കസ്റ്റമറുടെ വിവരം അയച്ചു തരാം.\n\nFixMate Kerala';
 var c=await chatFor(mPh(p));if(!c){await toTinu(['FixMate: could not open the chat of '+(p.company||'')+'.']);return;}
 await send(c,msg);e.sent=1;lset(TAK,T);
 await db('update','bookings',{match:{id:e.bid},data:{partner_name:p.company,status:'Technician assigned',partner_forwarded_at:new Date().toISOString()}});
 await toTinu(['Sent '+no+' to '+(p.company||nm)+' ('+o.km+' km).']);log('Tinu picked '+(p.company||nm)+' for '+no);}
async function pickLoop(){if(!live()||quiet())return;var T=lget(TAK);for(var k in T){if(k!=='_last'&&T[k]&&T[k].pick&&!T[k].sent)await sendPick(k);}}
setInterval(pickLoop,10*60e3);
/* 5: old technicians who did not reply to the casual message: ask the work once */
async function oldTechLoop(){if(!live()||quiet())return;try{var Q=lget(TQK),n=0,cs=C.Chat.getModelsArray();for(var i=0;i<cs.length&&n<15;i++){var c=cs[i];if(c.isGroup||!isTechChat(c))continue;var ph=phoneOf(c);if((Q[ph]||{}).work)continue;var ms=c.msgs.getModelsArray().filter(function(m){return m.type==='chat'||m.type==='ptt';});var mi=-1;for(var j=ms.length-1;j>=0;j--){if(ms[j].id.fromMe&&/രജിസ്റ്റർ ചെയ്യാൻ പറ്റിയോ/.test(ms[j].body||'')){mi=j;break;}}if(mi<0)continue;if(ms.slice(mi+1).some(function(m){return !m.id.fromMe;}))continue;if(Date.now()/1000-ms[mi].t<24*3600)continue;
 Q[ph]=Object.assign(Q[ph]||{},{work:Date.now()});lset(TQK,Q);await send(c,'നിങ്ങൾ ഏത് ജോലിയാണ് ചെയ്യുന്നത്?');n++;await new Promise(function(r){setTimeout(r,20000);});}if(n)log('asked work to '+n+' old technicians');}catch(e){log('old tech error '+e);}}
setInterval(oldTechLoop,60*60e3);setTimeout(oldTechLoop,5*60e3);
/* 7 + 8: scheduled work or contacts shared */
var SCK='fm_sc',SCT=[30,60,120,240],SCH=360;
async function schedLoop(){if(!live())return;try{var S=lget(SCK),first=!S._init;S._init=1;var r=await db('select','bookings',{select:'id,order_no,phone,status,partner_name,preferred_date,lang,notes'});var now=Date.now(),FU=fuGet();
 var L=((r&&r.data)||[]).filter(function(b){return /Work scheduled|Contacts shared/.test(b.status||'')&&b.partner_name;});
 for(var i=0;i<L.length;i++){var b=L[i],key=b.id+'|'+b.status;if(!S[key]){S[key]={at:now,n:0,skip:first?1:0};
   var tp=pByName(b.partner_name);if(!first&&/Contacts shared/.test(b.status)&&tp){var tph='91'+d10(mPh(tp));if(!FU[tph]){FU[tph]={bid:b.id,no:b.order_no,tn:b.partner_name,step:'called',at:now,n:0};fuSet(FU);}}continue;}
  var e=S[key];if(e.skip||e.done||quiet())continue;
  if(/called customer|technician called|വിളിച്ചു/i.test(b.notes||'')){e.done=1;continue;}
  var cc=await chatFor(d10(b.phone));if(!cc)continue;if(cc.msgs.getModelsArray().some(function(m){return !m.id.fromMe&&m.t*1000>e.at&&['chat','ptt','audio','image'].indexOf(m.type)>=0;})){e.done=1;continue;}
  var mins=(now-e.at)/60e3,en=b.lang==='en',dd=b.preferred_date?new Date(b.preferred_date+'T00:00:00Z'):null,day=dd?dLbl(dd):'';
  if(e.n<SCT.length&&mins>=SCT[e.n]){await send(cc,en?'Work ID : '+b.order_no+'\nPlease confirm the work'+(day?' for '+day:'')+'. Can the technician come?':'Work ID : '+b.order_no+'\n'+(day?day+' ന് ':'')+'ജോലി ഉറപ്പിക്കാമോ? ടെക്നീഷ്യൻ വരട്ടെ?');e.n++;log('confirm reminder '+e.n+' '+b.order_no);}
  else if(e.n>=SCT.length&&mins>=SCH){e.done=1;await send(cc,en?'Work ID : '+b.order_no+'\nWe did not get your reply, so we are holding this work for now. Please reply when you are ready.':'Work ID : '+b.order_no+'\nനിങ്ങളുടെ മറുപടി കിട്ടാത്തതിനാൽ ഈ ജോലി ഇപ്പോൾ ഹോൾഡ് ചെയ്യുന്നു. തയ്യാറാകുമ്പോൾ മറുപടി അയക്കുക.');
   var p=pByName(b.partner_name);if(p){var tc=await chatFor(mPh(p));if(tc)await send(tc,'Work ID : '+b.order_no+'\nകസ്റ്റമർ ഇതുവരെ ഉറപ്പിച്ചിട്ടില്ല. അവർ ഉറപ്പിക്കുന്നത് വരെ പോകേണ്ട. ഉറപ്പിച്ചാൽ ഉടനെ അറിയിക്കാം.');}
   try{await db('update','bookings',{match:{id:b.id},data:{status:'On hold',notes:((b.notes||'')+' | Auto: customer did not confirm after 4 reminders, work on hold '+istHM()).replace(/^\s*\|\s*/,'')}});}catch(x){}
   await toTinu(['FixMate: customer did not confirm, work put on hold','','Work ID : '+b.order_no,'Technician told not to go yet.']);}}
 lset(SCK,S);}catch(e){log('schedule loop error '+e);}}
setInterval(schedLoop,5*60e3);setTimeout(schedLoop,2*60e3);
/* B: customer waiting 2 h with no reply, urgent messages */
var CWK='fm_cw';
async function custWaitLoop(){if(!live()||quiet())return;try{var W=lget(CWK),now=Date.now()/1000;for(var k in st){var s=st[k];if(!s||!s.booking)continue;var c=C.Chat.get(k);if(!c||isTechChat(c))continue;var ms=c.msgs.getModelsArray().filter(function(m){return ['chat','ptt','audio','image','video','location'].indexOf(m.type)>=0;});var last=ms[ms.length-1];if(!last||last.id.fromMe||last.t<START||now-last.t<2*3600)continue;var id=mid(last);if(W[k]===id)continue;W[k]=id;lset(CWK,W);
 await toTinu(['FixMate: customer waiting 2 hours with no reply','','Work ID : '+s.booking,'Customer : '+((c.contact&&(c.contact.pushname||c.contact.name))||phoneOf(c)),'Last message : '+(last.type==='chat'?String(last.body||'').slice(0,120):'('+last.type+')'),'Chat : https://wa.me/'+phoneOf(c)]);}}catch(e){log('wait loop error '+e);}}
setInterval(custWaitLoop,10*60e3);
/* 1: daily summary at 8:30 pm Singapore time */
async function dailyLoop(){if(!live())return;try{var s=sgtNow(),hm=s.getUTCHours()*60+s.getUTCMinutes();if(hm<20*60+30)return;var day=s.toISOString().slice(0,10);if(localStorage.getItem('fm_sum')===day)return;localStorage.setItem('fm_sum',day);
 var t0=(Date.UTC(s.getUTCFullYear(),s.getUTCMonth(),s.getUTCDate())-8*3600e3)/1000,nc=0,ec=0,tr=0,pend=[];
 C.Chat.getModelsArray().forEach(function(c){if(c.isGroup||c.id.server==='broadcast'||c.id.server==='newsletter')return;var ph=phoneOf(c);if(ph===TINU)return;var ms=c.msgs.getModelsArray().filter(function(m){return ['chat','ptt','image','video','location','audio','document'].indexOf(m.type)>=0;});var inc=ms.filter(function(m){return !m.id.fromMe&&m.t>=t0;});if(!inc.length)return;var tech=isTechChat(c)||isPartnerPhone(ph);if(tech){tr++;return;}if(ms.some(function(m){return m.t<t0;}))ec++;else nc++;var last=ms[ms.length-1];if(last&&!last.id.fromMe&&Date.now()/1000-last.t>2*3600)pend.push(String((c.contact&&(c.contact.pushname||c.contact.name))||ph).slice(0,20));});
 var r=await db('select','bookings',{select:'order_no,name,created_at'});var B=((r&&r.data)||[]).filter(function(b){return Date.parse(b.created_at)/1000>=t0;});var nb=B.filter(function(b){return !/^TECH-/.test(b.order_no||'');}),nt=B.filter(function(b){return /^TECH-/.test(b.order_no||'');});
 var L=['FixMate today ('+dLbl(s)+')','','New bookings : '+nb.length].concat(nb.slice(0,12).map(function(b){return '- '+b.order_no+' : '+String(b.name||'').slice(0,60);})).concat(['New customers who messaged : '+nc,'Existing customers who messaged : '+ec,'Technicians : '+nt.length+' new registrations, '+tr+' messaged us','Pending, no reply 2 h+ : '+pend.length+(pend.length?' ('+pend.slice(0,8).join(', ')+')':'')]);
 await toTinu(L);log('daily summary sent');}catch(e){log('summary error '+e);}}
setInterval(dailyLoop,5*60e3);setTimeout(dailyLoop,3*60e3);

var box=document.createElement('div');box.id='fmbotbox';box.style.cssText='position:fixed;bottom:10px;left:10px;z-index:99999;background:#ff6b1a;color:#fff;font:12px sans-serif;padding:6px 10px;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,.3)';
box.innerHTML='<b>FixMate bot v13.1 ON</b> <button id="fmbotoff" style="margin-left:6px;border:0;border-radius:4px;padding:2px 6px;cursor:pointer">Stop</button> <button id="fmbotpart" title="Add this chat as a partner technician now, with his work, place and rates from his messages (no questions sent)" style="margin-left:4px;border:0;border-radius:4px;padding:2px 6px;cursor:pointer;background:#fde68a">Add as partner</button> <button id="fmbottech" title="This chat is a technician: bot reads the old messages and asks only the missing registration questions" style="margin-left:4px;border:0;border-radius:4px;padding:2px 6px;cursor:pointer">Technician</button> <button id="fmbottake" title="Bot takes the chat that is open now and starts with the location question" style="margin-left:4px;border:0;border-radius:4px;padding:2px 6px;cursor:pointer">Bot take this chat</button> <button id="fmbotbook" title="Save a booking now from this chat (work and place the customer gave) and send the booking number" style="margin-left:4px;border:0;border-radius:4px;padding:2px 6px;cursor:pointer;background:#25d366;color:#fff">Make booking</button><div id="fmbotlog" style="font-size:11px;opacity:.9"></div>';
document.body.appendChild(box);
document.getElementById('fmbotbook').onclick=async function(){var c=C.Chat.getActive();if(!c){alert('Open a customer chat first.');return;}var k=c.id._serialized;if(isTechChat(c)){alert('This is a technician chat.');return;}var s=st[k];
 if(s&&s.bid){log('Make booking: checking '+(s.booking||'')+' ...');var t1=Date.now()/1000-7*86400,added=0;c.msgs.getModelsArray().filter(function(m){return !m.id.fromMe&&m.type==='chat'&&m.t>t1;}).forEach(function(m){codesIn(m.body).forEach(function(cd){var sv3=parseInt(cd,10);s.works=s.works||[];if(s.works.some(function(o){return o.code===cd;}))return;var ex=s.works.find(function(o){return o.svc===sv3&&!o.code;});if(ex)ex.code=cd;else s.works.push({svc:sv3,code:cd,text:''});added++;});});
  if(added){s.works=s.works.filter(function(o){return o.code||!s.works.some(function(q){return q!==o&&q.code&&q.svc===o.svc;});});dedupW(s);save();try{await saveBooking(c,s,'upd');}catch(e){log('booking update error '+e);}}
  await mediaFlush(c,s);log('Make booking: '+(s.booking||'')+(added?' updated with the work codes from the chat':' already saved, nothing new')+'. Photos and videos saved.');return;}
 if(s&&s.works&&s.works.length){var no=null;try{no=await saveBooking(c,s,true);lab(c,[LBL.added]);}catch(e){log('booking error '+e);}if(!no){alert('Could not save the booking. Check the relay tab.');return;}if(!s.toldNo){await bookConfirm(c,s,no);}log('booking made from button '+no);return;}
 if(!confirm('Bot will read this chat, save the booking and ask only what is missing. OK?'))return;lab(c,[LBL.newq,LBL.cust]);await takeSmart(c,k,'');log('make booking: read chat '+(c.formattedTitle||k));};
document.getElementById('fmbottake').onclick=async function(){var c=C.Chat.getActive();if(!c){alert('Open a customer chat first.');return;}var k=c.id._serialized;if(isTechChat(c)){alert('This is a technician chat.');return;}if(!confirm('Bot will take this chat and read the old messages of '+(c.formattedTitle||'this customer')+' and ask only what is missing. OK?'))return;var ad='';try{var am=c.msgs.getModelsArray().find(function(m){return m.ctwaContext;});if(am)ad=String(am.ctwaContext.title||'').slice(0,80);}catch(e){}lab(c,[LBL.newq,LBL.cust]);await takeSmart(c,k,ad);log('took chat '+(c.formattedTitle||k));};
document.getElementById('fmbottech').onclick=async function(){var c=C.Chat.getActive();if(!c){alert('Open the technician chat first.');return;}var ph=phoneOf(c);if(isPartnerPhone(ph)&&!confirm('This number is already a partner. Ask the registration questions anyway?'))return;if(!confirm('Bot will treat '+(c.formattedTitle||'this chat')+' as a technician: first it asks politely if he wants to register (link or questions here), then asks only the missing questions. OK?'))return;var k=c.id._serialized;var pre=await techFromChat(c);await startTreg(c,k,pre,true);};
document.getElementById('fmbotpart').onclick=async function(){var c=C.Chat.getActive();if(!c){alert('Open the technician chat first.');return;}var ph=phoneOf(c),p10=String(ph).slice(-10),k=c.id._serialized;
 log('Add as partner: reading chat ...');var pre=await techFromChat(c),s0=st[k]||{},r0=s0.r||{};
 var t0=Date.now()/1000-30*86400,all=c.msgs.getModelsArray().filter(function(m){return m.t>t0&&(m.type==='chat'||m.type==='ptt'||m.type==='audio');});
 var his=[],rates=[];for(var i=0;i<all.length;i++){var m=all[i];if(m.id.fromMe)continue;var b=m.type==='chat'?String(m.body||'').trim():'';if(m.type!=='chat'){var v=await voiceText(m);b=v?('(voice) '+(v.ml||v.en)):'';}if(!b||PREFILL.test(b)||/^(hi+|hello|ok|okay|1|2)$/i.test(b))continue;his.push(b);
  var prevMe=null;for(var j=i-1;j>=0;j--){if(all[j].id.fromMe){prevMe=all[j];break;}}if(/\d{2,6}/.test(b)&&(/₹|rs\.?|rupees|രൂപ|rate|charge|hour|മണിക്കൂർ|sq|day|ദിവസ/i.test(b)||(prevMe&&/rate|charge|റേറ്റ്|ചാർജ്|ethra|എത്ര/i.test(String(prevMe.body||'')))))rates.push(b);}
 var svcs=(pre.svcs||[]).slice();(r0.svcs||[]).forEach(function(x){if(svcs.indexOf(x)<0)svcs.push(x);});
 var nm=String(r0.name||(c.contact&&(c.contact.pushname||c.contact.verifiedName))||c.formattedTitle||'').trim().slice(0,60);
 var place=String(pre.place||r0.place||'').trim(),dist=String(pre.district||r0.district||'').replace(/ district$/i,'').replace('not given','');
 var mine=c.msgs.getModelsArray().filter(function(m){return m.id.fromMe&&m.type==='chat';});var ri=-1;mine.forEach(function(m,x){if(/നിയമങ്ങൾ/.test(m.body||''))ri=x;});var rulesAt=ri>=0?mine[ri].t:0;
 var conf=!!rulesAt&&c.msgs.getModelsArray().some(function(m){return !m.id.fromMe&&m.t>rulesAt&&m.type==='chat'&&OKRE.test(String(m.body||''));});
 var dd=new Date(Date.now()+5.5*3600e3),dl=dd.getUTCDate()+' '+MON[dd.getUTCMonth()];
 var latest=['Added from WhatsApp chat '+dl+'.',rates.length?'Rates he said: '+rates.join(' / '):'',his.length?'His messages: '+his.join(' / '):''].filter(Boolean).join('\n').slice(0,2500);
 var ex=partnerByPhone(ph);
 var msg=(ex?'Already a partner: '+(ex.company||'')+'. Update his card with this?\n\n':'Add as partner?\n\n')+'Name : '+(nm||'-')+'\nPhone : '+p10+'\nPlace : '+(place||'not known')+'\nDistrict : '+(dist||'not known')+'\nWork : '+(svcs.length?svcs.join(', '):'not found, add in dashboard')+'\nRates he said : '+(rates.join(' / ')||'none')+'\nRules sent : '+(rulesAt?'yes':'no')+'\nRules accepted : '+(conf?'yes':'no');
 if(!confirm(msg)){log('Add as partner: cancelled');return;}
 var r;if(ex){var svx=(ex.services||[]).slice();svcs.forEach(function(x){if(svx.indexOf(x)<0)svx.push(x);});r=await db('update','partners',{match:{id:ex.id},data:{services:svx,location:ex.location||(place||null),district:ex.district||(dist||null),latest:((ex.latest||'')+'\n'+latest).trim().slice(-3000),rules_sent:ex.rules_sent||!!rulesAt,confirmed:ex.confirmed||conf,updated_at:new Date().toISOString()}});}
 else r=await db('insert','partners',{data:{company:nm||p10,contact:nm||null,phone:p10,services:svcs,location:place||null,district:dist||null,latest:latest,rules_sent:!!rulesAt,confirmed:conf,informed:true,active:true,sort_order:1000,source:'WhatsApp',updated_at:new Date().toISOString()}});
 if(r&&r.error){alert('Could not save: '+r.error);return;}lab(c,[LBL.tech],[LBL.cust,LBL.newq]);if(st[k]){st[k].s='tech';save();}await loadPartners();log('Add as partner: saved '+(nm||p10)+(ex?' (updated)':''));};
document.getElementById('fmbotoff').onclick=function(){C.Msg.off('add',onAdd);clearInterval(nl);window.fmBot.on=false;box.remove();};
window.fmBot={on:true,take:takeSmart,startReg:startRegList,state:st,stop:function(){document.getElementById('fmbotoff').click();},partners:function(){return partners;}};
log('waiting for new messages');
})();

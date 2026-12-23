/* FixMate Kerala WhatsApp Web auto-reply bot v2 (no AI).
   Customer: menu -> sub-menu -> location -> name and landmark -> thank you, booking saved to dashboard, best technician asked.
   Technician: join link once. Half-way customers: one reminder after 3 hours. Night: morning note.
   Voice notes from customers: converted to text and sent to Tinu. Technician replies Okay to the rules: marked Confirmed in Partners. Lists: Work added (booking saved, number sent to customer), Action needed (team must reply). Uses quick replies 1..22, 15a, loc, ekm, ekmotherarea, District, Jointechnician. */
(function(){
if(window.fmBot&&window.fmBot.on){alert('FixMate bot is already running.');return;}
var R=window.require; if(!R){alert('Open web.whatsapp.com first and wait until chats load.');return;}
var C,S,W;try{C=R('WAWebCollections');S=R('WAWebSendTextMsgChatAction');W=R('WAWebWidFactory');}catch(e){alert('WhatsApp is still loading. Try again in a few seconds.');return;}
var TINU='919003545783';
var MENU="Thank you for contacting FixMate Kerala! Which service do you need? Please reply with the number below.\n\nFixMate Keralaയെ ബന്ധപ്പെട്ടതിന് നന്ദി! നിങ്ങൾക്ക് ഏത് സേവനമാണ് വേണ്ടത്? താഴെ കൊടുത്തിരിക്കുന്ന നമ്പർ അയച്ചാൽ മതി.\n\n01) Electrical work / ഇലക്ട്രിക്കൽ ജോലികൾ\n02) Plumbing / പ്ലംബിംഗ് ജോലികൾ\n03) Home deep cleaning / വീട് ഡീപ് ക്ലീനിംഗ്\n04) Carpentry / മരപ്പണി\n05) Tile work / ടൈൽ പണി\n06) Painting / പെയിന്റിംഗ്\n07) Welding / വെൽഡിംഗ്\n08) Gypsum false ceiling / ജിപ്സം ഫാൾസ് സീലിംഗ്\n09) Masonry / കൽപ്പണി\n10) Water tank and well cleaning / വാട്ടർ ടാങ്കും കിണറും വൃത്തിയാക്കൽ\n11) AC, fridge, TV and washing machine repair / എസി, ഫ്രിഡ്ജ്, ടിവി, വാഷിംഗ് മെഷീൻ അറ്റകുറ്റപ്പണി\n12) Handyman services / വീട്ടിലെ ചെറിയ അറ്റകുറ്റപ്പണികൾ\n13) CCTV installation / സിസിടിവി ക്യാമറ സ്ഥാപിക്കൽ\n14) Furniture assembly / ഫർണിച്ചർ കൂട്ടിച്ചേർക്കൽ\n15) Mosquito net fitting / കൊതുകുവല സ്ഥാപിക്കൽ\n16) Sofa and carpet cleaning / സോഫയും കാർപ്പറ്റും വൃത്തിയാക്കൽ\n17) Pest control / കീടനിയന്ത്രണം\n18) Septic tank cleaning / സെപ്റ്റിക് ടാങ്ക് വൃത്തിയാക്കൽ\n19) Car washing and detailing / കാർ വാഷും ഡീറ്റെയിലിംഗും\n20) Solar panel services / സോളാർ പാനൽ സേവനങ്ങൾ\n21) Coconut tree climbing / തെങ്ങുകയറ്റം\n22) Plot clearing / പറമ്പ് വൃത്തിയാക്കൽ";
var SVC=[null,['electrical','Electrical work','ഇലക്ട്രിക്കൽ'],['plumbing','Plumbing','പ്ലംബിംഗ്'],['cleaning','Home deep cleaning','ഡീപ് ക്ലീനിംഗ്'],['carpentry','Carpentry','മരപ്പണി'],['tile','Tile work','ടൈൽ പണി'],['painting','Painting','പെയിന്റിംഗ്'],['welding','Welding','വെൽഡിംഗ്'],['gypsum','Gypsum false ceiling','ജിപ്സം'],['masonry','Masonry','കൽപ്പണി'],['interlock','Water tank and well cleaning','വാട്ടർ ടാങ്ക്, കിണർ ക്ലീനിംഗ്'],['appliance','Appliance repair','എസി, ഫ്രിഡ്ജ്, ടിവി, വാഷിംഗ് മെഷീൻ'],['handyman','Handyman','ചെറിയ പണികൾ'],['cctv','CCTV installation','സിസിടിവി'],['furniture','Furniture assembly','ഫർണിച്ചർ'],['mosquito','Mosquito net fitting','കൊതുകുവല'],['sofa','Sofa and carpet cleaning','സോഫ, കാർപ്പറ്റ് ക്ലീനിംഗ്'],['pest','Pest control','കീടനിയന്ത്രണം'],['septic','Septic tank cleaning','സെപ്റ്റിക് ടാങ്ക് ക്ലീനിംഗ്'],['carwash','Car washing','കാർ വാഷ്'],['solar','Solar panel','സോളാർ'],['coconut','Coconut tree climbing','തെങ്ങുകയറ്റം'],['land','Plot clearing','പറമ്പ് വൃത്തിയാക്കൽ']];
var AREAS=[null,'Aluva','Varapuzha, Kottuvally, Ezhikkara','Cherai, Vypin','Kalamassery, Eloor','Edappally, Palarivattom','Kochi city, Vyttila','Kakkanad','Tripunithura','Fort Kochi, Mattancherry','Palluruthy, Edakochi','Angamaly, Kalady, Nedumbassery','Perumbavoor','Muvattupuzha, Kothamangalam','Piravom','Chottanikkara'];
var DISTS=[null,'Thiruvananthapuram','Kollam','Pathanamthitta','Alappuzha','Kottayam','Idukki','Thrissur','Palakkad','Malappuram','Kozhikode','Wayanad','Kannur','Kasaragod','Outside Kerala'];
var ASKNAME="Thank you. Please send your name and exact place or landmark. If possible, also send a photo of the work.\n\nനന്ദി. നിങ്ങളുടെ പേരും കൃത്യമായ സ്ഥലം അല്ലെങ്കിൽ ലാൻഡ്മാർക്കും അയക്കുക. പറ്റുമെങ്കിൽ ജോലിയുടെ ഒരു ഫോട്ടോയും അയക്കുക.";
var DONE="Thank you. We will check with our technician and get back to you shortly.\n\nനന്ദി. ഞങ്ങൾ ടെക്നീഷ്യനുമായി സംസാരിച്ച് ഉടൻ അറിയിക്കാം.";
function doneMsg(no){return no?"Thank you. Your work details are added. Your booking number is "+no+". We will check with our technician and get back to you shortly.\n\nനന്ദി. നിങ്ങളുടെ ജോലി വിവരങ്ങൾ ചേർത്തു. ബുക്കിംഗ് നമ്പർ "+no+". ഞങ്ങൾ ടെക്നീഷ്യനുമായി സംസാരിച്ച് ഉടൻ അറിയിക്കാം.":DONE;}
var NIGHT="\n\nIt is late now, so our team will reply in the morning.\nഇപ്പോൾ രാത്രി ആയതിനാൽ രാവിലെ മറുപടി നൽകാം.";
var NUDGE="Hi, this is FixMate Kerala. Your request is not complete yet. Please reply to the last question above, or send hi to start again.\n\nനമസ്കാരം, നിങ്ങളുടെ ആവശ്യം പൂർത്തിയായിട്ടില്ല. മുകളിലെ ചോദ്യത്തിന് മറുപടി അയക്കുക, അല്ലെങ്കിൽ hi അയച്ച് വീണ്ടും തുടങ്ങാം.\n\nFixMate Kerala";
var FALLBACK={loc:"Please share your location:\n1) Ernakulam district\n2) Other district\nReply with 1 or 2.\n\nനിങ്ങളുടെ സ്ഥലം അറിയിക്കുക:\n1) എറണാകുളം ജില്ല\n2) മറ്റ് ജില്ല\n1 അല്ലെങ്കിൽ 2 എന്ന് മറുപടി നൽകുക.",jointechnician:"https://fixmatekerala.com/join\nഈ ലിങ്കിൽ രജിസ്റ്റർ ചെയ്താൽ മാത്രമേ ഞങ്ങൾക്ക് നിങ്ങൾക്ക് വർക്ക് തരാൻ പറ്റുകയുള്ളൂ. ദയവായി രജിസ്റ്റർ ചെയ്യുക."};
var LANG="Please choose your language.\nഭാഷ തിരഞ്ഞെടുക്കുക.\n\n1) English\n2) മലയാളം\n\nReply with 1 or 2 / 1 അല്ലെങ്കിൽ 2 അയക്കുക.";
var DCRATE="Home deep cleaning rate: Rs 5.5 per sq ft. Homes up to 650 sq ft are a fixed Rs 3,500 (minimum). Full house including kitchen and bathrooms. The final price is confirmed after checking the house size.\n\nവീട് ഡീപ് ക്ലീനിംഗ് നിരക്ക്: ഒരു സ്ക്വയർ ഫീറ്റിന് 5.5 രൂപ. 650 സ്ക്വയർ ഫീറ്റ് വരെയുള്ള വീടിന് 3,500 രൂപ (മിനിമം). അടുക്കളയും ബാത്ത്റൂമും ഉൾപ്പെടെ മുഴുവൻ വീട്. വീടിന്റെ വലിപ്പം നോക്കിയ ശേഷം അന്തിമ വില ഉറപ്പിക്കും.";
var RATEQ=/(rate|price|charge|cost|how much|ethra|ethrayaa|എത്ര|റേറ്റ്|നിരക്ക്|ചാർജ്)/i,DCQ=/(deep|clean|cleaning|ക്ലീൻ|ക്ലീനിംഗ്|വൃത്തിയാക്ക)/i;
var MLC=/[\u0D00-\u0D7F]/;
function tr(lang,text){if(!lang||!text)return text;var NUM=/^\s*\d{1,2}[A-Za-z]?\)/,LL=String(text).split('\n'),mlL=LL.some(function(l){return NUM.test(l)&&l.indexOf(' / ')<0&&MLC.test(l);}),enL=LL.some(function(l){return NUM.test(l)&&l.indexOf(' / ')<0&&!MLC.test(l)&&/[A-Za-z]{3,}/.test(l);}),both=mlL&&enL;var out=LL.map(function(l){var m=l.match(/^(\s*\d{1,2}[A-Za-z]?\)\s*)?(.*?)\s+\/\s+(.*)$/);if(m&&(MLC.test(m[3])||MLC.test(m[2]))){var en=MLC.test(m[2])?m[3]:m[2],ml=MLC.test(m[2])?m[2]:m[3];return (m[1]||'')+(lang==='ml'?ml:en);}if(/^\s*$/.test(l))return l;if(NUM.test(l)){if(!both)return l;return (lang==='ml')===MLC.test(l)?l:null;}if(/^https?:/.test(l.trim())||/^FixMate Kerala$/i.test(l.trim()))return l;var hasML=MLC.test(l);return (lang==='ml')===hasML?l:null;}).filter(function(l){return l!==null;}).join('\n').replace(/\n{3,}/g,'\n\n').trim();if(lang==='ml'&&!MLC.test(out))return text;if(lang==='en'&&!/[A-Za-z]{3,}/.test(out.replace(/FixMate Kerala/g,'')))return text;return out;}
var LBL={newq:'4',details:'5',booking:'6',tech:'12',techon:'13',added:'22',action:'23',cust:'20'};
function lid(name,def){try{var l=C.Label.getModelsArray().find(function(x){return String(x.name).toLowerCase()===name;});return l?String(l.id):def;}catch(e){return def;}}
LBL.added=lid('work added','22');LBL.cust=lid('customer','20');LBL.tech=lid('technician','12');LBL.action=lid('action needed','23');
var START=Date.now()/1000,KEY='fmbot_state',sending={},partners=null,relay=null,pend={};
var st={};try{st=JSON.parse(localStorage.getItem(KEY)||'{}');}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(st));}catch(e){}}
function qr(k){var q=C.QuickReply&&C.QuickReply.getModelsArray().find(function(x){return String(x.shortcut).toLowerCase()===String(k).toLowerCase();});return q?q.message:(FALLBACK[String(k).toLowerCase()]||'');}
function lab(chat,add,rem){try{var a=[];(add||[]).forEach(function(i){a.push({id:i,type:'add'});});(rem||[]).forEach(function(i){a.push({id:i,type:'remove'});});if(a.length)C.Label.addOrRemoveLabels(a,[chat]);}catch(e){}}
function log(t){console.log('[FixMate bot] '+t);var b=document.getElementById('fmbotlog');if(b)b.textContent=new Date().toLocaleTimeString()+' '+t;}
function phoneOf(chat){return String((chat.contact&&chat.contact.phoneNumber&&chat.contact.phoneNumber.user)||(chat.id.server==='c.us'?chat.id.user:'')||'').replace(/\D/g,'');}
function send(chat,text){var k=chat.id._serialized;sending[k]=(sending[k]||0)+1;return new Promise(function(r){setTimeout(function(){S.sendTextMsgToChat(chat,text).then(r,r);},2000+Math.random()*2000);});}
function csend(chat,s,text){return send(chat,tr(s&&s.lang,text));}
async function chatFor(ph){ph=String(ph).replace(/\D/g,'');if(ph.length===10)ph='91'+ph;var c=C.Chat.getModelsArray().find(function(x){return phoneOf(x)===ph;});if(c)return c;try{return await C.Chat.find(W.createWid(ph+'@c.us'));}catch(e){return null;}}
function istHour(){return new Date(Date.now()+5.5*3600e3).getUTCHours();}
/* relay tab on fixmatekerala.com saves to the dashboard and converts voice notes */
function openRelay(){try{relay=window.open('','fmrelay');var blank=false;try{blank=relay.location.href==='about:blank';}catch(e){}if(blank)relay.location='https://fixmatekerala.com/relay.html';}catch(e){relay=null;}}
window.addEventListener('message',function(e){var d=e.data||{};if((d.t==='fm-db-res'||d.t==='fm-voice-res')&&pend[d.id]){pend[d.id](d.res);delete pend[d.id];}});
function ask(msg,ms){return new Promise(function(r){if(!relay||relay.closed){openRelay();}if(!relay){r({error:'relay blocked'});return;}var id=Math.random().toString(36).slice(2);msg.id=id;pend[id]=r;var tries=0,iv=setInterval(function(){if(!pend[id]){clearInterval(iv);return;}tries++;if(tries*2000>(ms||30000)){clearInterval(iv);delete pend[id];r({error:'timeout'});return;}try{if(!relay||relay.closed)openRelay();relay.postMessage(msg,'https://fixmatekerala.com');}catch(e){}},2000);try{relay.postMessage(msg,'https://fixmatekerala.com');}catch(e){}});}
function db(op,table,o){return ask(Object.assign({t:'fm-db',op:op,table:table},o||{}));}
async function loadPartners(){var r=await db('select','partners',{select:'id,company,contact,phone,services,service_area,location,svc_priority,priority,sort_order,confirmed,rules_sent,active'});if(r&&r.data){partners=r.data;log('partners loaded '+partners.length);}}
function partnerByPhone(ph){var d=String(ph).slice(-10);return (partners||[]).find(function(p){return String(p.phone||'').replace(/\D/g,'').slice(-10)===d;});}
var OKRE=/^\s*(ok+a*y*|okey|okk+|okay+|ഓക്കേ|ഓക്കെ|ശരി|sari|shari|yes|സമ്മതം|agreed|done|👍|👌)[\s.!🙏👍]*$/i;
async function checkRulesOk(ph,t){var p=partnerByPhone(ph);if(!p||!p.rules_sent||p.confirmed||!OKRE.test(t))return;var r=await db('update','partners',{match:{id:p.id},data:{confirmed:true,updated_at:new Date().toISOString()}});if(!r.error){p.confirmed=true;log('confirmed rules: '+p.company);}}
function isPartnerPhone(ph){var d=String(ph).slice(-10);return (partners||[]).some(function(p){return String(p.phone||'').replace(/\D/g,'').slice(-10)===d;});}
var TECH=/technician|ടെക്നീഷ്യൻ|register|രജിസ്റ്റർ|\bjoin\b|\bjob\b|work (undo|undenkil|venam|tharumo|kittumo)|പണി (ഉണ്ടോ|തരുമോ|കിട്ടുമോ)|ജോലി (ഉണ്ടോ|തരുമോ|കിട്ടുമോ)|vacancy|ഒഴിവ്/i;
var TECHAD=/technician|ടെക്നീഷ്യൻ|\bjoin\b|രജിസ്റ്റർ|partner|പാർട്ണർ|ഒഴിവ്|work with us|ജോലി ചെയ്യാൻ താല്പര്യ/i;
var START_RE=/interested in your service|more info on this|need a home service|^(hi+|hai+|hello+|helo|hey|good (morning|evening|afternoon))\b/i;
function isTechChat(chat){var l=(chat.labels||[]).map(String);return l.indexOf(LBL.tech)>=0||l.indexOf(LBL.techon)>=0;}
function recentOut(chat,days){var t0=Date.now()/1000-days*86400;return chat.msgs.getModelsArray().some(function(m){return m.id.fromMe&&m.t>t0&&m.type!=='notification_template'&&m.type!=='e2e_notification'&&!/automated_greeting/.test(m.type);});}
function workName(s){var sv=SVC[s.svc]||null;var name=sv?sv[1]:'';if(s.code){var q=qr(String(s.svc||''));var m=q&&q.match(new RegExp('^\\s*'+s.code.replace(/[^0-9a-z]/gi,'')+'\\)\\s*([^/\\n]+)','im'));name=(m?m[1].trim():(name+' '+s.code));}return name||s.work||'Work not given';}
function placeOf(s){return s.place||(s.area?AREAS[s.area]:'')||(s.np?'North Paravur':'')||(s.dist?DISTS[s.dist]:'')||'';}
async function onIn(m){
 var chat=C.Chat.get(m.id.remote);if(!chat||chat.isGroup||chat.id.server==='broadcast'||chat.id.server==='newsletter')return;
 var k=chat.id._serialized,s=st[k],t=String(m.type==='chat'?(m.body||''):'').trim(),ph=phoneOf(chat);
 if(m.type==='ptt'||m.type==='audio'){if(!isTechChat(chat)&&!isPartnerPhone(ph)){voiceToTinu(chat,m);lab(chat,[LBL.action]);}}
 if(m.type==='chat'&&partners)checkRulesOk(ph,t);
 if(m.type==='chat'&&RATEQ.test(t)&&DCQ.test(t)&&!isTechChat(chat)&&!isPartnerPhone(ph)&&(!s||['human','tech'].indexOf(s.s)<0)){await send(chat,tr(s&&s.lang,DCRATE));log('deep clean rate sent '+k);if(!s){st[k]={s:'lang',ts:Date.now(),last:Date.now()};save();lab(chat,[LBL.newq,LBL.cust]);await send(chat,LANG);}return;}
 var ad=m.ctwaContext?String((m.ctwaContext.title||'')+' '+(m.ctwaContext.description||'')):'';
 if(!s){
  if(m.type!=='chat')return;
  if(isTechChat(chat)||isPartnerPhone(ph))return;
  if(TECH.test(t)||TECHAD.test(ad)){if(!recentOut(chat,7)){st[k]={s:'tech',ts:Date.now()};save();lab(chat,[LBL.tech]);await send(chat,qr('jointechnician'));log('join link sent '+k);}return;}
  if(recentOut(chat,1))return;
  if(!START_RE.test(t)&&recentOut(chat,7))return;
  st[k]={s:'lang',ts:Date.now(),last:Date.now(),ad:m.ctwaContext?String(m.ctwaContext.title||'').slice(0,80):''};save();lab(chat,[LBL.newq,LBL.cust]);await send(chat,LANG);log('language asked '+k+(st[k].ad?' (ad: '+st[k].ad+')':''));return;
 }
 if(s.s==='done'){if(!s.after){s.after=1;save();}lab(chat,[LBL.action]);return;} /* customer wrote again after booking: team to reply */
 if(['human','tech'].indexOf(s.s)>=0)return;
 s.last=Date.now();s.nudged=0;
 if(s.s==='name'&&m.type==='image'){s.photo=1;save();return;}
 if(m.type!=='chat')return;
 var n=t.replace(/^0+(\d)/,'$1');
 if(s.s==='lang'){s.lang=(n==='2'||MLC.test(t)||/mal|മലയാ/i.test(t))?'ml':'en';s.s='menu';save();await csend(chat,s,MENU);log('menu sent '+s.lang+' '+chat.id._serialized);return;}
 if(s.s==='menu'){
  if(/^\d{1,2}$/.test(n)&&+n>=1&&+n<=22&&qr(n)){s.svc=+n;s.s='sub';save();if(+n===3)await csend(chat,s,DCRATE);await csend(chat,s,qr(n));log('sub-menu '+n+' '+k);return;}
  s.work=t.slice(0,80);s.s='loc';save();await csend(chat,s,qr('loc'));log('loc '+k);return;
 }
 if(s.s==='sub'){
  if(/^\d{1,2}[a-z]$/i.test(t)&&qr(t)&&!/^\d{1,2}$/.test(t)){s.code=t.toUpperCase();save();await csend(chat,s,qr(t.toLowerCase()));log('sub-sub '+t+' '+k);return;}
  if(/^\d{1,2}\s*[a-z]$/i.test(t))s.code=t.replace(/\s/g,'').toUpperCase();else if(/^[a-z]$/i.test(t)&&s.svc)s.code=s.svc+t.toUpperCase();else s.work=t.slice(0,120);
  s.s='loc';save();await csend(chat,s,qr('loc'));log('loc '+k);return;
 }
 if(s.s==='loc'){
  if(n==='1'){s.s='ekm';save();await csend(chat,s,qr('ekm'));return;}
  if(n==='2'){s.s='dist';save();await csend(chat,s,qr('District'));return;}
  s.place=t.slice(0,60);s.s='name';save();await csend(chat,s,ASKNAME);return;
 }
 if(s.s==='ekm'){
  if(n==='2'){s.s='area';save();await csend(chat,s,qr('ekmotherarea'));return;}
  if(n==='1')s.np=1;else s.place=t.slice(0,60);
  s.s='name';save();await csend(chat,s,ASKNAME);return;
 }
 if(s.s==='area'){
  if(/^\d{1,2}$/.test(n)&&+n>=1&&+n<=15)s.area=+n;else if(n!=='16')s.place=t.slice(0,60);
  if(n==='16'&&!s.asked){s.asked=1;save();await csend(chat,s,"Please type your place name.\nസ്ഥലത്തിന്റെ പേര് ടൈപ്പ് ചെയ്യുക.");return;}
  s.s='name';save();await csend(chat,s,ASKNAME);return;
 }
 if(s.s==='dist'){
  if(/^\d{1,2}$/.test(n)&&+n>=1&&+n<=14)s.dist=+n;else s.place=t.slice(0,60);
  s.s='name';save();await csend(chat,s,ASKNAME);return;
 }
 if(s.s==='name'){s.info=t.slice(0,200);return finish(chat,s);}
}
async function finish(chat,s){
 s.s='done';save();lab(chat,[LBL.booking],[LBL.newq,LBL.details]);
 var h=istHour(),night=(h>=21||h<7),no=null;
 try{no=await saveBooking(chat,s);}catch(e){log('booking error '+e);}
 if(no)lab(chat,[LBL.added]);else lab(chat,[LBL.action]);
 await csend(chat,s,doneMsg(no)+(night?NIGHT:'')+'\n\nFixMate Kerala');
 log('done '+chat.id._serialized+(no?' '+no:''));
 if(no&&s.techPending){var tp=s.techPending;delete s.techPending;save();try{await askTechnician(tp.bid,tp.rec,SVC[s.svc],s,tp.wn,tp.pl,chat);}catch(e){log('tech error '+e);}}
}
async function saveBooking(chat,s){
 var ph=phoneOf(chat),wn=workName(s),pl=placeOf(s),sv=SVC[s.svc]||null;
 var d=new Date(Date.now()+5.5*3600e3),ymd=String(d.getUTCFullYear()).slice(2)+String(d.getUTCMonth()+1).padStart(2,'0')+String(d.getUTCDate()).padStart(2,'0');
 var title=((pl?pl.split(',')[0]+' ':'')+(wn||'enquiry')).replace(/\s+/g,' ').trim();title=title.charAt(0).toUpperCase()+title.slice(1);
 var det='Source: WhatsApp bot'+(s.ad?', ad: '+s.ad:'')+'. Service: '+(sv?sv[1]:'not chosen')+(s.code?' (code '+s.code+')':'')+'. Work: '+wn+(s.work&&s.work!==wn?' ('+s.work+')':'')+'. Place: '+(pl||'not given')+(s.dist?' district':'')+'. Customer said: '+(s.info||'-')+(s.photo?'. Photo sent.':'.');
 var rec={order_no:'WA-'+ymd+'-B'+String(Math.floor(Math.random()*900)+100),name:title,phone:ph,area:pl,pincode:'',address:pl,preferred_date:'',preferred_time:'',details:det,items:sv?[{name:sv[1],catId:sv[0],price:0}]:[],total:0,status:'Work and location got'};
 var r=await db('insert','bookings',{data:rec});
 if(!r||r.error){log('dashboard save failed: '+(r&&r.error));return null;}
 var bid=r&&r.data&&r.data[0]&&r.data[0].id;s.booking=rec.order_no;save();log('booking saved '+rec.order_no);
 if(!sv||s.dist){lab(chat,[LBL.action]);return rec.order_no;} /* outside Ernakulam or unknown work: team picks the technician */
 s.techPending={bid:bid,rec:rec,wn:wn,pl:pl};save();
 return rec.order_no;
}
function areaMatch(p,s){var sa=String(p.service_area||'')+' ; '+String(p.location||'');if(/all areas|all of ernakulam/i.test(sa))return true;var pl=s.area?AREAS[s.area]:(s.np?'Paravur':(s.place||''));if(!pl)return false;return pl.split(/,\s*/).some(function(x){x=x.trim();return x&&sa.toLowerCase().indexOf(x.toLowerCase())>=0;});}
function prio(p,svc){var m=p.svc_priority||{};var v=m[svc];if(v==null||v==='')v=p.priority;var n=parseInt(v,10);return isNaN(n)?99:n;}
async function askTechnician(bid,rec,sv,s,wn,pl,cchat){
 if(!partners)await loadPartners();if(!partners)return;
 var list=partners.filter(function(p){return p.confirmed&&p.active!==false&&(p.services||[]).indexOf(sv[0])>=0&&p.phone&&areaMatch(p,s);}).sort(function(a,b){return prio(a,sv[0])-prio(b,sv[0])||(a.sort_order||0)-(b.sort_order||0);});
 if(!list.length){log('no matching technician for '+sv[0]);if(cchat)lab(cchat,[LBL.action]);await db('update','bookings',{match:{id:bid},data:{status:'Technician not assigned',notes:'Bot: no confirmed technician found for '+sv[1]+' in '+(pl||'this area')+'.'}});return;}
 var p=list[0],nm=(p.contact&&!/^\(|ref /i.test(p.contact)?p.contact:p.company)||'';
 var msg=(nm?nm+', ':'')+'FixMate ൽ ഒരു പുതിയ ജോലി ഉണ്ട്:\n\nജോലി : '+wn+' ('+sv[2]+')\nസ്ഥലം : '+(pl||'-')+'\n\nഈ ജോലി എടുക്കാമോ? എപ്പോൾ പോകാൻ പറ്റും, ഏകദേശ റേറ്റ് എത്ര എന്നും അറിയിക്കണം. ഓക്കേ ആണെങ്കിൽ കസ്റ്റമറുടെ വിവരം അയച്ചു തരാം.\n\nFixMate Kerala';
 var c=await chatFor(p.phone);if(!c){log('could not open technician chat');return;}
 await send(c,msg);
 await db('update','bookings',{match:{id:bid},data:{partner_name:p.company,status:'Technician assigned',notes:'Bot: job sent to '+p.company+' (asked if he can take it, time and rate). Customer number not shared yet.'}});
 log('asked '+p.company+' for '+rec.order_no);
}
async function voiceToTinu(chat,m){
 try{
  var IM=R('WAWebMediaInMemoryBlobCache').InMemoryMediaBlobCache;var b=IM.get(m.mediaData&&m.mediaData.filehash);
  if(!b){try{await m.downloadMedia({downloadEvenIfExpensive:true,rmrReason:1,isUserInitiated:true});}catch(e){}await new Promise(function(r){setTimeout(r,3000);});b=IM.get(m.mediaData&&m.mediaData.filehash);}
  if(!b)return;
  var ac=new AudioContext({sampleRate:16000});var ab=await ac.decodeAudioData(await b.arrayBuffer());var sr=ab.sampleRate,ch=ab.getChannelData(0),seg=25*sr,out=[];
  for(var st0=0;st0<ch.length;st0+=seg){var r=await ask({t:'fm-voice',buf:wav(ch.subarray(st0,Math.min(ch.length,st0+seg)),sr),mime:'audio/wav'},60000);try{var j=JSON.parse(r.body);out.push(j.en||j.text||'');}catch(e){}}
  var txt=out.join(' ').trim();if(!txt)return;
  var ph=phoneOf(chat),tc=await chatFor(TINU);if(!tc)return;
  await send(tc,'Voice note from '+(chat.formattedTitle||('+'+ph))+' ('+Math.round(ab.duration)+' s):\n\n'+txt.slice(0,1500));
  log('voice note sent to Tinu');
 }catch(e){log('voice note error '+e);}
}
function wav(s,sr){var n=s.length,buf=new ArrayBuffer(44+n*2),v=new DataView(buf);function w(o,t){for(var i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i));}w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);for(var i=0;i<n;i++){var x=Math.max(-1,Math.min(1,s[i]));v.setInt16(44+i*2,x<0?x*0x8000:x*0x7fff,true);}return buf;}
function nudgeLoop(){var now=Date.now();Object.keys(st).forEach(async function(k){var s=st[k];if(['menu','sub','loc','ekm','area','dist','name'].indexOf(s.s)<0||s.nudged)return;var h=istHour();if(h>=21||h<8)return;if(now-(s.last||s.ts)<3*3600e3)return;var c=C.Chat.get(k);if(!c)return;s.nudged=1;save();await send(c,tr(s.lang,NUDGE));log('reminder sent '+k);});}
function onAdd(m){
 try{
  if(!m||!m.isNewMsg||m.t<START)return;
  if(m.id.fromMe){
   var k=m.id.remote&&m.id.remote._serialized;if(!k||!st[k])return;
   if(sending[k]>0){sending[k]--;return;}
   if(m.type==='chat'&&['done','tech'].indexOf(st[k].s)<0){st[k].s='human';save();log('team replied, bot stops for '+k);}
   return;
  }
  onIn(m);
 }catch(e){console.log('[FixMate bot] error',e);}
}
openRelay();(function lp(){loadPartners().then(function(){if(!partners)setTimeout(lp,60000);});})();setInterval(loadPartners,30*60e3);
var _nl=0;var nl=setInterval(nudgeLoop,10*60e3);
C.Msg.on('add',onAdd);
var box=document.createElement('div');box.id='fmbotbox';box.style.cssText='position:fixed;bottom:10px;left:10px;z-index:99999;background:#ff6b1a;color:#fff;font:12px sans-serif;padding:6px 10px;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,.3)';
box.innerHTML='<b>FixMate bot v3.2 ON</b> <button id="fmbotoff" style="margin-left:6px;border:0;border-radius:4px;padding:2px 6px;cursor:pointer">Stop</button> <button id="fmbottake" title="Bot takes the chat that is open now and starts with the language question" style="margin-left:4px;border:0;border-radius:4px;padding:2px 6px;cursor:pointer">Bot take this chat</button><div id="fmbotlog" style="font-size:11px;opacity:.9"></div>';
document.body.appendChild(box);
document.getElementById('fmbottake').onclick=async function(){var c=C.Chat.getActive();if(!c){alert('Open a customer chat first.');return;}var k=c.id._serialized;if(isTechChat(c)){alert('This is a technician chat.');return;}if(!confirm('Bot will take this chat and send the language question to '+(c.formattedTitle||'this customer')+'. OK?'))return;var ad='';try{var am=c.msgs.getModelsArray().find(function(m){return m.ctwaContext;});if(am)ad=String(am.ctwaContext.title||'').slice(0,80);}catch(e){}st[k]={s:'lang',ts:Date.now(),last:Date.now(),ad:ad};save();lab(c,[LBL.newq,LBL.cust]);await send(c,LANG);log('took chat '+(c.formattedTitle||k));};
document.getElementById('fmbotoff').onclick=function(){C.Msg.off('add',onAdd);clearInterval(nl);window.fmBot.on=false;box.remove();};
window.fmBot={on:true,state:st,stop:function(){document.getElementById('fmbotoff').click();},partners:function(){return partners;}};
log('waiting for new messages');
})();

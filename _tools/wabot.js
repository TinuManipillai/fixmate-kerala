/* FixMate Kerala WhatsApp Web auto-reply bot v1 (no AI). Menu -> sub-menu -> location -> thank you.
   Uses the WhatsApp Business quick replies (1..22, 15a, loc, ekm, ekmotherarea, District) for the texts. */
(function(){
if(window.fmBot&&window.fmBot.on){alert('FixMate bot is already running.');return;}
var R=window.require; if(!R){alert('Open web.whatsapp.com first and wait until chats load.');return;}
var C,S;try{C=R('WAWebCollections');S=R('WAWebSendTextMsgChatAction');}catch(e){alert('WhatsApp is still loading. Try again in a few seconds.');return;}
var MENU="Thank you for contacting FixMate Kerala! Which service do you need? Please reply with the number below.\n\nFixMate Keralaയെ ബന്ധപ്പെട്ടതിന് നന്ദി! നിങ്ങൾക്ക് ഏത് സേവനമാണ് വേണ്ടത്? താഴെ കൊടുത്തിരിക്കുന്ന നമ്പർ അയച്ചാൽ മതി.\n\n01) Electrical work / ഇലക്ട്രിക്കൽ ജോലികൾ\n02) Plumbing / പ്ലംബിംഗ് ജോലികൾ\n03) Home deep cleaning / വീട് ഡീപ് ക്ലീനിംഗ്\n04) Carpentry / മരപ്പണി\n05) Tile work / ടൈൽ പണി\n06) Painting / പെയിന്റിംഗ്\n07) Welding / വെൽഡിംഗ്\n08) Gypsum false ceiling / ജിപ്സം ഫാൾസ് സീലിംഗ്\n09) Masonry / കൽപ്പണി\n10) Water tank and well cleaning / വാട്ടർ ടാങ്കും കിണറും വൃത്തിയാക്കൽ\n11) AC, fridge, TV and washing machine repair / എസി, ഫ്രിഡ്ജ്, ടിവി, വാഷിംഗ് മെഷീൻ അറ്റകുറ്റപ്പണി\n12) Handyman services / വീട്ടിലെ ചെറിയ അറ്റകുറ്റപ്പണികൾ\n13) CCTV installation / സിസിടിവി ക്യാമറ സ്ഥാപിക്കൽ\n14) Furniture assembly / ഫർണിച്ചർ കൂട്ടിച്ചേർക്കൽ\n15) Mosquito net fitting / കൊതുകുവല സ്ഥാപിക്കൽ\n16) Sofa and carpet cleaning / സോഫയും കാർപ്പറ്റും വൃത്തിയാക്കൽ\n17) Pest control / കീടനിയന്ത്രണം\n18) Septic tank cleaning / സെപ്റ്റിക് ടാങ്ക് വൃത്തിയാക്കൽ\n19) Car washing and detailing / കാർ വാഷും ഡീറ്റെയിലിംഗും\n20) Solar panel services / സോളാർ പാനൽ സേവനങ്ങൾ\n21) Coconut tree climbing / തെങ്ങുകയറ്റം\n22) Plot clearing / പറമ്പ് വൃത്തിയാക്കൽ";
var DONE="Thank you. We will check with our technician and get back to you shortly.\n\nനന്ദി. ഞങ്ങൾ ടെക്നീഷ്യനുമായി സംസാരിച്ച് ഉടൻ അറിയിക്കാം.\n\nFixMate Kerala";
var FALLBACK={loc:"Please share your location:\n1) Ernakulam district\n2) Other district\nReply with 1 or 2.\n\nനിങ്ങളുടെ സ്ഥലം അറിയിക്കുക:\n1) എറണാകുളം ജില്ല\n2) മറ്റ് ജില്ല\n1 അല്ലെങ്കിൽ 2 എന്ന് മറുപടി നൽകുക."};
var LBL={newq:'4',details:'5',booking:'6',tech:'12',techon:'13'};
var START=Date.now()/1000, KEY='fmbot_state', sending={};
var st={};try{st=JSON.parse(localStorage.getItem(KEY)||'{}');}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(st));}catch(e){}}
function qr(k){var q=C.QuickReply&&C.QuickReply.getModelsArray().find(function(x){return String(x.shortcut).toLowerCase()===String(k).toLowerCase();});return q?q.message:(FALLBACK[k]||'');}
function lab(chat,add,rem){try{var a=[];(add||[]).forEach(function(i){a.push({id:i,type:'add'});});(rem||[]).forEach(function(i){a.push({id:i,type:'remove'});});if(a.length)C.Label.addOrRemoveLabels(a,[chat]);}catch(e){}}
function log(t){console.log('[FixMate bot] '+t);var b=document.getElementById('fmbotlog');if(b)b.textContent=new Date().toLocaleTimeString()+' '+t;}
function send(chat,text){var k=chat.id._serialized;sending[k]=(sending[k]||0)+1;return new Promise(function(r){setTimeout(function(){S.sendTextMsgToChat(chat,text).then(r,r);},2000+Math.random()*2000);});}
var TECH=/technician|ടെക്നീഷ്യൻ|register|രജിസ്റ്റർ|join|\bjob\b|work (undo|undenkil|venam|tharumo)|പണി (ഉണ്ടോ|തരുമോ)|ജോലി (ഉണ്ടോ|തരുമോ)|vacancy|ഒഴിവ്/i;
var START_RE=/interested in your service|more info on this|need a home service|^(hi+|hai+|hello+|helo|hey|good (morning|evening|afternoon))\b/i;
function isTechChat(chat){var l=(chat.labels||[]).map(String);return l.indexOf(LBL.tech)>=0||l.indexOf(LBL.techon)>=0;}
function recentOut(chat,days){var t0=Date.now()/1000-days*86400;return chat.msgs.getModelsArray().some(function(m){return m.id.fromMe&&m.t>t0&&m.type!=='notification_template'&&m.type!=='e2e_notification'&&!/automated_greeting/.test(m.type);});}
async function onIn(m){
 var chat=C.Chat.get(m.id.remote);if(!chat||chat.isGroup||chat.id.server==='broadcast'||chat.id.server==='newsletter')return;
 var k=chat.id._serialized,s=st[k],t=String(m.type==='chat'?(m.body||''):'').trim();
 if(!s){
  if(m.type!=='chat')return;
  if(isTechChat(chat)||TECH.test(t)){log('skipped technician '+k);return;}
  if(recentOut(chat,1))return; /* team talked to them in the last day, leave it */
  if(!START_RE.test(t)&&recentOut(chat,7))return; /* ongoing chat, leave it to the team */
  st[k]={s:'menu',ts:Date.now()};save();lab(chat,[LBL.newq]);await send(chat,MENU);log('menu sent '+k);return;
 }
 if(s.s==='done'||s.s==='human')return;
 if(m.type!=='chat')return; /* photos and voice notes: leave for the team */
 var n=t.replace(/^0+(\d)/,'$1');
 if(s.s==='menu'){
  if(/^\d{1,2}$/.test(n)&&+n>=1&&+n<=22&&qr(n)){s.s='sub';save();await send(chat,qr(n));log('sub-menu '+n+' '+k);return;}
  s.s='loc';save();await send(chat,qr('loc'));log('loc '+k);return;
 }
 if(s.s==='sub'){
  if(/^\d{1,2}[a-z]$/i.test(t)&&qr(t)){await send(chat,qr(t.toLowerCase()));log('sub-sub '+t+' '+k);return;}
  s.s='loc';s.work=t.slice(0,60);save();await send(chat,qr('loc'));log('loc '+k);return;
 }
 if(s.s==='loc'){
  if(n==='1'){s.s='ekm';save();await send(chat,qr('ekm'));return;}
  if(n==='2'){s.s='dist';save();await send(chat,qr('District'));return;}
  return finish(chat,s);
 }
 if(s.s==='ekm'){
  if(n==='2'){s.s='area';save();await send(chat,qr('ekmotherarea'));return;}
  return finish(chat,s);
 }
 if(s.s==='area'||s.s==='dist'){
  if(s.s==='area'&&n==='16'&&!s.asked){s.asked=1;save();await send(chat,"Please type your place name.\nസ്ഥലത്തിന്റെ പേര് ടൈപ്പ് ചെയ്യുക.");return;}
  return finish(chat,s);
 }
}
async function finish(chat,s){s.s='done';save();lab(chat,[LBL.booking],[LBL.newq,LBL.details]);await send(chat,DONE);log('done '+chat.id._serialized);}
function onAdd(m){
 try{
  if(!m||!m.isNewMsg||m.t<START)return;
  if(m.id.fromMe){
   var k=m.id.remote&&m.id.remote._serialized;if(!k||!st[k])return;
   if(sending[k]>0){sending[k]--;return;}
   if(m.type==='chat'&&st[k].s!=='done'){st[k].s='human';save();log('team replied, bot stops for '+k);}
   return;
  }
  onIn(m);
 }catch(e){console.log('[FixMate bot] error',e);}
}
C.Msg.on('add',onAdd);
var box=document.createElement('div');box.id='fmbotbox';box.style.cssText='position:fixed;bottom:10px;left:10px;z-index:99999;background:#ff6b1a;color:#fff;font:12px sans-serif;padding:6px 10px;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,.3)';
box.innerHTML='<b>FixMate bot ON</b> <button id="fmbotoff" style="margin-left:6px;border:0;border-radius:4px;padding:2px 6px;cursor:pointer">Stop</button><div id="fmbotlog" style="font-size:11px;opacity:.9"></div>';
document.body.appendChild(box);
document.getElementById('fmbotoff').onclick=function(){C.Msg.off('add',onAdd);window.fmBot.on=false;box.remove();};
window.fmBot={on:true,state:st,stop:function(){document.getElementById('fmbotoff').click();}};
log('waiting for new messages');
})();

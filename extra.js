// What the client ate today, the barcode scanner, the chat with the coach and the password pages.
import*as api from'./api.js';
import{CFG}from'./config.js';
import{MORE}from'./vit.js';
import{FOOD}from'./data.js';
import{targets,meals,food}from'./plan.js';
export function extra(c){
const{t,x,esc,ltr,num,day,top,draw,save,fail,qty,app}=c,S=()=>c.S(),r1=n=>Math.round(n*10)/10;
const macro=(f,g)=>({P:r1(f.P*g/100),C:r1(f.C*g/100),F:r1(f.F*g/100),k:Math.round(f.k*g/100)}),of=id=>{const[,P,C,F]=food(id);return{n:id,P,C,F,k:P*4+C*4+F*9}};
const name=n=>food(n)?x(food(n)[0]):esc(n),list=(d=day())=>S().eat?.[d]||[],total=l=>l.reduce((a,i)=>({P:a.P+i.P,C:a.C+i.C,F:a.F+i.F,k:a.k+i.k}),{P:0,C:0,F:0,k:0});
// one item: n food id or product name, g grams, P C F grams, k kcal, m meal of the plan
const put=l=>{const s=S(),e=s.eat??={};e[day()]=l.slice(0,60);for(const d of Object.keys(e).sort().slice(0,-35))delete e[d];save()};
let ad=null,q='',msg='';
const plan=()=>meals(targets(c.P()),S().p.sw);
const eatCard=()=>{const s=total(list()),g=plan();return`<div class="cook eatc"><div class="row"><h2>${t('etT')}</h2><b>${ltr(Math.round(s.k)+' / '+g.kcal)}</b></div><div class="prog" style="margin:10px 0 14px"><i style="width:${Math.min(100,s.k/g.kcal*100)}%"></i></div><div class="two"><button class="btn" data-a="page" data-v="eaten">${t('etO')}</button><button class="btn alt" data-a="scan">${t('scT')}</button></div></div>`};
const ate=i=>list().some(q=>q.m===i),ateB=i=>`<button class="ate" data-a="ate" data-v="${i}" aria-pressed="${ate(i)}">${ate(i)?'✓ '+t('etY'):t('etA')}</button>`;
const pages={
eaten(){const l=list(),s=total(l),g=plan(),left=Math.round(g.kcal-s.k),b=(k,a,z)=>`<div class="vt"><div class="row"><b>${t(k)}</b><b>${ltr(Math.round(a)+' / '+z+' g')}</b></div><div class="prog"><i style="width:${Math.min(100,a/Math.max(1,z)*100)}%"></i></div></div>`;
  return top()+`<div class="kcal"><div><small>${t(left>=0?'etL':'etM')}</small><div class="k">${ltr(Math.abs(left))}</div><small>${t('kcal')}, ${ltr(Math.round(s.k)+' / '+g.kcal)}</small></div></div><div class="pad"><div>${b('pro',s.P,g.P)+b('carb',s.C,g.C)+b('fat',s.F,g.F)}</div>
  <div class="grid" style="gap:10px"><button class="btn" data-a="scan">${t('scT')}</button><button class="btn alt" data-a="page" data-v="pick">${t('etF')}</button></div><p class="err" id="err" role="alert"></p>
  <div><h2>${t('etT')}</h2>${l.length?`<div class="eats">${l.map((i,n)=>`<div><span><b>${name(i.n)}</b><small>${food(i.n)?qty(i.n,i.g):ltr(i.g+' g')}, ${ltr(i.k+' kcal')}</small></span><button data-a="eatdel" data-v="${n}" aria-label="${t('etD')}: ${name(i.n)}">×</button></div>`).join('')}</div>`:`<p style="margin-top:6px">${t('etZ')}</p>`}</div><button class="btn alt" data-a="page" data-v="food">${t('back')}</button></div>`},
pick:()=>top()+`<div class="pad"><h1>${t('etF')}</h1><input id="fq" type="search" autocomplete="off" placeholder="${t('etS')}" aria-label="${t('etS')}" value="${esc(q)}"><div id="fl">${foods()}</div><button class="btn alt" data-a="byhand">${t('etH')}</button><button class="btn alt" data-a="page" data-v="eaten">${t('back')}</button></div>`,
addf(){const a=ad||={n:'',P:'',C:'',F:'',g:100,hand:1},f=(k,n)=>`<div><label for="ad-${k}">${t(n)}</label><input id="ad-${k}" data-ad="${k}" inputmode="decimal" autocomplete="off" value="${esc(a[k])}"></div>`;
  return top()+`<div class="pad"><h1 style="overflow-wrap:anywhere">${a.hand?t('etH'):name(a.n)}</h1>${msg?`<p><b>${t(msg)}</b></p>`:''}${a.hand?`<div><label for="ad-n">${t('etN')}</label><input id="ad-n" data-ad="n" maxlength="60" autocomplete="off" value="${esc(a.n)}"></div><div><p style="margin-bottom:8px">${t('et1')}</p><div class="three">${f('P','pro')+f('C','carb')+f('F','fat')}</div></div>`:`<p>${t('et1')} ${ltr(`${Math.round(a.k)} kcal`)}, ${ltr(a.P+' g')} ${t('pro')}, ${ltr(a.C+' g')} ${t('carb')}, ${ltr(a.F+' g')} ${t('fat')}</p>`}
  <div><label for="ad-g">${a.n==='egg'?t('etE'):t('etG')}</label><input id="ad-g" data-ad="g" inputmode="decimal" autocomplete="off" value="${esc(a.g)}"></div><p id="ads" aria-live="polite">${sum()}</p><p class="err" id="err" role="alert"></p><button class="btn" data-a="addok">${t('etP')}</button><button class="btn alt" data-a="page" data-v="eaten">${t('back')}</button>${a.code?`<small>${t('scS')}</small>`:''}</div>`},
scan:()=>top()+`<div class="pad"><h1>${t('scT')}</h1><p id="sct">${t('scB')}</p><div class="cam"><video id="cam" playsinline muted></video><i></i></div><p class="err" id="err" role="alert"></p><form id="bf" class="cdr" novalidate><input id="bc" inputmode="numeric" autocomplete="off" maxlength="14" dir="ltr" placeholder="${t('scN')}" aria-label="${t('scN')}"><button class="btn">${t('scG')}</button></form><button class="btn alt" data-a="byhand">${t('etH')}</button><button class="btn alt" data-a="page" data-v="eaten">${t('back')}</button><small>${t('scS')}</small></div>`,
chat(){const s=S(),co=s.coach&&ch.id&&ch.id!==api.uid(),l=ch.l;if(!co&&s.p.age<18)return top()+`<div class="pad"><h1>${t('chT')}</h1><p>${t('ch18')}</p><button class="btn alt" data-a="page" data-v="me">${t('back')}</button></div>`;
  return top()+`<div class="pad chat"><div><h1 style="overflow-wrap:anywhere">${co?esc(ch.name||'?'):t('chT')}</h1><p class="mute" style="margin-top:6px">${t(co?'chC':'chB')}</p></div><div id="chl" role="log">${bubbles()}</div><form id="cf" novalidate><label for="cm" class="sr">${t('chW')}</label><textarea id="cm" rows="2" maxlength="1000" placeholder="${t('chW')}">${esc(ch.d)}</textarea><p class="err" id="err" role="alert"></p><button class="btn" id="cb">${t('chS')}</button></form><button class="btn alt" data-a="page" data-v="${co?'coach':'me'}">${t('back')}</button></div>`},
ask(){const l=S().bot||[],w=bo.on,q=!w&&l.at(-1)?.me===false;return top()+`<div class="pad chat"><div><h1>${t('boT')}</h1><p class="mute" style="margin-top:6px">${t('boB')}</p></div><div id="bol" role="log">${talk()}</div><p class="err" id="err" role="alert"></p>${l.length||w?'':`<div class="grid" style="gap:8px">${t('boZ').split('|').map((z,i)=>`<button class="btn alt" data-a="boq" data-v="${i}">${z}</button>`).join('')}</div>`}<form id="of" novalidate><label for="om" class="sr">${t('boW')}</label><textarea id="om" rows="2" maxlength="600" placeholder="${t('boW')}">${esc(bo.d)}</textarea><button class="btn" ${w?'disabled':''}>${t('chS')}</button></form>${bo.left!=null?`<small>${t('boL')} ${ltr(bo.left)}</small>`:''}${q&&!S().coach?`<button class="btn alt" data-a="boc">${t('boC')}</button>`:''}${q?`<button class="btn alt" data-a="feedback">${t('boR')}</button><button class="btn alt" data-a="box">${t('boX')}</button>`:''}<button class="btn alt" data-a="page" data-v="today">${t('back')}</button><small>${t('boP')}</small></div>`},
forgot:()=>top()+`<form class="pad" id="ff" novalidate><h1>${t('pwF')}</h1><p>${t('pwFb')}</p><div><label for="fm">${t('mail')}</label><input id="fm" type="email" autocomplete="email" dir="ltr"></div><p class="err" id="err" role="alert"></p><button class="btn">${t('pwS')}</button><button type="button" class="btn alt" data-a="authm" data-v="in">${t('back')}</button><a class="btn alt" href="${c.IG}" target="_blank" rel="noopener">${t('pwI')}</a></form>`,
newpw:()=>top()+`<form class="pad" id="nf" novalidate><h1>${t('pwN')}</h1>${api.recovering()?'':`<div><label for="op">${t('pwC')}</label><input id="op" type="password" autocomplete="current-password" dir="ltr"></div>`}<div><label for="np">${t('pwN')}</label><input id="np" type="password" autocomplete="new-password" dir="ltr"><small>${t('pwH')}</small></div><p class="err" id="err" role="alert"></p><button class="btn">${t('save')}</button>${api.recovering()?'':`<button type="button" class="btn alt" data-a="page" data-v="me">${t('back')}</button>`}</form>`,
};
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0652]/g,'').replace(/[أإآ]/g,'ا');
function foods(){const k=norm(q.trim()),l=[...Object.keys(FOOD),...Object.keys(MORE)].filter(f=>!k||food(f)[0].some(n=>norm(n).includes(k))).sort((a,b)=>x(food(a)[0]).localeCompare(x(food(b)[0]),S().lang));return l.length?`<div class="eats">${l.map(f=>`<button data-a="addfood" data-v="${f}"><b>${x(food(f)[0])}</b><small>${ltr(Math.round(of(f).k)+' kcal')}</small></button>`).join('')}</div>`:`<p class="mute">${t('nofind')}</p>`}
const grams=()=>{const g=num(ad.g);return ad.n==='egg'?g*50:g},vals=()=>({P:num(ad.P)||0,C:num(ad.C)||0,F:num(ad.F)||0});
const per=()=>{const v=vals();return{...v,k:ad.hand?v.P*4+v.C*4+v.F*9:ad.k}};
function sum(){const g=grams();if(!(g>0&&g<=3000))return'';const m=macro(per(),g);return`<b>${ltr(m.k+' kcal')}</b>, ${ltr(m.P+' g')} ${t('pro')}, ${ltr(m.C+' g')} ${t('carb')}, ${ltr(m.F+' g')} ${t('fat')}`}
// scanner: the phone's own reader where there is one, otherwise a small library
let stream,tick,run=0;
const stop=()=>{run++;clearTimeout(tick);stream?.getTracks().forEach(q=>q.stop());stream=null};
const lib=()=>window.ZXing?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='vendor/zxing.min.js';s.onload=ok;s.onerror=no;document.head.append(s)});
async function reader(){const F=['ean_13','ean_8','upc_a','upc_e'];try{if('BarcodeDetector'in window&&(await BarcodeDetector.getSupportedFormats()).includes('ean_13')){const d=new BarcodeDetector({formats:F});return async v=>(await d.detect(v))[0]?.rawValue}}catch{}
  await lib();const Z=window.ZXing,m=new Z.MultiFormatReader(),B=Z.BarcodeFormat,cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});m.setHints(new Map([[Z.DecodeHintType.POSSIBLE_FORMATS,[B.EAN_13,B.EAN_8,B.UPC_A,B.UPC_E]],[Z.DecodeHintType.TRY_HARDER,true]]));
  return async v=>{const z=Math.min(1,900/v.videoWidth);cv.width=v.videoWidth*z;cv.height=v.videoHeight*z;g.drawImage(v,0,0,cv.width,cv.height);try{return m.decodeWithState(new Z.BinaryBitmap(new Z.HybridBinarizer(new Z.HTMLCanvasElementLuminanceSource(cv)))).getText()}catch{return}}}
async function start(){stop();const me=run;try{const s=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:'environment',width:{ideal:1280},height:{ideal:720}}});if(me!==run||S().page!=='scan'){s.getTracks().forEach(q=>q.stop());return}stream=s;const v=document.getElementById('cam');v.srcObject=s;await v.play();const read=await reader();
  const loop=async()=>{if(me!==run)return;let k;try{if(v.videoWidth)k=await read(v)}catch{}if(me!==run)return;if(k&&good(k)){navigator.vibrate?.(60);look(k);return}tick=setTimeout(loop,180)};loop()}catch{if(me===run){document.querySelector('.cam')?.remove();fail('scX')}}}
// the last digit of a barcode checks the others
const good=k=>{if(!/^(\d{8}|\d{12,14})$/.test(k))return false;const d=[...k].map(Number),c=d.pop();return(10-d.reverse().reduce((a,n,i)=>a+n*(i%2?1:3),0)%10)%10===c};
let asking=0;
async function look(k){if(asking)return;asking=1;stop();const s=S(),sct=document.getElementById('sct');if(sct)sct.textContent=t('wait');msg='';
  try{let f=s.bar?.[k];if(!f){const r=await fetch(`https://world.openfoodfacts.org/api/v2/product/${k}?fields=product_name,product_name_fr,product_name_ar,brands,nutriments`,{signal:AbortSignal.timeout(12000)}),j=r.status===404?null:await r.json();if(r.status>=500||r.status===429)throw 0;
      const p=j?.status===1||j?.product?j.product:null,n=p?.nutriments||{},v=['proteins','carbohydrates','fat'].map(z=>parseFloat(n[z+'_100g']));const nm=p&&([p['product_name_'+s.lang],p.product_name,p.product_name_fr,p.product_name_ar].find(z=>z?.trim())||p.brands||''),ok=v.every(z=>z>=0&&z<=100)&&v[0]+v[1]+v[2]<=105;
      if(ok&&nm){const e=parseFloat(n['energy-kcal_100g']);f={n:nm.trim().slice(0,60),P:r1(v[0]),C:r1(v[1]),F:r1(v[2]),k:e>=0&&e<=950?Math.round(e):Math.round(v[0]*4+v[1]*4+v[2]*9)}}else{ad={n:(nm||'').trim().slice(0,60),P:'',C:'',F:'',g:100,hand:1,code:k};msg=nm?'scM':'scF'}}
    if(f)ad={...f,g:100,code:k};if(S().page==='scan'){S().page='addf';draw()}}
  catch{if(S().page==='scan'){draw();fail('scE')}}finally{asking=0}}
// chat
const ch={id:null,name:'',l:null,d:''};let poll;
const bubbles=()=>!ch.l?`<p>${t('wait')}</p>`:!ch.l.length?`<p>${t('chZ')}</p>`:ch.l.map(m=>{const mine=m.from_coach===(S().coach&&ch.id!==api.uid()),d=new Date(m.created_at);return`<div class="bub ${mine?'mine':''}"><p class="msgt">${esc(m.body)}</p><small>${c.nice(day(d))}, ${ltr(String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'))}${mine&&m.seen_at?' ✓✓':''}</small></div>`}).join('');
async function loadChat(first){clearTimeout(poll);const id=ch.id;if(S().page!=='chat'||!id||(S().p.age<18&&id===api.uid()))return;
  try{const l=(await api.get(`messages?select=id,from_coach,body,created_at,seen_at&user_id=eq.${id}&order=id.desc&limit=100`)).reverse();if(ch.id!==id||S().page!=='chat')return;const was=ch.l?.at(-1)?.id,co=S().coach&&id!==api.uid();ch.l=l;const e=document.getElementById('chl');if(e){e.innerHTML=bubbles();if(first||was!==l.at(-1)?.id)e.scrollTop=e.scrollHeight}
    if(l.some(m=>!m.seen_at&&m.from_coach!==co)&&document.visibilityState==='visible'){await api.rpc('seen_messages',{client:id});if(co)delete ch.un?.[id];else S().un=0}}catch{if(first)fail('eNet')}
  if(S().page==='chat')poll=setTimeout(loadChat,document.visibilityState==='visible'?7000:60000)}
// the robot: the conversation stays on this phone
const bo={on:0,d:'',left:null};
const talk=()=>(S().bot||[]).map(m=>`<div class="bub ${m.me?'mine':''}"><p class="msgt" dir="auto">${esc(m.b)}</p></div>`).join('')+(bo.on?`<div class="bub"><p>${t('boI')}</p></div>`:'');
const botOn=()=>!!CFG?.bot||S().coach,botB=()=>botOn()&&api.uid()&&S().p.age>=18?`<button class="btn alt" data-a="ask">${t('boT')}</button>`:'';
const low=()=>{const e=document.getElementById('bol');if(e)e.scrollTop=e.scrollHeight};
async function asks(m){if(bo.on)return;const me=api.uid(),s=S(),l=s.bot=[...(s.bot||[]),{me:true,b:m.slice(0,600)}].slice(-20);bo.on=1;bo.d='';save();draw(true);low();let k='boE';
  try{const r=await api.ask({info:c.info(),msgs:l.slice(-9)});if(api.uid()!==me)return;if(r?.left!=null)bo.left=r.left;if(r?.text){S().bot=[...l,{me:false,b:r.text.slice(0,4000)}].slice(-20);k='none0'}else k={off:'boO',day:'boD',no:'boN',adult:'boA',closed:'boA'}[r?.error]||'boE'}catch(z){k=z.status?'boE':'eNet'}finally{bo.on=0}
  if(api.uid()!==me)return;if(k!=='none0'){S().bot=l.slice(0,-1);bo.d=m}save();if(S().page==='ask'){draw(true);low();fail(k)}}
const unread=async()=>{const s=S();try{if(s.coach){const u={};for(const m of await api.get('messages?select=user_id&from_coach=is.false&seen_at=is.null&limit=500'))u[m.user_id]=(u[m.user_id]||0)+1;ch.un=u}s.un=(await api.get('messages?select=id&from_coach=is.true&seen_at=is.null&limit=50&user_id=eq.'+api.uid())).length}catch{}};
const act={
scan(){S().page='scan';msg='';draw();start()},
ate(v){const i=+v,l=list();if(ate(i))put(l.filter(z=>z.m!==i));else put([...l,...plan().list[i].map(([f,g])=>({n:f,g,...macro(of(f),g),m:i}))]);draw(true)},
eatdel(v){const l=[...list()];l.splice(+v,1);put(l);draw(true)},
addfood(v){ad={...of(v),g:v==='egg'?2:MORE[v]?.[5]||100};msg='';S().page='addf';draw()},
byhand(){ad=null;msg='';S().page='addf';draw()},
addok(){const g=grams(),v=vals(),p=per();if(ad.hand&&!String(ad.n).trim()){fail('etNx');return}if(ad.hand&&(['P','C','F'].some(k=>!(num(ad[k])>=0&&num(ad[k])<=100))||v.P+v.C+v.F>105)){fail('etVx');return}if(!(g>0&&g<=3000)){fail('etGx');return}
  const n=String(ad.n).trim().slice(0,60);if(ad.code&&ad.hand){const b=S().bar??={};b[ad.code]={n,...v,k:Math.round(p.k)};const K=Object.keys(b);if(K.length>200)delete b[K[0]]}put([...list(),{n,g:Math.round(g),...macro(p,g)}]);ad=null;S().page='eaten';draw()},
chat(v){ch.id=v||api.uid();ch.l=null;ch.d='';ch.name=v?c.client(v)?.name:'';S().page='chat';draw();loadChat(true)},
ask(){S().page='ask';draw();low()},boq(v){asks(t('boZ').split('|')[+v])},box(){S().bot=[];draw()},boc(){const q=(S().bot||[]).filter(m=>m.me).at(-1)?.b||'';act.chat();ch.d=q;draw()},
forgot(){S().page='forgot';draw()},newpw(){S().page='newpw';draw()},
};
app.addEventListener('input',e=>{const i=e.target;if(i.dataset.ad&&ad){ad[i.dataset.ad]=i.value;document.getElementById('ads').innerHTML=sum()}if(i.id==='fq'){q=i.value;document.getElementById('fl').innerHTML=foods()}if(i.id==='cm')ch.d=i.value;if(i.id==='om')bo.d=i.value});
// returns true when the form is one of these pages
const submit=async id=>{const V=k=>document.getElementById(k)?.value||'',b=document.querySelector(`#${id} .btn:not(.alt)`);
  if(id==='bf'){const k=V('bc').replace(/[٠-٩]/g,z=>z.charCodeAt()-1632).replace(/\D/g,'');if(!good(k)){fail('scW');return true}look(k);return true}
  if(id==='cf'){const m=V('cm').trim(),co=S().coach&&ch.id!==api.uid();if(!m)return true;b.disabled=true;try{await api.add('messages',{user_id:ch.id,from_coach:co,body:m});ch.d='';const e=document.getElementById('cm');if(e)e.value='';fail('none0');await loadChat(true)}catch(z){fail(z.status>=400&&z.status<500?'chX':'eNet')}b.disabled=false;return true}
  if(id==='of'){const m=V('om').trim();if(m)asks(m);return true}
  if(id==='ff'){const m=V('fm').trim();if(!/^\S+@\S+\.\S+$/.test(m)){fail('pwM');return true}b.disabled=true;try{await api.recover(m);fail('pwY')}catch(z){b.disabled=false;fail(!z.status?'eNet':z.status===429?'pwR':'pwE')}return true}
  if(id==='nf'){const n=V('np');if(n.length<8){fail('pwH');return true}b.disabled=true;try{if(!api.recovering()&&!await api.check(V('op'))){b.disabled=false;fail('pwO');return true}await api.setPw(n).catch(z=>{if(!api.recovering()||z.code!=='same_password')throw z});const was=api.recovering();api.recovered();if(was)await c.enter();else{S().page='me';draw()}fail('pwD')}catch(z){b.disabled=false;fail(!z.status?'eNet':z.code==='same_password'?'pwZ':z.code==='weak_password'?'pwH':'pwE')}return true}
  return false};
document.addEventListener('visibilitychange',()=>{const p=S().page;if(document.visibilityState==='hidden')stop();else if(p==='scan'&&!asking)start();else if(p==='chat')loadChat()});
return{pages,act,submit,botB,reset(){bo.left=null;bo.d=''},eatCard,ateB,unread,un:id=>ch.un?.[id]||0,leave(){if(S().page!=='scan')stop();if(S().page!=='chat')clearTimeout(poll)},resume(){const p=S().page;if(p==='scan'||p==='addf')S().page='eaten';if(p==='chat')S().page='me';if(p==='forgot'&&api.uid())S().page=S().done?'today':'quiz'},back(){if(S().page==='scan')start();if(S().page==='chat'){if(ch.id)loadChat(true);else{S().page='me';draw()}}}}}

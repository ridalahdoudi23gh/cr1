import*as api from'./api.js';
import{EX}from'./data.js';
// The phone works offline; whatever differs from the last saved copy is sent when there is a connection.
const K='cr1.sent';const read=()=>{try{return JSON.parse(localStorage[K]||'{}')}catch{return{}}},write=v=>{try{localStorage[K]=JSON.stringify(v)}catch{}};
const shape=S=>{const{name,...answers}=S.p,me=api.uid(),m={},l={},e={};for(const d in S.eat||{})e[d]={user_id:me,day:d,items:S.eat[d]};for(const d of new Set([...Object.keys(S.wt),...Object.keys(S.waist)]))m[d]={user_id:me,day:d,kg:S.wt[d]??null,waist:S.waist[d]??null};
  for(const ex in S.log)for(const q of S.log[ex])l[ex+'|'+q.d]={user_id:me,exercise:ex,day:q.d,sets:q.s};
  for(const k in S.dn||{})for(const d in S.dn[k])l[k+'|'+d]={user_id:me,exercise:k,day:d,sets:[[S.dn[k][d],1]]};
  return{p:S.done?{name:String(name).slice(0,60),lang:S.lang,month:S.month,swaps:S.swap,answers}:null,m,l,e}};
const diff=(a,b={})=>Object.keys(a).filter(k=>JSON.stringify(a[k])!==b[k]);
let busy,again;
export async function push(S){if(busy){again=true;return busy}busy=(async()=>{do{again=false;const n=shape(S),o=read(),p=n.p&&JSON.stringify(n.p);
  if(p&&p!==o.p){await api.patch('profiles?user_id=eq.'+api.uid(),n.p);write({...read(),p})}
  for(const[k,t,c]of[['m','measures','user_id,day'],['l','set_logs','user_id,exercise,day'],['e','eaten','user_id,day']]){const d=diff(n[k],o[k]);if(d.length){await api.upsert(t+'?on_conflict='+c,d.map(i=>n[k][i]));const w=read();w[k]={...w[k]};for(const i of d)w[k][i]=JSON.stringify(n[k][i]);write(w)}}
  }while(again)})();try{await busy}finally{busy=null}}
export async function access(S){const[a]=await api.get('access?select=until,paid,held&user_id=eq.'+api.uid());if(a)Object.assign(S,{until:a.until,paid:a.paid,held:a.held})}
export async function pull(S){const me='user_id=eq.'+api.uid();const[[p],m,l,c,,[v],pl,ea]=await Promise.all([api.get('profiles?select=name,lang,answers,swaps,month&'+me),api.get('measures?select=day,kg,waist&order=day&limit=1000&'+me),api.get('set_logs?select=exercise,day,sets&order=day.desc&limit=1000&'+me),api.rpc('am_i_coach'),access(S),api.get('reviews?select=focus,posture,note,seen,extra&'+me),api.rpc('my_plan').catch(()=>S.pl),api.get('eaten?select=day,items&order=day.desc&limit=35&'+me).catch(()=>null)]);S.rev=v||null;S.pl=pl||null;
  S.coach=c===true;if(p&&Object.keys(p.answers).length){S.done=true;S.lang=p.lang;S.month=p.month;S.swap=Object.fromEntries(Object.entries(p.swaps).filter(([a,b])=>EX[a]&&EX[b]));S.p={...S.p,...p.answers,name:p.name}}
  if(ea)S.eat=Object.fromEntries(ea.map(q=>[q.day,q.items.filter(i=>typeof i?.n==='string')]));S.wt={};S.waist={};S.log={};S.dn={};for(const q of m){if(q.kg!=null)S.wt[q.day]=+q.kg;if(q.waist!=null)S.waist[q.day]=+q.waist}
  for(const q of l.reverse())if(['cardio','stretch'].includes(q.exercise))(S.dn[q.exercise]??={})[q.day]=+q.sets[0]?.[0]||0;else if(EX[q.exercise])(S.log[q.exercise]??=[]).push({d:q.day,s:q.sets.map(z=>[+z?.[0]||0,+z?.[1]||0])});
  const n=shape(S);write({p:n.p&&JSON.stringify(n.p),m:Object.fromEntries(Object.entries(n.m).map(([k,v])=>[k,JSON.stringify(v)])),l:Object.fromEntries(Object.entries(n.l).map(([k,v])=>[k,JSON.stringify(v)])),e:ea?Object.fromEntries(Object.entries(n.e).map(([k,v])=>[k,JSON.stringify(v)])):{}})}
export const codes=()=>api.get('codes?select=code,label,plan,used_by&order=created_at.desc&limit=500');
export const clear=()=>{try{localStorage.removeItem(K)}catch{}};
export async function clients(from){const[p,a,m,v,f,e]=await Promise.all([api.get('profiles?select=user_id,name,answers,created_at&order=created_at.desc&limit=500'),api.get('access?select=user_id,until,paid,held&limit=500'),api.get('measures?select=user_id,day,kg&kg=not.is.null&order=day.desc&limit=1000'),api.get('reviews?select=user_id,focus,posture,note,seen,extra&limit=500'),api.rpc('photo_days'),api.get('set_logs?select=user_id,exercise,day,sets&exercise=in.(cardio,stretch)&limit=1000&day=gte.'+from)]);
  return p.map(c=>{const w=m.filter(q=>q.user_id===c.user_id);return{id:c.user_id,name:c.name,p:c.answers,...(a.find(q=>q.user_id===c.user_id)||{}),last:w[0]&&+w[0].kg,first:w.at(-1)&&+w.at(-1).kg,day:w[0]?.day,did:k=>e.filter(q=>q.user_id===c.user_id&&q.exercise===k&&q.day>=from&&+q.sets[0]?.[0]>0).length,self:c.user_id===api.uid(),rev:v.find(q=>q.user_id===c.user_id),shot:f.find(q=>q.client===c.user_id)?.last}})}
export const review=(id,v)=>api.upsert('reviews?on_conflict=user_id',{user_id:id,...v,updated_at:new Date().toISOString()});

import{CFG}from'./config.js';
// Small Supabase client: sign-in, tables and functions over fetch.
export const on=!!CFG;
const K='cr1.auth';let s=null;try{s=JSON.parse(localStorage[K]||'null')}catch{}
const keep=v=>{s=v;try{v?localStorage[K]=JSON.stringify(v):localStorage.removeItem(K)}catch{}};
const call=async(path,{method='GET',body,token,headers={}}={})=>{const r=await fetch(CFG.url+path,{method,headers:{apikey:CFG.key,...(token?{Authorization:'Bearer '+token}:{}),...(body?{'Content-Type':'application/json'}:{}),...headers},body:body&&JSON.stringify(body)});
  const t=await r.text();let j=null;try{j=t?JSON.parse(t):null}catch{}if(!r.ok)throw Object.assign(new Error(j?.msg||j?.message||j?.error_description||'http '+r.status),{status:r.status,code:j?.error_code||j?.code});return j};
const store=j=>{if(!j?.access_token)return false;keep({t:j.access_token,r:j.refresh_token,e:Date.now()+(j.expires_in-60)*1e3,id:j.user.id});return true};
export const uid=()=>s?.id;
// forgotten password: the link in the email opens the app with a short session, only used to choose a new password
const WEB='https://ridalahdoudi23gh.github.io/cr1/';
export const recover=email=>call('/auth/v1/recover?redirect_to='+encodeURIComponent(location.protocol==='https:'&&location.hostname!=='localhost'?location.origin+location.pathname:WEB),{method:'POST',body:{email}});
export const recovering=()=>!!s?.rec,recovered=()=>{if(s){const{rec,...v}=s;keep(v)}};
export const link=async()=>{const h=new URLSearchParams(location.hash.slice(1));if(!h.has('access_token')&&!h.has('error_code'))return null;history.replaceState(null,'',location.pathname+location.search);if(h.get('type')!=='recovery'||!h.get('refresh_token'))return'bad';
  try{const t=h.get('access_token'),u=await call('/auth/v1/user',{token:t});keep({t,r:h.get('refresh_token'),e:Date.now()+((+h.get('expires_in')||3600)-60)*1e3,id:u.id,rec:1});return'ok'}catch{return'bad'}};
export const signUp=async(email,password)=>store(await call('/auth/v1/signup',{method:'POST',body:{email,password}}));
export const signIn=async(email,password)=>store(await call('/auth/v1/token?grant_type=password',{method:'POST',body:{email,password}}));
let refreshing;const token=async()=>{if(!s)throw Object.assign(new Error('signed out'),{status:401});if(Date.now()<s.e)return s.t;const rec=s.rec;
  refreshing??=call('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:{refresh_token:s.r}}).then(j=>{const ok=store(j);if(ok&&rec)keep({...s,rec});return ok}).catch(e=>{if(e.status>=400&&e.status<500&&e.status!==429)keep(null);throw e}).finally(()=>refreshing=null);await refreshing;return s.t};
// true when this is the current password of the signed-in account
export const check=async password=>{const{email}=await call('/auth/v1/user',{token:await token()});try{return store(await call('/auth/v1/token?grant_type=password',{method:'POST',body:{email,password}}))}catch(e){if(e.code==='invalid_credentials')return false;throw e}};
export const setPw=async password=>call('/auth/v1/user',{method:'PUT',body:{password},token:await token()});
export const signOut=async()=>{try{await call('/auth/v1/logout?scope=local',{method:'POST',token:await token()})}catch{}keep(null)};
export const forget=()=>keep(null);
export const get=async p=>call('/rest/v1/'+p,{token:await token()});
export const patch=async(p,body)=>call('/rest/v1/'+p,{method:'PATCH',body,token:await token(),headers:{Prefer:'return=minimal'}});
export const upsert=async(p,body)=>call('/rest/v1/'+p,{method:'POST',body,token:await token(),headers:{Prefer:'resolution=merge-duplicates,return=minimal'}});
export const add=async(p,body)=>call('/rest/v1/'+p,{method:'POST',body,token:await token(),headers:{Prefer:'return=minimal'}});
export const del=async p=>call('/rest/v1/'+p,{method:'DELETE',token:await token(),headers:{Prefer:'return=minimal'}});
export const rpc=async(f,body={})=>call('/rest/v1/rpc/'+f,{method:'POST',body,token:await token()});
// The assistant: {text,left} or {error}
export const ask=async body=>call('/functions/v1/ask',{method:'POST',body,token:await token()});
// Private photo files: <user id>/<day>_<pose>.jpg
const B='progress';
export const files=async id=>(await call('/storage/v1/object/list/'+B,{method:'POST',body:{prefix:id,limit:1000,sortBy:{column:'name',order:'asc'}},token:await token()})).map(f=>f.name).filter(n=>/^\d{4}-\d\d-\d\d_(front|back|right|left)\.jpg$/.test(n)).sort();
const raw=async(path,o={})=>{const r=await fetch(CFG.url+'/storage/v1/object/'+path,{...o,headers:{apikey:CFG.key,Authorization:'Bearer '+await token(),...o.headers}});if(!r.ok)throw Object.assign(new Error('http '+r.status),{status:r.status});return r};
export const photo=async(id,name)=>(await raw(`authenticated/${B}/${id}/${name}`,{cache:'no-store'})).blob();
export const putPhoto=(name,blob)=>raw(`${B}/${uid()}/${name}`,{method:'POST',body:blob,headers:{'Content-Type':'image/jpeg','x-upsert':'true','cache-control':'no-store'}});
export const dropPhotos=async names=>{if(names.length)await call('/storage/v1/object/'+B,{method:'DELETE',body:{prefixes:names.map(n=>uid()+'/'+n)},token:await token()})};
// The coach's exercise clips: one file for each exercise
export const clips=async()=>(await call('/storage/v1/object/list/clips',{method:'POST',body:{prefix:'',limit:200},token:await token()})).map(f=>[f.name,f.updated_at]);
export const clip=async id=>(await raw('authenticated/clips/'+id,{cache:'no-store'})).blob();
export const putClip=(id,f)=>raw('clips/'+id,{method:'POST',body:f,headers:{'Content-Type':f.type||'video/mp4','x-upsert':'true'}});
export const dropClip=async id=>call('/storage/v1/object/clips',{method:'DELETE',body:{prefixes:[id]},token:await token()});

import{CFG}from'./config.js';
// Small Supabase client: sign-in, tables and functions over fetch.
export const on=!!CFG;
const K='cr1.auth';let s=null;try{s=JSON.parse(localStorage[K]||'null')}catch{}
const keep=v=>{s=v;try{v?localStorage[K]=JSON.stringify(v):localStorage.removeItem(K)}catch{}};
const call=async(path,{method='GET',body,token,headers={}}={})=>{const r=await fetch(CFG.url+path,{method,headers:{apikey:CFG.key,...(token?{Authorization:'Bearer '+token}:{}),...(body?{'Content-Type':'application/json'}:{}),...headers},body:body&&JSON.stringify(body)});
  const t=await r.text();let j=null;try{j=t?JSON.parse(t):null}catch{}if(!r.ok)throw Object.assign(new Error(j?.msg||j?.message||j?.error_description||'http '+r.status),{status:r.status,code:j?.error_code||j?.code});return j};
const store=j=>{if(!j?.access_token)return false;keep({t:j.access_token,r:j.refresh_token,e:Date.now()+(j.expires_in-60)*1e3,id:j.user.id});return true};
export const uid=()=>s?.id;
export const signUp=async(email,password)=>store(await call('/auth/v1/signup',{method:'POST',body:{email,password}}));
export const signIn=async(email,password)=>store(await call('/auth/v1/token?grant_type=password',{method:'POST',body:{email,password}}));
let refreshing;const token=async()=>{if(!s)throw Object.assign(new Error('signed out'),{status:401});if(Date.now()<s.e)return s.t;
  refreshing??=call('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:{refresh_token:s.r}}).then(store).catch(e=>{if(e.status>=400&&e.status<500&&e.status!==429)keep(null);throw e}).finally(()=>refreshing=null);await refreshing;return s.t};
export const signOut=async()=>{try{await call('/auth/v1/logout?scope=local',{method:'POST',token:await token()})}catch{}keep(null)};
export const forget=()=>keep(null);
export const get=async p=>call('/rest/v1/'+p,{token:await token()});
export const patch=async(p,body)=>call('/rest/v1/'+p,{method:'PATCH',body,token:await token(),headers:{Prefer:'return=minimal'}});
export const upsert=async(p,body)=>call('/rest/v1/'+p,{method:'POST',body,token:await token(),headers:{Prefer:'resolution=merge-duplicates,return=minimal'}});
export const rpc=async(f,body={})=>call('/rest/v1/rpc/'+f,{method:'POST',body,token:await token()});

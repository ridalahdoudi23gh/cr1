// Writes privacy.html and delete.html from the same texts as the app. Run: node tools/pages.mjs (needs "type":"module" resolution, so data.js is imported as text)
import{readFileSync,writeFileSync}from'node:fs';
const src=readFileSync(new URL('../data.js',import.meta.url),'utf8');const{PRIV,PRIV_ON,PHOTO_PRIV}=await import('data:text/javascript,'+encodeURIComponent(src));
const L=[['en','English','ltr'],['fr','Français','ltr'],['ar','العربية','rtl']];
const page=(title,f)=>`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><link rel="icon" href="icon-192.png">
<style>@font-face{font-family:Alexandria;font-weight:400 800;src:url(fonts/alexandria-lat.woff2) format("woff2");unicode-range:U+0-FF,U+152-153,U+2000-206F}@font-face{font-family:Alexandria;font-weight:400 800;src:url(fonts/alexandria-ar.woff2) format("woff2");unicode-range:U+600-6FF}
body{margin:0;font:17px/1.6 Alexandria,"Segoe UI",Tahoma,sans-serif;color:#1d0c10;background:#fff}header{background:#4a0b16;color:#fff;padding:16px 20px;font-weight:800}header nav{display:flex;gap:20px;font-weight:500}header a{color:#fff;min-height:44px;display:grid;place-items:center}main{max-width:680px;margin:auto;padding:8px 20px 48px}section{padding:20px 0;border-bottom:1px solid #e2d3d0}h1{font-size:28px;line-height:1.2}h2{font-size:19px;margin:22px 0 4px}p{margin:0}ol{padding-inline-start:24px}.btn{display:inline-block;margin-top:12px;padding:14px 22px;border-radius:14px;background:#c8152d;color:#fff;font-weight:700;text-decoration:none}</style></head>
<body><header>CR1 by Coach Reda<nav>${L.map(([k,n])=>`<a href="#${k}">${n}</a>`).join('')}</nav></header><main>${L.map(([k,,d],i)=>`<section id="${k}" lang="${k}" dir="${d}">${f(i)}</section>`).join('\n')}</main></body></html>
`;
const priv=PRIV.flatMap((e,i)=>i===3?[PHOTO_PRIV,e]:[i===2?[e[0],PRIV_ON[0]]:i===0?[e[0],e[1].map((q,j)=>q+' '+PRIV_ON[1][j])]:e]);
const h=['Privacy policy','Politique de confidentialité','سياسة الخصوصية'];
writeFileSync(new URL('../privacy.html',import.meta.url),page('CR1 privacy policy',i=>`<h1>${h[i]}</h1>${priv.map(([a,b])=>`<h2>${a[i]}</h2><p>${b[i]}</p>`).join('')}`));
const D=[['Delete your CR1 account','Supprimer ton compte CR1','حذف حساب CR1'],
[['Open CR1 with the button below and sign in.','The deletion page opens. Tap “Yes, delete everything”.'],['Ouvre CR1 avec le bouton ci-dessous et connecte-toi.','La page de suppression s’ouvre. Touche « Oui, tout supprimer ».'],['افتح CR1 بالزر أسفله وسجّل الدخول.','تفتح صفحة الحذف. اضغط «نعم، احذف كل شيء».']],
['Delete my account','Supprimer mon compte','احذف حسابي'],['What is deleted','Ce qui est supprimé','ما الذي يُحذف'],
['Your account and email, answers, weights, waist, sets, photos, the coach’s review and the record of your months. It happens at once and cannot be undone. We keep nothing.','Ton compte et ton e-mail, tes réponses, poids, tour de taille, séries, photos, l’avis du coach et l’historique de tes mois. C’est immédiat et définitif. Nous ne gardons rien.','حسابك وبريدك وإجاباتك وأوزانك ومحيط خصرك ومجموعاتك وصورك وملاحظات الكوتش وسجل أشهرك. يتم ذلك فورا ولا يمكن التراجع عنه. لا نحتفظ بشيء.'],
['Cannot sign in?','Connexion impossible ?','لا تستطيع الدخول؟'],['Write to @coach_reda6 on Instagram and give the email of your account.','Écris à @coach_reda6 sur Instagram et donne l’e-mail de ton compte.','راسل ⁦@coach_reda6⁩ على إنستغرام واذكر بريد حسابك.']];
writeFileSync(new URL('../delete.html',import.meta.url),page('Delete your CR1 account',i=>`<h1>${D[0][i]}</h1><ol>${D[1][i].map(q=>`<li>${q}</li>`).join('')}</ol><a class="btn" href="./?p=del">${D[2][i]}</a><h2>${D[3][i]}</h2><p>${D[4][i]}</p><h2>${D[5][i]}</h2><p>${D[6][i]}</p>`));

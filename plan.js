import{EX,POOL,AVOID,REPL,COMP,FOOD,FOCUS,STRETCH,WARM}from'./data.js';
// Automatic program. Rep, set and rest ranges, the 200–500 kcal deficit and the doctor-clearance rule follow the ISSA course notes.
export const bmi=p=>p.w/(p.h/100)**2;
export const needsCoach=p=>p.med==='yes'||p.age<18||(p.goal==='lose'&&bmi(p)<18.5)||bmi(p)<17;
export const WEEK={3:[[1,'push'],[3,'pull'],[5,'legs']],4:[[1,'push'],[2,'pull'],[4,'legs'],[6,'push']],5:[[1,'push'],[2,'pull'],[3,'legs'],[5,'push'],[6,'pull']]};
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),up=(v,s)=>Math.ceil(v/s)*s,down=(v,s)=>Math.floor(v/s)*s;
const RATES={lose:[.2,.3,.4,.5],gain:[.2,.3,.4,.5]};
// the weekly paces a client may pick: only those the calorie floor really allows, and no fast loss for a light client
export const paces=p=>(RATES[p.goal]||[]).filter(r=>(p.goal!=='lose'||bmi(p)>=20||r<=.3)&&Math.abs(Math.abs(targets({...p,kc:0,rate:r}).rate)-r)<.02);
export function targets(p){
  const bmr=10*p.w+6.25*p.h-5*p.age+(p.sex==='m'?5:-161),burn=bmr*((p.act==='stand'?1.5:1.35)+p.days*.035);
  const diff=p.goal==='lose'?(bmi(p)>=25?-500:-300):p.goal==='gain'?300:0;
  const pace=RATES[p.goal]?.includes(p.rate)?p.rate*(p.goal==='lose'?-1100:1100):diff; // the client's own weekly pace; 7700 kcal a kilo
  // the client may set calories (kc) and carbs (cb): never under the floor, at most 550 kcal from maintenance, and only a small deficit for a light client
  const floor=Math.max(bmr,p.sex==='m'?1500:1200),kMin=up(Math.max(floor,burn-(bmi(p)<20?330:550)),50),kMax=Math.max(kMin,down(burn+550,50));
  const pl=p.pl||{},kcal=pl.k>0?clamp(+pl.k,floor,Math.max(floor,burn+1000)):p.kc>0?clamp(+p.kc,kMin,kMax):Math.max(floor,burn+pace);
  // ISSA: 1.4–2.0 g/kg to build muscle, 1.8–2.4 g/kg to keep it in a deficit
  // above BMI 27 protein is set on the weight at BMI 27, so it stays sensible
  const ref=Math.min(p.w,27*(p.h/100)**2),P=Math.round(pl.P>0?clamp(+pl.P,Math.min(ref*.8,kcal*.45/4),Math.min(ref*3.5,kcal*.45/4)):Math.min(ref*({lose:2.2,gain:2}[p.goal]||1.8),kcal*.4/4)),plain=(kcal-P*4-kcal*.27)/4;
  // A code from the coach (pl) wins, inside wider limits: protein 0.8–3.5 g/kg, fat 15–45% of the calories.
  // carbs: at least 2 g per kilo, with fat kept between 20 and 35% of the calories
  const cMax=down((kcal*.8-P*4)/4,5),cMin=Math.min(cMax,up(Math.max(ref*2,(kcal*.65-P*4)/4),5)),C=Math.round(pl.C>0?clamp(+pl.C,(kcal*.55-P*4)/4,(kcal*.85-P*4)/4):p.cb>0?clamp(+p.cb,cMin,cMax):clamp(plain,cMin,cMax)),F=Math.round((kcal-P*4-C*4)/9);
  return{kcal:Math.round(kcal/10)*10,P,C,F,kMin,kMax,cMin,cMax,perKg:Math.round(C/ref*10)/10,own:p.kc>0||p.cb>0,rate:Math.abs(kcal-burn)<20?0:Math.round((kcal-burn)*7/7700*100)/100,water:Math.max(2.5,Math.min(4,Math.round(p.w*.035*2)/2))};
}
// The coach's review of the photos (rev): a weak muscle goes first, gets an extra set on two exercises and one more exercise if it had only one.
export const warmup=(day,rev)=>[...new Set([...WARM[day],...(day==='pull'&&rev?.posture?.includes('shoulders')?['w_ext']:[])])];
export const stretches=(day,rev)=>[...new Set([...(rev?.posture||[]).flatMap(k=>({shoulders:['s_chest'],pelvis:['s_hip','s_quad']})[k]||[]),...STRETCH[day]])].filter(x=>!(x==='s_cobra'&&rev?.posture?.includes('pelvis')));
export function session(p,day,month,rev){
  const own=(p.pl?.ex?.[day]||[]).filter(x=>EX[x]&&x[1]!=='_'&&!(AVOID[p.pain]||[]).includes(x)).slice(0,9);if(own.length)return own.map(id=>({id,...dose(p,id,month)}));
  let l=[...POOL[p.place][day]];
  if(p.place==='gym'&&p.lv==='beg'){l=l.map(x=>({squat:'goblet'})[x]||x).filter(x=>!['row','legext'].includes(x))}
  if(day==='legs'&&p.sex==='f'&&p.place==='gym'&&!l.includes('hipthrust'))l.splice(1,0,'hipthrust');
  if(month%2===0){[l[0],l[1]]=[l[1],l[0]];if(day==='legs'&&p.place==='gym'&&p.lv!=='beg')l=l.map(x=>x==='legpress'?'lunge':x)}
  if(p.pain!=='none'){const bad=AVOID[p.pain];const had=l.length;l=l.filter(x=>!bad.includes(x));for(const r of REPL[p.pain])if(l.length<had&&!l.includes(r)&&!(p.place==='home'&&['hipthrust','cablerow','pushdown'].includes(r))&&((day==='legs')===['hipthrust','bridge'].includes(r))&&!(r==='cablerow'&&day!=='pull')&&!(r==='pushdown'&&day!=='push'))l.push(r)}
  for(const x of['plank','bridge'])if(l.length<3&&!l.includes(x))l.push(x);
  const bad=AVOID[p.pain]||[],plus={},put=(x,max=8)=>{if(x&&!l.includes(x)&&!bad.includes(x)&&l.length<max)l.push(x)};
  for(const m of rev?.focus||[]){const f=FOCUS[m];if(f.d!==day)continue;const can=f[p.place].filter(x=>!bad.includes(x)&&!(p.lv==='beg'&&x==='squat')),hit=()=>l.filter(x=>f.all.includes(x)||(m==='tri'&&p.place==='home'&&x==='pushup'));
    if(hit().length<2)put(can.find(x=>!l.includes(x)),9);const h=hit();for(const x of h.slice(0,2))if(Object.keys(plus).length<4)plus[x]=1;const top=h.find(x=>COMP.includes(x));if(top)l=[top,...l.filter(x=>x!==top)]}
  const q=rev?.posture||[],home=p.place==='home';if(day==='pull'){if(q.includes('shoulders')){if(home)plus.dbrow=1;else{put('facepull');plus.facepull=1}}if(q.includes('side')&&!home)put('dbrow')}
  if(q.includes('pelvis')){if(day==='legs')put('bridge');if(day==='push')put('plank')}if(q.includes('side')&&day==='legs')put('lunge');
  return l.map(id=>{const e={id,...dose(p,id,month)};if(plus[id]){e.s++;e.plus=1}return e});
}
export function dose(p,id,month){
  if(id.startsWith('s_'))return{s:2,r:[20,30],rest:0,time:true,hold:true};
  if(id.startsWith('w_'))return{s:2,r:[10,15],rest:0,warm:true};
  if(id==='plank')return{s:3,r:[20+month*10,30+month*10],rest:45,time:true};
  const c=COMP.includes(id),k=(month-1)%3,b=p.lv==='beg';
  if(k===0)return{s:3,r:b?[12,15]:[10,12],rest:60};
  if(k===1)return{s:c&&!b?4:3,r:b?[10,12]:[8,12],rest:60};
  return c?{s:b?3:4,r:b?[8,10]:[6,8],rest:b?90:120}:{s:3,r:[10,12],rest:60};
}
const r5=x=>Math.max(0,Math.round(x/5)*5);
export function meals(t){
  const small=t.kcal<1700||t.F<50,big=t.kcal>2500&&t.P>110,sum=(ms,i)=>ms.flat().reduce((a,[f,g])=>a+FOOD[f][i]*g/100,0);
  const M=[[['egg',small?100:big?200:150],['oat',small?35:big?100:55]],[['rice',0],['chicken',0],['veg',150],['oil',0]],[['yogurt',small?150:200],['banana',100],['almond',small?10:20]],[['potato',0],['chicken',0],['veg',200],['oil',0]]];
  // low protein, carbs or fat (a coach's code): smaller fixed portions, so the total still fits
  const base=M.map(m=>m.map(f=>f[1]));for(const z of[1,.75,.5,.25,0]){M.forEach((m,i)=>m.forEach((f,j)=>{if(f[0]!=='veg'&&base[i][j])f[1]=f[0]==='egg'?Math.round(base[i][j]*z/50)*50:r5(base[i][j]*z)}));if(sum(M,1)+Math.max(0,t.C-sum(M,2))*.1<=t.P+4&&sum(M,2)<=t.C+4&&sum(M,3)<=t.F+2)break}
  const leftC=Math.max(0,t.C-sum(M,2)),rice=r5(leftC*.6/.78),pot=r5((leftC-rice*.78)/.16);M[1][0][1]=rice;M[3][0][1]=pot;
  const ch=r5(Math.max(0,t.P-sum(M,1))/.225);M[1][1][1]=r5(ch*.55);M[3][1][1]=Math.max(0,ch-M[1][1][1]);
  const oil=Math.max(0,Math.round(t.F-sum(M,3)));M[1][3][1]=Math.ceil(oil/2);M[3][3][1]=Math.floor(oil/2);
  const out=M.map(m=>m.filter(x=>x[1]>0)),P=sum(out,1),C=sum(out,2),F=sum(out,3);
  return{list:out,P:Math.round(P),C:Math.round(C),F:Math.round(F),kcal:Math.round((P*4+C*4+F*9)/10)*10};
}

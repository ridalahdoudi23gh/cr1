// 3D athlete: a jointed figure posed by hand/foot targets (two-bone IK), so feet stay planted and hands stay on the bar.
import * as T from './three.module.min.js';
const V=(x,y,z)=>new T.Vector3(x,y,z), R=Math.PI/180;
const D={torso:.52,sh:.19,hip:.095,ua:.29,fa:.33,th:.44,sn:.43};
// key pose: p pelvis [y,z], a torso pitch in degrees, h hand, f ankle, ep/kp where elbow/knee points, fd foot direction [y,z]
// A start, B end, M optional middle hand/foot position (arc). m primary muscles, s secondary. eq equipment. cam [azimuth, elevation]
const st={p:[.93,0],a:3,f:[.13,.07,0]};
export const MOVES={
bench:{A:{p:[.56,.25],a:-90,h:[.32,1.12,-.24],f:[.24,.07,.7],ep:[.5,-1,.2],kp:[.2,1,.5]},B:{h:[.36,.74,-.12]},m:['chest'],s:['tri','delts'],eq:['bar',['bench',.45,-.62,.38]],cam:[125,22]},
incline:{A:{p:[.56,.15],a:-55,h:[.2,1.42,-.18],f:[.24,.07,.62],ep:[1,-1,0],kp:[.2,1,.5]},B:{h:[.37,.95,-.14]},m:['chest','delts'],s:['tri'],eq:['db',['incl',.45,.12,-55]],cam:[130,14]},
ohp:{A:{...st,h:[.33,1.5,.1],ep:[1,-1,.3]},B:{h:[.2,2.02,.02]},m:['delts'],s:['tri','traps'],eq:['db'],cam:[35,6]},
lateral:{A:{...st,h:[.27,.86,.08],ep:[.1,.1,-1]},B:{h:[.76,1.46,.1]},M:{h:[.64,1.08,.1]},m:['delts'],s:['traps'],eq:['dbz'],cam:[20,8]},
pushdown:{A:{...st,a:10,p:[.92,-.04],h:[.11,1.3,.36],ep:[.1,-.3,-1]},B:{h:[.13,.86,.17]},M:{h:[.12,1.08,.36]},m:['tri'],s:['fore'],eq:['grip',['cable',2.15,.42]],cam:[65,8]},
pushup:{A:{p:[.44,-.07],a:72,h:[.27,.06,.46],f:[.09,.17,-.9],ep:[.8,.4,-.8],kp:[0,-1,.2],fd:[-1,.25]},B:{p:[.235,-.03],a:87},m:['chest'],s:['tri','abs','delts'],eq:[],cam:[60,16]},
plank:{A:{p:[.3,-.04],a:82,h:[.14,.06,.76],f:[.09,.17,-.9],ep:[.1,-1,-.5],kp:[0,-1,.2],fd:[-1,.25]},B:{p:[.32,-.04],a:81},m:['abs'],s:['delts','glutes'],eq:[],cam:[65,14]},
pulldown:{A:{p:[.57,0],a:-4,h:[.38,1.6,.1],f:[.15,.07,.4],ep:[.7,-1,-.1],kp:[.1,1,.8]},B:{a:-14,h:[.34,1.17,.09]},m:['back'],s:['bi','mid'],eq:['grip',['cable',2.25,.1],['seat',.46,0]],cam:[150,14]},
cablerow:{A:{p:[.42,0],a:14,h:[.09,.84,.66],f:[.13,.24,.74],ep:[.3,-.4,-1],kp:[.1,1,.1],fd:[1,.3]},B:{a:-4,h:[.1,.68,.2]},m:['mid','back'],s:['bi','traps'],eq:['grip',['cable',.62,1.35],['seat',.31,0]],cam:[130,20]},
row:{A:{p:[.84,-.2],a:58,h:[.25,.55,.27],f:[.14,.07,0],ep:[.4,.6,-1]},B:{h:[.27,.84,.08]},m:['mid','back'],s:['bi','low'],eq:['bar'],cam:[125,20]},
facepull:{A:{...st,p:[.93,-.05],h:[.08,1.52,.52],ep:[1,.1,-.2]},B:{h:[.27,1.62,.16]},m:['traps','mid'],s:['delts'],eq:[['rope',1.6,1.2]],cam:[135,14]},
curl:{A:{...st,h:[.23,.86,.09],ep:[0,-.3,-1]},B:{h:[.21,1.4,.23],ep:[0,-1,-.4]},M:{h:[.23,1.15,.33]},m:['bi'],s:['fore'],eq:['db'],cam:[45,8]},
squat:{A:{p:[.92,-.02],a:6,h:[.36,1.46,-.07],f:[.19,.07,0],ep:[.3,-1,-.5],kp:[.4,.1,1]},B:{p:[.46,-.27],a:40,h:[.36,.96,-.03]},m:['quads','glutes'],s:['hams','low'],eq:['bar'],cam:[50,12]},
goblet:{A:{p:[.92,-.02],a:3,h:[.05,1.22,.24],f:[.2,.07,0],ep:[.5,-1,0],kp:[.4,.1,1]},B:{p:[.45,-.23],a:26,h:[.05,.8,.24]},m:['quads','glutes'],s:['abs'],eq:['gob'],cam:[45,12]},
rdl:{A:{p:[.92,0],a:4,h:[.23,.84,.11],f:[.12,.07,0]},B:{p:[.85,-.24],a:74,h:[.23,.44,.15]},m:['hams','glutes'],s:['low'],eq:['bar'],cam:[115,14]},
legpress:{A:{p:[.42,-.2],a:-52,h:[.25,.36,-.1],f:[.13,.98,.4],ep:[.6,0,-1],kp:[.2,1,-.8],fd:[.7,-.7]},B:{f:[.14,.74,.14]},m:['quads'],s:['glutes'],eq:[['press']],cam:[65,14]},
legext:{A:{p:[.62,0],a:-8,h:[.25,.56,-.06],f:[.1,.2,.36],ep:[.5,0,-1],kp:[0,1,.3],fd:[.1,1]},B:{f:[.1,.64,.86],fd:[1,.3]},M:{f:[.1,.32,.74]},m:['quads'],s:[],eq:[['seat',.51,0]],cam:[60,12]},
legcurl:{A:{p:[.62,0],a:90,h:[.24,.36,.62],f:[.1,.6,-.86],ep:[1,0,-.4],kp:[0,-1,.1],fd:[-1,-.1]},B:{f:[.1,1.03,-.36],fd:[0,-1]},M:{f:[.1,.92,-.74]},m:['hams'],s:['calves'],eq:[['bench',.5,-.4,.8]],cam:[120,20]},
hipthrust:{A:{p:[.24,-.01],a:-57,h:[.3,.36,.06],f:[.17,.07,.5],ep:[1,0,-.4],kp:[.2,1,.5]},B:{p:[.5,.07],a:-90,h:[.3,.63,.08]},m:['glutes'],s:['hams'],eq:['bar',['bench',.38,-.8,-.42]],cam:[65,14]},
bridge:{A:{p:[.12,0],a:-90,h:[.32,.05,-.02],f:[.15,.07,.42],ep:[1,0,0],kp:[.1,1,.4]},B:{p:[.36,-.07],a:-118},m:['glutes'],s:['hams','abs'],eq:[],cam:[65,14]},
calf:{A:{...st,h:[.27,.84,.03]},B:{p:[1.01,.03],h:[.27,.92,.05],f:[.13,.15,0],fd:[-.55,.83]},m:['calves'],s:[],eq:['dbz'],cam:[130,6]},
lunge:{A:{p:[.86,-.05],a:4,h:[.27,.78,0],f:[.1,.07,.3],fl:[-.1,.16,-.46],fdl:[-.75,.6]},B:{p:[.52,-.07],a:8,h:[.27,.45,.02]},m:['quads','glutes'],s:['hams'],eq:['dbz'],cam:[60,10]},
backext:{A:{p:[.83,.11],a:128,h:[.04,.45,.34],f:[.09,.22,-.5],ep:[1,-.4,.2],kp:[0,-.7,.7],fd:[-.7,.7]},B:{a:45,h:[.04,1.04,.52]},M:{h:[.04,.78,.6]},m:['low','glutes'],s:['hams'],eq:[['hyper']],cam:[75,10]},
deadlift:{A:{p:[.58,-.32],a:52,h:[.27,.24,.1],f:[.13,.07,0]},B:{p:[.92,0],a:3,h:[.24,.84,.11]},m:['glutes','hams','low'],s:['quads','traps'],eq:['bar'],cam:[60,12]},
// stretches: A easy, B deeper; hl/fl/kpl are the left side when it differs
s_quad:{A:{p:[.93,0],a:3,h:[.5,1.2,.12],hl:[-.18,.86,-.22],f:[.09,.07,0],fl:[-.1,.76,-.38],fdl:[.5,-.8],kpl:[0,-1,.35],epl:[-.3,0,-1],ep:[.3,-1,0]},B:{fl:[-.1,.87,-.32],hl:[-.17,.93,-.27]},m:['quads'],s:[],eq:[],cam:[65,8],hold:1},
s_ham:{A:{p:[.92,-.06],a:75,h:[.12,.58,.32],f:[.09,.07,0]},B:{p:[.92,-.1],a:112,h:[.12,.3,.16]},m:['hams'],s:['low','calves'],eq:[],cam:[75,10],hold:1},
s_hip:{A:{p:[.56,-.06],a:0,h:[.16,.6,.12],f:[.1,.07,.4],fl:[-.1,.09,-.62],fdl:[-.15,-1],kpl:[0,-1,.3],ep:[1,.1,-.6]},B:{p:[.5,.06],a:-6,h:[.16,.55,.2]},m:['quads'],s:['glutes'],eq:[],cam:[70,10],hold:1},
s_fly:{A:{p:[.1,0],a:4,h:[.05,.14,.42],f:[.05,.07,.36],kp:[1,.75,.2],ep:[1,.2,0],fd:[.2,1]},B:{a:20,f:[.05,.07,.33],h:[.05,.13,.4],kp:[1,.12,.25]},m:['glutes'],s:['low'],eq:[],cam:[30,18],hold:1},
s_sit:{A:{p:[.1,0],a:8,h:[.12,.32,.52],f:[.1,.1,.86],kp:[0,1,0],fd:[1,.15],ep:[.6,-.5,-.2]},B:{a:42,h:[.11,.22,.8]},m:['hams'],s:['low','calves'],eq:[],cam:[65,14],hold:1},
s_cobra:{A:{p:[.12,0],a:72,h:[.26,.05,.5],f:[.1,.09,-.86],kp:[0,-1,0],fd:[-.12,-1],ep:[.4,.4,-1]},B:{p:[.14,0],a:32,h:[.26,.05,.42]},m:['abs'],s:['low'],eq:[],cam:[65,12],hold:1},
s_child:{A:{p:[.42,-.24],a:82,h:[.2,.05,.62],f:[.11,.08,-.42],kp:[.2,-.4,1],fd:[-.12,-1],ep:[.6,.4,-.5]},B:{p:[.3,-.32],a:98,h:[.18,.05,.72]},m:['back','low'],s:['delts'],eq:[],cam:[65,14],hold:1},
s_calf:{A:{p:[.88,-.02],a:12,h:[.2,1.38,.62],f:[.1,.07,.28],fl:[-.1,.07,-.46],fdl:[0,1]},B:{p:[.84,.08],a:16,h:[.2,1.34,.62]},m:['calves'],s:[],eq:[['wall',.68]],cam:[70,8],hold:1},
s_chest:{A:{...st,p:[.93,0],h:[.5,1.68,.02],ep:[1,-.4,0]},B:{p:[.93,.1],h:[.5,1.68,.02],f:[.12,.07,.16],fl:[-.12,.12,-.2],fdl:[-.5,.8]},m:['chest'],s:['delts'],eq:[['door',.56,0]],cam:[40,8],hold:1},
s_shoulder:{A:{...st,h:[-.2,1.36,.34],hl:[.02,1.36,.36],ep:[1,-.1,.4],epl:[-1,-.6,.3]},B:{h:[-.32,1.4,.22],hl:[-.02,1.38,.3]},m:['delts'],s:['mid'],eq:[],cam:[25,8],hold:1},
};
// warm-up: light moves. circ makes the hands draw a full circle [x, y, z, radius]
Object.assign(MOVES,{
w_circles:{A:{...st,h:[.42,1.39,.5],ep:[.3,-1,-.2]},B:{h:[.42,1.39,-.5]},circ:[.42,1.4,-.02,.56],m:['delts'],s:['traps'],eq:[],cam:[50,10]},
w_ext:{A:{...st,h:[.17,1.1,.33],ep:[.05,-1,-.75]},B:{h:[.47,1.1,.17],ep:[-.5,-1,-.4]},m:['delts'],s:['mid'],eq:['band'],cam:[25,14]},
w_apart:{A:{...st,h:[.14,1.42,.6],ep:[1,-.5,0]},B:{h:[.74,1.42,.12],ep:[.3,-1,-.3]},m:['mid'],s:['delts','traps'],eq:['band'],cam:[40,14]},
w_wall:{A:{...st,h:[.5,1.52,-.02],ep:[.6,-1,0]},B:{h:[.3,1.95,-.02],ep:[1,-.6,0]},m:['delts'],s:['traps','mid'],eq:[['wall',-.21]],cam:[28,8]},
w_swing:{A:{...st,h:[.55,1.3,.05],ep:[.2,-1,-.2],f:[.1,.33,-.52],fd:[-.7,.6],fl:[-.1,.07,0],fdl:[0,1]},B:{f:[.1,.46,.62],fd:[.8,.6]},M:{f:[.1,.12,.05]},m:['hams','quads'],s:['glutes'],eq:[],cam:[65,8]},
w_squat:{A:{p:[.92,-.02],a:3,h:[.16,1.38,.56],f:[.2,.07,0],ep:[.4,-1,0],kp:[.4,.1,1]},B:{p:[.5,-.24],a:32,h:[.16,1.12,.6]},m:['quads','glutes'],s:[],eq:[],cam:[55,12]},
w_hinge:{A:{...st,h:[.17,.95,.06],ep:[1,.1,-.5]},B:{p:[.87,-.2],a:62,h:[.17,.88,-.08],ep:[1,.5,-.2]},m:['hams','glutes'],s:['low'],eq:[],cam:[75,10]},
});
// more gym and home moves
const seat=['seat',.46,0],up={p:[.57,0],a:-3,f:[.15,.07,.4],kp:[.1,1,.8]},lie={p:[.56,.25],a:-90,f:[.24,.07,.7],kp:[.2,1,.5]},flat=['bench',.45,-.62,.38],four={p:[.49,-.25],a:88,h:[.17,.05,.24],f:[.1,.08,-.66],ep:[.5,0,-1],kp:[0,-1,.15],fd:[-1,-.1]};
Object.assign(MOVES,{
pecdeck:{A:{...up,h:[.7,1.17,.12],ep:[.6,-.5,-1]},B:{h:[.09,1.15,.52]},M:{h:[.5,1.16,.46]},m:['chest'],s:['delts'],eq:[seat],cam:[35,14]},
revpec:{A:{...up,h:[.09,1.15,.52],ep:[1,-.1,0]},B:{h:[.7,1.17,.02]},M:{h:[.5,1.16,.42]},m:['delts','mid'],s:['traps'],eq:[seat],cam:[145,16]},
chestpress:{A:{...up,h:[.3,1,.12],ep:[1,-.2,-1]},B:{h:[.2,1.02,.6]},m:['chest'],s:['tri','delts'],eq:['grip',seat],cam:[55,12]},
dbbench:{A:{...lie,h:[.22,1.1,-.22],ep:[1,-.6,.3]},B:{h:[.42,.72,-.14]},m:['chest'],s:['tri','delts'],eq:['db',flat],cam:[125,22]},
dbfly:{A:{...lie,h:[.1,1.1,-.22],ep:[1,-.5,.2]},B:{h:[.7,.74,-.2]},M:{h:[.5,1.02,-.21]},m:['chest'],s:['delts'],eq:['dbz',flat],cam:[155,24]},
closeg:{A:{...lie,h:[.13,1.12,-.24],ep:[.35,-.4,1]},B:{h:[.15,.74,-.02]},m:['tri'],s:['chest','delts'],eq:['bar',flat],cam:[120,18]},
skull:{A:{...lie,h:[.14,1.12,-.3],ep:[.15,.5,1]},B:{h:[.14,.8,-.56]},M:{h:[.14,1.02,-.5]},m:['tri'],s:['fore'],eq:['bar',flat],cam:[110,14]},
ohtri:{A:{...up,h:[.05,1.28,-.28],ep:[.5,.6,1]},B:{h:[.05,1.62,-.02]},M:{h:[.05,1.48,-.26]},m:['tri'],s:['delts'],eq:['gob',seat],cam:[75,10]},
shinc:{A:{p:[.56,.15],a:-20,h:[.34,1.36,.06],f:[.24,.07,.62],ep:[.8,-1,.2],kp:[.2,1,.5]},B:{h:[.2,1.84,-.06]},m:['delts'],s:['tri','chest'],eq:['db',['incl',.45,.12,-20]],cam:[40,12]},
frontraise:{A:{...st,h:[.2,.84,.12],ep:[.6,0,-1]},B:{h:[.19,1.42,.58]},M:{h:[.2,1.08,.42]},m:['delts'],s:['chest'],eq:['db'],cam:[60,8]},
reardelt:{A:{p:[.84,-.2],a:68,h:[.14,.5,.3],f:[.14,.07,0],ep:[1,.4,0]},B:{h:[.72,1,.26]},M:{h:[.5,.68,.28]},m:['delts','mid'],s:['traps'],eq:['dbz'],cam:[35,16]},
pullup:{A:{p:[1.16,0],a:-2,h:[.34,2.2,.04],f:[.09,.42,-.3],ep:[1,-1,0],kp:[.05,.2,1],fd:[-.8,.4]},B:{p:[1.5,-.1],a:-10,f:[.09,.76,-.42]},m:['back'],s:['bi','mid'],eq:[['pbar',2.2,.04]],cam:[150,6]},
sapd:{A:{...st,a:14,p:[.92,-.1],h:[.2,1.56,.56],ep:[1,.1,-.2]},B:{h:[.2,.86,.2]},M:{h:[.2,1.16,.58]},m:['back'],s:['tri'],eq:['grip',['cable',2.15,.8]],cam:[70,8]},
csrow:{A:{p:[.74,-.27],a:47,h:[.23,.5,.1],f:[.17,.07,-.5],ep:[.4,.6,-1],kp:[.1,-.2,1]},B:{h:[.28,.86,-.08]},m:['mid','back'],s:['bi','traps'],eq:['db',['proneb']],cam:[120,18]},
shrug:{A:{...st,h:[.27,.83,.03]},B:{h:[.27,.89,.03],ep:[.5,0,-1]},m:['traps'],s:['fore'],eq:['dbz'],cam:[150,10]},
bbcurl:{A:{...st,h:[.2,.84,.1],ep:[0,-.3,-1]},B:{h:[.19,1.38,.25],ep:[0,-1,-.4]},M:{h:[.2,1.14,.36]},m:['bi'],s:['fore'],eq:['bar'],cam:[45,8]},
hammer:{A:{...st,h:[.23,.86,.09],ep:[0,-.3,-1]},B:{h:[.21,1.4,.23],ep:[0,-1,-.4]},M:{h:[.23,1.15,.33]},m:['bi','fore'],s:[],eq:['dbz'],cam:[45,8]},
birddog:{A:{...four,hl:[-.17,.05,.24],fl:[-.1,.08,-.66],fdl:[-1,-.1],epl:[-.5,0,-1],kpl:[0,-1,.15]},B:{h:[.17,.56,.84],fl:[-.1,.5,-1.08]},m:['low','glutes'],s:['abs','delts'],eq:[],cam:[65,14]},
hack:{A:{p:[.86,-.12],a:-22,h:[.24,1.32,-.12],f:[.15,.1,.3],ep:[.6,-1,0],kp:[.2,.2,1]},B:{p:[.5,-.28],h:[.24,.96,-.28]},m:['quads'],s:['glutes'],eq:[['hackm']],cam:[60,10]},
sumo:{A:{p:[.88,0],a:4,h:[.05,.7,.1],f:[.38,.07,0],ep:[.5,0,-1],kp:[1,.1,.6],fd:[0,.8]},B:{p:[.5,-.1],a:16,h:[.05,.32,.12]},m:['glutes','quads'],s:['hams'],eq:['gob'],cam:[25,10]},
bulgarian:{A:{p:[.84,-.04],a:8,h:[.27,.76,.02],f:[.1,.07,.2],fl:[-.1,.5,-.66],fdl:[-1,-.25],kpl:[0,-1,.5]},B:{p:[.52,-.1],a:16,h:[.27,.44,.04]},m:['quads','glutes'],s:['hams'],eq:['dbz',['bench',.42,-.86,-.58]],cam:[65,10]},
dbrdl:{A:{p:[.92,0],a:4,h:[.2,.84,.13],f:[.12,.07,0]},B:{p:[.85,-.24],a:74,h:[.2,.44,.16]},m:['hams','glutes'],s:['low'],eq:['db'],cam:[115,14]},
crunch:{A:{p:[.12,0],a:-88,h:[.13,.2,-.66],f:[.13,.07,.42],ep:[1,.3,-.2],kp:[.1,1,.3]},B:{a:-60,h:[.13,.52,-.56]},m:['abs'],s:[],eq:[],cam:[65,14]},
legraise:{A:{p:[.12,0],a:-90,h:[.28,.05,-.02],f:[.08,.16,.84],ep:[1,0,0],kp:[0,1,.2],fd:[1,.2]},B:{f:[.08,.96,.14],fd:[.2,-1],kp:[0,.3,1]},M:{f:[.08,.72,.62]},m:['abs'],s:['quads'],eq:[],cam:[65,14]},
deadbug:{A:{p:[.12,0],a:-90,h:[.17,.78,-.44],f:[.1,.5,.42],ep:[1,0,.2],kp:[.1,1,.1],hl:[-.17,.78,-.44],fl:[-.1,.5,.42],fdl:[0,1],epl:[-1,0,.2],kpl:[-.1,1,.1]},B:{h:[.2,.3,-1.02],fl:[-.1,.2,.86],fdl:[1,.2]},m:['abs'],s:[],eq:[],cam:[60,20]},
});
MOVES.dbrow={...MOVES.row,eq:['db']};
const DEF={ep:[0,-.1,-1],kp:[.12,.1,1],fd:[0,1]};
for(const k in MOVES){const m=MOVES[k];m.A={...DEF,...m.A};m.B={...m.A,...m.B};if(m.A.hl)m.B.hl??=m.A.hl;if(m.A.fl&&!m.B.fl)m.B.fl=m.A.fl;if(m.B.fl&&!m.A.fl){m.A.fl=[-m.A.f[0],m.A.f[1],m.A.f[2]];m.A.fdl=m.A.fd}}
const mix=(a,b,t,m)=>a.map((v,i)=>m?v*(1-t)*(1-2*t)+m[i]*4*t*(1-t)+b[i]*t*(2*t-1):v+(b[i]-v)*t);

export function createStage(){
  const r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
  r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.toneMapping=T.ACESFilmicToneMapping;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
  const S=new T.Scene(),cam=new T.PerspectiveCamera(28,1,.1,30);
  S.add(new T.HemisphereLight(0xfff1ea,0x5a1420,1.5));
  const key=new T.DirectionalLight(0xffffff,3);key.position.set(2.2,4,2.6);key.castShadow=true;key.shadow.mapSize.set(1024,1024);
  Object.assign(key.shadow.camera,{left:-1.6,right:1.6,top:2,bottom:-1.6});key.shadow.radius=5;S.add(key);
  const rim=new T.DirectionalLight(0xff6a5a,2.6);rim.position.set(-2.5,2,-2.5);S.add(rim);
  const floor=new T.Mesh(new T.CircleGeometry(1.5,64),new T.MeshStandardMaterial({color:0x4d0f1c,roughness:.9}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;S.add(floor);
  const skin=new T.MeshStandardMaterial({color:0xd9cfc6,roughness:.55}),hot=new T.MeshStandardMaterial({color:0xff2a1c,roughness:.45,emissive:0x8a0a04,emissiveIntensity:.7}),
    warm=new T.MeshStandardMaterial({color:0xf09a83,roughness:.5}),dark=new T.MeshStandardMaterial({color:0x201a1c,roughness:.6}),steel=new T.MeshStandardMaterial({color:0xb9bcc0,roughness:.3,metalness:.7}),pad=new T.MeshStandardMaterial({color:0x2a2224,roughness:.8});
  const sph=new T.SphereGeometry(1,24,18),parts={};
  const mesh=(g,mt,par)=>{const o=new T.Mesh(g,mt);o.castShadow=o.receiveShadow=true;par.add(o);return o};
  const blob=(par,x,y,z,sx,sy,sz,name,rz=0,rx=0)=>{const o=mesh(sph,skin,par);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.rotation.set(rx,0,rz);if(name)(parts[name]??=[]).push(o);return o};
  const taper=(par,len,r0,r1)=>{const o=mesh(new T.CylinderGeometry(r1,r0,len,20),skin,par);o.position.y=len/2;blob(par,0,0,0,r0,r0,r0);blob(par,0,len,0,r1,r1,r1)};
  // torso
  const torso=new T.Group();S.add(torso);
  const pel=blob(torso,0,.01,0,.135,.105,.1);pel.material=dark;
  blob(torso,0,.17,0,.115,.17,.085);blob(torso,0,.36,-.005,.155,.17,.1);blob(torso,0,.47,-.01,.17,.065,.075);
  for(const s of[-1,1]){
    blob(torso,s*.075,.4,.07,.088,.068,.045,'chest',s*.25);
    blob(torso,s*.115,.3,-.045,.062,.15,.06,'back',-s*.2);
    blob(torso,s*.05,.37,-.085,.05,.09,.03,'mid',s*.2);
    blob(torso,s*.075,.505,-.035,.09,.04,.05,'traps',-s*.45);
    blob(torso,s*.035,.15,-.075,.032,.11,.028,'low');
    for(let i=0;i<3;i++)blob(torso,s*.035,.09+i*.075,.072+i*.004,.034,.036,.022,'abs');
    blob(torso,s*.1,.16,.02,.03,.1,.055,'abs');
    blob(torso,s*.07,-.02,-.075,.076,.085,.07,'glutes');
  }
  const neck=mesh(new T.CylinderGeometry(.045,.055,.12,18),skin,torso);neck.position.set(0,.575,-.005);
  blob(torso,0,.7,.01,.078,.1,.092);blob(torso,0,.655,.035,.052,.05,.055);const hair=blob(torso,0,.725,-.006,.082,.088,.095);hair.material=dark;
  // limbs; local +y runs down the limb, +z is the flexor side of the arm / front of the leg
  const limb=()=>{const g=new T.Group();S.add(g);return g};
  const arms=[1,-1].map(()=>{const u=limb(),f=limb();taper(u,D.ua,.046,.036);blob(u,0,.03,0,.066,.078,.066,'delts');blob(u,0,.16,.024,.036,.085,.034,'bi');blob(u,0,.15,-.026,.04,.1,.034,'tri');
    taper(f,.25,.036,.025);blob(f,0,.085,.004,.042,.085,.04,'fore');blob(f,0,.315,0,.034,.048,.03);return[u,f]});
  const legs=[1,-1].map(()=>{const u=limb(),f=limb(),t=limb();taper(u,D.th,.072,.05);const sh=mesh(new T.CylinderGeometry(.079,.088,.2,24),dark,u);sh.position.y=.09;
    blob(u,.03,.23,.03,.045,.15,.048,'quads');blob(u,-.03,.24,.03,.045,.15,.048,'quads');blob(u,.022,.24,-.034,.036,.145,.04,'hams');blob(u,-.022,.24,-.034,.036,.145,.04,'hams');
    taper(f,D.sn,.048,.032);blob(f,.018,.13,-.026,.034,.1,.034,'calves');blob(f,-.018,.13,-.026,.034,.1,.034,'calves');
    const b=blob(t,0,.07,.0,.043,.125,.036);b.material=dark;return[u,f,t]});
  const X=V(0,0,0),Y=V(0,0,0),Z=V(0,0,0),Mx=new T.Matrix4();
  const place=(g,a,b,z)=>{Y.copy(b).sub(a).normalize();Z.copy(z).addScaledVector(Y,-z.dot(Y));if(Z.lengthSq()<1e-6)Z.set(0,0,1);Z.normalize();X.crossVectors(Y,Z);Mx.makeBasis(X,Y,Z);g.position.copy(a);g.quaternion.setFromRotationMatrix(Mx)};
  const ik=(a,t,l1,l2,pole)=>{const d=t.clone().sub(a);let L=d.length();d.normalize();L=Math.min(L,(l1+l2)*.998);const e=a.clone().addScaledVector(d,L),x=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-x*x)),q=pole.clone().addScaledVector(d,-pole.dot(d)).normalize();return[a.clone().addScaledVector(d,x).addScaledVector(q,h),e,q]};
  // equipment
  let gear=new T.Group(),live=[];S.add(gear);
  const cyl=(rad,len,mt,par)=>mesh(new T.CylinderGeometry(rad,rad,len,24),mt,par);
  const box=(w,h,d,mt,x,y,z)=>{const o=mesh(new T.BoxGeometry(w,h,d),mt,gear);o.position.set(x,y,z);return o};
  const setGear=mv=>{S.remove(gear);gear.traverse(o=>o.geometry&&o.geometry!==sph&&o.geometry.dispose());gear=new T.Group();S.add(gear);live=[];
    const wire=(y,z,rope)=>{box(.5,.05,.05,dark,0,y+.03,z);const w=cyl(.006,1,steel,gear);const tall=y>1?y:1.2;box(.07,tall,.07,dark,.28,tall/2,z);box(.07,tall,.07,dark,-.28,tall/2,z);
      live.push((h)=>{const c=h[0].clone().add(h[1]).multiplyScalar(.5),e=V(0,y,z);w.position.copy(c).add(e).multiplyScalar(.5);w.scale.y=c.distanceTo(e);w.quaternion.setFromUnitVectors(V(0,1,0),e.sub(c).normalize())})
      if(rope){const g=cyl(.012,1,dark,gear);live.push(h=>{const w0=h[0].distanceTo(h[1])+.08;g.scale.y=w0;g.rotation.z=Math.PI/2;g.position.copy(h[0]).add(h[1]).multiplyScalar(.5)})}};
    for(const e of mv.eq){const[k,a,b,c]=Array.isArray(e)?e:[e];
      if(k==='bar'){const g=new T.Group();gear.add(g);const b0=cyl(.013,1.6,steel,g);b0.rotation.z=Math.PI/2;for(const s of[-1,1])for(const[x,rr,w]of[[.62,.19,.04],[.67,.15,.035]]){const p=cyl(rr,w,dark,g);p.rotation.z=Math.PI/2;p.position.x=s*x;const q=cyl(rr*.35,w+.006,steel,g);q.rotation.z=Math.PI/2;q.position.x=s*x}live.push(h=>g.position.copy(h[0]).add(h[1]).multiplyScalar(.5))}
      if(k==='grip'){const g=cyl(.014,1,steel,gear);g.rotation.z=Math.PI/2;live.push(h=>{g.scale.y=h[0].distanceTo(h[1])+.14;g.position.copy(h[0]).add(h[1]).multiplyScalar(.5)})}
      if(k==='band'){const g=cyl(.009,1,hot,gear);live.push(h=>{g.scale.y=h[0].distanceTo(h[1]);g.rotation.z=Math.PI/2;g.position.copy(h[0]).add(h[1]).multiplyScalar(.5)})}
      if(k==='db'||k==='dbz')for(const i of[0,1]){const g=new T.Group();gear.add(g);cyl(.014,.2,steel,g);for(const s of[-1,1]){const p=cyl(.052,.07,dark,g);p.position.y=s*.1}k==='db'?g.rotation.z=Math.PI/2:g.rotation.x=Math.PI/2;live.push(h=>g.position.copy(h[i]))}
      if(k==='gob'){const g=new T.Group();gear.add(g);cyl(.016,.22,steel,g);for(const s of[-1,1])cyl(.075,.08,dark,g).position.y=s*.12;live.push(h=>g.position.copy(h[0]).add(h[1]).multiplyScalar(.5))}
      if(k==='bench'){box(.28,.07,c-b,pad,0,a-.035,(b+c)/2);for(const z of[b+.1,c-.1]){box(.05,a-.07,.05,steel,0,(a-.07)/2,z);box(.36,.03,.06,steel,0,.015,z)}}
      if(k==='incl'){box(.3,.07,.32,pad,0,a-.03,b+.1);const o=box(.28,.78,.07,pad,0,0,0);o.rotation.x=c*R;const u=V(0,Math.cos(c*R),Math.sin(c*R)),n=V(0,Math.sin(c*R),-Math.cos(c*R));o.position.set(0,.56,b+.03).addScaledVector(u,.36).addScaledVector(n,.145);box(.05,a,.05,steel,0,a/2,b+.1);box(.05,.62,.05,steel,0,.31,b-.42);box(.06,.05,.72,steel,0,.025,b-.16)}
      if(k==='seat'){box(.34,.07,.4,pad,0,a-.035,b+.06);box(.07,a-.07,.07,steel,0,(a-.07)/2,b+.05);box(.36,.03,.3,steel,0,.015,b+.05)}
      if(k==='wall')box(1.5,2.1,.05,pad,0,1.05,a+(a<0?-.03:.03));
      if(k==='door'){for(const s of[-1,1])box(.09,2.2,.14,dark,s*a,1.1,b+.02);box(a*2+.09,.09,.14,dark,0,2.2,b+.02)}
      if(k==='proneb'){const o=box(.28,.72,.07,pad,0,.8,.1);o.rotation.x=47*R;box(.05,.72,.05,steel,0,.36,.2);box(.06,.05,.9,steel,0,.025,.05);for(const z of[.48,-.38])box(.4,.04,.06,steel,0,.02,z)}
      if(k==='pbar'){const g=cyl(.018,1.3,steel,gear);g.rotation.z=Math.PI/2;g.position.set(0,a,b);for(const s of[-1,1]){box(.07,a+.05,.07,dark,s*.66,(a+.05)/2,b);box(.1,.05,.8,dark,s*.66,.025,b)}}
      if(k==='hackm'){const o=box(.36,.8,.07,pad,0,0,0);o.rotation.x=-22*R;for(const s of[-1,1]){const l=box(.05,2.1,.05,steel,s*.3,.92,-.42);l.rotation.x=-22*R}const q=box(.6,.04,.4,dark,0,.06,.32);q.rotation.x=-22*R;const sh=[-1,1].map(s=>[box(.09,.05,.2,pad,0,0,0),s]);live.push(h=>{const y=(h[0].y+h[1].y)/2,z=(h[0].z+h[1].z)/2;o.position.set(0,y-.16,z-.18);for(const[p,s]of sh)p.position.set(s*.19,y+.07,z-.12)})}
      if(k==='hyper'){const o=box(.34,.32,.08,pad,0,.62,.08);o.rotation.x=45*R;const l=box(.06,1.05,.06,steel,0,.36,-.16);l.rotation.x=48*R;box(.06,.05,1.1,steel,0,.03,-.05);box(.4,.05,.06,steel,0,.03,.48);const q=box(.4,.04,.2,dark,0,.14,-.56);q.rotation.x=45*R;for(const s of[-1,1]){const c=cyl(.05,.16,dark,gear);c.rotation.z=Math.PI/2;c.position.set(s*.1,.34,-.5)}}
      if(k==='cable')wire(a,b);if(k==='rope')wire(a,b,true);
      if(k==='press'){box(.34,.07,.36,pad,0,.29,-.16);const o=box(.34,.75,.07,pad,0,0,0);o.rotation.x=-52*R;const u=V(0,Math.cos(52*R),-Math.sin(52*R)),n=V(0,-Math.sin(52*R),-Math.cos(52*R));o.position.set(0,.42,-.2).addScaledVector(u,.36).addScaledVector(n,.15);box(.06,.26,.4,steel,0,.13,-.2);
        const pl=box(.5,.42,.05,steel,0,0,0);pl.rotation.x=-45*R;const w=[-1,1].map(s=>{const p=cyl(.17,.09,dark,gear);p.rotation.z=Math.PI/2;return[p,s]});for(const s of[-1,1]){const rl=box(.04,1.3,.04,dark,s*.24,.62,.48);rl.rotation.x=45*R}
        live.push((h,f)=>{const c=V(0,(f[0].y+f[1].y)/2,(f[0].z+f[1].z)/2).add(V(0,.1,.02));pl.position.copy(c).add(V(0,.0,.02));for(const[p,s]of w)p.position.set(s*.32,c.y+.05,c.z+.07)})}
    }};
  let mv,id;
  const pose=t=>{const{A,B,M={}}=mv,ci=mv.circ,g=k=>k==='h'&&ci?[ci[0],ci[1]+ci[3]*Math.sin(t*2*Math.PI),ci[2]+ci[3]*Math.cos(t*2*Math.PI)]:mix(A[k],B[k],t,M[k]),[py,pz]=g('p'),a=(A.a+(B.a-A.a)*t)*R;
    torso.position.set(0,py,pz);torso.rotation.x=a;torso.updateMatrix();
    const H=[],F=[];
    [1,-1].forEach((s,i)=>{const mr=v=>V(v[0]*s,v[1],v[2]);
      const sh=V(s*D.sh,.46,-.005).applyMatrix4(torso.matrix),[el,ha,q]=i&&A.hl?ik(sh,V(...mix(A.hl,B.hl,t)),D.ua,D.fa,V(...(A.epl||[-1,-.5,0]))):ik(sh,mr(g('h')),D.ua,D.fa,mr(g('ep')));const fl=q.negate();place(arms[i][0],sh,el,fl);place(arms[i][1],el,ha,fl);H.push(ha);
      const hp=V(s*D.hip,0,0).applyMatrix4(torso.matrix),left=i&&A.fl,ft=left?V(...mix(A.fl,B.fl,t)):mr(g('f')),[kn,an,k]=ik(hp,ft,D.th,D.sn,left&&A.kpl?V(...A.kpl):mr(g('kp')));place(legs[i][0],hp,kn,k);place(legs[i][1],kn,an,k);
      const fd=left?mix(A.fdl,B.fdl,t):g('fd'),d=V(s*.12*(fd[1]>.8?1:0),fd[0],fd[1]).normalize();const up=V(0,fd[1],-fd[0]);const heel=an.clone().addScaledVector(up,-.03);place(legs[i][2],heel,heel.clone().add(d),up);F.push(an)});
    for(const f of live)f(H,F)};
  let az=0,el=0,cen=V(0,1,0),dist=5;
  const look=()=>{const c=Math.cos(el);cam.position.set(cen.x+dist*Math.sin(az)*c,cen.y+dist*Math.sin(el),cen.z+dist*Math.cos(az)*c);cam.lookAt(cen)};
  const bx=new T.Box3(),b2=new T.Box3();
  const fit=()=>{bx.makeEmpty();for(const t of mv.circ?[0,.25,.5,.75]:[0,.5,1]){pose(t);S.updateMatrixWorld();for(const o of[torso,...arms.flat(),...legs.flat()])bx.union(b2.setFromObject(o));if(mv.eq.length)for(const o of gear.children)if(o.type==='Group')bx.union(b2.setFromObject(o))}
    bx.getCenter(cen);const s=bx.getSize(V(0,0,0)),hw=Math.hypot(s.x*Math.cos(az),s.z*Math.sin(az))/2+.05,hh=s.y/2+.08,k=Math.tan(cam.fov*R/2);dist=Math.max(hh/k,hw/(k*cam.aspect))+Math.max(s.x,s.z)*.3;look()};
  const set=n=>{id=n;mv=MOVES[n];setGear(mv);for(const k in parts)for(const o of parts[k])o.material=mv.m.includes(k)?hot:mv.s.includes(k)?warm:k==='glutes'?dark:skin;az=mv.cam[0]*R;el=mv.cam[1]*R};
  const size=(w,h)=>{r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
  const cv=r.domElement;cv.style.cssText='width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab';
  let drag=null,host,play=true,t0=0,raf;
  cv.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)});
  cv.addEventListener('pointermove',e=>{if(!drag)return;az-=(e.clientX-drag[0])*.011;el=Math.max(-.05,Math.min(1.3,el+(e.clientY-drag[1])*.006));drag=[e.clientX,e.clientY];look();if(!play)r.render(S,cam)});
  for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>drag=null);
  const ro=new ResizeObserver(()=>{if(host?.clientWidth){size(host.clientWidth,host.clientHeight);const a=az,e=el;fit();az=a;el=e;look();r.render(S,cam)}});
  let ph=0,last=0;
  const loop=n=>{raf=requestAnimationFrame(loop);if(!host?.isConnected)return;const dt=Math.min(.05,(n-last)/1000);last=n;if(play){ph+=dt;pose(cyc(ph))}else if(!drag)return;r.render(S,cam)};
  // 1.2 s one way, short hold, 2 s back
  const cyc=x=>{const e=u=>u*u*(3-2*u);if(mv.circ)return x/2.4%1;if(mv.hold){x%=8;return x<2?e(x/2):x<6?1-.06*Math.sin((x-2)*Math.PI/2)**2:1-e((x-6)/2)}x%=4;return x<1.2?e(x/1.2):x<1.6?1:x<3.6?1-e((x-1.6)/2):0};
  return{
    show(el0,n,moving=true){if(host)ro.unobserve(host);host=el0;host.append(cv);set(n);size(host.clientWidth||300,host.clientHeight||300);fit();play=moving;ph=0;pose(moving?0:.5);r.render(S,cam);ro.observe(host);cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(loop)},
    toggle(){play=!play;return play},get playing(){return play},get id(){return id},
    spin(d){az+=d;look();r.render(S,cam)},
    thumb(n,px=200,t=.55){const keep=id,ks=[az,el];set(n);const pr=r.getPixelRatio();r.setPixelRatio(1);size(px,px);fit();pose(t);r.render(S,cam);const u=cv.toDataURL('image/webp',.8);r.setPixelRatio(pr);if(keep){set(keep);if(host){size(host.clientWidth||300,host.clientHeight||300)}fit();[az,el]=ks;look()}return u}
  };
}

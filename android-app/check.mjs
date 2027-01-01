// Opens the installed app on an emulator, walks through a few pages and takes screenshots.
import{execSync,execFileSync}from'node:child_process';import{writeFileSync}from'node:fs';
const sh=c=>execSync(c,{maxBuffer:5e7}).toString(),W=ms=>new Promise(r=>setTimeout(r,ms)),P='com.coachreda.cr1';
sh('adb install -r out/CR1-test.apk');sh(`adb shell am start -W -n ${P}/.MainActivity`);await W(20000);
const pid=sh(`adb shell pidof ${P}`).trim();sh(`adb forward tcp:9222 localabstract:webview_devtools_remote_${pid}`);
const page=(await(await fetch('http://localhost:9222/json')).json()).find(p=>p.type==='page'),ws=new WebSocket(page.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let n=0;const js=e=>new Promise((ok,no)=>{const id=++n,h=m=>{const d=JSON.parse(m.data);if(d.id!==id)return;ws.removeEventListener('message',h);d.result?.exceptionDetails?no(new Error(JSON.stringify(d.result.exceptionDetails))):ok(d.result.result.value)};ws.addEventListener('message',h);ws.send(JSON.stringify({id,method:'Runtime.evaluate',params:{expression:e,awaitPromise:true,returnByValue:true}}))});
const shot=k=>writeFileSync(`out/shot-${k}.png`,execFileSync('adb',['exec-out','screencap','-p'],{maxBuffer:5e7})),h1=()=>js("document.querySelector('h1')?.textContent");
const must=(name,v,want)=>{console.log(name,JSON.stringify(v));if(want!==undefined&&v!==want){shot('failed');console.error('expected',want);process.exitCode=1}};
// the emulator can be slow to deliver a key press: wait for the page, at most 12 seconds
const until=async e=>{const t=Date.now();let v;while(!(v=await js(e))&&Date.now()-t<12000)await W(300);console.log('ms',Date.now()-t);return v};
must('native',await js('Capacitor.isNativePlatform()'),true);must('welcome',await h1());must('3d canvas',await js("!!document.querySelector('.fig canvas')"),true);shot('1-welcome');
must('server answers',await until("import('./config.js').then(m=>fetch(m.CFG.url+'/auth/v1/health',{headers:{apikey:m.CFG.key}})).then(r=>r.status).catch(()=>0)"),200);
must('font',await js("document.fonts.load('700 16px Alexandria').then(f=>f.length>0)"),true);
await js("document.querySelector('[data-a=start]').click()");await W(1500);must('sign-up',await h1(),'Create your account');shot('2-signup');
sh('adb shell input keyevent 4');await W(1500);must('after back button',await until("!!document.querySelector('[data-a=start]')"),true);
await js("document.querySelector('[data-a=start]').click()");await W(1000);await js("document.querySelector('[data-a=doc][data-v=priv]').click()");await W(1000);must('privacy page',await h1(),'Privacy policy');sh('adb shell input keyevent 4');await W(1200);must('second page back',await until("!!document.querySelector('#am')"),true);sh('adb shell input keyevent 4');await W(1200);
await js("document.querySelector('[data-a=lang][data-v=ar]').click()");await W(1500);shot('3-arabic');must('wide',await js('document.documentElement.scrollWidth-innerWidth'),0);
// one press only; the emulator can be slow to report that the home screen is in front
sh('adb shell input keyevent 4');const t0=Date.now();let front=true;while(front&&Date.now()-t0<45000){await W(500);front=sh('adb shell dumpsys activity activities').match(/topResumedActivity.*/)?.[0].includes(P)??true}
console.log('waited ms',Date.now()-t0);if(front)console.log(sh('adb shell dumpsys activity activities | grep -iE "resumed|finishing" | head -8'),sh('adb logcat -d -t 400 | grep -iE "chromium|cr1|ActivityTask|Input" | tail -25'));must('still in front',front,false);must('app still running',sh(`adb shell pidof ${P}`).trim(),pid);ws.close();

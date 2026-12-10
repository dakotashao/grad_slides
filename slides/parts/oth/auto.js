/* slides only: plays the sign-in flow by itself — number, code, in, out — and steps aside while someone is using it */
(()=>{
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let busy=-1e9;
let on=0;addEventListener('pointerdown',e=>{if(e.isTrusted){on=1;busy=performance.now()}},true);addEventListener('pointermove',e=>{if(e.isTrusted&&on)busy=performance.now()},true);addEventListener('pointerout',e=>{if(e.isTrusted&&!e.relatedTarget)on=0},true);
const svg=()=>document.querySelector('.tile[data-c^="Flow"] svg');
const tap=(x,y)=>{const sv=svg();if(!sv)return;const m=sv.getScreenCTM(),p=new DOMPoint(x,y).matrixTransform(m);
  for(const t of ['pointerdown','pointerup'])sv.dispatchEvent(new PointerEvent(t,{clientX:p.x,clientY:p.y,bubbles:true,pointerId:9,pointerType:'touch'}))};
const key=d=>{const sv=svg();if(!sv)return null;const t=[...sv.querySelectorAll('text')].find(t=>t.textContent===d&&t.getBBox().y>300);if(!t)return null;const b=t.getBBox();return [b.x+b.width/2,b.y+b.height/2-3]};
const idle=()=>performance.now()-busy>3000;
async function wait(ms){const t0=performance.now();while(performance.now()-t0<ms){if(!idle())throw 'user';await sleep(50)}}
async function digits(str,gap){for(const d of str){const k=key(d);if(k)tap(...k);await wait(gap)}}
(async function run(){await sleep(1200);
 for(;;){try{
  while(!idle())await sleep(400);
  await digits('6265554417',230);await wait(700);tap(349,214);await wait(2600);
  await digits('482913',330);await wait(4200);tap(250,544);await wait(1800);
 }catch(e){await sleep(500)}}})();
})();

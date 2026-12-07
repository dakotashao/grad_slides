/* slides only: the list deletes and adds rows by itself, and steps aside while someone is using it */
(()=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));let busy=0;
addEventListener('pointerdown',e=>{if(e.isTrusted)busy=performance.now()},true);addEventListener('pointermove',e=>{if(e.isTrusted)busy=performance.now()},true);
const sv=()=>document.getElementById('x1');
const ev=(t,x,y)=>{const s=sv(),r=s.getBoundingClientRect(),vb=s.viewBox.baseVal;s.dispatchEvent(new PointerEvent(t,{clientX:r.left+x*r.width/vb.width,clientY:r.top+y*r.height/vb.height,bubbles:true,pointerId:6,pointerType:'mouse'}))};
const live=()=>[...sv().querySelectorAll('text')].filter(t=>t.textContent==='×').length;
const idle=()=>performance.now()-busy>6000;
async function tap(x,y){ev('pointermove',x,y);await sleep(450);ev('pointerdown',x,y)}
(async()=>{await sleep(1800);const plan=['d1','d2','a','a','d0','a','d3','a'];let i=0;for(;;){while(!idle())await sleep(400);
  const n=live(),bag=n*50-6,top=170-bag/2,step=plan[i++%plan.length];
  if(step[0]==='d'&&n>2){const j=Math.min(+step[1],n-1);await tap(80+240-22,top+j*50+22)}else if(n<5)await tap(200,170+bag/2+34);
  ev('pointermove',-50,-50);await sleep(1600)}})();})();

/* slides only: slides the Texture steps by itself — Gel, Lotion, Cream, Balm — and steps aside while someone is using it */
(()=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));let busy=-1e9;
let on=0;addEventListener('pointerdown',e=>{if(e.isTrusted){on=1;busy=performance.now()}},true);addEventListener('pointermove',e=>{if(e.isTrusted&&on)busy=performance.now()},true);addEventListener('pointerout',e=>{if(e.isTrusted&&!e.relatedTarget)on=0},true);
const sv=()=>{const s=document.getElementById('s2');if(s&&!s._pc){s._pc=1;s.setPointerCapture=function(i){try{Element.prototype.setPointerCapture.call(this,i)}catch(e){}}}return s},X0=20,X1=340,CY=380,cx=k=>X0+(k+.5)*(X1-X0)/4;
const ev=(t,x,y)=>{const s=sv(),p=new DOMPoint(x,y).matrixTransform(s.getScreenCTM());s.dispatchEvent(new PointerEvent(t,{clientX:p.x,clientY:p.y,bubbles:true,pointerId:5,pointerType:'mouse'}))};
const idle=()=>performance.now()-busy>3000;
async function drag(a,b){ev('pointerdown',cx(a),CY);const n=18;for(let i=1;i<=n;i++){const u=i/n,e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;ev('pointermove',cx(a)+(cx(b)-cx(a))*e,CY);await sleep(30)}ev('pointerup',cx(b),CY)}
(async()=>{await sleep(1500);let k=1;for(;;){for(const t of [2,3,1,0,1]){while(!idle())await sleep(400);await drag(k,t);k=t;await sleep(1700)}}})();})();

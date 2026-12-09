/* Lets a slide (and any frame inside it) pass presenting keys, swipes and sideways scrolls up to the deck. */
(function(){
  const top=window.top;if(top===window)return;
  const KEYS=['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','PageDown','PageUp',' ','Home','End','f','F','g','G','o','O','m','M','n','N','Escape'];
  addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input,textarea,[contenteditable]'))return;
    if(KEYS.includes(e.key)){e.preventDefault();top.postMessage({deck:'key',key:e.key},'*')}},true);
  let x0=null,y0=0;
  addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
  addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;
    if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)top.postMessage({deck:'go',d:dx<0?1:-1},'*')},{passive:true});
  addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY))top.postMessage({deck:'wheel',dx:e.deltaX},'*')},{passive:true});
  addEventListener('mousemove',()=>top.postMessage({deck:'move'},'*'),{passive:true});
  /* sound off from the deck: every sound in this frame goes through one gain per audio context, set to 0 while the deck is muted */
  if(window.AudioNode&&window.AudioDestinationNode&&!AudioNode.prototype.__deckWrap){const C=AudioNode.prototype.connect,G=[];AudioNode.prototype.__deckWrap=1;
    const isMuted=()=>{try{return !!top.__deckMuted}catch(e){return false}};
    AudioNode.prototype.connect=function(d,...a){if(d instanceof AudioDestinationNode){const x=d.context;let g=x.__deckGain;if(!g){g=x.createGain();C.call(g,d);x.__deckGain=g;g.gain.value=isMuted()?0:1;G.push(g)}C.call(this,g,...a);return d}return C.call(this,d,...a)};
    setInterval(()=>{const v=isMuted()?0:1;G.forEach(g=>{if(g.gain.value!==v)g.gain.value=v})},250)}
})();

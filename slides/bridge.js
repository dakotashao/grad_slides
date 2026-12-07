/* Lets a slide (and any frame inside it) pass presenting keys, swipes and sideways scrolls up to the deck. */
(function(){
  const top=window.top;if(top===window)return;
  const KEYS=['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','PageDown','PageUp',' ','Home','End','f','F','g','G','o','O','Escape'];
  addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input,textarea,[contenteditable]'))return;
    if(KEYS.includes(e.key)){e.preventDefault();top.postMessage({deck:'key',key:e.key},'*')}},true);
  let x0=null,y0=0;
  addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
  addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;
    if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)top.postMessage({deck:'go',d:dx<0?1:-1},'*')},{passive:true});
  addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY))top.postMessage({deck:'wheel',dx:e.deltaX},'*')},{passive:true});
  addEventListener('mousemove',()=>top.postMessage({deck:'move'},'*'),{passive:true});
})();

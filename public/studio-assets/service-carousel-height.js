(()=>{
 const track=document.getElementById('service-track');
 if(!track)return;
 const cards=[...track.children].filter(el=>el.classList.contains('service'));
 if(!cards.length)return;
 let frame=0;
 const update=()=>{
  frame=0;
  const left=track.scrollLeft,right=left+track.clientWidth;
  let nearest=cards.reduce((a,b)=>Math.abs(b.offsetLeft-left)<Math.abs(a.offsetLeft-left)?b:a);
  const visible=cards.filter(card=>Math.min(right,card.offsetLeft+card.offsetWidth)-Math.max(left,card.offsetLeft)>=card.offsetWidth*.5);
  if(!visible.includes(nearest))visible.push(nearest);
  const style=getComputedStyle(track);
  const height=Math.ceil(Math.max(...visible.map(card=>card.offsetHeight))+(parseFloat(style.paddingTop)||0)+(parseFloat(style.paddingBottom)||0));
  if(height>0&&Math.abs(parseFloat(track.style.height||'0')-height)>1)track.style.height=height+'px';
 };
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};
 track.addEventListener('scroll',schedule,{passive:true});
 window.addEventListener('resize',schedule,{passive:true});
 track.addEventListener('load',schedule,true);
 track.addEventListener('focusin',schedule);
 if('ResizeObserver' in window){const observer=new ResizeObserver(schedule);cards.forEach(card=>observer.observe(card));}
 if(document.fonts)document.fonts.ready.then(schedule);
 schedule();
})();
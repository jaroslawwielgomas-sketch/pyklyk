(()=>{
 const reviews=[...document.querySelectorAll('.testimonial')], pager=document.querySelector('.review-pager');
 const select=n=>reviews.forEach((review,i)=>{
  review.hidden=i!==n;
  pager.children[i].setAttribute('aria-pressed',String(i===n));
 });
 reviews.forEach((review,i)=>{
  const button=document.createElement('button');
  button.type='button';
  button.setAttribute('aria-label','Opinia '+(i+1)+' z '+reviews.length);
  button.onclick=()=>select(i);
  pager.append(button);
 });
 select(0);
 const box=document.querySelector('.quotes');
 let start;
 box.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
 box.addEventListener('touchend',e=>{
  if(!start)return;
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
  start=null;
  if(Math.abs(dx)>50 && Math.abs(dx)>2*Math.abs(dy)){
   select((reviews.findIndex(r=>!r.hidden)+(dx<0?1:-1)+reviews.length)%reviews.length);
  }
 },{passive:true});
 const dialog=document.querySelector('#zoom'), photos=[...document.querySelectorAll('.gallery-shot img')];
 const target=dialog.querySelector('img');
 let current=0;
 function show(n){
  current=(n+photos.length)%photos.length;
  target.src=photos[current].src;
  target.alt=photos[current].alt;
  dialog.querySelector('span').textContent=(current+1)+' / '+photos.length;
 }
 photos.forEach((photo,i)=>photo.closest('button').onclick=()=>{show(i);dialog.showModal()});
 dialog.querySelector('.close').onclick=()=>dialog.close();
 dialog.querySelector('#prev').onclick=()=>show(current-1);
 dialog.querySelector('#next').onclick=()=>show(current+1);
 dialog.onkeydown=e=>{
  if(e.key==='ArrowRight')show(current+1);
  if(e.key==='ArrowLeft')show(current-1);
 };
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
})();

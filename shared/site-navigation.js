(()=> {
  const header = document.querySelector('.pyk-site-header');
  if (!header) return;
  const nav = header.querySelector('.site-nav'), toggle = header.querySelector('.site-toggle'), offer = nav.querySelector('details');
  const media = matchMedia('(max-width:1050px)');
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
  function setOpen(open, focus=false) {
    open = open && media.matches;
    header.style.setProperty('--site-menu-top', Math.ceil(header.getBoundingClientRect().bottom + 8) + 'px');
    header.toggleAttribute('data-open',open);
    nav.toggleAttribute('data-open',open);
    document.body.classList.toggle('site-menu-open',open);
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Zamknij menu':'Otwórz menu');
    nav.inert = media.matches && !open;
    if (!open) offer.open=false;
    if (focus) toggle.focus({preventScroll:true});
  }
  toggle.addEventListener('click',()=>setOpen(!isOpen()));
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setOpen(false)));
  document.addEventListener('click',e=>{
    if (isOpen() && !nav.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
    if (!media.matches && !offer.contains(e.target)) offer.open=false;
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){
      if(offer.open){offer.open=false;offer.querySelector('summary').focus()}
      else if(isOpen())setOpen(false,true);
    }
    if(e.key==='Tab'&&isOpen()){
      const items=[toggle,...nav.querySelectorAll('a,summary')].filter(el=>el.getClientRects().length);
      const i=items.indexOf(document.activeElement);
      e.preventDefault();items[(i+(e.shiftKey?-1:1)+items.length)%items.length].focus();
    }
  });
  media.addEventListener('change',()=>setOpen(false));
  setOpen(false);
})();

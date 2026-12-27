(() => {
  'use strict';
  const one = (selector, root = document) => root.querySelector(selector);
  const many = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const burger = one('.burger');
  const nav = one('#menu-glowne');
  const offer = one('.offer-nav');
  if (burger && nav && offer) {
  function setNav(open) {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu');
    if (!open) offer.open = false;
  }
  burger.addEventListener('click', () => setNav(!nav.classList.contains('open')));
  document.addEventListener('click', e => {
    if (!offer.contains(e.target)) offer.open = false;
    if (e.target.closest('a') || !e.target.closest('#naglowek')) setNav(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (offer.open) {
      offer.open = false;
      one('summary', offer).focus();
    } else if (nav.classList.contains('open')) {
      setNav(false);
      burger.focus();
    }
  });
  one('#naglowek').addEventListener('focusout', e => {
    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setNav(false);
  });
  matchMedia('(max-width:1050px)').addEventListener('change', () => setNav(false));

  }
const menu = one('#menu-dialog');
  function showCard(card, extras = false) {
    many('.choice').forEach(button => button.setAttribute('aria-pressed', String(button.getAttribute('aria-controls') === card)));
    many('.full-card').forEach(section => { section.hidden = section.id !== card; });
    const panel = one('#' + card);
    many('details', panel).forEach((item, index) => {
      item.open = extras ? index >= 3 : index === 0;
    });
    const scroll = one('.menu-scroll');
    scroll.scrollTop = 0;
    if (extras) {
      const title = one('h3', panel);
      scroll.scrollTop = title.getBoundingClientRect().top - scroll.getBoundingClientRect().top - 14;
    }
  }
  many('[data-card]').forEach(button => button.addEventListener('click', () => {
    menu.showModal();
    showCard(button.dataset.card, button.dataset.packages === 'true');
  }));
  many('.choice').forEach(button => button.addEventListener('click', () => showCard(button.getAttribute('aria-controls'))));
  many('dialog').forEach(dialog => {
    one('.close', dialog).addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => {
      if (e.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
    });
  });

  const zoom = one('#zoom');
  const photos = many('.gallery-shot');
  let index = 0;
  function viewPhoto(i) {
    index = (i + photos.length) % photos.length;
    const source = one('img', photos[index]);
    const img = one('#enlarged');
    img.src = source.src;
    img.alt = source.alt;
    one('.image-ctrl span').textContent = (index + 1) + ' / ' + photos.length;
  }
  photos.forEach((photo, i) => photo.addEventListener('click', () => {
    viewPhoto(i);
    zoom.showModal();
  }));
  one('#next').addEventListener('click', () => viewPhoto(index + 1));
  one('#prev').addEventListener('click', () => viewPhoto(index - 1));
  zoom.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') viewPhoto(index - 1);
    if (e.key === 'ArrowRight') viewPhoto(index + 1);
  });
  function swipe(root, change) {
    let start;
    root.addEventListener('touchstart', e => { start = e.touches.length === 1 ? e.touches[0] : null; }, {passive:true});
    root.addEventListener('touchend', e => {
      if (!start) return;
      const x = start.clientX - e.changedTouches[0].clientX;
      const y = start.clientY - e.changedTouches[0].clientY;
      if (Math.abs(x) > 46 && Math.abs(x) > 1.6 * Math.abs(y)) change(Math.sign(x));
      start = null;
    }, {passive:true});
  }
  swipe(zoom, n => viewPhoto(index + n));

  const reviews = many('.testimonial');
  let current = 0;
  const dots = reviews.map((review, i) => {
    const button = document.createElement('button');
    button.setAttribute('aria-label', 'Opinia ' + (i + 1) + ' z ' + reviews.length);
    button.addEventListener('click', () => selectReview(i));
    one('.review-pager').appendChild(button);
    return button;
  });
  function selectReview(n) {
    current = (n + reviews.length) % reviews.length;
    reviews.forEach((el, i) => {
      el.hidden = i !== current;
      dots[i].setAttribute('aria-pressed', String(i === current));
    });
  }
  selectReview(0);
  swipe(one('.quotes'), n => selectReview(current + n));
})();

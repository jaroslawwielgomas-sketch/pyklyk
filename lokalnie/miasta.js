(() => {
  'use strict';
  const city = document.querySelector('#city-dialog');
  const picker = document.querySelector('.pick-place');
  if (typeof city.showModal === 'function') {
    picker.addEventListener('click', event => {
      event.preventDefault();
      city.showModal();
    });
    city.querySelectorAll('a').forEach(link => link.addEventListener('click', () => city.close()));
  }
  document.querySelectorAll('.testimonial').forEach(el => {
    if (el.querySelector('blockquote').textContent.length > 370) el.classList.add('long-quote');
  });
})();

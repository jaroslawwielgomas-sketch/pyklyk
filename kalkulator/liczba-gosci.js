/* The exact input remains the source of truth for pricing and captured leads. */
(() => {
  'use strict';
  const exact = document.getElementById('guestCount');
  const slider = document.getElementById('guestCountSlider');
  if (!exact || !slider) return;

  function syncFromExact() {
    if (exact.value === '' || !Number.isFinite(exact.valueAsNumber)) return;
    // Position the thumb at the nearest ten; the exact input remains unchanged.
    // Do not write that rounded value back into an exact count such as 137.
    const clamped = Math.max(Number(slider.min), Math.min(Number(slider.max), exact.valueAsNumber));
    slider.value = String(Math.round(clamped / Number(slider.step)) * Number(slider.step));
  }
  function syncFromSlider(event) {
    exact.value = slider.value;
    exact.dispatchEvent(new Event(event.type, { bubbles: true }));
    event.stopPropagation();
  }
  exact.addEventListener('input', syncFromExact);
  exact.addEventListener('change', syncFromExact);
  slider.addEventListener('input', syncFromSlider);
  slider.addEventListener('change', syncFromSlider);
  exact.form?.addEventListener('reset', () => setTimeout(syncFromExact, 0));
  // Refresh after browser autofill or restoring a page from the back/forward cache.
  window.addEventListener('pageshow', syncFromExact);
  syncFromExact();
})();

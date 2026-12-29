/* Client-side progress only. Pricing and lead delivery remain in the calculator. */
(() => {
  'use strict';
  const form = document.getElementById('quoteForm');
  const ready = document.getElementById('configurationReady');
  const bar = document.getElementById('quoteProgressBar');
  const fill = document.getElementById('quoteProgressFill');
  const counter = document.getElementById('quoteProgressCount');
  const steps = Array.from(document.querySelectorAll('[data-progress-step]'));
  const resultLabel = document.getElementById('quoteProgressResultLabel');
  const next = document.getElementById('quoteProgressNext');
  if (!form || !ready || !bar || steps.length !== 6) return;

  // One funnel per page load, even after hiding and reopening the result.
  let started = false, measuredQuote = false;
  const measuredSteps = new Set();
  function measureProgress() {
    if (!window.PykAnalytics) return;
    if (!started) { started = true; window.PykAnalytics?.track("calculator_start", "calculator"); }
    const c = configuration();
    const done = [c.eventReady, c.locationReady, c.menuReady, c.emailReady];
    done.forEach((complete, i) => {
      if (complete && done.slice(0, i).every(Boolean) && !measuredSteps.has(i)) {
        measuredSteps.add(i); window.PykAnalytics?.track("calculator_step", "calculator", {step:i+1});
      }
    });
  }
  form.addEventListener("input", measureProgress);
  form.addEventListener("change", measureProgress);
  let quoteShown = false, contacted = false, individualSent = false;
  function configuration() {
    const value = name => form.elements.namedItem(name)?.value.trim() || '';
    const guests = Number(value('guests'));
    const date = value('date');
    const dateValue = new Date(date + 'T00:00:00');
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const eventReady = Number.isInteger(guests) && guests > 0 && date !== '' &&
      Number.isFinite(dateValue.getTime()) && dateValue >= today;
    const distance = value('distance');
    const locationReady = value('location') !== '' && distance !== '' &&
      Number.isFinite(Number(distance)) && Number(distance) >= 0;
    // The Standard menu is a complete choice; paid add-ons are optional.
    const menuReady = Boolean(form.querySelector('input[name="bar"]:checked'));
    const email = form.elements.namedItem('email');
    const emailReady = email.value.trim() !== '' && email.validity.valid &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
    const individual = (guests > 0 && guests < 50) || guests > 230 || (date !== '' && Number(date.slice(0, 4)) >= 2031);
    return { eventReady, locationReady, menuReady, emailReady, individual };
  }
  function text(element, value) { if (element.textContent !== value) element.textContent = value; }
  function render() {
    const config = configuration();
    const configured = config.eventReady && config.locationReady && config.menuReady;
    ready.hidden = !configured;
    text(ready, config.individual
      ? 'Twoja konfiguracja jest gotowa. Podaj e-mail, a przygotujemy dla Ciebie indywidualną wycenę.'
      : 'Twoja konfiguracja jest gotowa. Podaj e-mail, a natychmiast zobaczysz cenę i otrzymasz wycenę na skrzynkę.');
    text(resultLabel, config.individual ? 'Poproś o wycenę' : 'Twoja wycena');
    const completed = [config.eventReady, config.locationReady, config.menuReady,
      config.emailReady, quoteShown || individualSent, contacted];
    const count = completed.filter(Boolean).length;
    text(counter, count + ' z 6 kroków');
    bar.setAttribute('aria-valuenow', String(count));
    bar.setAttribute('aria-valuetext', count + ' z 6 kroków');
    fill.style.width = (count / completed.length * 100) + '%';
    const firstIncomplete = completed.indexOf(false);
    steps.forEach((step, index) => {
      step.classList.toggle('is-complete', completed[index]);
      if (index === firstIncomplete) step.setAttribute('aria-current', 'step');
      else step.removeAttribute('aria-current');
    });
    const prompts = [
      'Uzupełnij liczbę gości i termin wesela.',
      'Podaj lokalizację i dystans od Warszawy.',
      'Wybierz bar i kartę drinków. Pakiety dodatkowe są opcjonalne.',
      'Podaj e-mail, na który otrzymasz podsumowanie.',
      config.individual ? 'Wyślij zapytanie — przygotujemy indywidualną wycenę.' : 'Kliknij „Poznaj cenę drink baru”.',
      'Znasz już cenę. Zapytaj o dostępność terminu lub zadzwoń.'
    ];
    text(next, count === completed.length
      ? (individualSent ? 'Zapytanie wysłane. Przygotujemy indywidualną wycenę.' : 'Dziękujemy za kontakt w sprawie oferty.')
      : prompts[firstIncomplete]);
  }
  window.PykQuoteFlow = {
    update: render,
    hideQuote() { quoteShown = false; contacted = false; individualSent = false; render(); },
    showQuote(customerView) {
      if (customerView && !measuredQuote && window.PykAnalytics) {
        measureProgress();
        measuredQuote = true;
        window.PykAnalytics.track("quote_view", "calculator");
      }
      quoteShown = true; contacted = false; individualSent = false; render();
    },
    contactConfirmed(individual = false) {
      if (!quoteShown && !individual) return;
      if (individual) individualSent = true;
      contacted = true; render();
    }
  };
  form.addEventListener('input', render);
  form.addEventListener('change', render);
  form.addEventListener('reset', () => setTimeout(() => window.PykQuoteFlow.hideQuote(), 0));
  window.addEventListener('pageshow', render);
  window.addEventListener('pyk:offer-contact', () => window.PykQuoteFlow.contactConfirmed());
  document.getElementById('quoteSummary')?.addEventListener('click', event => {
    const link = event.target.closest('a[href^="tel:"]');
    if (link && quoteShown) window.PykQuoteFlow.contactConfirmed();
  });
  render();
})();

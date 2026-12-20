/* GA4: basic consent mode. No Google script or event before consent. */
(() => {
  'use strict';
  if (window.PykAnalytics) return;
  const id = 'G-DXDJ0NEXCQ';
  const key = 'pyk-analytics-consent-v1';
  const lifetime = 180 * 86400000;
  let timingBox;
  let allowed = false, loaded = false, panel, settings;
  const events = new Set(['phone_prompt_view', 'generate_lead', 'callback_declined', 'callback_closed', 'phone_click', 'email_click', 'calculator_start', 'calculator_step', 'quote_view', 'phone_submit', 'phone_prompt_dismiss']);
  const sources = new Set(['conversation', 'calculator', 'website']);
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('consent', 'default', {
    analytics_storage: 'denied', ad_storage: 'denied',
    ad_user_data: 'denied', ad_personalization: 'denied'
  });
  function read() {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      return saved && Date.now() - saved.at < lifetime && typeof saved.allowed === 'boolean' ? saved.allowed : null;
    } catch (_) { return null; }
  }
  function clearCookies() {
    const host = location.hostname.split('.');
    const domains = ['', location.hostname, '.' + location.hostname];
    if (host.length > 2) domains.push('.' + host.slice(-2).join('.'));
    const parts = location.pathname.split('/').filter(Boolean);
    const paths = ['/', ...parts.map((_, i) => '/' + parts.slice(0, i + 1).join('/'))];
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.trim().split('=')[0];
      if (!/^_ga(?:_|$)/.test(name)) continue;
      for (const domain of domains) for (const path of paths) {
        document.cookie = name + '=; Max-Age=0; Path=' + path + (domain ? '; Domain=' + domain : '') + '; SameSite=Lax';
      }
    }
  }
  function apply(value) {
    allowed = value;
    window['ga-disable-' + id] = !value;
    if (value) {
      window.gtag('consent', 'update', {analytics_storage: 'granted'});
      if (!loaded) {
        loaded = true;
        window.gtag('js', new Date());
        window.gtag('config', id, {page_location: location.origin + location.pathname, ...(window.PykAttribution?.analyticsCampaign() || {})});
        const script = document.createElement('script');
        script.async = true;
        script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
        document.head.append(script);
      }
    } else {
      if (loaded) window.gtag('consent', 'update', {analytics_storage: 'denied'});
      clearCookies();
      // Remove the already loaded runtime when consent is withdrawn.
      if (loaded) location.reload();
    }
  }
  function choose(value) {
    try { localStorage.setItem(key, JSON.stringify({allowed: value, at: Date.now(), quoteTiming: value && timingBox.checked})); } catch (_) {}
    window.dispatchEvent(new Event('pyk-consent-change'));
    panel.hidden = true;
    settings.focus({preventScroll: true});
    apply(value);
  }
  window.PykAnalytics = {
    track(name, source, details = {}) {
      if (!allowed || !events.has(name) || !sources.has(source)) return;
      // Fixed event names and source only; never form values or contact details.
      const params = {form_source: source, page_location: location.origin + location.pathname};
      if (Number.isInteger(details.step) && details.step >= 1 && details.step <= 6) params.step = details.step;
      if (['decline', 'close_button', 'escape'].includes(details.dismiss_method)) params.dismiss_method = details.dismiss_method;
      window.gtag('event', name, params);
    }
  };
  function mount() {
    const host = document.createElement('div');
    const shadow = host.attachShadow({mode: 'open'});
    shadow.innerHTML = `<style>
      :host{position:relative;z-index:2147483000;font:14px/1.5 system-ui,sans-serif;color:#2a241c}
      *{box-sizing:border-box}[hidden]{display:none!important}
      section{max-height:90vh;overflow:auto;position:fixed;bottom:20px;left:16px;right:16px;margin:auto;max-width:640px;padding:20px;background:#fcf8f0;border:1px solid #dac9ac;border-radius:16px;box-shadow:0 6px 36px #0003}
      h2{font-size:19px;line-height:1.3;margin:0 0 8px}p{margin:0 0 14px}a{color:inherit}
      .actions{display:flex;gap:12px}button{font:inherit;cursor:pointer;border:1px solid #75542d;border-radius:8px;min-height:44px;background:#fffdf8;color:#2a241c;padding:10px 16px}
      .actions button{flex:1}button:focus-visible,a:focus-visible{outline:3px solid #e81a41;outline-offset:3px}
      #settings{display:block;margin:16px auto;padding:8px 14px;font-size:12px}
      @media(max-width:480px){section{bottom:12px;padding:16px}.actions{gap:8px}}
      @media print{:host{display:none}}
    </style>
    <button id="settings" type="button">Ustawienia statystyk</button>
    <section aria-label="Zgoda na statystyki" hidden><h2>Pomóż nam ulepszać stronę</h2>
    <p>Za Twoją zgodą użyjemy Google Analytics, by sprawdzać odwiedziny i działanie formularzy. Wybór jest dobrowolny i możesz go zmienić. <a href="/polityka-prywatnosci.html">Polityka prywatności</a>.</p>
    <label style="display:flex;align-items:flex-start;gap:8px;margin-bottom:14px"><input type="checkbox" id="timing" autocomplete="off" style="flex:none;width:18px;height:18px">Dodatkowo zgadzam się, by Pyk Łyk przez 12 godzin mierzył czas w kalkulatorze i liczbę zmian oraz przeliczeń i przypisał te dane do mojego zapytania, aby ocenić zainteresowanie ofertą. Opcjonalne.</label>
    <div class="actions"><button id="decline" type="button">Bez statystyk</button><button id="accept" type="button">Zgadzam się</button></div></section>`;
    document.body.append(host);
    panel = shadow.querySelector('section');
    settings = shadow.getElementById('settings');
    timingBox = shadow.getElementById('timing');
    timingBox.checked = false;
    settings.onclick = () => {
      if (panel.hidden) {
        timingBox.checked = false;
        try {
          const saved = JSON.parse(localStorage.getItem(key));
          timingBox.checked = !!(saved?.allowed && saved.quoteTiming && Date.now()-saved.at < 43200000);
        } catch (_) {}
      }
      panel.hidden = !panel.hidden; if (!panel.hidden) shadow.getElementById('decline').focus(); };
    shadow.getElementById('decline').onclick = () => choose(false);
    shadow.getElementById('accept').onclick = () => choose(true);
    const saved = read();
    panel.hidden = saved !== null;
    apply(saved === true);
    document.addEventListener('click', event => {
      const link = event.composedPath().find(el => el?.matches?.('a[href^="tel:"]'));
      if (event.composedPath().some(el => el?.matches?.('a[href^="mailto:"]'))) window.PykAnalytics.track('email_click', 'website');
      if (link) window.PykAnalytics.track('phone_click', location.pathname.startsWith('/kalkulator') ? 'calculator' : 'website');
    });
    window.addEventListener('storage', event => {
      if (event.key !== key && event.key !== null) return;
      const value = read(); panel.hidden = value !== null; apply(value === true);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, {once:true});
  else mount();
})();

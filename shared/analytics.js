/* GA4: basic consent mode. No Google script or event before consent. */
(() => {
  'use strict';
  if (window.PykAnalytics) return;
  const id = 'G-DXDJ0NEXCQ';
  const key = 'pyk-analytics-consent-v1';
  const lifetime = 180 * 86400000;
  let timingBox, gaBox, options, actions;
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
      const c = JSON.parse(localStorage.getItem(key));
      const age = Date.now() - c.at;
      if (!Number.isSafeInteger(c.at) || !(age >= 0 && age < lifetime) || typeof c.allowed !== 'boolean') return null;
      const at = c.timingAt ?? c.at;
      const valid = Number.isSafeInteger(at) && Date.now() >= at && Date.now() - at < 43200000;
      return {ga:c.allowed, timingAt:c.quoteTiming === true && (c.version === 2 || c.allowed) && valid ? at : 0};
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
  function choose(value, timing) {
    const now = Date.now();
    const timingAt = timing ? (read()?.timingAt || now) : 0;
    try {
      localStorage.setItem(key, JSON.stringify({version:2,allowed:value,at:now,quoteTiming:timing,timingAt}));
    } catch (_) {
      try { localStorage.removeItem(key); } catch (_) {}
    }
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
      .actions button{flex:1;min-width:0;padding:10px 6px}
      #actions{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:1fr}
      #actions button{font-weight:600;overflow-wrap:anywhere}
      #accept{background:#176040;border-color:#176040;color:#fff}
      #decline,#custom{background:#fcf8f0;border-color:#543c29;color:#30251d}
      #save{background:#543c29;color:#fff}
      label{display:flex;align-items:flex-start;gap:10px;padding:10px 0;cursor:pointer}
      input{width:20px;height:20px;flex:none;accent-color:#543c29}
      #options .actions{margin-top:12px}
      @media(max-width:560px){#actions{grid-template-columns:1fr;gap:8px}}
      @media(max-width:340px){.actions button{flex-basis:100%}}
      button:focus-visible,a:focus-visible{outline:3px solid #e81a41;outline-offset:3px}
      #settings{display:block;margin:16px auto;padding:8px 14px;font-size:12px}
      @media(max-width:480px){section{bottom:12px;padding:16px}.actions{gap:8px}}
      @media print{:host{display:none}}
    </style>
    <button id="settings" type="button">Ustawienia statystyk</button>
    <section aria-label="Zgoda na statystyki" hidden><h2>Pomóż nam ulepszać stronę</h2>
    <p>Za Twoją zgodą używamy Google Analytics, by ulepszać stronę. Możemy też połączyć czas w kalkulatorze i liczbę zmian wyceny z Twoim zapytaniem, by ocenić zainteresowanie ofertą. Wybór nie wpływa na cenę. <a href="/polityka-prywatnosci.html">Polityka prywatności</a></p>
    <div id="actions" class="actions">
      <button id="accept" type="button">Akceptuję wszystko</button>
      <button id="decline" type="button">Odrzucam wszystko</button>
      <button id="custom" type="button">Dostosuj</button>
    </div>
    <div id="options" hidden>
      <label><input id="ga" type="checkbox" autocomplete="off"><span><strong>Google Analytics</strong><br>Statystyki odwiedzin, źródeł ruchu i działania formularzy.</span></label>
      <label><input id="timing" type="checkbox" autocomplete="off"><span><strong>Pomiar przy Twoim zapytaniu</strong><br>Przez 12 godzin mierzymy czas przed i po wycenie, widoczność pakietów oraz liczbę zmian i przeliczeń. Wyniki zapisujemy przy Twoim zapytaniu.</span></label>
      <div class="actions"><button type="button" id="save">Zapisz wybór</button><button type="button" id="back">Wróć</button></div>
    </div></section>`;
    document.body.append(host);
    panel = shadow.querySelector('section');
    settings = shadow.getElementById('settings');
    const byId = id => shadow.getElementById(id);
    timingBox = byId('timing');
    gaBox = byId('ga');
    options = byId('options');
    actions = byId('actions');
    function view(custom) {
      options.hidden = !custom;
      actions.hidden = custom;
      if (custom) {
        const saved = read();
        gaBox.checked = !!saved?.ga;
        timingBox.checked = !!saved?.timingAt;
        gaBox.focus({preventScroll:true});
      }
    }
    settings.onclick = () => {
      panel.hidden = !panel.hidden;
      if (!panel.hidden) {
        view(false);
        byId('custom').focus({preventScroll:true});
      }
    };
    byId('decline').onclick = () => choose(false,false);
    byId('accept').onclick = () => choose(true,true);
    byId('custom').onclick = () => view(true);
    byId('back').onclick = () => { view(false); byId('custom').focus(); };
    byId('save').onclick = () => choose(gaBox.checked,timingBox.checked);
    function refresh() {
      const saved = read();
      view(false);
      panel.hidden = saved !== null;
      apply(!!saved?.ga);
    }
    refresh();
    window.addEventListener('pageshow', event => { if (event.persisted) refresh(); });
    document.addEventListener('click', event => {
      const link = event.composedPath().find(el => el?.matches?.('a[href^="tel:"]'));
      if (event.composedPath().some(el => el?.matches?.('a[href^="mailto:"]'))) window.PykAnalytics.track('email_click', 'website');
      if (link) window.PykAnalytics.track('phone_click', location.pathname.startsWith('/kalkulator') ? 'calculator' : 'website');
    });
    window.addEventListener('storage', event => {
      if (event.key !== key && event.key !== null) return;
      refresh();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, {once:true});
  else mount();
})();

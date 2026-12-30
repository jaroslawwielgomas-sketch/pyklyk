/* Campaign attribution: first-party links and lead metadata only. No cookies or network calls. */
(() => {
  'use strict';
  if (window.PykAttribution) return;
  const names = ['utm_source','utm_medium','utm_campaign','utm_content'];
  const allowed = /^[a-z0-9][a-z0-9_.-]{0,119}$/i;
  const origin = location.origin;
  const incoming = new URL(location.href);
  const tags = new URLSearchParams();
  for (const name of names) {
    const value = incoming.searchParams.get(name);
    if (value && allowed.test(value)) tags.set(name, value);
  }
  // Recognize a few unambiguous referring platforms when there is no explicit source.
  if (!tags.has('utm_source')) {
    const known = {'chatgpt.com':'chatgpt','chat.openai.com':'chatgpt','weselezklasa.pl':'weselezklasa','facebook.com':'facebook','l.facebook.com':'facebook','lm.facebook.com':'facebook','m.facebook.com':'facebook','instagram.com':'instagram','l.instagram.com':'instagram','wedding.pl':'wedding.pl','internetowetargislubne.pl':'internetowe_targi_slubne'};
    try {
      const host = new URL(document.referrer).hostname.toLowerCase().replace(/^www\./,'');
      if (Object.prototype.hasOwnProperty.call(known,host)) {
        tags.set('utm_source',known[host]); tags.set('utm_medium','referral');
      }
    } catch (_) {}
  }
  // Meta click IDs alone cannot distinguish Instagram from Facebook.
  // Keep the existing Facebook bucket only as a fallback and mark inferred clicks.
  if (!tags.has('utm_source') && incoming.hash !== '#oferta-pdf' && incoming.searchParams.get('fbclid')?.trim()) {
    tags.set('utm_source','facebook');
    if (!tags.has('utm_medium')) tags.set('utm_medium','referral');
    if (!tags.has('utm_content')) tags.set('utm_content','fbclid');
  }
  function decorate(root = document) {
    if (!tags.has('utm_source')) return;
    root.querySelectorAll('a[href]').forEach(a => {
      const raw = a.getAttribute('href');
      if (!raw || raw.startsWith('#') || a.hasAttribute('download')) return;
      try {
        const target = new URL(raw, location.href);
        if (target.origin !== origin || !/^\/(?:$|kalkulator(?:\/|\.html$)|barman-na-[a-z-]+\/?$|drink-bar-[a-z-]+\/?$|blog(?:\/|$))/.test(target.pathname)) return;
        if (target.searchParams.has('utm_source')) return;
        for (const [k,v] of tags) if (!target.searchParams.has(k)) target.searchParams.set(k,v);
        a.setAttribute('href', target.pathname+target.search+target.hash);
      } catch (_) {}
    });
  }
  function leadUrl(keepOther = false) {
    const url = new URL(location.href);
    if (!keepOther) { url.search=''; url.hash=''; }
    for (const [k,v] of tags) url.searchParams.set(k,v);
    return url.href;
  }
  function analyticsCampaign() {
    const result = {};
    const fields = {utm_source:'campaign_source',utm_medium:'campaign_medium',utm_campaign:'campaign_name',utm_content:'campaign_content'};
    if (tags.has('utm_source')) for (const [k,v] of tags) result[fields[k]]=v;
    return result;
  }
  window.PykAttribution = {decorate,leadUrl,analyticsCampaign};
  if (document.readyState !== 'complete') document.addEventListener('DOMContentLoaded',()=>decorate(),{once:true});
  if (document.readyState !== 'loading') decorate();
})();

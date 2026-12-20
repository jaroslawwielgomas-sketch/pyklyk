// No contact details in browser storage or GA. Keep only expiring reference IDs.
(function () {
  'use strict';
  const key = 'pyk-analytics-consent-v1';
  const form = document.getElementById('quoteForm');
  if (!form) return;
  let stamp = 0, last = 0, visible = false, packageVisible = false;
  let current = null, before = 0, packageBefore = 0, timer, observer;
  const records = new Map(), sections = new Set();
  function permission() {
    try {
      const c = JSON.parse(localStorage.getItem(key));
      const at = c.timingAt ?? c.at;
      const age = Date.now() - at;
      const valid = typeof c.allowed === 'boolean' && (c.version === 3 || c.version === 2 || c.allowed);
      return valid && Number.isSafeInteger(at) && c.quoteTiming === true && age >= 0 && age < (c.version === 3 ? 2592000000 : 43200000) ? at : 0;
    } catch (_) { return 0; }
  }
  const fresh = time => Number.isSafeInteger(time) && Date.now() >= time && Date.now()-time < 2592000000;
  const makeId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
  function prepare(capture) {
    try {
      const c=JSON.parse(localStorage.getItem(key));
      if (c?.version!==3) return {};
      const fields={measureVersion:'3'};
      if (permission()) {
        fields.visitId=makeId();
        fields.quoteAt=c.timingAt;
      }
      if (fresh(c.pdfAt)) {
        const ids=JSON.parse(localStorage.getItem('pyk-pdf-v3'));
        const list=ids?.at===c.pdfAt && Array.isArray(ids.list) ? ids.list.slice(-29) : [];
        const id=makeId();
        localStorage.setItem('pyk-pdf-v3',JSON.stringify({at:c.pdfAt,list:[...list,id]}));
        fields.pdfAt=c.pdfAt;
        fields.pdfId=id;
      }
      capture.measure=fields;
      return fields;
    } catch (_) {return {};}
  }
  function returnVisit() {
    try {
      const c=JSON.parse(localStorage.getItem(key));
      if (c?.version!==3 || !permission() || document.hidden) return;
      const prev=JSON.parse(localStorage.getItem('pyk-last-quote-v3'));
      if (prev?.at!==c.timingAt || !/^[a-f0-9]{32}$/.test(prev.ref) || Date.now()-prev.seen<1800000) return;
      const body=new URLSearchParams({event:'return_v3',choice:'measure_only',ref:prev.ref,granted:prev.at});
      fetch('https://script.google.com/macros/s/AKfycby92vAPUN6wxz-xKTmJr7MyxOrtNgO1EZdtyvnlEJYyma8RBZ-1WXul_42qZv7q0LMsqg/exec',{method:'POST',body,credentials:'omit',keepalive:true,referrerPolicy:'no-referrer'})
        .then(r=>r.json()).then(r=>{
          if (r.received && permission()===prev.at && JSON.parse(localStorage.getItem('pyk-last-quote-v3'))?.ref===prev.ref)
            localStorage.setItem('pyk-last-quote-v3',JSON.stringify({...prev,seen:Date.now()}));
        }).catch(()=>{});
    } catch (_) {}
  }
  function tick() {
    if (!stamp || stamp !== permission()) return false;
    const now = performance.now(), dt = visible ? Math.max(0, now - last) : 0;
    last = now;
    if (current) {
      current.after += dt;
      if (packageVisible) current.pack += dt;
    } else {
      before += dt;
      if (packageVisible) packageBefore += dt;
    }
    return true;
  }
  function flush(record) {
    if (!record || !record.capture.saved || !stamp || permission() !== stamp || record.stamp !== stamp) return;
    const sec = ms => Math.min(7200, Math.floor(ms / 1000));
    const metrics = {
      beforeSec: sec(record.before), afterSec: sec(record.after),
      packageSec: Math.min(sec(record.pack), sec(record.before)+sec(record.after)),
      rechecks: Math.min(record.rechecks,500), changes: Math.min(record.changes,1000)
    };
    const extended=record.capture.measure?.quoteAt===stamp;
    if (extended) metrics.priceHistory=JSON.stringify(record.history);
    const signature = JSON.stringify(metrics);
    if (signature === record.sent) return;
    record.sent = signature;
    const body = new URLSearchParams({
      event:'quote_timing_v1', choice:'timing_only', timingConsent:extended?'v3':'v1', agreedAt:stamp,
      leadId:record.capture.leadId, callbackToken:record.capture.callbackToken, ...metrics
    });
    // The non-action choice makes a previous CRM version ignore this request on rollback.
    fetch(record.endpoint,{method:'POST',body,keepalive:true,credentials:'omit',referrerPolicy:'no-referrer'})
      .then(r=>r.json()).then(r=>{if(!r.ok || r.timing!==1) throw Error();})
      .catch(()=>{if(record.sent===signature) record.sent=null;});
  }
  function sync() {
    const next = permission();
    if (next === stamp) return;
    clearInterval(timer);
    observer?.disconnect();
    sections.clear();
    records.clear();
    current = null;
    before = packageBefore = 0;
    stamp = next;
    if (!stamp) return;
    visible = !document.hidden;
    last = performance.now();
    packageVisible = false;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(entries=>{
        if (!tick()) return;
        for (const e of entries) {
          if (e.isIntersecting && e.intersectionRect.height>0) sections.add(e.target);
          else sections.delete(e.target);
        }
        packageVisible = sections.size>0;
      });
      document.querySelectorAll('#packageChoices,#allBestChoice,#standardCardToggle').forEach(el=>observer.observe(el));
    }
    timer=setInterval(()=>{sync();if (tick() && visible) flush(current);},15000);
  }
  function visibility(on) {
    sync();
    if (!tick()) return;
    visible = on;
    if (!on) flush(current);
  }
  function identity() {return JSON.stringify([form.email.value.trim().toLowerCase(),form.date.value]);}
  function config() {
    return JSON.stringify([form.guests.value,form.location.value.trim(),form.distance.value,
      ...Array.from(form.querySelectorAll('input[name="packages"]:checked,input[name="bar"]:checked'),el=>el.value)]);
  }
  function detach() {
    flush(current);
    current = null;
    before = packageBefore = 0;
  }
  form.addEventListener('input',()=>{
    if (current && tick() && current.identity !== identity()) detach();
  });
  function changed() {
    if (!current || !tick()) return;
    if (current.identity !== identity()) return detach();
    const next = config();
    if (next !== current.config) {current.changes++;current.config=next;}
  }
  form.addEventListener('change',()=>queueMicrotask(changed));
  form.addEventListener('input',e=>{if(e.target.name==='bar'||e.target.name==='packages') queueMicrotask(changed);});
  document.addEventListener('visibilitychange',()=>visibility(!document.hidden));
  window.addEventListener('pagehide',()=>visibility(false));
  window.addEventListener('pageshow',()=>visibility(!document.hidden));
  window.addEventListener('storage',sync);
  window.addEventListener('pyk-consent-change',sync);
  window.PykQuoteTiming = {
    prepare,
    shown(capture,endpoint,quote) {
      sync();
      if (!tick()) return;
      if (current && current.capture !== capture) detach();
      let record=records.get(capture);
      if (record) {
        record.rechecks++;
        current=record;
        changed();
      } else {
        current={history:[],capture,endpoint,stamp,before,after:0,pack:packageBefore,identity:identity(),config:config(),changes:0,rechecks:0};
        records.set(capture,current);
      }
      if (capture.measure?.quoteAt===stamp && quote) {
        current.history.push([Number(quote.total),quote.selectedPackages.map(p=>p.id)]);
        if(current.history.length>30) current.history.shift();
      }
      before = packageBefore = 0;
      flush(current);
    },
    saved(capture) {
      if (!tick()) return;
      flush(records.get(capture));
      if (capture.measure?.quoteAt===stamp) {
        try {localStorage.setItem('pyk-last-quote-v3',JSON.stringify({at:stamp,ref:capture.measure.visitId,seen:Date.now()}));} catch (_) {}
      }
    }
  };
  sync();
  if (document.hidden) document.addEventListener('visibilitychange',returnVisit,{once:true});
  else returnVisit();
})();
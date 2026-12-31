/* Interactions only. Offer text, navigation and forms are authored in HTML. */
(function () {
  "use strict";
  var header = document.querySelector('.of-header');
  var toggle = document.querySelector('.of-mobile-toggle');
  var nav = document.querySelector('.of-nav');
  if (toggle) toggle.innerHTML = '<span></span><span></span><span></span>';
  if (nav) {
    var calculator = document.createElement('a');
    calculator.className = 'mobile-nav-cta'; calculator.href = '/kalkulator/'; calculator.textContent = 'Kalkulator wyceny'; nav.appendChild(calculator);
  }

    var mobileNav = window.matchMedia('(max-width: 760px)');
    function closeDropdowns() { if (nav) nav.querySelectorAll('details').forEach(function(d) { d.open = false; }); }
    function setNav(open, returnFocus) {
      open = Boolean(open && mobileNav.matches && toggle && nav);
      if (open && header) nav.style.setProperty('--menu-top', Math.ceil(header.getBoundingClientRect().bottom + 8) + 'px');
      document.body.classList.toggle('of-nav-open', open);
      if (toggle) { toggle.setAttribute('aria-expanded', String(open)); toggle.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu'); }
      if (nav) {
        nav.classList.toggle('is-open', open);
        nav.inert = mobileNav.matches && !open;
        if (mobileNav.matches) nav.setAttribute('aria-hidden', String(!open)); else nav.removeAttribute('aria-hidden');
      }
      if (!open && (!mobileNav.matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches)) closeDropdowns();
      if (returnFocus && toggle) toggle.focus({preventScroll:true});
    }
    function closeNav(returnFocus) { setNav(false, returnFocus === true); }
    if (toggle && nav) {
      toggle.addEventListener('click', function() { setNav(toggle.getAttribute('aria-expanded') !== 'true'); });
      nav.querySelectorAll('a').forEach(function(link) { link.addEventListener('click', function() { closeNav(); }); });
      var onNavBreakpoint = function() { closeNav(); };
      if (mobileNav.addEventListener) mobileNav.addEventListener('change', onNavBreakpoint); else mobileNav.addListener(onNavBreakpoint);
      nav.addEventListener('transitionend', function(e) { if (e.target === nav && e.propertyName === 'transform' && !document.body.classList.contains('of-nav-open')) closeDropdowns(); });
      setNav(false);
    }
    document.addEventListener('click', function(e) {
      if (document.body.classList.contains('of-nav-open') && !nav.contains(e.target) && !toggle.contains(e.target)) closeNav();
      if (mobileNav.matches) return;
      if (nav) nav.querySelectorAll('details[open]').forEach(function(d) { if (!d.contains(e.target)) d.open = false; });
    });
    document.addEventListener('keydown', function(e) {
      if (!document.body.classList.contains('of-nav-open')) {
        if (e.key === 'Escape' && nav) nav.querySelectorAll('details[open]').forEach(function(d) { d.open = false; d.querySelector('summary').focus(); });
        return;
      }
      if (e.key === 'Escape') { e.preventDefault(); closeNav(true); }
      if (e.key === 'Tab') {
        var items = [toggle].concat(Array.from(nav.querySelectorAll('a,summary,button'))).filter(function(el) { return el.getClientRects().length > 0; });
        var index = items.indexOf(document.activeElement);
        if (items.length) {
          e.preventDefault();
          var nextIndex = index < 0 ? (e.shiftKey ? items.length - 1 : 0) : (index + (e.shiftKey ? -1 : 1) + items.length) % items.length;
          items[nextIndex].focus();
        }
      }
    });

  document.querySelectorAll("form.of-form").forEach(function (form) {
    var status = form.querySelector("[role=status]");
    var submit = form.querySelector("button[type=submit]");
    var busy = false;
    var sent = false;
    var lastPayload = "";
    var dateField = form.querySelector('input[type="date"]');
    function updateDateMinimum() {
      var now = new Date();
      if (dateField) dateField.min = now.getFullYear() + "-" +
        String(now.getMonth() + 1).padStart(2, "0") + "-" +
        String(now.getDate()).padStart(2, "0");
    }
    updateDateMinimum();
    if (form.elements.strona_zapytania && window.PykAttribution) form.elements.strona_zapytania.value = window.PykAttribution.leadUrl();
    if (dateField) dateField.addEventListener("focus", updateDateMinimum);
    function show(message, state) {
      status.textContent = message;
      status.setAttribute("data-state", state);
    }
    form.addEventListener("input", function () {
      if (!busy && sent) { sent = false; show("", ""); }
    });
    form.addEventListener("submit", async function (event) {
      updateDateMinimum();
      /* Native POST remains available when this browser lacks fetch. */
      if (!window.fetch || !window.FormData || !window.AbortController) return;
      event.preventDefault();
      if (busy || sent) return;
      form.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"], textarea').forEach(function (field) {
        field.value = field.value.trim();
      });
      if (!form.checkValidity()) { form.reportValidity(); return; }
      if (form.elements.botcheck && form.elements.botcheck.checked) return;
      var data = new FormData(form);
      data.delete("botcheck");
      var payload = {};
      data.forEach(function (value, name) { payload[name] = String(value).trim(); });
      var snapshot = JSON.stringify(payload);
      if (lastPayload === snapshot) {
        show("To zapytanie zostało już wysłane. Aby wysłać kolejne, zmień dane formularza.", "success");
        return;
      }
      busy = true;
      submit.disabled = true;
      form.setAttribute("aria-busy", "true");
      show("Wysyłamy zapytanie…", "pending");
      var controller = new AbortController();
      var timer = setTimeout(function () { controller.abort(); }, 25000);
      try {
        var response = await fetch(form.action, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: snapshot,
          signal: controller.signal
        });
        var result = await response.json();
        if (!response.ok || result.success !== true) throw new Error("Unconfirmed submission");
        window.PykAnalytics?.track("generate_lead", "website");
        sent = true;
        lastPayload = snapshot;
        show("Dziękujemy! Twoje zapytanie zostało wysłane. Skontaktujemy się w sprawie oferty.", "success");
        status.focus();
        window.PykConfirmation?.show();
      } catch (error) {
        show(error.name === "AbortError"
          ? "Nie otrzymaliśmy potwierdzenia wysyłki. Dane pozostały w formularzu. Zadzwoń: 513 595 540 lub napisz na kontakt@pyklyk.pl, aby sprawdzić, czy wiadomość dotarła."
          : "Nie udało się potwierdzić wysyłki. Dane pozostały w formularzu. Spróbuj ponownie lub napisz na kontakt@pyklyk.pl.", "error");
        status.focus();
      } finally {
        clearTimeout(timer);
        busy = false;
        submit.disabled = false;
        form.removeAttribute("aria-busy");
      }
    });
  });
})();

/* Load the shared success presentation without changing form endpoints. */
(function(){if(window.PykConfirmation||document.querySelector('script[data-pyk-confirmation-loader]'))return;var s=document.createElement('script');s.src='/shared/confirmation.js?v=20261214';s.setAttribute('data-pyk-confirmation-loader','');document.head.append(s);})();

/* Shared statistics loader; analytics.js handles consent before contacting Google. */
(function(){if(window.PykAnalytics||document.querySelector('script[data-pyk-analytics-loader]'))return;var s=document.createElement('script');s.src='/shared/analytics.js?v=20261231-conversation';s.setAttribute('data-pyk-analytics-loader','');document.head.append(s);})();

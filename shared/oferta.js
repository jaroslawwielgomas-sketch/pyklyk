/* Interactions only. Offer text, navigation and forms are authored in HTML. */
(function () {
  "use strict";
  var toggle = document.querySelector(".of-mobile-toggle");
  var menu = document.querySelector(".of-nav");
  var dropdowns = document.querySelectorAll(".of-offer, .offer-dropdown");
  function closeDropdowns() {
    dropdowns.forEach(function (details) { details.open = false; });
  }
  function closeMenu() {
    if (toggle && menu) {
      toggle.setAttribute("aria-expanded", "false");
      menu.classList.remove("is-open");
    }
  }
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      menu.classList.toggle("is-open", open);
    });
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { closeMenu(); closeDropdowns(); });
    });
  }
  document.addEventListener("click", function (event) {
    dropdowns.forEach(function (details) {
      if (!details.contains(event.target)) details.open = false;
    });
  });
  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    dropdowns.forEach(function (details) {
      if (details.open) {
        details.open = false;
        details.querySelector("summary").focus();
      }
    });
    closeMenu();
  });
  document.querySelectorAll(".of-offer a, .offer-dropdown a").forEach(function (link) {
    link.addEventListener("click", closeDropdowns);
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
(function(){if(window.PykAnalytics||document.querySelector('script[data-pyk-analytics-loader]'))return;var s=document.createElement('script');s.src='/shared/analytics.js?v=20261216-events';s.setAttribute('data-pyk-analytics-loader','');document.head.append(s);})();

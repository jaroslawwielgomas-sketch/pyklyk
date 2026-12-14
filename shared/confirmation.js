/* Shared confirmation; called only after a confirmed submission. */
(function () {
  "use strict";
  function media() {
    var frame = document.createElement("div");
    frame.setAttribute("data-pyk-confirmation", "");
    frame.style.cssText = "width:100%;max-width:360px;margin:0 auto 20px;overflow:hidden;border-radius:16px;background:#242424;aspect-ratio:818/676";
    var video = document.createElement("video");
    video.muted = true; video.playsInline = true; video.autoplay = false;
    video.poster = "/assets/confirmation-last.jpg";
    video.style.cssText = "display:block;width:100%;height:100%;object-fit:contain";
    video.setAttribute("aria-hidden", "true");
    frame.append(video);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.src = "/assets/confirmation.mp4";
      video.addEventListener("ended", function () { video.pause(); });
      video.addEventListener("error", function () { video.removeAttribute("src"); video.load(); }, { once: true });
    }
    frame.play = function () { if (video.hasAttribute("src")) video.play().catch(function () {}); };
    return frame;
  }
  function inline(target) {
    if (!target) return;
    target.querySelectorAll("[data-pyk-confirmation]").forEach(function (el) { el.remove(); });
    var frame = media(); target.prepend(frame); frame.play();
  }
  function show() {
    var previous = document.activeElement;
    var dialog = document.createElement("dialog");
    dialog.setAttribute("aria-labelledby", "pyk-confirmation-title");
    dialog.style.cssText = "box-sizing:border-box;width:min(92vw,480px);max-height:90vh;overflow:auto;border:1px solid #E1D4BC;border-radius:24px;padding:24px;background:var(--pl-surface,#FCF8F0);color:var(--pl-text,#2A241C);text-align:center;font:16px/1.5 system-ui,sans-serif;box-shadow:0 20px 90px #0005";
    dialog.innerHTML = '<style>dialog[data-pyk-success]::backdrop{background:#0008}</style><h2 id="pyk-confirmation-title" style="font-size:26px;line-height:1.2;margin:16px 0">Dziękujemy za zapytanie!</h2><p>Twoja wiadomość została wysłana. Wkrótce odezwiemy się z ofertą.</p><p>Do usłyszenia! Zespół Pyk Łyk</p><a href="/" style="display:block;padding:13px;border-radius:12px;background:var(--pl-accent,#E81A41);color:white;text-decoration:none;font-weight:600">Wróć na stronę główną</a><button type="button" style="font:inherit;margin-top:12px;padding:10px 20px;background:transparent;color:inherit;border:0;cursor:pointer">Zamknij</button>';
    dialog.setAttribute("data-pyk-success", "");
    document.body.append(dialog);
    dialog.querySelector("button").onclick = function () { dialog.close(); };
    dialog.addEventListener("close", function () { dialog.remove(); if (previous && previous.isConnected) previous.focus(); });
    if (typeof dialog.showModal === "function") { dialog.showModal(); inline(dialog); }
    else dialog.remove();
  }
  window.PykConfirmation = { show: show, inline: inline };
  ["offerSuccessMessage", "individualSuccessMessage"].forEach(function (id) {
    var target = document.getElementById(id);
    if (!target) return;
    var shown = false;
    new MutationObserver(function () {
      var visible = !target.hidden && target.classList.contains("is-visible");
      if (visible && !shown) { shown = true; inline(target); }
      if (!visible) shown = false;
    }).observe(target, { attributes: true, attributeFilter: ["hidden", "class"] });
  });
})();

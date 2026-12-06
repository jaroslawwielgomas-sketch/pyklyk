/* =============================================================================
   PYK ŁYK - WSPÓLNY SILNIK STRONY  (zachowania + formularz + ikony)
   -----------------------------------------------------------------------------
   Ten plik dostarcza wszystkim wersjom to samo, poprawne zachowanie:
     • PL.img(name, opts)      → <picture> z WebP + fallback JPG
     • PL.icon(name)           → ikona SVG (dziedziczy kolor przez currentColor)
     • PL.renderForm(sel)      → kompletny, poprawny formularz zapytania ofertowego
     • auto-init: liczniki, scroll-reveal, nawigacja/scrollspy, FAQ, nagłówek

   Wersje różnią się TYLKO wyglądem (CSS/HTML). Logika jest wspólna, żeby
   formularz i animacje działały wszędzie tak samo.
   ============================================================================= */
(function () {
  "use strict";

  var C = window.PYKLYK;
  if (!C) { console.error("Brak PYKLYK - dołącz content.js przed app.js"); return; }

  // Ustal katalog główny strony na podstawie ścieżki tego skryptu (…/shared/app.js)
  var base = "../";
  try {
    var src = (document.currentScript && document.currentScript.src) || "";
    var m = src.match(/^(.*\/)shared\/app\.js/);
    if (m) base = m[1];
  } catch (e) {}
  var IMG = base + "assets/img/";

  var PL = window.PL = {
    base: base,
    imgDir: IMG,
    data: C
  };

  /* ---------------------------------------------------------------------------
     OBRAZY - <picture> z WebP i fallbackiem JPG
     name: nazwa pliku bez rozszerzenia (np. "cocktails-01")
     --------------------------------------------------------------------------- */
  PL.img = function (name, opts) {
    opts = opts || {};
    var cls = opts.className ? ' class="' + opts.className + '"' : "";
    var loading = opts.loading || "lazy";
    var alt = (opts.alt || "Pyk Łyk - mobilny bar").replace(/"/g, "&quot;");
    var sizes = opts.sizes ? ' sizes="' + opts.sizes + '"' : "";
    var w = opts.width ? ' width="' + opts.width + '"' : "";
    var h = opts.height ? ' height="' + opts.height + '"' : "";
    return (
      '<picture' + cls + '>' +
      '<source srcset="' + IMG + name + '.webp" type="image/webp">' +
      '<img src="' + IMG + name + '.jpg" alt="' + alt + '" loading="' + loading +
      '" decoding="async"' + sizes + w + h + '>' +
      "</picture>"
    );
  };

  // Sam URL (np. do tła CSS)
  PL.imgUrl = function (name, ext) { return IMG + name + "." + (ext || "jpg"); };

  /* ---------------------------------------------------------------------------
     IKONY SVG - stroke = currentColor (dopasowują się do koloru tekstu wersji)
     --------------------------------------------------------------------------- */
  var ICONS = {
    check:   '<polyline points="20 6 9 17 4 12"/>',
    users:   '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    bar:     '<path d="M4 4h16l-8 9z"/><line x1="12" y1="13" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/>',
    tools:   '<path d="M14.7 6.3a4 4 0 0 0 5 5l-9 9a2.83 2.83 0 1 1-4-4l9-9a4 4 0 0 0-1-1z"/>',
    ice:     '<line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/>',
    fruit:   '<path d="M12 2.7C8 6 5 9 5 13a7 7 0 0 0 14 0c0-4-3-7-7-10.3z"/>',
    soda:    '<path d="M6 3h12l-1.2 16.2A2 2 0 0 1 14.8 21H9.2a2 2 0 0 1-2-1.8L6 3z"/><line x1="5" y1="8" x2="19" y2="8"/>',
    bottle:  '<path d="M10 2h4v3l1.5 3A3 3 0 0 1 16 9.5V20a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V9.5a3 3 0 0 1 .5-1.5L10 5z"/><line x1="8" y1="13" x2="16" y2="13"/>',
    truck:   '<rect x="1" y="6" width="14" height="10" rx="1"/><path d="M15 9h4l3 3v4h-7z"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
    gift:    '<polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>',
    star:    '<polygon points="12 2 15.1 8.6 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.6 12 2" fill="currentColor" stroke="none"/>',
    quote:   '<path d="M7 7H4a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h3v3a3 3 0 0 1-3 3M17 7h-3a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h3v3a3 3 0 0 1-3 3" fill="none"/>',
    phone:   '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L7.6 9.8a16 16 0 0 0 6 6l1.4-1.4a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2z"/>',
    mail:    '<rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22 6 12 13 2 6"/>',
    calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    clock:   '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    mappin:  '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    chevron: '<polyline points="6 9 12 15 18 9"/>',
    menu:    '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
    close:   '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    arrow:   '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    facebook:'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    instagram:'<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.4A4 4 0 1 1 12.6 8 4 4 0 0 1 16 11.4z"/><line x1="17.5" y1="6.5" x2="17.5" y2="6.5"/>',
    sparkle: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/>'
  };
  PL.icon = function (name, opts) {
    opts = opts || {};
    var inner = ICONS[name] || ICONS.sparkle;
    var cls = opts.className ? ' class="' + opts.className + '"' : "";
    var size = opts.size || 24;
    return '<svg' + cls + ' viewBox="0 0 24 24" width="' + size + '" height="' + size +
      '" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" ' +
      'stroke-linejoin="round" aria-hidden="true" focusable="false">' + inner + "</svg>";
  };

  /* ---------------------------------------------------------------------------
     FORMULARZ ZAPYTANIA OFERTOWEGO  (cel biznesowy - jeden, poprawny renderer)
     Użycie w wersji:  <div data-form></div>  → PL.renderForm() wypełni go.
     --------------------------------------------------------------------------- */
  PL.renderForm = function (selector) {
    var mount = document.querySelector(selector || '[data-form]');
    if (!mount) return;
    var cfg = C.config;
    var steps = [
      {question: 'Na jaką imprezę szukasz drink baru?', options: ['Wesele', 'Impreza firmowa', 'Urodziny / inna impreza']},
      {question: 'Ilu gości planujesz zaprosić?', options: ['Do 50 osób', '51–100 osób', '101–150 osób', 'Powyżej 150 osób']},
      {question: 'Kiedy planujesz imprezę?', options: ['W ciągu 3 miesięcy', 'Za 3–12 miesięcy', 'Później / jeszcze nie wiem']}
    ];
    var answers = [], busy = false, sent = false, timer;
    var style = document.createElement('style');
    style.textContent = '.contact__grid{grid-template-columns:1fr}.contact__intro{max-width:none}.pl-conversation{display:grid;gap:16px}.pl-conversation__row{display:grid;gap:12px;padding:18px;border:1px solid var(--line-warm,#ddd);border-radius:18px}.pl-conversation__choices{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:10px}.pl-conversation button{font:inherit;cursor:pointer}.pl-conversation__choice{padding:18px 12px;border:1px solid var(--line-warm,#ddd);border-radius:12px;background:var(--cream-2,#faf8f3);color:inherit}.pl-conversation__choice[aria-pressed=true]{background:var(--sage,#52634d);color:white}.pl-conversation__change{justify-self:start;background:none;border:0;text-decoration:underline;padding:4px;color:inherit}.pl-conversation__typing{letter-spacing:5px;animation:pl-dots .8s ease-in-out infinite alternate}.pl-conversation__details{display:grid;gap:14px}.pl-conversation__details label{display:grid;gap:8px}.pl-conversation__details .pl-check{display:flex;align-items:flex-start}.pl-conversation__details .pl-check input{flex-shrink:0;margin-top:5px}.pl-conversation [hidden]{display:none!important}@keyframes pl-dots{to{opacity:.35}}@media(prefers-reduced-motion:reduce){.pl-conversation__typing{animation:none}}';
    document.head.appendChild(style);
    mount.innerHTML = '<div class="pl-conversation"><p>Odpowiedz na 3 krótkie pytania. Zostaw numer, a oddzwonimy w ciągu 24 godzin.</p><div data-conversation-log aria-live="polite" aria-relevant="additions"></div><form class="pl-conversation__details" hidden><p data-summary></p><label>Twój numer telefonu<input class="pl-input" name="telefon" type="tel" autocomplete="tel" inputmode="tel" placeholder="np. 500 600 700" maxlength="25" required></label><label>Data i miejscowość (opcjonalnie)<input class="pl-input" name="szczegoly" type="text" maxlength="300" placeholder="np. 12 czerwca 2027, Otwock"></label><input type="text" name="website" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true"><label class="pl-check"><input name="rodo" type="checkbox" required><span>Proszę o kontakt telefoniczny w sprawie oferty. Zapoznałem/am się z <a href="/polityka-prywatnosci.html" target="_blank" rel="noopener">polityką prywatności</a>.</span></label><button class="pl-form__submit" type="submit">Poproś o telefon</button><p class="pl-form__status" role="status" aria-live="polite"></p></form></div>';
    var log = mount.querySelector('[data-conversation-log]');
    var form = mount.querySelector('form');
    var submit = form.querySelector('[type=submit]');
    var status = form.querySelector('[role=status]');
    function addStep(index, focus) {
      var row = document.createElement('div');
      row.className = 'pl-conversation__row';
      row.dataset.step = index;
      var question = document.createElement('p');
      question.textContent = steps[index].question;
      row.appendChild(question);
      var choices = document.createElement('div');
      choices.className = 'pl-conversation__choices';
      choices.setAttribute('role', 'group');
      choices.setAttribute('aria-label', steps[index].question);
      steps[index].options.forEach(function (answer) {
        var button = document.createElement('button');
        button.type = 'button'; button.className = 'pl-conversation__choice';
        button.textContent = answer; button.setAttribute('aria-pressed', 'false');
        button.addEventListener('click', function () {
          if (busy || sent || answers[index]) return;
          answers[index] = answer;
          choices.querySelectorAll('button').forEach(function (el) { el.hidden = el !== button; });
          button.setAttribute('aria-pressed', 'true');
          var change = document.createElement('button');
          change.type = 'button'; change.className = 'pl-conversation__change'; change.textContent = 'Zmień odpowiedź';
          change.addEventListener('click', function () {
            if (busy || sent) return;
            clearTimeout(timer); answers.length = index; form.hidden = true;
            Array.from(log.children).forEach(function (el) { if (Number(el.dataset.step) >= index) el.remove(); });
            addStep(index, true);
          });
          row.appendChild(change);
          var dots = document.createElement('p'); dots.className = 'pl-conversation__typing';
          dots.textContent = '•••'; dots.setAttribute('aria-label', 'Przygotowujemy kolejne pytanie'); row.appendChild(dots);
          busy = true;
          timer = setTimeout(function () {
            dots.remove(); busy = false;
            if (index + 1 < steps.length) addStep(index + 1, true);
            else {
              form.querySelector('[data-summary]').textContent = 'Twoja impreza: ' + answers.join(' · ') + '. Podaj numer, żebyśmy mogli omówić ofertę.';
              form.hidden = false; form.elements.telefon.focus({preventScroll:true});
            }
          }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 550);
        });
        choices.appendChild(button);
      });
      row.appendChild(choices); log.appendChild(row);
      if (focus) choices.querySelector('button').focus({preventScroll:true});
    }
    addStep(0, false);
    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      if (busy || sent || form.elements.website.value || answers.length !== steps.length) return;
      var phone = form.elements.telefon;
      var digits = phone.value.replace(/\D/g, '');
      phone.setCustomValidity(digits.length < 9 || digits.length > 15 || /[^\d\s+().-]/.test(phone.value) ? 'Podaj poprawny numer telefonu, np. 500 600 700.' : '');
      if (!form.reportValidity()) return;
      busy = true; submit.disabled = true;
      status.textContent = 'Wysyłamy prośbę o kontakt…';
      var controls = mount.querySelectorAll('button, input');
      controls.forEach(function (el) { el.disabled = true; });
      var controller = new AbortController();
      var timeout = setTimeout(function () { controller.abort(); }, 20000);
      try {
        if (!cfg.form || cfg.form.mode !== 'web3forms' || !cfg.form.accessKey) throw new Error('Brak konfiguracji wysyłki');
        var response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST', headers: {'Content-Type':'application/json', Accept:'application/json'},
          signal: controller.signal,
          body: JSON.stringify({access_key:cfg.form.accessKey, subject:'Pyk Łyk – prośba o telefon ze strony', from_name:'Formularz Pyk Łyk',
            telefon:phone.value.trim(), typ:answers[0], goscie:answers[1], termin:answers[2],
            szczegoly:form.elements.szczegoly.value.trim(), zgoda:'Prośba o kontakt w sprawie oferty; polityka prywatności zaakceptowana',
            message:'Telefon: ' + phone.value.trim() + '\n' + answers.join('\n') + '\n' + form.elements.szczegoly.value.trim(),
            source:'rozmowa-pyklyk', pageUrl:window.location.href.split(/[?#]/)[0]})
        });
        var result = await response.json();
        if (!response.ok || result.success !== true) throw new Error('Niepotwierdzona wysyłka');
        sent = true; status.textContent = 'Dziękujemy! Prośba została wysłana. Oddzwonimy w ciągu 24 godzin.';
        submit.textContent = 'Prośba wysłana';
      } catch (error) {
        status.textContent = 'Nie udało się potwierdzić wysyłki. Spróbuj ponownie albo zadzwoń: ' + cfg.phone + '.';
        controls.forEach(function (el) { el.disabled = false; });
      } finally { clearTimeout(timeout); busy = false; }
    });
    form.elements.telefon.addEventListener('input', function () { this.setCustomValidity(''); });
  };

  /* ---------------------------------------------------------------------------
     LICZNIKI - animacja liczb, gdy wejdą w widok  ([data-counter="1000"])
     --------------------------------------------------------------------------- */
  PL.initCounters = function () {
    var els = document.querySelectorAll("[data-counter]");
    if (!els.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        animate(en.target);
      });
    }, { threshold: 0.4 });
    els.forEach(function (el) { io.observe(el); });

    function animate(el) {
      var target = parseFloat(el.getAttribute("data-counter")) || 0;
      var dur = 1600, start = null;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString("pl-PL");
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = target.toLocaleString("pl-PL");
      }
      requestAnimationFrame(step);
    }
  };

  /* ---------------------------------------------------------------------------
     SCROLL-REVEAL - dodaje .is-visible do [data-reveal]
     --------------------------------------------------------------------------- */
  PL.initReveal = function () {
    var els = document.querySelectorAll("[data-reveal]");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-visible"); }); return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
  };

  /* ---------------------------------------------------------------------------
     NAWIGACJA - mobilne menu, smooth-scroll, scrollspy, stan nagłówka
     --------------------------------------------------------------------------- */
  PL.initNav = function () {
    var header = document.querySelector("[data-header]");
    var toggle = document.querySelector("[data-nav-toggle]");
    var nav = document.querySelector("[data-nav]");

    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = document.body.classList.toggle("nav-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    // zamknięcie menu: klawisz Escape oraz klik w przyciemnione tło (poza panelem)
    function closeNav() {
      document.body.classList.remove("nav-open");
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("nav-open")) closeNav();
    });
    document.addEventListener("click", function (e) {
      if (!document.body.classList.contains("nav-open")) return;
      if ((nav && nav.contains(e.target)) || (toggle && toggle.contains(e.target))) return;
      closeNav();
    });

    // Smooth-scroll kotwic ODPORNY na zmiany układu.
    // Zwykłe „policz cel raz i przewiń" zawodzi, gdy w trakcie przewijania doładują
    // się zdjęcia/fonty i strona urośnie (cel ucieka w dół → lądujemy za wysoko).
    // Tu cel jest przeliczany także PO kliknięciu, aż układ się ustabilizuje;
    // korekcję przerywamy natychmiast, gdy użytkownik sam przewinie stronę.
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var SCROLL_KEYS = { ArrowUp: 1, ArrowDown: 1, PageUp: 1, PageDown: 1, Home: 1, End: 1, " ": 1, Spacebar: 1 };
    var activeNav = null;

    function headerOffset() { return (header ? header.offsetHeight : 0) - 1; }
    function targetY(t) { return Math.max(0, t.getBoundingClientRect().top + window.pageYOffset - headerOffset()); }

    function goToAnchor(t) {
      if (activeNav) activeNav.cancel();                 // bez wyścigu przy szybkich kliknięciach
      var behavior = reduceMotion ? "auto" : "smooth";
      var lastWant = -1, done = false, poll = null, deadline = null, stable = 0;

      function aim(force) {
        if (done) return;
        var want = targetY(t);
        if (force || Math.abs(want - lastWant) > 3) {    // reaguj tylko na realny ruch celu (nie na szum sub-pikselowy)
          lastWant = want;
          window.scrollTo({ top: want, behavior: behavior });
        }
      }
      function cancel() {
        if (done) return;
        done = true;
        if (poll) clearTimeout(poll);
        if (deadline) clearTimeout(deadline);
        window.removeEventListener("wheel", onUser);
        window.removeEventListener("touchmove", onUser);
        window.removeEventListener("keydown", onKey);
        document.removeEventListener("load", onLoad, true);
        if (activeNav === ctl) activeNav = null;
      }
      function onUser() { cancel(); }                      // użytkownik sam przewija → zostaw go w spokoju
      function onKey(e) { if (SCROLL_KEYS[e.key]) cancel(); }
      function onLoad(e) {                                 // obraz nad sekcją się doładował → popraw cel
        var tag = e && e.target && e.target.tagName;
        if (tag === "IMG" || tag === "SOURCE") aim(false);
      }
      function tick() {
        if (done) return;
        var want = targetY(t);
        if (Math.abs(want - lastWant) > 3) { aim(true); stable = 0; }
        else if (Math.abs(want - window.pageYOffset) <= 2 && ++stable >= 3) { poll = null; return; }  // na miejscu; nasłuch zostaje do deadline
        poll = setTimeout(tick, 90);
      }

      window.addEventListener("wheel", onUser, { passive: true });
      window.addEventListener("touchmove", onUser, { passive: true });
      window.addEventListener("keydown", onKey);
      document.addEventListener("load", onLoad, true);     // 'load' obrazków nie bąbelkuje → faza przechwytywania

      var ctl = { cancel: cancel, aim: aim };
      activeNav = ctl;
      aim(true);                                           // pierwszy skok
      poll = setTimeout(tick, 90);
      deadline = setTimeout(cancel, 4000);                 // twardy koniec korekcji (~4 s)
    }

    // Późne doładowanie fontów (Google Fonts, display=swap) też przesuwa sekcje -
    // gdy będą gotowe, popraw aktywny cel.
    if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
      document.fonts.ready.then(function () { if (activeNav) activeNav.aim(false); });
    }

    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var id = a.getAttribute("href");
        if (id.length < 2) return;
        var t = document.querySelector(id);
        if (!t) return;
        e.preventDefault();
        document.body.classList.remove("nav-open");
        if (toggle) toggle.setAttribute("aria-expanded", "false");
        goToAnchor(t);
      });
    });

    // stan nagłówka po przewinięciu
    if (header) {
      var onScroll = function () { header.classList.toggle("is-scrolled", window.pageYOffset > 30); };
      onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    }

    // scrollspy - podświetlanie aktywnej sekcji w menu
    var links = Array.prototype.slice.call(document.querySelectorAll("[data-navlink]"));
    var sections = links.map(function (l) { return document.querySelector(l.getAttribute("href")); }).filter(Boolean);
    if (sections.length) {
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          links.forEach(function (l) {
            l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id);
          });
        });
      }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
      sections.forEach(function (s) { spy.observe(s); });
    }
  };

  /* ---------------------------------------------------------------------------
     FAQ - akordeon.  Struktura:
       <div data-faq-item><button data-faq-q>…</button><div data-faq-a>…</div></div>
     --------------------------------------------------------------------------- */
  PL.initFaq = function () {
    document.querySelectorAll("[data-faq-item]").forEach(function (item) {
      var q = item.querySelector("[data-faq-q]");
      var a = item.querySelector("[data-faq-a]");
      if (!q || !a) return;
      q.setAttribute("aria-expanded", "false");
      q.addEventListener("click", function () {
        var open = item.classList.toggle("is-open");
        q.setAttribute("aria-expanded", open ? "true" : "false");
        a.style.maxHeight = open ? a.scrollHeight + "px" : null;
      });
    });
  };

  /* ===========================================================================
     WSPÓLNE RENDERERY SEKCJI  (dane z content.js → spójny HTML z klasami-hakami)
     Wersje stylują klasy .pl-* własnym CSS. Montaż automatyczny przez atrybut:
        <div data-render="stats"></div>      liczniki
        <div data-render="included"></div>   co w cenie (oferta)
        <div data-render="menu"></div>        karta drinków (zakładki)
        <div data-render="packages"></div>    pakiety dodatkowe
        <div data-render="faq"></div>         FAQ (akordeon)
        <div data-render="reviews"></div>     opinie
        <div data-render="gallery"></div>     galeria zdjęć
        <div data-form></div>                 formularz zapytania
     =========================================================================== */
  function el(sel) { return typeof sel === "string" ? document.querySelector(sel) : sel; }
  function ing(list) { return list.join(" · "); }

  PL.renderStats = function (target) {
    var t = el(target); if (!t) return;
    t.innerHTML = C.stats.map(function (s) {
      return '<div class="pl-stat" data-reveal>' +
        '<span class="pl-stat__num"><span data-counter="' + s.value + '">0</span>' +
        (s.suffix ? '<span class="pl-stat__suffix">' + s.suffix + "</span>" : "") + "</span>" +
        '<span class="pl-stat__label">' + s.label + "</span></div>";
    }).join("");
  };

  PL.renderIncluded = function (target) {
    var t = el(target); if (!t) return;
    t.innerHTML = C.included.map(function (it, i) {
      return '<article class="pl-inc" data-reveal data-reveal-delay="' + (i % 4) + '">' +
        '<span class="pl-inc__icon">' + PL.icon(it.icon, { size: 26 }) + "</span>" +
        '<h3 class="pl-inc__title">' + it.title + "</h3>" +
        '<p class="pl-inc__desc">' + it.desc + "</p></article>";
    }).join("");
  };

  PL.renderMenu = function (target) {
    var t = el(target); if (!t) return;
    var m = C.menu;
    var premium = {
      alcoholic: [
        { name: "Aperol Spritz", ingredients: ["aperol", "prosecco", "woda gazowana"] },
        { name: "Porn star martini", ingredients: ["wódka", "syrop waniliowy", "przecier z marakui", "limonka", "shot prosecco"] },
        { name: "Whisky Sour", ingredients: ["whisky", "białko", "angostura", "sok z cytryny", "syrop cukrowy"] },
        { name: "Mojito", ingredients: ["rum", "woda gazowana", "mięta", "limonka", "cukier brązowy"] },
        { name: "Sex on the beach", ingredients: ["wódka", "likier brzoskwiniowy", "sok pomarańczowy", "sok żurawinowy"] },
        { name: "Hugo", ingredients: ["limonka", "mięta", "prosecco", "syrop z czarnego bzu", "woda gazowana"] },
        { name: "Cuba libre", ingredients: ["rum", "cola", "limonka"] },
        { name: "Jamaica", ingredients: ["malibu", "wódka", "sok pomarańczowy", "sok ananasowy", "blue curacao", "grenadina"] },
        { name: "Margarita", ingredients: ["Tequila", "Triple Sec", "sok z cytryny"] },
        { name: "Gin & Tonic", ingredients: ["gin", "tonic"] },
        { name: "Blue lagoon", ingredients: ["sprite", "sok z cytryny", "blue curacao", "wódka"] },
        { name: "Pina colada", ingredients: ["rum", "malibu", "sok ananasowy", "śmietanka"] }
      ],
      nonAlcoholic: m.nonAlcoholic,
      shots: m.shots
    };
    var groups = [
      { key: "alc", label: "Alkoholowe", field: "alcoholic" },
      { key: "non", label: "Bezalkoholowe", field: "nonAlcoholic" },
      { key: "shot", label: "Shoty", field: "shots" }
    ];
    function items(arr) {
      return arr.map(function (d) {
        return '<li class="pl-menu__item"><span class="pl-menu__name">' + d.name +
          '</span><span class="pl-menu__ing">' + ing(d.ingredients) + "</span></li>";
      }).join("");
    }
    function card(id, title, data, premiumCard) {
      return '<section class="pl-menu__card' + (id === "standard" ? " is-active" : "") + '" data-menu-card="' + id + '">' +
        '<h3 class="pl-menu__card-title">' + title + (premiumCard ? ' <span class="pl-menu__premium-label">premium</span>' : '') + "</h3>" +
        '<div class="pl-menu__tabs" role="tablist">' +
        groups.map(function (g, i) {
          var arr = data[g.field] || [];
          return '<button class="pl-menu__tab' + (i === 0 ? " is-active" : "") + '" role="tab" data-menu-tab="' + id + '-' + g.key + '">' +
            g.label + ' <span class="pl-menu__count">' + arr.length + "</span></button>";
        }).join("") + "</div>" +
        '<div class="pl-menu__panels">' +
        groups.map(function (g, i) {
          var arr = data[g.field] || [];
          return '<div class="pl-menu__panel' + (i === 0 ? " is-active" : "") + '" data-menu-panel="' + id + '-' + g.key + '">' +
            '<ul class="pl-menu__list">' + items(arr) + "</ul></div>";
        }).join("") + "</div></section>";
    }
    t.innerHTML = '<div class="pl-menu">' +
      '<div class="pl-menu__card-tabs" role="tablist">' +
      '<button class="pl-menu__card-tab is-active" data-menu-card-tab="standard">Karta drinków - Standard</button>' +
      '<button class="pl-menu__card-tab" data-menu-card-tab="allbest">Karta drinków - All The Best</button>' +
      "</div>" + card("standard", "Karta drinków - Standard", m, false) +
      card("allbest", "Karta drinków - All The Best", premium, true) + "</div>";
    var cardTabs = t.querySelectorAll("[data-menu-card-tab]");
    var cards = t.querySelectorAll("[data-menu-card]");
    cardTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        cardTabs.forEach(function (x) { x.classList.remove("is-active"); });
        cards.forEach(function (x) { x.classList.remove("is-active"); });
        tab.classList.add("is-active");
        var cardNode = t.querySelector('[data-menu-card="' + tab.getAttribute("data-menu-card-tab") + '"]');
        if (cardNode) cardNode.classList.add("is-active");
      });
    });
    t.querySelectorAll("[data-menu-card]").forEach(function (cardNode) {
      var tabs = cardNode.querySelectorAll("[data-menu-tab]");
      var panels = cardNode.querySelectorAll("[data-menu-panel]");
      tabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
          tabs.forEach(function (x) { x.classList.remove("is-active"); });
          panels.forEach(function (x) { x.classList.remove("is-active"); });
          tab.classList.add("is-active");
          var panel = cardNode.querySelector('[data-menu-panel="' + tab.getAttribute("data-menu-tab") + '"]');
          if (panel) panel.classList.add("is-active");
        });
      });
    });
    // Give each tab set a name, linked panels and standard keyboard navigation.
    function accessibleTabs(list, tabSelector, panelAttribute, prefix, label) {
      list.setAttribute("aria-label", label);
      var tabs = Array.prototype.slice.call(list.querySelectorAll(tabSelector));
      function sync() {
        tabs.forEach(function (tab) {
          var key = tab.getAttribute(panelAttribute + "-tab");
          // Category tabs use data-menu-tab rather than data-menu-panel-tab.
          if (key === null) key = tab.getAttribute("data-menu-tab");
          var panel = t.querySelector("[" + panelAttribute + '="' + key + '"]');
          var active = tab.classList.contains("is-active");
          tab.id = prefix + "-tab-" + key;
          tab.setAttribute("role", "tab");
          tab.setAttribute("aria-selected", String(active));
          tab.tabIndex = active ? 0 : -1;
          if (panel) {
            panel.id = prefix + "-panel-" + key;
            panel.setAttribute("role", "tabpanel");
            panel.setAttribute("aria-labelledby", tab.id);
            panel.hidden = !active;
            tab.setAttribute("aria-controls", panel.id);
          }
        });
      }
      tabs.forEach(function (tab, index) {
        tab.addEventListener("click", sync);
        tab.addEventListener("keydown", function (event) {
          var next;
          if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
          else if (event.key === "ArrowLeft") next = (index + tabs.length - 1) % tabs.length;
          else if (event.key === "Home") next = 0;
          else if (event.key === "End") next = tabs.length - 1;
          else return;
          event.preventDefault();
          tabs[next].click();
          tabs[next].focus();
        });
      });
      sync();
    }
    accessibleTabs(t.querySelector(".pl-menu__card-tabs"), "[data-menu-card-tab]", "data-menu-card", "menu-card", "Wybierz kartę drinków");
    t.querySelectorAll("[data-menu-card]").forEach(function (cardNode) {
      accessibleTabs(cardNode.querySelector(".pl-menu__tabs"), "[data-menu-tab]", "data-menu-panel", "menu-category", "Rodzaj drinków");
    });
  };

  PL.renderPackages = function (target) {
    var t = el(target); if (!t) return;
    var descriptions = {
      "Dolce Vita": "Lekkie i świeże koktajle na bazie prosecco, idealne na eleganckie przyjęcia.",
      "Gentlemen's Club": "Klasyczne, mocniejsze smaki dla miłośników whisky.",
      "Meister’s Selection": "Wyraziste drinki z jägermeisterem i energetycznym charakterem.",
      "Fruit Star Selection": "Owocowe koktajle pełne świeżości, tropikalnych smaków i lekkiej słodyczy."
    };
    t.innerHTML = C.packages.map(function (p, i) {
      return '<article class="pl-pkg" data-reveal data-reveal-delay="' + i + '">' +
        '<header class="pl-pkg__head"><h3 class="pl-pkg__name">' + p.name +
          '<sup class="pl-pkg__badge">' + p.badge + "</sup></h3>" +
          '<p class="pl-pkg__desc">' + (descriptions[p.name] || "") + "</p></header>" +
        '<ul class="pl-pkg__drinks">' +
          p.drinks.map(function (d) {
            return '<li class="pl-pkg__drink"><span class="pl-pkg__dname">' + d.name +
              '</span><span class="pl-pkg__ding">' + ing(d.ingredients) + "</span></li>";
          }).join("") +
        "</ul></article>";
    }).join("");
  };

  PL.renderServiceMap = function (map) {
    if (!map || !map.center || !map.cities || !map.cities.length) return "";

    function esc(value) {
      return String(value || "").replace(/[&<>"']/g, function (ch) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
      });
    }

    var w = 720;
    var h = 500;
    var cx = 360;
    var cy = 250;
    var radiusKm = Number(map.radiusKm || 150);
    var radiusPx = 190;
    var center = map.center;
    var kmLat = 111.32;
    var kmLon = 111.32 * Math.cos(center.lat * Math.PI / 180);

    function project(city) {
      return {
        x: cx + ((city.lon - center.lon) * kmLon * radiusPx / radiusKm),
        y: cy - ((city.lat - center.lat) * kmLat * radiusPx / radiusKm)
      };
    }

    function distance(city) {
      var lat = (city.lat - center.lat) * kmLat;
      var lon = (city.lon - center.lon) * kmLon;
      return Math.sqrt((lat * lat) + (lon * lon));
    }

    function n(value) {
      return Math.round(value * 10) / 10;
    }

    var routes = map.cities.filter(function (city) {
      return city.name !== center.name && city.type === "major";
    }).map(function (city) {
      var p = project(city);
      return '<line class="service-map__route" x1="' + cx + '" y1="' + cy + '" x2="' + n(p.x) + '" y2="' + n(p.y) + '"/>';
    }).join("");

    var cities = map.cities.map(function (city) {
      var p = project(city);
      var type = city.type || "city";
      var dx = city.dx == null ? 12 : city.dx;
      var dy = city.dy == null ? 5 : city.dy;
      var anchor = city.anchor || "start";
      var r = type === "hub" ? 8 : (type === "major" ? 6 : 5);
      var distanceText = type === "hub" ? "centrum obszaru" : "ok. " + Math.round(distance(city)) + " km od Warszawy";

      return '<g class="service-map__city service-map__city--' + esc(type) + '" transform="translate(' + n(p.x) + " " + n(p.y) + ')">' +
        '<title>' + esc(city.name + " - " + distanceText) + "</title>" +
        '<circle class="service-map__dot" r="' + r + '"/>' +
        '<text class="service-map__label" x="' + dx + '" y="' + dy + '" text-anchor="' + esc(anchor) + '">' + esc(city.name) + "</text>" +
      "</g>";
    }).join("");

    return '<div class="service-map" aria-label="' + esc(map.label) + '">' +
      '<div class="service-map__top">' +
        '<span class="service-map__title">' + esc(map.title || "Obszar dojazdu Pyk Łyk") + "</span>" +
        '<span class="service-map__badge">do ' + radiusKm + " km</span>" +
      "</div>" +
      '<div class="service-map__canvas">' +
        '<svg class="service-map__svg" viewBox="0 0 ' + w + " " + h + '" role="img" aria-labelledby="service-map-title service-map-desc">' +
          '<title id="service-map-title">' + esc(map.title || "Obszar dojazdu Pyk Łyk") + "</title>" +
          '<desc id="service-map-desc">' + esc(map.label) + "</desc>" +
          '<rect class="service-map__bg" x="0" y="0" width="' + w + '" height="' + h + '" rx="22"/>' +
          '<circle class="service-map__ring service-map__ring--outer" cx="' + cx + '" cy="' + cy + '" r="' + radiusPx + '"/>' +
          '<circle class="service-map__ring service-map__ring--inner" cx="' + cx + '" cy="' + cy + '" r="' + (radiusPx / 2) + '"/>' +
          '<text class="service-map__ring-label" x="' + (cx + radiusPx - 42) + '" y="' + (cy - 12) + '">150 km</text>' +
          '<text class="service-map__ring-label service-map__ring-label--inner" x="' + (cx + radiusPx / 2 - 34) + '" y="' + (cy + 18) + '">75 km</text>' +
          routes +
          cities +
        "</svg>" +
      "</div>" +
      '<div class="service-map__note">' + esc(map.note || "") + "</div>" +
    "</div>";
  };

  PL.renderFaq = function (target) {
    var t = el(target); if (!t) return;
    t.innerHTML = C.faq.map(function (f) {
      var extra = f.map ? PL.renderServiceMap(f.map) : "";
      return '<div class="pl-faq__item" data-faq-item data-reveal>' +
        '<button class="pl-faq__q" data-faq-q><span class="pl-faq__qtext">' + f.q + "</span>" +
          '<span class="pl-faq__icon">' + PL.icon("chevron", { size: 20 }) + "</span></button>" +
        '<div class="pl-faq__a" data-faq-a><div class="pl-faq__a-inner"><p>' + f.a + "</p>" + extra + "</div></div></div>";
    }).join("");
  };

  PL.renderReviews = function (target) {
    var t = el(target); if (!t) return;
    t.innerHTML = C.reviews.map(function (r, i) {
      return '<figure class="pl-review" data-reveal data-reveal-delay="' + (i % 4) + '">' +
        '<div class="pl-review__stars">' + Array(5).join("") +
          [0,1,2,3,4].map(function () { return PL.icon("star", { size: 18 }); }).join("") + "</div>" +
        '<blockquote class="pl-review__text">' + r.text + "</blockquote>" +
        '<figcaption class="pl-review__author"><span class="pl-review__name">' + r.author +
          '</span><span class="pl-review__meta">' + r.meta + "</span></figcaption></figure>";
    }).join("");
  };

  // Wymiary źródłowe zdjęć galerii (px) → pozwalają zarezerwować wysokość kafelka
  // ZANIM obraz się doładuje, więc masonry nie „rośnie" i kotwice trafiają w cel.
  var GAL_DIMS = {
    "cocktails-01": [1800, 1350], "cocktails-02": [1399, 1727], "cocktails-03": [1317, 1800],
    "cocktails-04": [1350, 1800], "cocktails-05": [1351, 1800], "cocktails-06": [960, 879],
    "cocktails-07": [1515, 1800], "cocktails-08": [1350, 1800], "cocktails-09": [1320, 1800],
    "cocktails-10": [1281, 1800], "cocktails-11": [1350, 1800], "cocktails-12": [1350, 1800],
    "cocktails-13": [1083, 1800], "detail-mojito": [1440, 1800], "detail-whisky": [1350, 1800],
    "bar-lights": [1477, 1800], "bartender-01": [1620, 1080], "bartender-fire": [960, 638],
    "bartender-04": [1470, 1800], "bar-wood-01": [1350, 1800], "couple-01": [1350, 1800],
    "couple-03": [1125, 1800],
    "wesele-para-przy-barze": [1536, 1024], "wesele-barmanka": [1024, 1536],
    "koktajl-zachod-slonca": [1024, 1536], "wesele-goscie-przy-barze": [1536, 1024],
    "wesele-goscie-z-drinkami": [1024, 1536], "koktajl-blekitny": [1024, 1536],
    "koktajle-owocowy-toast": [1024, 1536], "barman-shakery-koktajle": [1024, 1536],
    "koktajle-mojito-i-sour": [1024, 1536], "koktajl-owocowa-dekoracja": [1024, 1536]
  };

  var GAL_FEATURED = [
    "koktajle-owocowy-toast", "cocktails-13", "bartender-01", "koktajl-zachod-slonca",
    "bar-lights", "wesele-goscie-z-drinkami", "koktajle-mojito-i-sour", "barman-shakery-koktajle",
    "cocktails-06", "cocktails-10", "bartender-04", "wesele-goscie-przy-barze"
  ];
  var GAL_ALT = {
    "cocktails-13": "Mojito z miętą i limonką na tle Pałacu Kultury i Nauki w Warszawie",
    "bartender-01": "Barman Pyk Łyk nalewa koktajl z shakera",
    "bar-lights": "Podświetlony mobilny bar Pyk Łyk podczas wesela",
    "cocktails-06": "Koktajle z efektowną mgiełką suchego lodu",
    "cocktails-10": "Wieczorne koktajle z dekoracjami z cytrusów",
    "bartender-04": "Uśmiechnięty barman Pyk Łyk podaje koktajle"
  };
  var galleryInstance = 0;
  PL.renderGallery = function (target) {
    var t = el(target); if (!t) return;
    if (t._galleryCleanup) t._galleryCleanup();
    var all = C.images.gallery;
    var featured = GAL_FEATURED.filter(function (name, i, list) {
      return all.indexOf(name) !== -1 && list.indexOf(name) === i;
    });
    var remaining = all.filter(function (name) { return featured.indexOf(name) === -1; });
    var extraId = "gallery-extra-" + (++galleryInstance);

    function pictures(names) {
      return names.map(function (name) {
        var d = GAL_DIMS[name] || [3, 4];
        return '<figure class="pl-gal__item">' +
          PL.img(name, { className: "pl-gal__pic", alt: (C.images.galleryAlt || {})[name] || GAL_ALT[name] || "Pyk Łyk - realizacja", width: d[0], height: d[1] }) + "</figure>";
      }).join("");
    }

    t.innerHTML = '<div class="gal-grid" data-gallery-featured>' + pictures(featured) + '</div>' +
      '<div class="gal-grid" id="' + extraId + '" data-gallery-extra hidden></div>' +
      (remaining.length ? '<div class="gallery__actions"><button class="btn btn--ghost gallery__toggle" type="button" aria-expanded="false" aria-controls="' + extraId + '">' +
        '<span>Pokaż więcej zdjęć</span>' + PL.icon("chevron", { size: 18 }) + '</button>' +
        '<p class="gallery__count" aria-live="polite">' + featured.length + ' z ' + all.length + ' zdjęć</p></div>' : '');

    var grids = t.querySelectorAll(".gal-grid");
    var extra = t.querySelector("[data-gallery-extra]");
    var toggle = t.querySelector(".gallery__toggle");
    var renderedExtra = false;

    // Wysokość wynika z wymiarów źródłowych, również przed pobraniem zdjęcia.
    function layout() {
      var rows = [];
      grids.forEach(function (grid) {
        if (grid.hidden || !grid.clientWidth) return;
        grid.querySelectorAll(".pl-gal__item").forEach(function (item) {
          var img = item.querySelector("img");
          var style = window.getComputedStyle(item);
          var border = parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth);
          var height = item.clientWidth * Number(img.getAttribute("height")) / Number(img.getAttribute("width"));
          rows.push({ item: item, span: "span " + Math.ceil(height + border + parseFloat(style.marginBottom)) });
        });
      });
      rows.forEach(function (row) {
        if (row.item.style.gridRowEnd !== row.span) row.item.style.gridRowEnd = row.span;
      });
    }

    if (toggle) toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") !== "true";
      if (open && !renderedExtra) {
        extra.innerHTML = pictures(remaining);
        renderedExtra = true;
      }
      extra.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.querySelector("span").textContent = open ? "Zwiń galerię" : "Pokaż więcej zdjęć";
      t.querySelector(".gallery__count").textContent = (open ? all.length : featured.length) + " z " + all.length + " zdjęć";
      layout();
      if (!open) {
        var rect = toggle.getBoundingClientRect();
        if (rect.top < 0 || rect.bottom > window.innerHeight) toggle.scrollIntoView({ block: "center" });
      }
    });

    layout();
    if (window.ResizeObserver) {
      var observer = new ResizeObserver(layout);
      grids.forEach(function (grid) { observer.observe(grid); });
      t._galleryCleanup = function () { observer.disconnect(); };
    } else {
      window.addEventListener("resize", layout);
      t._galleryCleanup = function () { window.removeEventListener("resize", layout); };
    }
  };

  function autoRender() {
    document.querySelectorAll("[data-render]").forEach(function (node) {
      switch (node.getAttribute("data-render")) {
        case "stats":    PL.renderStats(node); break;
        case "included": PL.renderIncluded(node); break;
        case "menu":     PL.renderMenu(node); break;
        case "packages": PL.renderPackages(node); break;
        case "faq":      PL.renderFaq(node); break;
        case "reviews":  PL.renderReviews(node); break;
        case "gallery":  PL.renderGallery(node); break;
      }
    });
    if (document.querySelector("[data-form]")) PL.renderForm("[data-form]");
  }

  /* ---------------------------------------------------------------------------
     AUTO-INIT
     --------------------------------------------------------------------------- */
  function boot() {
    try { autoRender(); } catch (e) { console.error(e); }   // najpierw wstrzyknij treść…
    try { PL.initNav(); } catch (e) {}
    try { PL.initCounters(); } catch (e) {}                 // …potem podłącz zachowania
    try { PL.initReveal(); } catch (e) {}
    try { PL.initFaq(); } catch (e) {}
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

})();

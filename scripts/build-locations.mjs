import { selection } from './facebook-reviews.mjs';
// Run: node scripts/build-locations.mjs
// Static HTML keeps the offer, images and footer links available without JavaScript.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { locations } from './locations.mjs';
import { regionalDetails, galleryFor } from './location-details.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFileSync(resolve(root, p), 'utf8');
const write = (p, value) => writeFileSync(resolve(root, p), value);
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const json = value => JSON.stringify(value).replaceAll('<', '\\u003c');
const pathFor = l => `/drink-bar-${l.slug}/`;
const urlFor = l => `https://pyklyk.pl${pathFor(l)}`;
const css = '<link rel="stylesheet" href="/shared/locations.css?v=20261212-region3">';
const start = '<!-- location-footer:start -->';
const end = '<!-- location-footer:end -->';
function footerLinks(wrapper, current = '') {
  return `${start}\n<section class="${wrapper} location-footer" aria-label="Obszar działania Pyk Łyk">
  <details><summary>Gdzie działamy <span>${locations.length} miast i okolice</span></summary>
  <nav aria-label="Drink bar według miasta">${locations.map(l => `<a href="${pathFor(l)}"${l.slug === current ? ' aria-current="page"' : ''}>${esc(l.city)}</a>`).join('\n')}</nav>
  </details>
</section>\n${end}`;
}
function addFooter(source, wrapper, current) {
  source = source.replace(/<!-- location-footer:start -->[\s\S]*?<!-- location-footer:end -->\s*/g, '');
  if (!source.includes('</footer>')) throw new Error('Missing footer');
  if (wrapper === 'pl-container') {
    const links = footerLinks(wrapper, current).replace('<details>', '<details open>');
    source = source.replace('<div class="pl-container footer__bar">', `${links}\n  <div class="pl-container footer__bar">`);
  } else source = source.replace('</footer>', `${footerLinks(wrapper, current)}\n</footer>`);
  if (source.includes('href="/shared/locations.css')) source = source.replace(/<link rel="stylesheet" href="\/shared\/locations\.css[^\"]*">/, css);
  else source = source.replace('</head>', `${css}\n</head>`);
  return source;
}

// The wedding landing page has its own layout. Cities use the shared offer layout.
 
import { miasta } from './miasta.mjs';
const wedding = read('barman-na-wesele/index.html');
const form = wedding.match(/<form [^>]*class="enquiry of-form"[^>]*>[\s\S]*?<\/form>/)?.[0];
if(!form || !form.includes('strona_zapytania')) throw Error('Missing wedding form');
const domain='https://pyklyk.pl';
const parts={
header:`<body>
<svg class="defs" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs>
<symbol id="i-calc" viewBox="0 0 24 24"><rect x="4" y="2" width="16" height="20" rx="3"/><path d="M8 6.5h8M8 11h.2m3.7 0h.2m3.7 0h.2M8 14.5h.2m3.7 0h.2m3.7 0h.2M8 18h.2m3.7 0h.2m3.7 0h.2" stroke-width="2.1"/></symbol>
<symbol id="i-phone" viewBox="0 0 24 24"><path d="M8.2 3.9 9.4 7a2 2 0 0 1-.4 2.2l-1.6 1.6a15.4 15.4 0 0 0 5.9 5.9l1.6-1.6a2 2 0 0 1 2.2-.5l3.2 1.2a2 2 0 0 1 1.3 2.1l-.2 2a2 2 0 0 1-2.2 1.9A19.2 19.2 0 0 1 2.3 4.9a2 2 0 0 1 1.8-2.2l2-.2a2 2 0 0 1 2.1 1.4Z"/></symbol>
<symbol id="i-place" viewBox="0 0 24 24"><path d="M19.5 10c0 5.4-7.5 12-7.5 12s-7.5-6.6-7.5-12a7.5 7.5 0 0 1 15 0Z"/><circle cx="12" cy="10" r="2.6"/></symbol>
<symbol id="i-mail" viewBox="0 0 24 24"><rect x="2" y="4.25" width="20" height="15.5" rx="3"/><path d="m3 6 9 7 9-7"/></symbol>
<symbol id="i-down" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>
<symbol id="i-book" viewBox="0 0 24 24"><path d="M12 6c-3-2-6-2.5-10-2v15c4-.5 7 0 10 2 3-2 6-2.5 10-2V4c-4-.5-7 0-10 2Zm0 0v15"/></symbol>
<symbol id="i-doc" viewBox="0 0 24 24"><path d="M13.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.5zM13.5 2v6.5H20M8 13h8m-8 4h6"/></symbol>
<symbol id="i-camera" viewBox="0 0 24 24"><path d="M8 19H4v-4M4 9V5h4m8 0h4v4m0 6v4h-4"/></symbol>
<symbol id="i-close" viewBox="0 0 24 24"><path d="m5 5 14 14m-14 0L19 5"/></symbol>
<symbol id="i-star" viewBox="0 0 32 32"><path d="M16 0c1.9 12.6 2 13.8 15 16-13 1.8-13.2 3.3-15 16C14 19.3 14.1 17.8 1 16 14.1 13.8 14 12.6 16 0" fill="currentColor" stroke="none"/></symbol>
<symbol id="i-shake" viewBox="0 0 56 56"><g transform="rotate(19 26 29)"><rect x="17" y="4.5" width="15" height="7.5" rx="2"/><path d="m18.5 12-6 7.1a5 5 0 0 0-.8 4.2L16 47.8a3.1 3.1 0 0 0 3.1 2.7h11a3 3 0 0 0 3.1-2.7l4.3-24.5a5 5 0 0 0-.9-4.2L30.5 12M12 25h25M12.5 19.6h24M16.8 29.5l2.2 14"/></g><path d="M7 10v7m-3.5-3.5h7M46 34c.7 5.7 1.9 7.3 6.7 8-4.8.8-6 2.3-6.7 8-.8-5.7-2-7.2-6.8-8 4.8-.7 6-2.3 6.8-8Z"/></symbol>
<symbol id="i-cheers" viewBox="0 0 56 56"><g id="flute" transform="rotate(20 16 32)"><path d="M10 10h13l.6 16c.2 5.1-2.5 8.3-7.1 8.3S9 31.1 9.4 26L10 10ZM16.5 34.5V48m-6.5 1h13M10 20c4-3 9 2 13-1M13 24l-.2 3.5"/></g><use href="#flute" transform="translate(56 0) scale(-1 1)"/><path d="M28 6V1.6M22 7l-3.5-3.5M34 7l3.5-3.5"/></symbol>
<symbol id="i-love" viewBox="0 0 56 56"><path d="M27.5 8.5C14.3 8.5 4 16.4 4 27c0 5.9 3.4 11.1 9 14.6l-2 9.5 12-6c1.5.2 3.4.4 4.5.4C41.5 45.5 52 37.6 52 27S41.5 8.5 27.5 8.5Z"/><path d="M28 35C25 32.5 18.5 28 18.5 23.6A5.2 5.2 0 0 1 28 20.7a5.2 5.2 0 0 1 9.5 2.9C37.5 28 31 32.5 28 35Z"/></symbol>
<symbol id="i-lime" viewBox="0 0 26 26"><path d="M3 9h20l-10 10L3 9Zm10 10v5m-4.5 0h9M6 12.2h14M4 3l8 9M15 9C13.5 2.6 21.3 0 23.4 5.4a4.5 4.5 0 0 1-.3 3.6"/></symbol>
<symbol id="i-bottles" viewBox="0 0 56 56"><path d="M12 5h9v5h-9zM13 10v10c0 4-6 5-6 11v17q0 3 3 3h13q3 0 3-3V31c0-6-6-7-6-11V10M7 32h19M7 44h19M35 14h8v4h-8zM36 18v8l-5 6v16q0 3 3 3h12q3 0 3-3V32l-7-6v-8M31 34h18m-18 10h18"/><circle cx="16.5" cy="38" r="3"/></symbol>
<symbol id="i-fruit" viewBox="0 0 56 56"><circle cx="22" cy="33" r="18"/><circle cx="22" cy="33" r="13"/><path d="M22 20v26M9 33h26M13 24l18 18m0-18L13 42M23 15Q31 3 49 6q-7 17-26 9Zm0 0 16-5M22 15Q18 6 9 5q2 8 13 10ZM42 28q14 11 0 20"/></symbol>
<symbol id="i-ice" viewBox="0 0 56 56"><path d="M4 23l14-7 14 7v17l-14 8-14-8zM4 23l14 7 14-7M18 30v18m-9-18v7l4 2M23 14l13-7 15 7v17l-14 8m-5-21 5 3 14-7M37 21v18m9-17v6l-4 2"/></symbol>
<symbol id="i-counter" viewBox="0 0 56 56"><path d="M4 21h48v5H4zM8 26v23h40V26M14 31v13m7-13v13m7-13v13m7-13v13m7-13v13M12 21V12l3-3V4h5v5l3 3v9M34 7h15l-7.5 8zM41.5 15v6M31 3l8 8"/></symbol>
<symbol id="i-van" viewBox="0 0 56 56"><path d="M5 32V12h29v28H22M5 36v4h5m24-22h9l9 12v10h-4m-12 0h-2m4-22v12h14M1 22h12M2 27h8"/><circle cx="16" cy="40" r="6"/><circle cx="42" cy="40" r="6"/></symbol>
</defs></svg>

<a class="skip" href="#tresc">Przejdź do treści</a>
<header id="naglowek">
  <div class="wrap head">
    <a class="brand" href="/" aria-label="Pyk Łyk, strona główna"><img src="/assets/logo/logo-light-420.webp" width="420" height="279" alt="Pyk Łyk"></a>
    <nav id="menu-glowne" aria-label="Nawigacja główna">
      <details class="offer-nav">
        <summary>Oferta <svg class="icon down-icon" aria-hidden="true"><use href="#i-down"/></svg></summary>
        <div class="offer-options">
          <a href="#oferta">Na Twoją imprezę</a>
          <a href="/barman-na-wesele/">Wesele</a>
          <a href="/barman-na-impreze-firmowa/">Impreza firmowa</a>
          <a href="/barman-na-impreze-okolicznosciowa/">Przyjęcie okolicznościowe</a>
          <a href="/barman-na-impreze-tematyczna/">Impreza tematyczna</a>
        </div>
      </details>
      <a href="#dojazd">Dojazd</a><a href="#karty">Drinki</a><a href="#realizacje">Realizacje</a><a href="#opinie">Opinie</a><a href="/blog/">Blog</a><a href="#kontakt">Kontakt</a>
    </nav>
    <div class="actions">
      <a href="tel:+48513595540" class="tel" aria-label="Zadzwoń pod numer 513 595 540"><svg class="icon phone-icon" aria-hidden="true"><use href="#i-phone"/></svg> <span>513 595 540</span></a>
      <a class="btn red header-quote" href="/kalkulator/"><svg class="icon calc-icon" aria-hidden="true"><use href="#i-calc"/></svg> Kalkulator<span>&nbsp;wyceny</span></a>
      <button class="burger" aria-controls="menu-glowne" aria-expanded="false" aria-label="Otwórz menu"><span></span><span></span><span></span></button>
    </div>
  </div>
</header>
`,
stats:`<div class="signatures"><div class="wrap stats">
    <div><svg class="icon shake-icon" aria-hidden="true"><use href="#i-shake"/></svg> <div><strong>12</strong><span>lat doświadczenia</span></div></div>
    <div><svg class="icon cheers-icon" aria-hidden="true"><use href="#i-cheers"/></svg> <div><strong>1000<small>+</small></strong><span>zrealizowanych imprez</span></div></div>
    <a href="#opinie"><svg class="icon love-icon" aria-hidden="true"><use href="#i-love"/></svg> <div><strong>150<small>+</small></strong><span>opinii klientów</span></div></a>
  </div></div>
`,
cards:`<section class="part wrap" id="karty">
    <div class="center">
      <p class="over">Karty weselne</p>
      <h2>Którą kartę <em>wybieracie?</em></h2>
      <p class="lead">W każdej znajdziecie 12 koktajli z alkoholem, 6 bezalkoholowych i 3 shoty. <br>Na firmowe i prywatne przyjęcia menu ustalamy indywidualnie.</p>
    </div>
    <div class="compare">
      <article class="card classic">
        <div class="bottles" aria-hidden="true"><img src="/blog/jakie-drinki-na-wesele/img/cuba-libre.webp" loading="lazy" alt=""><img src="/blog/jakie-drinki-na-wesele/img/mojito.webp" loading="lazy" alt=""><img src="/blog/jakie-drinki-na-wesele/img/pina-colada.webp" loading="lazy" alt=""></div>
        <div class="about">
          <p class="label">Karta z opcją rozszerzenia</p>
          <h3>Standard</h3>
          <p>Lubicie Mojito, Cuba Libre albo Piña Coladę? Znajdziecie je w Standardzie. Jeśli marzy Wam się też Aperol Spritz, dołóżcie pakiet Dolce Vita.</p>
          <button type="button" class="btn outline" data-card="standard" aria-haspopup="dialog">Zobacz kartę i pakiety <svg class="icon book-icon" aria-hidden="true"><use href="#i-book"/></svg></button>
        </div>
      </article>
      <article class="card select">
        <div class="bottles" aria-hidden="true"><img src="/blog/jakie-drinki-na-wesele/img/whisky-sour.webp" loading="lazy" alt=""><img src="/blog/jakie-drinki-na-wesele/img/aperol-spritz.webp" loading="lazy" alt=""><img src="/blog/jakie-drinki-na-wesele/img/porn-star-martini.webp" loading="lazy" alt=""></div>
        <div class="about">
          <p class="label">Karta premium</p>
          <h3>All The Best</h3>
          <p>Wyselekcjonowane przez naszych barmanów koktajle, w tym Aperol Spritz, Whisky Sour, Hugo i Pornstar Martini. To gotowa karta, którą wybieracie w całości.</p>
          <button type="button" class="btn outline" data-card="premium" aria-haspopup="dialog">Zobacz kartę premium <svg class="icon book-icon" aria-hidden="true"><use href="#i-book"/></svg></button>
        </div>
      </article>
    </div>
    <div id="dodatki">
      <details class="add-ons"><summary>Cztery pakiety do karty Standard</summary>
        <div class="add-content">
          <p>Jeden pakiet dodaje cztery koktajle. Przy dwóch lub więcej otrzymacie rabat na dodatki. Pakiety możecie łączyć wyłącznie ze Standardem.</p>
          <div class="extra-grid">
            <div><h4>Dolce Vita</h4><p>Prosecco, bąbelki i odrobina goryczki. Dla tych, którzy lubią lekkość Hugo lub Aperol Spritz.</p></div>
            <div><h4>Gentlemen’s Club</h4><p>Cztery odsłony whisky, od cytrusowej Lynchburg Lemonade po wytrawny Old Fashioned.</p></div>
            <div><h4>Meister’s Selection</h4><p>Ziołowe nuty Jägermeistera z owocami lub cytryną. Spróbujcie Black Sunrise albo Jäger Sour.</p></div>
            <div><h4>Fruit Star Selection</h4><p>Mango i marakuja w owocowych koktajlach. Wśród nich Mango Bay oraz Pornstar Martini z prosecco.</p></div>
          </div>
          <button type="button" class="textlink" data-card="standard" data-packages="true">Zobacz wszystkie koktajle w pakietach</button>
        </div>
      </details>
    </div>
    <div class="center after-compare">
      <a class="btn red" href="/kalkulator/"><svg class="icon calc-icon" aria-hidden="true"><use href="#i-calc"/></svg> Oblicz cenę na wesele</a>
      <p>Trudno się zdecydować? <a class="textlink" href="/blog/jakie-drinki-na-wesele/">Poznajcie 15 drinków na wesele i porównajcie pakiety</a></p>
    </div>
  </section>
`,
foot:`<footer>
  <div class="wrap">
    <div class="foot-top">
      <div><a class="brand" href="/" aria-label="Przejdź do strony głównej"><img src="/assets/logo/logo-dark-420.webp" alt="Pyk Łyk" width="420" height="277" loading="lazy"></a>
      <p>Mobilny drink bar na wesela i eventy</p></div>
      <div><h3>Oferta</h3><a href="#karty">Karty drinków</a><a href="/barman-na-wesele/">Oferta weselna</a><a href="#realizacje">Realizacje</a><a href="/assets/pdf/oferta-weselna-pyk-lyk.pdf?v=20261207-oferta" target="_blank" rel="noopener">Oferta weselna PDF</a></div>
      <div><h3>Przed weselem</h3><a href="/kalkulator/">Kalkulator wyceny</a><a href="/blog/">Blog</a><a href="#pytania">Pytania i odpowiedzi</a><a href="#kontakt">Kontakt</a></div>
      <div><h3>Drink Bar Pyk Łyk</h3><a href="tel:+48513595540">513 595 540</a><a href="mailto:kontakt@pyklyk.pl">kontakt@pyklyk.pl</a><a href="https://www.facebook.com/pyklyk" target="_blank" rel="noopener noreferrer">Facebook</a><a href="https://www.instagram.com/pyk_lyk/" target="_blank" rel="noopener noreferrer">Instagram</a></div>
    </div>
    <details class="areas" id="miasta"><summary>Gdzie działamy?</summary><nav aria-label="Miejscowości"><a href="/drink-bar-warszawa/">Warszawa</a> <a href="/drink-bar-pruszkow/">Pruszków</a> <a href="/drink-bar-grodzisk-mazowiecki/">Grodzisk Mazowiecki</a> <a href="/drink-bar-piaseczno/">Piaseczno</a> <a href="/drink-bar-legionowo/">Legionowo</a> <a href="/drink-bar-otwock/">Otwock</a> <a href="/drink-bar-minsk-mazowiecki/">Mińsk Mazowiecki</a> <a href="/drink-bar-garwolin/">Garwolin</a> <a href="/drink-bar-wyszkow/">Wyszków</a> <a href="/drink-bar-siedlce/">Siedlce</a> <a href="/drink-bar-radom/">Radom</a> <a href="/drink-bar-plock/">Płock</a> <a href="/drink-bar-lodz/">Łódź</a></nav></details>
    <div class="bottom"><span>© 2026 Pyk Łyk · Jarosław Wielgomas · ul. Karola Taylora 6A, 02-495 Warszawa · NIP 8262202298</span><a href="/polityka-prywatnosci.html">Polityka prywatności</a></div>
  </div>
</footer>
`,
dialogs:`<dialog id="menu-dialog" aria-labelledby="menu-title">
  <div class="dialog-nav">
    <h2 id="menu-title">Karty drinków</h2>
    <button class="close" type="button" aria-label="Zamknij kartę drinków"><svg class="icon close-icon" aria-hidden="true"><use href="#i-close"/></svg></button>
    <div class="tabs"><button class="choice" type="button" aria-controls="standard" aria-pressed="true">Standard</button>
    <button class="choice" type="button" aria-controls="premium" aria-pressed="false">All The Best</button></div>
  </div>
  <div class="menu-scroll" tabindex="0"><div class="full-card" id="standard"><details open><summary>Koktajle alkoholowe<span>12</span></summary><dl class="recipes"><div><dt>Biały / Czarny Rusek</dt><dd>wódka, śmietanka/cola, likier kawowy</dd></div><div><dt>Blue Lagoon</dt><dd>Sprite, sok z cytryny, blue curaçao, wódka</dd></div><div><dt>Cuba Libre</dt><dd>rum, cola, limonka</dd></div><div><dt>Eksplozja</dt><dd>gin, martini, wódka, Sprite, blue curaçao</dd></div><div><dt>Gin &amp; Tonic</dt><dd>gin, tonic</dd></div><div><dt>Gremlin</dt><dd>wódka, sok pomarańczowy, blue curaçao</dd></div><div><dt>Jamaica</dt><dd>malibu, wódka, sok pomarańczowy, sok ananasowy, blue curaçao, grenadina</dd></div><div><dt>Martini Bianco Royal</dt><dd>martini, sok z cytryny, mięta, Sprite</dd></div><div><dt>Mojito klasyczne lub owocowe</dt><dd>rum, woda gazowana, mięta, limonka, cukier brązowy</dd></div><div><dt>Piña Colada</dt><dd>rum, malibu, sok ananasowy, śmietanka</dd></div><div><dt>Sex on the Beach</dt><dd>wódka, likier brzoskwiniowy, sok pomarańczowy, sok żurawinowy</dd></div><div><dt>Tequila Sunrise</dt><dd>tequila, sok pomarańczowy, grenadina</dd></div></dl></details>
<details ><summary>Koktajle bezalkoholowe<span>6</span></summary><dl class="recipes"><div><dt>Błękit nieba</dt><dd>Sprite, cytryna, blue curaçao</dd></div><div><dt>Kokosowa przyjemność</dt><dd>sok pomarańczowy, sok z cytryny, syrop kokosowy, blue curaçao</dd></div><div><dt>Mint Fresh</dt><dd>mięta, limonka, cukier brązowy, sok jabłkowy</dd></div><div><dt>Różowa pantera</dt><dd>sok pomarańczowy, sok ananasowy, grenadina, śmietanka</dd></div><div><dt>Virgin Mojito</dt><dd>Sprite, mięta, cukier trzcinowy, limonka</dd></div><div><dt>Zielona dróżka</dt><dd>sok pomarańczowy, blue curaçao</dd></div></dl></details>
<details ><summary>Shoty<span>3</span></summary><dl class="recipes"><div><dt>Kamikaze</dt><dd>wódka, sok z cytryny, blue curaçao</dd></div><div><dt>Tequila</dt><dd>tequila, sól, cytryna</dd></div><div><dt>Wściekły pies</dt><dd>wódka, grenadina, tabasco</dd></div></dl></details>
<h3>Dodatki do Standardu</h3><p>Każdy pakiet to cztery kolejne drinki. Przy wyborze co najmniej dwóch pakietów dostajecie rabat na dodatki.</p><details><summary>Dolce Vita<span>+4</span></summary><dl class="recipes"><div><dt>Aperol Spritz</dt><dd>Aperol, prosecco, woda gazowana</dd></div><div><dt>Hugo</dt><dd>limonka, mięta, prosecco, syrop z czarnego bzu, woda gazowana</dd></div><div><dt>Aperol Sour</dt><dd>Aperol, sok z cytryny, syrop cukrowy</dd></div><div><dt>Mimoza</dt><dd>prosecco, sok pomarańczowy</dd></div></dl></details>
<details><summary>Gentlemen’s Club<span>+4</span></summary><dl class="recipes"><div><dt>Old Fashioned</dt><dd>whisky, cukier trzcinowy, angostura, woda gazowana, skórka pomarańczy</dd></div><div><dt>Whisky &amp; Cola</dt><dd>whisky, cola</dd></div><div><dt>Whisky Sour</dt><dd>whisky, białko, angostura, sok z cytryny, syrop cukrowy</dd></div><div><dt>Lynchburg Lemonade</dt><dd>whisky, triple sec, sok z cytryny, Sprite</dd></div></dl></details>
<details><summary>Meister’s Selection<span>+4</span></summary><dl class="recipes"><div><dt>Jäger Bomb</dt><dd>Jägermeister, Red Bull</dd></div><div><dt>Surfer</dt><dd>Jägermeister, malibu, sok ananasowy</dd></div><div><dt>Black Sunrise</dt><dd>Jägermeister, sok pomarańczowy, grenadina</dd></div><div><dt>Jäger Sour</dt><dd>Jägermeister, białko, angostura, sok z cytryny</dd></div></dl></details>
<details><summary>Fruit Star Selection<span>+4</span></summary><dl class="recipes"><div><dt>Pornstar Martini</dt><dd>wódka, syrop waniliowy, przecier z marakui, limonka, shot prosecco</dd></div><div><dt>Mango Bay</dt><dd>wódka, przecier z mango, sok żurawinowy, sok z cytryny</dd></div><div><dt>Tropical Punch</dt><dd>wódka, przecier z mango, sok ananasowy, sok z limonki, grenadina</dd></div><div><dt>Passion Daiquiri</dt><dd>biały rum, przecier z marakui, sok z limonki, syrop cukrowy, świeża mięta</dd></div></dl></details>
</div>
<div class="full-card" id="premium" hidden><details open><summary>Koktajle alkoholowe<span>12</span></summary><dl class="recipes"><div><dt>Aperol Spritz</dt><dd>Aperol, prosecco, woda gazowana</dd></div><div><dt>Pornstar Martini</dt><dd>wódka, syrop waniliowy, przecier z marakui, limonka, shot prosecco</dd></div><div><dt>Whisky Sour</dt><dd>whisky, białko, angostura, sok z cytryny, syrop cukrowy</dd></div><div><dt>Mojito</dt><dd>rum, woda gazowana, mięta, limonka, cukier brązowy</dd></div><div><dt>Sex on the Beach</dt><dd>wódka, likier brzoskwiniowy, sok pomarańczowy, sok żurawinowy</dd></div><div><dt>Hugo</dt><dd>limonka, mięta, prosecco, syrop z czarnego bzu, woda gazowana</dd></div><div><dt>Cuba Libre</dt><dd>rum, cola, limonka</dd></div><div><dt>Jamaica</dt><dd>malibu, wódka, sok pomarańczowy, sok ananasowy, blue curaçao, grenadina</dd></div><div><dt>Margarita</dt><dd>tequila, Triple Sec, sok z cytryny</dd></div><div><dt>Gin &amp; Tonic</dt><dd>gin, tonic</dd></div><div><dt>Blue Lagoon</dt><dd>Sprite, sok z cytryny, blue curaçao, wódka</dd></div><div><dt>Piña Colada</dt><dd>rum, malibu, sok ananasowy, śmietanka</dd></div></dl></details>
<details ><summary>Koktajle bezalkoholowe<span>6</span></summary><dl class="recipes"><div><dt>Błękit nieba</dt><dd>Sprite, cytryna, blue curaçao</dd></div><div><dt>Kokosowa przyjemność</dt><dd>sok pomarańczowy, sok z cytryny, syrop kokosowy, blue curaçao</dd></div><div><dt>Mint Fresh</dt><dd>mięta, limonka, cukier brązowy, sok jabłkowy</dd></div><div><dt>Różowa pantera</dt><dd>sok pomarańczowy, sok ananasowy, grenadina, śmietanka</dd></div><div><dt>Virgin Mojito</dt><dd>Sprite, mięta, cukier trzcinowy, limonka</dd></div><div><dt>Zielona dróżka</dt><dd>sok pomarańczowy, blue curaçao</dd></div></dl></details>
<details ><summary>Shoty<span>3</span></summary><dl class="recipes"><div><dt>Kamikaze</dt><dd>wódka, sok z cytryny, blue curaçao</dd></div><div><dt>Tequila</dt><dd>tequila, sól, cytryna</dd></div><div><dt>Wściekły pies</dt><dd>wódka, grenadina, tabasco</dd></div></dl></details>
<p>All The Best to kompletna karta premium. Nie łączy się z pakietami dodatkowymi.</p></div></div>
  <div class="dialog-foot"><a class="btn red" href="/kalkulator/"><svg class="icon calc-icon" aria-hidden="true"><use href="#i-calc"/></svg> Oblicz cenę na wesele</a></div>
</dialog>
<dialog id="zoom" aria-label="Galeria Pyk Łyk">
  <button class="close" type="button" aria-label="Zamknij zdjęcie"><svg class="icon close-icon" aria-hidden="true"><use href="#i-close"/></svg></button>
  <img id="enlarged" alt="">
  <div class="image-ctrl"><button type="button" id="prev">Poprzednie</button><span aria-live="polite"></span><button type="button" id="next">Następne</button></div>
</dialog>
`,
bar:`<div class="bars">
      <figure><button class="gallery-shot bar" aria-label="Powiększ zdjęcie białego baru"><img src="/assets/img/bialy-pikowany-bar-na-wesele-1200.webp" width="1200" height="1509" alt="Biały, pikowany bar Pyk Łyk w jasnej sali weselnej" loading="lazy"><svg class="icon camera-icon" aria-hidden="true"><use href="#i-camera"/></svg></button>
        <figcaption><h3>Bar biały</h3><p>Jasna, pikowana ekoskóra pasuje do eleganckich sal i przyjęć w stylu glamour.</p></figcaption></figure>
      <figure><button class="gallery-shot bar" aria-label="Powiększ zdjęcie drewnianego baru"><img src="/assets/img/drewniany-mobilny-drink-bar-1200.webp" width="1200" height="1462" alt="Drewniany bar Pyk Łyk z pionowymi listwami i kolorowymi koktajlami" loading="lazy"><svg class="icon camera-icon" aria-hidden="true"><use href="#i-camera"/></svg></button>
        <figcaption><h3>Bar drewniany</h3><p>Naturalne drewno i ciepłe światło dobrze wyglądają w ogrodzie, stodole i sali w stylu boho.</p></figcaption></figure>
    </div>
`,
};
const cities={};
function picture(file,alt,responsive=false){
 const base='/assets/img/'+file;
 return {src:base+(responsive?'-1200':'')+'.webp',alt,...(responsive?{width:1200,height:900,srcset:[480,800,1200].map(w=>base+'-'+w+'.webp '+w+'w').join(', ')}:{})};
}
for(const [locationIndex,l] of locations.entries()){
 const region=regionalDetails[l.slug], url=urlFor(l), description=miasta[l.slug].desc;
  const questions = [
    ...l.faqs,
    [`Jak sprawdzić cenę drink baru na wesele ${l.inCity}?`, 'W kalkulatorze wybierz termin, liczbę gości, miejsce wesela oraz bar i menu. Zobaczysz wycenę dla swojej konfiguracji. Imprezy firmowe, urodziny i pozostałe wydarzenia wyceniamy indywidualnie — napisz do nas przez formularz poniżej.'],
    ['Co jest potrzebne, żeby zapytać o ofertę?', 'Na początek wystarczą termin, miejscowość i orientacyjna liczba gości. Nie musisz mieć jeszcze wybranej sali ani gotowej karty drinków. Dostępność terminu potwierdzimy po otrzymaniu zapytania.'],
    ['Czy zapewniacie alkohol do drinków?', 'Zapewniamy alkohole i likiery do wybranej karty. Listę tego, co przywozimy, i tego, co przygotowuje organizator, pokazujemy w kalkulatorze oraz potwierdzamy w ofercie przed rezerwacją.'],
    ['Do której godziny pracują barmani na weselu?', 'Standardowa obsługa wesela trwa do 2:00 w nocy. Dłuższą pracę baru możemy omówić przed przyjęciem. Przy imprezach firmowych, urodzinach i innych wydarzeniach godziny ustalamy indywidualnie.'],
    [`Jak wyceniacie dojazd na przyjęcie ${l.inCity}?`, 'W ofercie weselnej dojazd do 50 km od Warszawy jest w cenie. Dalszy transport uwzględnia kalkulator po podaniu dystansu, a pełną wycenę zobaczysz przed rezerwacją. Na imprezy firmowe i prywatne przygotowujemy ofertę z kosztem dojazdu.']
  ];
  const schema = {
    '@context':'https://schema.org', '@graph': [
      {'@type':'Service', '@id':`${url}#usluga`, name:`Mobilny drink bar ${l.inCity}`, serviceType:'Obsługa barmańska wesel i imprez', url, description,
        provider:{'@type':'Organization','@id':'https://pyklyk.pl/#business',name:'Pyk Łyk',url:'https://pyklyk.pl/',telephone:'+48513595540',address:{'@type':'PostalAddress',streetAddress:'ul. Karola Taylora 6A',addressLocality:'Warszawa',postalCode:'02-495',addressCountry:'PL'}},
        areaServed:[
          {'@type':'City',name:l.city,containedInPlace:{'@type':'AdministrativeArea',name:`województwo ${l.region}`}},
          ...region.nearby.map(name => ({'@type':'Place',name,containedInPlace:{'@type':'AdministrativeArea',name:`województwo ${l.region}`}})),
          ...(region.districts || []).map(name => ({'@type':'AdministrativeArea',name,containedInPlace:{'@type':'City',name:l.city}}))
        ]},
      {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Strona główna',item:'https://pyklyk.pl/'},{'@type':'ListItem',position:2,name:`Drink bar ${l.city}`,item:url}]},
    ]
  };
  // Later: append verified city-specific images here in locations.mjs.
  const images = l.photos || galleryFor(locationIndex);
  const photoUpdates = {"lodz": {"index": 0, "photo": {"file": "barman-na-wesele-z-goscmi", "alt": "Barman Pyk Łyk z parą gości trzymających koktajle na przyjęciu", "caption": "Chwile przy koktajlach podczas przyjęcia.", "width": 1050, "height": 1400}}, "garwolin": {"index": 0, "photo": {"file": "drinki-na-wesele-mojito", "alt": "Mojito z miętą i kruszonym lodem oraz kolorowe koktajle na barze", "caption": "Mojito i kolorowe koktajle przygotowane przy barze.", "width": 647, "height": 1400}}, "plock": {"index": 2, "photo": {"file": "owocowe-drinki-na-wesele", "alt": "Trzy owocowe koktajle z ozdobami z owoców", "caption": "Owocowe koktajle z dekoracjami.", "width": 749, "height": 1400}}, "pruszkow": {"index": 0, "photo": {"file": "koktajl-weselny-z-dekoracja", "alt": "Kremowy koktajl z dekoracją z cytrusów na tle sali weselnej", "caption": "Koktajl z dekoracją z cytrusów.", "width": 799, "height": 1400}}};
  const update = photoUpdates[l.slug];
  if (update) images[update.index] = update.photo;
  const photos=[
 picture('para-mloda-przy-drewnianym-drink-barze','Para młoda przy drewnianym drink barze Pyk Łyk',true),
 picture('bialy-pikowany-bar-na-wesele','Biały pikowany drink bar Pyk Łyk',true),
 picture('drewniany-mobilny-drink-bar','Drewniany mobilny bar Pyk Łyk',true),
 ...images.map(p=>picture(p.file,p.alt,p.responsive))];
 const opinions=selection[l.slug].map(([author,date,quote])=>({author,date,quote:'„'+quote+'”',url:'https://www.facebook.com/pyklyk/reviews/'}));
 cities[l.slug]={slug:l.slug,city:l.city,loc:l.inCity,path:pathFor(l),related:region.related,events:[l.wedding,l.business,l.private],faq:questions,photos,opinions,schema};
}
const icon=id=>`<svg class="icon ${id}-icon" aria-hidden="true"><use href="#i-${id}"/></svg>`;
const words=(s)=>esc(s).replace(/(^| )([wWiIoOuUaAzZ]) /g,'$1$2&nbsp;');
const basePictures=Object.fromEntries(Object.values(cities).flatMap(d=>d.photos).map(p=>[p.src.split('/').pop().split('.')[0],p]));
for(const [id,alt] of Object.entries({
 'barman-podajacy-koktajle':'Barman Pyk Łyk podaje gościom koktajle z truskawką',
 'koktajl-z-whisky-i-suszonym-cytrusem':'Koktajl z whisky i suszonym cytrusem',
 'para-mloda-z-barmanem-na-weselu-800':'Para młoda z koktajlami i barmanem Pyk Łyk'
}))basePictures[id]={src:'/assets/img/'+id+'.webp',alt};
const img=(p,priority=false,size='(max-width:780px) 84vw, 550px')=>{
 if(!p)throw Error('Missing picture');
 return `<img src="${p.src}" alt="${esc(p.alt)}"${p.width&&p.height?' width="'+p.width+'" height="'+p.height+'"':''}${p.srcset?' srcset="'+p.srcset+'" sizes="'+size+'"':''} ${priority?'fetchpriority="high"':'loading="lazy" decoding="async"'}>`;
};
const shot=p=>`<button class="gallery-shot" aria-label="Powiększ zdjęcie. ${esc(p.alt)}">${img(p)}${icon('camera')}</button>`;
const dialogCities=d=>`<dialog id="city-dialog" aria-labelledby="city-title">
 <div class="city-head"><h2 id="city-title">Wybierz <em>miasto</em></h2><button class="close" type="button" aria-label="Zamknij wybór miasta">${icon('close')}</button></div>
 <nav class="city-list" aria-label="Dostępne miasta">${Object.values(cities).map(t=>`<a href="${t.path}" ${t.slug===d.slug?'aria-current="page"':''}>${icon('place')}${t.city}</a>`).join('')}</nav>
 <p>Planujesz przyjęcie w innej miejscowości? <a class="textlink" href="#kontakt">Zapytaj o dojazd</a></p>
</dialog>`;

function top(d,m){
 const big=d.city.includes(' ');
 const corporate=d.slug==='lodz';
 return `<section class="intro wrap${big?' long':''}" aria-labelledby="main-title">
  <div class="hero-caption">
   <p class="over">${corporate?'Eventy i wesela':'Wesela i imprezy'}</p>
   <h1 id="main-title"><span class="headline">Drink bar<span class="glints">${icon('star')} ${icon('star')}</span></span> <em>${words(d.loc)}</em></h1>
  </div>
  <div class="hero-art">
   <div class="arch">${img(basePictures[m.hero],true)}</div>
   <div class="detail">${img(basePictures[m.detail],true,'210px')}</div>
   <img class="sprig" src="/barman-na-wesele/assets/cytrus.svg" width="206" height="262" alt="">
  </div>
  <div class="hero-info">
   <p>${words(m.lead)}</p>
   <div class="buttons">${corporate?
    `<a class="btn red" href="#pyk-conversation">${icon('cheers')} Dobierz ofertę</a><a class="btn outline" href="/kalkulator/">${icon('calc')} Wyceń wesele</a>`:
    `<a class="btn red" href="/kalkulator/">${icon('calc')} Wyceń wesele</a><a class="btn outline" href="#pyk-conversation">${icon('cheers')} Dobierz ofertę</a>`}
   </div>
   <div class="region">${icon('place')}<span>${d.city}<span class="outskirts"> i okolice</span></span> <span class="sep">·</span>
    <a class="pick-place" href="#miasta" aria-haspopup="dialog" aria-controls="city-dialog">Zmień miasto ${icon('down')}</a>
   </div>
  </div>
 </section>`;
}
function services(d,m){
 const business=d.slug==='lodz';
 const labels=['Barman na wesele',business?'Mobilny barman na event w Łodzi':'Impreza firmowa','Urodziny i osiemnastki'];
 const hrefs=['/barman-na-wesele/','/barman-na-impreze-firmowa/','/barman-na-impreze-okolicznosciowa/'];
 const ctas=['Zobacz ofertę weselną','Zobacz ofertę dla firm','Poznaj ofertę na przyjęcia'];
 const photo=basePictures['para-mloda-przy-drewnianym-drink-barze-1200'];
 return `<section class="covered" id="oferta">
  <div class="wrap part split occasions">
    <div class="photo">${img(photo)}</div>
    <div class="scope">
      <p class="over">Mobilny bar z obsługą</p><h2>Na jaką <em>okazję?</em></h2>
      <p>Wybierzcie rodzaj przyjęcia, żeby poznać szczegóły oferty.</p>
      <div class="accordions">${(business?[1,0,2]:[0,1,2]).map((idx,i)=>`
        <details ${i===0?'open':''}><summary>${labels[idx]}</summary>
          <p>${words(d.events[idx])}</p>
          <p><a class="textlink" href="${hrefs[idx]}">${ctas[idx]}</a></p>
        </details>`).join('')}
      </div>
      <a class="textlink" href="/barman-na-impreze-tematyczna/">Planujesz imprezę tematyczną?</a>
    </div>
  </div>
 </section>`;
}
function coverage(){
 const items=[
  ['shake','Obsługa barmańska','Nasi barmani doradzają gościom przy wyborze smaków i przygotowują każdy koktajl na miejscu.'],
  ['bottles','Alkohole i likiery','Na wesele przywozimy alkohole i likiery do wybranej karty. Was prosimy o 3–5 litrów czystej wódki do baru.'],
  ['fruit','Świeże składniki','Przywozimy owoce, zioła, soki, syropy i napoje. Na miejscu przygotowujemy dekoracje do drinków.'],
  ['ice','Szkło i lód','Dobieramy szkło do koktajli i zapewniamy dwa rodzaje lodu – w kostkach i kruszony.'],
  ['counter','Mobilny bar','Wybieracie biały pikowany bar lub drewniany w stylu rustykalnym. Zabieramy też cały sprzęt barmański.'],
  ['van','Transport i montaż','Ustalamy z salą godzinę montażu, przywozimy wyposażenie i przygotowujemy bar przed rozpoczęciem serwisu.']
 ];
 return `<section class="included" id="co-zapewniamy" aria-labelledby="included-title">
  <div class="wrap part">
   <div class="center">
    <p class="over">Kompleksowa obsługa barmańska</p>
    <h2 id="included-title">Co zapewnia <em>Pyk Łyk?</em></h2>
    <p class="included-lead">Wy świętujecie, my zajmujemy się barem. Pomagamy ułożyć kartę drinków, robimy zakupy i&nbsp;obsługujemy gości od pierwszego do ostatniego koktajlu.</p>
   </div>
   <ul class="included-list">${items.map(([pic,title,copy])=>`<li>${icon(pic)}<div><h3>${words(title)}</h3><p>${words(copy)}</p></div></li>`).join('\n')}</ul>
   <div class="included-wedding">
    ${icon('cheers')}<div><h3>Na weselu <em>drinki bez limitu</em></h3>
    <p>Przez cały ustalony czas obsługi goście mogą zamawiać wszystkie pozycje z&nbsp;wybranej karty. Nie dopłacacie za kolejne drinki.</p></div>
    <a class="textlink" href="#karty">Porównaj karty drinków</a>
   </div>
   <div class="accordions included-host"><details>
    <summary>Co pozostaje po Waszej stronie?</summary>
    <p><strong>Na wesele</strong> odłóżcie około 3–5 litrów czystej wódki do koktajli. Wódkę na stoły zapewniacie osobno.</p>
    <p><strong>Na imprezy firmowe, urodziny i inne przyjęcia</strong> ustalamy z Wami menu, czas obsługi i&nbsp;podział zakupów przed wyceną. Wspólnie decydujemy, kto zapewnia alkohol.</p>
    <p><strong>Na miejscu</strong> zarezerwujcie około 2 × 3 m na bar, a&nbsp;w&nbsp;plenerze również zadaszenie. Z&nbsp;obsługą sali ustalimy sposób mycia szkła.</p>
   </details></div>
  </div>
 </section>`;
}

function local(d,m){
 const related=d.related.map(k=>`<a class="textlink" href="${cities[k].path}">${cities[k].city}</a>`).join('<span aria-hidden="true">·</span>');
 return `<section id="dojazd" class="local-section">
   <div class="wrap part local-layout">
    <div class="local-text">
     <p class="over">Dojazd i przygotowania</p>
     <h2>${words(m.titleLocal)} <em>${words(m.emphasis)}</em></h2>
     <p>${words(m.nearby)}</p>
     <nav class="near" aria-label="Zobacz też w okolicy"><strong>Sprawdź też</strong> ${related}</nav>
    </div>
    <div class="local-items">
     <div>${icon('place')}<div><h3>Dojazd na wesele</h3><p>Pierwsze 50 km od Warszawy jest w cenie. Stawka bazowa za każdy kolejny kilometr to 1,50 zł. <a class="textlink" href="/kalkulator/">Sprawdź koszt dla swojej daty</a>.</p></div></div>
     <div>${icon('shake')}<div><h3>Miejsce na bar</h3><p>Przeznaczcie około 2 × 3 m na stanowisko. W plenerze potrzebujemy zadaszenia. Z salą ustalimy godzinę montażu i sposób mycia szkła.</p></div></div>
     <a class="textlink" href="#kontakt">Zapytaj o dojazd do swojej sali</a>
    </div>
   </div>
 </section>`;
}
function gallery(d){
 const extra=['koktajle-mojito-i-sour','barman-podajacy-koktajle','owocowe-drinki-z-pitaja-i-cytrusami','koktajle-na-przyjeciu-w-plenerze','barman-nalewajacy-koktajl-z-shakera'].map(k=>basePictures[k]);
 const existing=d.photos.slice(3);
 const photos=[...existing,...extra.filter(p=>![...existing,basePictures[miasta[d.slug].hero],basePictures[miasta[d.slug].detail]].some(q=>q.src===p.src))].slice(0,5);
 const bars=parts.bar.replace(/<img src="([^"]+)".*?>/g,(str,url)=>img(d.photos.find(item=>item.src===url),false,'(max-width:780px) 91vw, 580px'));
 return `<section id="realizacje" class="wrap part">
   <div class="center"><p class="over">Nasze realizacje</p><h2>Biały czy <em>drewniany?</em></h2></div>
   ${bars}
   <div class="gallery">${photos.map(shot).join('')}</div>
   <p class="center gallery-link"><a href="/#galeria" class="textlink">Więcej zdjęć z przyjęć Pyk Łyk</a></p>
 </section>`;
}
function opinions(d){
 return `<section id="opinie" class="opinions" aria-labelledby="opinie-tytul" aria-roledescription="karuzela">
  <div class="wrap review-layout">
   <div class="pair-photo">${img(basePictures['para-mloda-z-barmanem-na-weselu-800'])}</div>
   <div class="review-copy"><p class="over">Opinie o Pyk Łyk</p><h2 id="opinie-tytul">Po <em>przyjęciu</em></h2>
     <div class="quotes" id="opinie-lista" aria-live="polite">
      ${d.opinions.map((o,i)=>`<figure class="testimonial" ${i?'hidden':''}>
       <blockquote>${esc(o.quote)}</blockquote>
       <figcaption>${esc(o.author)} <span>${esc(o.date)}</span> <a class="textlink" href="${esc(o.url)}" target="_blank" rel="noopener noreferrer">Opinie na Facebooku</a></figcaption>
      </figure>`).join('\n')}
     </div>
     <div class="review-pager" aria-label="Wybór opinii"></div>
     <a class="textlink" href="https://www.weselezklasa.pl/ogloszenia-weselne/barman-na-wesele,25243/#opinie" target="_blank" rel="noopener noreferrer">Zobacz też opinie w serwisie Wesele z Klasą</a>
   </div>
  </div>
 </section>`;
}
function questions(d,m){
 const local=d.faq.slice(0,2);
 const common=d.faq.slice(2);
 common[0]=[d.faq[2][0],'W kalkulatorze wybierzcie datę, liczbę gości, odległość i kartę drinków. Dla przykładu w 2027 roku obsługa wesela dla 100 osób z kartą Standard kosztuje około 4 100 zł przy dojeździe do 50 km od Warszawy. Ostateczna kwota zależy od wybranych opcji i miejsca przyjęcia.'];
 common[2]=[d.faq[4][0],'Na wesele przywozimy alkohole i likiery do wybranej karty. Prosimy Was o około 3–5 litrów czystej wódki do baru. Wódkę na stoły zapewniacie osobno. Przy innych imprezach podział zakupów ustalamy w ofercie.'];
 common[4]=[d.faq[6][0],'Na wesele dojeżdżamy w cenie do 50 km od Warszawy. Za każdy kolejny kilometr stawka bazowa wynosi 1,50 zł. W kalkulatorze podajcie datę i odległość do sali, żeby sprawdzić pełną wycenę. Przy innych imprezach dojazd uwzględniamy w indywidualnej ofercie.'];
 return [[m.q,m.a],...local,...common];
}
function faq(d,qs){
 return `<section class="wrap part split faq" id="pytania">
  <div><p class="over">Przed rezerwacją</p><h2>Najczęstsze <em>pytania</em></h2>
   <p>Planujecie przyjęcie ${words(d.loc)} lub w okolicy? Sprawdźcie, co zapewniamy, jak liczymy dojazd i od czego zależy cena.</p>
   <a class="textlink" href="/blog/ile-kosztuje-barman-na-wesele/#cennik">Porównaj ceny dla 100, 150 i 200 gości</a>
   <a class="textlink" href="/blog/jak-wybrac-barmana-na-wesele/">O co zapytać barmana przed podpisaniem umowy?</a>
  </div>
  <div class="accordions">${qs.map(([q,a],i)=>`<details ${i?'':'open'}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n')}</div>
 </section>`;
}
function contact(d){
 let choices=['Wesele','Poprawiny','Impreza firmowa','Urodziny lub osiemnastka','Jubileusz','Inna impreza'];
 return `<section id="kontakt">
   <div class="wrap part split">
    <div class="talk">
     <p class="over">Kontakt</p><h2>Zapytaj <em>o termin</em></h2>
     <p>Planujesz imprezę ${words(d.loc)} lub w okolicy? Podaj datę i orientacyjną liczbę gości. Jeśli jeszcze nie znasz nazwy sali, wystarczy miejscowość.</p>
     <a class="contact-link" href="tel:+48513595540">${icon('phone')} 513 595 540</a>
     <a class="contact-link" href="mailto:kontakt@pyklyk.pl">${icon('mail')} kontakt@pyklyk.pl</a>
     <a class="btn red" href="/kalkulator/">${icon('calc')} Oblicz cenę wesela</a>
     <p class="call-back">Wolisz porozmawiać? <a href="#pyk-conversation" class="textlink">Poproś o telefon</a></p>
    </div>
    ${form.replace('https://pyklyk.pl/barman-na-wesele/',domain+d.path)
     .replace('Lokalizacja','Miejscowość lub sala').replace('Miejscowość lub nazwa sali','np. '+esc(d.city)+' lub okolice')
     .replace('Wasz adres','Twój adres').replace('Zapytaj o termin','Zapytaj o ofertę i termin')
     .replace(/(<select name="typ"[^>]*>)[\s\S]*?<\/select>/,(_,start)=>start+choices.map(c=>'<option value="'+c+'"'+(d.slug==='lodz'&&c===choices[2]?' selected':'')+'>'+c+'</option>').join('')+'</select>')}
   </div>
 </section>`;
}
function render(d){
 const m=miasta[d.slug], qs=questions(d,m), pageUrl=domain+d.path;
 const data=structuredClone(d.schema);
 const heroImg=domain+basePictures[m.hero].src;
 Object.assign(data['@graph'][0],{description:m.desc,image:heroImg});
 data['@graph'].push({'@type':'FAQPage','@id':pageUrl+'#pytania',mainEntity:qs.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))});
 const html=`<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(m.title)}</title>
<meta name="description" content="${esc(m.desc)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#fcf9f2">
<link rel="canonical" href="${pageUrl}">
<meta property="og:url" content="${pageUrl}">
<meta property="og:title" content="${esc(m.title)}">
<meta property="og:description" content="${esc(m.desc)}">
<meta property="og:image" content="${heroImg}">
<meta property="og:locale" content="pl_PL">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Pyk Łyk">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico">
<link rel="preload" href="/barman-na-wesele/assets/dm.woff" as="font" type="font/woff" crossorigin>
<link rel="preload" href="/barman-na-wesele/assets/dm-italic.woff" as="font" type="font/woff" crossorigin>
<link rel="stylesheet" href="/barman-na-wesele/wesele.css">
<link rel="stylesheet" href="/lokalnie/miasta.css">
<script type="application/ld+json">${JSON.stringify(data).replaceAll('<','\\u003c')}</script>
<script defer src="/shared/attribution.js"></script>
<script defer src="/shared/oferta.js"></script>
<script defer src="/shared/content.js"></script>
<script defer src="/barman-na-wesele/wesele.js"></script>
<script defer src="/lokalnie/miasta.js"></script>
<script defer src="/lokalnie/rozmowa.js"></script>
<noscript><style>.burger,[data-card],.review-pager{display:none!important}.quotes .testimonial[hidden]{visibility:visible;display:block!important}.quotes{display:flex;flex-direction:column;gap:26px}@media(max-width:1050px){#naglowek{position:static}.head{flex-wrap:wrap;height:auto;padding-block:10px}#menu-glowne{position:static;visibility:visible;opacity:1;transform:none;width:100%;order:3;max-height:none;box-shadow:none;padding:0}}</style></noscript>
</head>
${parts.header}
<main id="tresc" data-slug="${d.slug}">
${top(d,m)}
${parts.stats}
<section id="pyk-conversation" data-city="${esc(d.city)}" aria-label="Zaplanujmy bar na Twoją imprezę"><noscript><p class="center part"><a href="#kontakt" class="textlink">Przejdź do kontaktu i zapytaj o ofertę</a></p></noscript></section>
${coverage()}
${local(d,m)}
${services(d,m)}
${parts.cards}
${gallery(d)}
${opinions(d)}
${faq(d,qs)}
${contact(d)}
</main>
${parts.foot.replace('href="'+d.path+'"','href="'+d.path+'" aria-current="page"')}
${dialogCities(d)}
${parts.dialogs}
</body>
</html>`;
 return html;
}
for(const d of Object.values(cities)){
 const dir=d.path.slice(1);
 mkdirSync(resolve(root,dir),{recursive:true});
 write(dir+'index.html',render(d));
}
// Home and offer footers use static links, too. The calculator has no site footer.
for (const p of ['index.html','barman-na-wesele/index.html','barman-na-impreze-firmowa/index.html','barman-na-impreze-okolicznosciowa/index.html','barman-na-impreze-tematyczna/index.html']) {
  if (p === 'barman-na-wesele/index.html') {
    const source = read(p);
    const cities = /(<nav aria-label="Miejscowości">)[\s\S]*?<\/nav>/;
    if (!cities.test(source)) throw new Error('Missing wedding footer city links');
    const links = locations.map(l => '<a href="' + pathFor(l) + '">' + esc(l.city) + '</a>').join(' ');
    write(p, source.replace(cities, (_, start) => start + links + '</nav>'));
  } else {
    write(p, addFooter(read(p), p === 'index.html' ? 'pl-container' : 'of-wrap'));
  }
}

let sitemap = read('sitemap.xml');
for (const l of locations) {
  if (!sitemap.includes(`<loc>${urlFor(l)}</loc>`)) {
    sitemap = sitemap.replace('</urlset>', `  <url>\n    <loc>${urlFor(l)}</loc>\n    <lastmod>2026-12-12</lastmod>\n  </url>\n</urlset>`);
  }
}
write('sitemap.xml', sitemap);
console.log(`Built ${locations.length} location pages and updated five existing footers.`);

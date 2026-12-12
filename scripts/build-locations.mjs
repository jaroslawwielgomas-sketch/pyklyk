// Run: node scripts/build-locations.mjs
// Static HTML keeps the offer, images and footer links available without JavaScript.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { locations } from './locations.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFileSync(resolve(root, p), 'utf8');
const write = (p, value) => writeFileSync(resolve(root, p), value);
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const json = value => JSON.stringify(value).replaceAll('<', '\\u003c');
const pathFor = l => `/drink-bar-${l.slug}/`;
const urlFor = l => `https://pyklyk.pl${pathFor(l)}`;
const css = '<link rel="stylesheet" href="/shared/locations.css?v=20261212">';
const start = '<!-- location-footer:start -->';
const end = '<!-- location-footer:end -->';
function footerLinks(wrapper, current = '') {
  return `${start}\n<section class="${wrapper} location-footer" aria-label="Obszar działania Pyk Łyk">
  <h2>Gdzie działamy</h2>
  <nav aria-label="Drink bar według miasta">${locations.map(l => `<a href="${pathFor(l)}"${l.slug === current ? ' aria-current="page"' : ''}>${esc(l.city)}</a>`).join('\n')}</nav>
  <p>Dojeżdżamy z Warszawy do miejsca Twojej imprezy. Obsługujemy również okolice wymienionych miast.</p>
</section>\n${end}`;
}
function addFooter(source, wrapper, current) {
  source = source.replace(/<!-- location-footer:start -->[\s\S]*?<!-- location-footer:end -->\s*/g, '');
  if (!source.includes('</footer>')) throw new Error('Missing footer');
  source = source.replace('</footer>', `${footerLinks(wrapper, current)}\n</footer>`);
  if (!source.includes('href="/shared/locations.css')) source = source.replace('</head>', `${css}\n</head>`);
  return source;
}

const wedding = read('barman-na-wesele/index.html');
const header = wedding.match(/<a href="#tresc"[\s\S]*?<\/header>/)?.[0]?.replaceAll(' aria-current="page"', '');
const footer = wedding.match(/<footer class="of-footer">[\s\S]*?<\/footer>/)?.[0];
const form = wedding.match(/<form class="of-form"[\s\S]*?<\/form>/)?.[0];
if (!header || !footer || !form) throw new Error('Offer template boundaries changed; inspect before building.');

function photo(file, alt, {hero = false, responsive = false} = {}) {
  const src = `/assets/img/${file}${responsive ? '-1200' : ''}.webp`;
  const set = responsive ? ` srcset="/assets/img/${file}-480.webp 480w, /assets/img/${file}-800.webp 800w, /assets/img/${file}-1200.webp 1200w" sizes="(max-width:760px) calc(100vw - 36px), 580px"` : '';
  return `<img${hero ? ' class="of-hero-img"' : ''} src="${src}"${set} alt="${esc(alt)}" width="1200" height="900" ${hero ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
}
function section(title, content, tinted = false) {
  return `<section class="of-section${tinted ? ' of-tint' : ''}"><div class="of-wrap"><div class="of-section-head"><h2>${esc(title)}</h2></div>${content}</div></section>`;
}

for (const l of locations) {
  const title = `Drink bar ${l.city} - barman na wesele i imprezę | Pyk Łyk`;
  const description = `Mobilny drink bar i barman na wesele ${l.inCity}. Obsługa imprez firmowych, urodzin i jubileuszy. Zobacz menu, zdjęcia i sprawdź wycenę Pyk Łyk.`;
  const url = urlFor(l);
  const localForm = form
    .replaceAll('https://pyklyk.pl/barman-na-wesele/', url)
    .replace('min="2026-12-07"', 'min="2026-12-12"')
    .replace('placeholder="Miejscowość lub nazwa sali"', `placeholder="${esc(l.city)} lub dokładna miejscowość przyjęcia"`)
    .replace('<option value="Poprawiny">Poprawiny</option>', '<option value="Poprawiny">Poprawiny</option><option value="Impreza firmowa">Impreza firmowa</option><option value="Urodziny lub osiemnastka">Urodziny lub osiemnastka</option><option value="Jubileusz">Jubileusz</option><option value="Inna impreza">Inna impreza</option>')
    .replace('Zapytaj o termin wesela', 'Zapytaj o ofertę i termin');
  const questions = [
    l.faq,
    [`Jak sprawdzić cenę drink baru na wesele ${l.inCity}?`, 'Skorzystaj z kalkulatora weselnego: podaj termin, liczbę gości i lokalizację oraz wybierz bar i menu. Warunki dla niestandardowego przyjęcia omówimy indywidualnie. Imprezy firmowe, urodziny i inne wydarzenia wyceniamy na podstawie zapytania.'],
    ['Co zapewniacie w ramach obsługi barmańskiej?', 'Przywozimy uzgodniony mobilny bar, sprzęt, szkło, lód i zaopatrzenie do wybranej karty. Zapewniamy przygotowanie stanowiska oraz obsługę gości. Dokładny zakres dostaw i godziny pracy potwierdzamy w ofercie.'],
    ['Ile miejsca trzeba przygotować na stanowisko?', 'Na bar i pracę obsługi warto przeznaczyć około 2 × 3 m. Potrzebujemy wygodnego dostępu dla gości i możliwości wniesienia wyposażenia. W plenerze konieczne jest zadaszenie; szczegóły ustawienia omówimy z Tobą lub obsługą obiektu.']
  ];
  const schema = {
    '@context':'https://schema.org', '@graph': [
      {'@type':'Service', '@id':`${url}#usluga`, name:`Mobilny drink bar ${l.inCity}`, serviceType:'Obsługa barmańska wesel i imprez', url, description,
        provider:{'@type':'Organization','@id':'https://pyklyk.pl/#business',name:'Pyk Łyk',url:'https://pyklyk.pl/',telephone:'+48513595540',address:{'@type':'PostalAddress',streetAddress:'ul. Karola Taylora 6A',addressLocality:'Warszawa',postalCode:'02-495',addressCountry:'PL'}},
        areaServed:{'@type':'City',name:l.city,containedInPlace:{'@type':'AdministrativeArea',name:`województwo ${l.region}`}}},
      {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Strona główna',item:'https://pyklyk.pl/'},{'@type':'ListItem',position:2,name:`Drink bar ${l.city}`,item:url}]},
      {'@type':'FAQPage',mainEntity:questions.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))}
    ]
  };
  // Later: append verified city-specific images here in locations.mjs.
  const images = l.photos || [
    {file:'barmanka-przy-bialym-barze-weselnym',alt:'Barmanka Pyk Łyk przy białym drink barze',caption:'Biały bar i obsługa Pyk Łyk.'},
    {file:'barman-z-dwoma-kolorowymi-koktajlami',alt:'Barman Pyk Łyk prezentujący dwa kolorowe koktajle',caption:'Koktajle przygotowywane dla gości.'},
    {file:'para-mloda-z-koktajlami-na-weselu',alt:'Para młoda z koktajlami podczas wesela obsługiwanego przez Pyk Łyk',caption:'Chwile przy barze podczas wesela.'}
  ];
  const body = `
${header}
<main id="tresc">
<div class="of-wrap">
  <nav class="of-crumb" aria-label="Okruszki"><a href="/">Strona główna</a> / <span aria-current="page">Drink bar ${esc(l.city)}</span></nav>
  <section class="of-hero"><div>
    <p class="of-script">Spotkajmy się przy barze.</p>
    <h1>Drink bar ${esc(l.inCity)} na wesele i imprezę</h1>
    <p class="of-intro">${esc(l.intro)}</p>
    <div class="of-actions"><a class="of-btn" href="/kalkulator/">Sprawdź cenę na wesele</a><a class="of-btn of-btn-outline" href="#kontakt">Zapytaj o inną imprezę</a></div>
    <p class="of-hero-note">${esc(l.city)} i okolice · Dojeżdżamy z Warszawy</p>
  </div>${photo('para-mloda-przy-drewnianym-drink-barze','Para młoda przy drewnianym drink barze Pyk Łyk',{hero:true,responsive:true})}</section>
  <div class="of-proof"><span><strong>12 lat</strong> doświadczenia za barem</span><span><strong>1000+</strong> zrealizowanych imprez</span><span><strong>150+</strong> opinii na Facebooku i Wesele z Klasą</span></div>
</div>
${section(l.heading,`<div class="of-prose">${l.paragraphs.map(p=>`<p>${esc(p)}</p>`).join('')}</div>`)}
${section(`Barman na wesele, imprezę firmową i urodziny ${l.inCity}`,`<div class="of-cards">
  <article class="of-card"><h3>Barman na wesele</h3><p>${esc(l.wedding)}</p><a href="/barman-na-wesele/">Poznaj ofertę weselną</a></article>
  <article class="of-card"><h3>Imprezy firmowe i integracje</h3><p>${esc(l.business)}</p><a href="/barman-na-impreze-firmowa/">Zobacz obsługę eventów firmowych</a></article>
  <article class="of-card"><h3>Urodziny, osiemnastki i jubileusze</h3><p>${esc(l.private)}</p><a href="/barman-na-impreze-okolicznosciowa/">Sprawdź ofertę na prywatne przyjęcie</a></article>
</div>`,true)}
${section('Mobilny bar z wyposażeniem i obsługą',`<div class="of-two"><div class="of-prose"><p>Wynajem drink baru w Pyk Łyk obejmuje uzgodnioną obsługę barmańską. Przygotowujemy stanowisko i serwujemy koktajle, pomagając gościom wybrać smaki. Zakres dostaw oraz godziny pracy zapisujemy w ofercie, żeby przed imprezą wszystko było jasne.</p><p>Za nami 12 lat i ponad 1000 wydarzeń. Zdjęcia naszej pracy znajdziesz poniżej, a <a href="/#opinie">opinie klientów na stronie głównej</a>. Możesz też zajrzeć do <a href="/assets/pdf/oferta-weselna-pyk-lyk.pdf">oferty weselnej w PDF</a>.</p></div>
<aside class="of-panel"><h3>Co przygotowujemy?</h3><ul class="of-check"><li>Biały lub drewniany bar.</li><li>Zespół barmanów i przygotowanie stanowiska.</li><li>Szkło, sprzęt barmański i lód.</li><li>Zaopatrzenie zgodne z wybranym menu i zakresem oferty.</li><li>Dekoracje koktajli i uzgodnioną kartę drinków.</li></ul></aside></div>`)}
${section('Biały czy drewniany drink bar?',`<div class="of-two of-bars"><article>${photo('bialy-pikowany-bar-na-wesele','Biały pikowany drink bar Pyk Łyk',{responsive:true})}<h3>Jasny i elegancki</h3><p>Biały bar z pikowanym wykończeniem pasuje do jasnych sal i eleganckich przyjęć. Jego dostępność ustalamy przy rezerwacji.</p></article><article>${photo('drewniany-mobilny-drink-bar','Drewniany mobilny bar Pyk Łyk',{responsive:true})}<h3>Naturalne drewno</h3><p>Drewniany wariant możesz połączyć z dekoracjami w stylu rustykalnym, boho lub industrialnym. Wybierz ten, który pasuje do miejsca imprezy.</p></article></div>`,true)}
${section('Karta drinków, koktajle bezalkoholowe i ulubione smaki',`<div class="of-prose"><p>Zacznij od karty Standard lub sprawdź dostępne rozszerzenia: Dolce Vita, Gentlemen’s Club, Meister’s Selection i Fruit Star Selection. Osobną propozycją jest All The Best, które nie łączy się z pakietami dodatkowymi. Aktualne warianty sprawdzisz w menu i kalkulatorze weselnym.</p><p>W karcie są też drinki bezalkoholowe. Jeżeli zależy Ci na konkretnym koktajlu lub menu na <a href="/barman-na-impreze-tematyczna/">imprezę tematyczną</a>, powiedz nam o tym przed rezerwacją. Sprawdzimy możliwości dopasowania propozycji.</p></div><div class="of-actions"><a class="of-btn of-btn-outline" href="/#menu">Zobacz karty drinków</a></div>`)}
${section('Tak wygląda bar Pyk Łyk na przyjęciach',`<p>Zdjęcia z naszych realizacji pokazują bar, obsługę i koktajle. Więcej znajdziesz w <a href="/#galeria">galerii Pyk Łyk</a>.</p><div class="loc-gallery">${images.map(p=>`<figure class="loc-photo">${photo(p.file,p.alt,{responsive:!!p.responsive})}<figcaption>${esc(p.caption)}</figcaption></figure>`).join('')}</div>`,true)}
${section(`Dojazd i rezerwacja baru ${l.inCity}`,`<div class="of-prose"><p>${esc(l.travel)}</p><p>W przypadku wesela sprawdź konfigurację w kalkulatorze i prześlij zapytanie o dostępność. Przy evencie firmowym lub prywatnym podaj datę, liczbę gości i planowane godziny serwisu. Po ustaleniu szczegółów potwierdzimy ofertę oraz warunki rezerwacji.</p></div><div class="of-actions"><a class="of-btn" href="/kalkulator/">Przejdź do kalkulatora weselnego</a><a class="of-btn of-btn-outline" href="#kontakt">Zapytaj o termin</a></div>`)}
${section(`Pytania o drink bar ${l.inCity}`,`<div class="of-faq">${questions.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`,true)}
<section class="of-contact" id="kontakt"><div class="of-wrap of-two"><div><p class="of-script">Ustalmy szczegóły Twojej imprezy.</p><h2>Zapytaj o barmana ${esc(l.inCity)}</h2><p>Podaj datę, liczbę gości i dokładną lokalizację. Dopisz w polu lokalizacji nazwę sali, jeśli jest już wybrana. Odezwiemy się w sprawie oferty i dostępności terminu.</p><div class="of-contact-links"><a href="tel:+48513595540">513 595 540</a><a href="mailto:kontakt@pyklyk.pl">kontakt@pyklyk.pl</a></div><p>Planujecie wesele? <a href="/kalkulator/">Sprawdźcie cenę w kalkulatorze</a>.</p></div>${localForm}</div></section>
</main>
${footer}
<script src="/shared/oferta.js?v=20261207" defer></script>
`;
  const head = `<!doctype html>
<html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}"><meta name="robots" content="index,follow,max-image-preview:large"><meta name="theme-color" content="#F5EFE3">
<link rel="canonical" href="${url}"><link rel="icon" href="/favicon.ico">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${url}"><meta property="og:type" content="website"><meta property="og:locale" content="pl_PL"><meta property="og:site_name" content="Pyk Łyk"><meta property="og:image" content="https://pyklyk.pl/assets/img/para-mloda-przy-drewnianym-drink-barze-1200.webp"><meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Caveat:wght@600;700&family=Nunito+Sans:wght@400;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/shared/oferta.css?v=20261207-shortforms">${css}
<script type="application/ld+json">${json(schema)}</script>
<noscript><style>@media(max-width:760px){.of-nav{display:flex}.of-mobile-toggle{display:none}}</style></noscript>
</head><body class="loc-page">`;
  const dir = pathFor(l).slice(1);
  mkdirSync(resolve(root, dir), {recursive:true});
  write(`${dir}index.html`, addFooter(head + body + '</body></html>\n', 'of-wrap', l.slug));
}

// Home and offer footers use static links, too. The calculator has no site footer.
for (const p of ['index.html','barman-na-wesele/index.html','barman-na-impreze-firmowa/index.html','barman-na-impreze-okolicznosciowa/index.html','barman-na-impreze-tematyczna/index.html']) {
  write(p, addFooter(read(p), p === 'index.html' ? 'pl-container' : 'of-wrap'));
}

let sitemap = read('sitemap.xml');
for (const l of locations) {
  if (!sitemap.includes(`<loc>${urlFor(l)}</loc>`)) {
    sitemap = sitemap.replace('</urlset>', `  <url>\n    <loc>${urlFor(l)}</loc>\n    <lastmod>2026-12-12</lastmod>\n  </url>\n</urlset>`);
  }
}
write('sitemap.xml', sitemap);
console.log(`Built ${locations.length} location pages and updated five existing footers.`);

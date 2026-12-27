import { reviewSection, reviewStyle } from './facebook-reviews.mjs';
// Run: node scripts/build-locations.mjs
// Static HTML keeps the offer, images and footer links available without JavaScript.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { locations } from './locations.mjs';
import { regionalDetails, fartherCities, travelReassurance, galleryFor } from './location-details.mjs';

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
const offer = read('barman-na-impreze-firmowa/index.html');
const header = offer.match(/<a href="#tresc"[\s\S]*?<\/header>/)?.[0]?.replaceAll(' aria-current="page"', '');
const footer = offer.match(/<footer class="of-footer">[\s\S]*?<\/footer>/)?.[0];
const form = offer.match(/<form class="of-form"[\s\S]*?<\/form>/)?.[0];
if (!header || !footer || !form) throw new Error('Offer template boundaries changed; inspect before building.');

function photo(file, alt, {hero = false, responsive = false, width = 1200, height = 900} = {}) {
  const src = `/assets/img/${file}${responsive ? '-1200' : ''}.webp`;
  const set = responsive ? ` srcset="/assets/img/${file}-480.webp 480w, /assets/img/${file}-800.webp 800w, /assets/img/${file}-1200.webp 1200w" sizes="(max-width:760px) calc(100vw - 36px), 580px"` : '';
  return `<img${hero ? ' class="of-hero-img"' : ''} src="${src}"${set} alt="${esc(alt)}" width="${width}" height="${height}" ${hero ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
}
function section(title, content, tinted = false) {
  return `<section class="of-section${tinted ? ' of-tint' : ''}"><div class="of-wrap"><div class="of-section-head"><h2>${esc(title)}</h2></div>${content}</div></section>`;
}

for (const [locationIndex, l] of locations.entries()) {
  const region = regionalDetails[l.slug];
  if (!region) throw new Error(`Missing area and content data for ${l.slug}`);
  const related = region.related.map(slug => {
    const target = locations.find(city => city.slug === slug);
    if (!target || target.slug === l.slug) throw new Error(`Invalid related city: ${slug}`);
    return `<a href="${pathFor(target)}">drink bar ${esc(target.inCity)}</a>`;
  });
  const relatedText = related.length ? `<p>Planujesz przyjęcie gdzie indziej? Zobacz także ${related.join(' lub ')}.</p>` : '';
  const title = `Drink bar ${l.city} - barman na wesele i imprezę | Pyk Łyk`;
  const description = `Mobilny drink bar i barman na wesele ${l.inCity}. Obsługa imprez firmowych, urodzin i jubileuszy. Zobacz menu, zdjęcia i sprawdź wycenę Pyk Łyk.`;
  const url = urlFor(l);
  const localForm = form
    .replaceAll('https://pyklyk.pl/barman-na-impreze-firmowa/', url)
    .replace('Liczba gości *', 'Orientacyjna liczba gości *')
    .replace('Lokalizacja *', 'Miejscowość lub okolica *')
    .replace('placeholder="Miejscowość lub nazwa sali"', `placeholder="np. ${esc(l.city)} lub miejscowość w okolicy"`)
    .replace(/(<select name="typ"[^>]*>)[\s\S]*?<\/select>/, '$1<option value="Wesele">Wesele</option><option value="Poprawiny">Poprawiny</option><option value="Impreza firmowa">Impreza firmowa</option><option value="Urodziny lub osiemnastka">Urodziny lub osiemnastka</option><option value="Jubileusz">Jubileusz</option><option value="Inna impreza">Inna impreza</option></select>')
    .replace('Poproś o ofertę dla firmy', 'Zapytaj o ofertę i termin');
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
      {'@type':'FAQPage',mainEntity:questions.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))}
    ]
  };
  // Later: append verified city-specific images here in locations.mjs.
  const images = l.photos || galleryFor(locationIndex);
  const photoUpdates = {"lodz": {"index": 0, "photo": {"file": "barman-na-wesele-z-goscmi", "alt": "Barman Pyk Łyk z parą gości trzymających koktajle na przyjęciu", "caption": "Chwile przy koktajlach podczas przyjęcia.", "width": 1050, "height": 1400}}, "garwolin": {"index": 0, "photo": {"file": "drinki-na-wesele-mojito", "alt": "Mojito z miętą i kruszonym lodem oraz kolorowe koktajle na barze", "caption": "Mojito i kolorowe koktajle przygotowane przy barze.", "width": 647, "height": 1400}}, "plock": {"index": 2, "photo": {"file": "owocowe-drinki-na-wesele", "alt": "Trzy owocowe koktajle z ozdobami z owoców", "caption": "Owocowe koktajle z dekoracjami.", "width": 749, "height": 1400}}, "pruszkow": {"index": 0, "photo": {"file": "koktajl-weselny-z-dekoracja", "alt": "Kremowy koktajl z dekoracją z cytrusów na tle sali weselnej", "caption": "Koktajl z dekoracją z cytrusów.", "width": 799, "height": 1400}}};
  const update = photoUpdates[l.slug];
  if (update) images[update.index] = update.photo;
  const body = `
${header}
<main id="tresc">
<div class="of-wrap">
  <nav class="of-crumb" aria-label="Okruszki"><a href="/">Strona główna</a> / <span aria-current="page">Drink bar ${esc(l.city)}</span></nav>
  <section class="of-hero"><div>
    <p class="of-script">Spotkajmy się przy barze.</p>
    <h1>Drink bar ${esc(l.inCity)} na wesele i imprezę</h1>
    <p class="of-intro">${esc(region.intro || l.intro)}</p>
    <div class="of-actions"><a class="of-btn" href="/kalkulator/">Sprawdź cenę drink baru</a><a class="of-btn of-btn-outline" href="#kontakt">Zapytaj o ofertę na swoją imprezę</a></div>
    <p class="of-small loc-calculator-note">Kalkulator wycenia wesela. Na pozostałe imprezy przygotujemy indywidualną ofertę.</p>
    <p class="of-hero-note">${esc(l.city)} i okolice · Dojeżdżamy z Warszawy</p>
  </div>${photo('para-mloda-przy-drewnianym-drink-barze','Para młoda przy drewnianym drink barze Pyk Łyk',{hero:true,responsive:true})}</section>
  <div class="of-proof"><span><strong>12 lat</strong> doświadczenia za barem</span><span><strong>1000+</strong> zrealizowanych imprez</span><span><strong>150+</strong> opinii na Facebooku i Wesele z Klasą</span></div>
  ${reviewSection(l.slug, esc)}
</div>
<section id="pyk-conversation" aria-label="Zaplanujmy bar na Twoją imprezę"></section>
${section(region.heading || l.heading,`<div class="of-prose">${l.paragraphs.map(p=>`<p>${esc(p)}</p>`).join('')}${relatedText}</div>`)}
${section('Na jaką okazję szukasz barmana?',`<div class="of-cards">
  <article class="of-card"><h3>Barman na wesele</h3><p>${esc(l.wedding)}</p><a href="/barman-na-wesele/">Poznaj ofertę weselną</a></article>
  <article class="of-card"><h3>Barman na imprezę firmową</h3><p>${esc(l.business)}</p><a href="/barman-na-impreze-firmowa/">Zobacz obsługę eventów firmowych</a></article>
  <article class="of-card"><h3>Barman na urodziny i osiemnastkę</h3><p>${esc(l.private)}</p><a href="/barman-na-impreze-okolicznosciowa/">Sprawdź ofertę na prywatne przyjęcie</a></article>
</div>`,true)}
${section('Mobilny bar z obsługą barmańską',`<div class="of-two"><div class="of-prose"><p>Przywozimy mobilny bar, przygotowujemy go do pracy i zajmujemy się obsługą. Barmani doradzają gościom i podają koktajle z wybranej karty. Dokładne menu, zaopatrzenie i godziny zapisujemy w ofercie.</p><p>Na bar warto przeznaczyć około 2 × 3 m. W plenerze potrzebujemy zadaszenia. Pozostałe szczegóły omówimy przed imprezą.</p><a href="/assets/pdf/oferta-weselna-pyk-lyk.pdf">Zobacz pełną ofertę weselną w PDF</a></div>
<aside class="of-panel"><h3>Co przywozimy?</h3><ul class="of-check"><li>Biały lub drewniany bar.</li><li>Szkło, sprzęt barmański i lód.</li><li>Składniki i dekoracje do wybranego menu, zgodnie z ofertą.</li><li>Kartę drinków dla gości.</li></ul></aside></div>`)}
${section('Biały czy drewniany drink bar?',`<div class="of-two of-bars"><article>${photo('bialy-pikowany-bar-na-wesele','Biały pikowany drink bar Pyk Łyk',{responsive:true})}<h3>Jasny i elegancki</h3><p>Biały bar z pikowanym wykończeniem do jasnych sal i eleganckich przyjęć.</p></article><article>${photo('drewniany-mobilny-drink-bar','Drewniany mobilny bar Pyk Łyk',{responsive:true})}<h3>Naturalne drewno</h3><p>Drewniany bar do naturalnych dekoracji, przyjęć boho i rustykalnych wnętrz.</p></article></div>`,true)}
${section('Co podać gościom? Zobacz kartę drinków',`<div class="of-prose"><p>Karta Standard obejmuje 21 pozycji: 12 drinków alkoholowych, 6 bezalkoholowych i 3 shoty. Możesz rozszerzyć menu o pakiety z dodatkowymi propozycjami, np. z prosecco lub whisky. Osobną kartą jest All The Best, która nie łączy się z pakietami dodatkowymi.</p><p>Masz ulubiony koktajl lub pomysł na <a href="/barman-na-impreze-tematyczna/">imprezę tematyczną</a>? Porozmawiajmy o dopasowaniu menu.</p></div><div class="of-actions"><a class="of-btn of-btn-outline" href="/#menu">Zobacz drinki i pakiety</a></div>`)}
${section('Tak wygląda bar Pyk Łyk na przyjęciach',`<p>Zdjęcia z naszych realizacji. Więcej znajdziesz w <a href="/#galeria">galerii Pyk Łyk</a>.</p><div class="loc-gallery">${images.map(p=>`<figure class="loc-photo">${photo(p.file,p.alt,{responsive:!!p.responsive,width:p.width,height:p.height})}<figcaption>${esc(p.caption)}</figcaption></figure>`).join('')}</div>`,true)}
${section(`Jak zamówić bar ${l.inCity}?`,`<div class="of-prose"><p>${esc(l.travel)}</p>${fartherCities.has(l.slug) ? `<p>${esc(travelReassurance)}</p>` : ''}</div><div class="of-actions"><a class="of-btn" href="/kalkulator/">Sprawdź cenę na wesele</a><a class="of-btn of-btn-outline" href="#kontakt">Zapytaj o ofertę i termin</a></div>`)}
${section(`Pytania o drink bar ${l.inCity}`,`<div class="of-faq">${questions.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`,true)}
<section class="of-contact" id="kontakt"><div class="of-wrap of-two"><div><p class="of-script">Opowiedz nam o swojej imprezie.</p><h2>Zapytaj o barmana ${esc(l.inCity)}</h2><p>Podaj termin, miejscowość i orientacyjną liczbę gości. Nie masz jeszcze wybranej sali? To nie przeszkadza — szczegóły ustalimy później.</p><p>Odezwiemy się z informacją o dostępności i propozycją obsługi.</p><div class="of-contact-links"><a href="tel:+48513595540">513 595 540</a><a href="mailto:kontakt@pyklyk.pl">kontakt@pyklyk.pl</a></div></div>${localForm}</div></section>
</main>
${footer}
<script src="/shared/oferta.js?v=20261213-audit" defer></script>
<script src="/shared/content.js?v=20261213-gallery-alt" defer></script>
<script src="/shared/conversation.js?v=20261206-mobile-animation" defer></script>
`;
  const head = `<!doctype html>
<html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}"><meta name="robots" content="index,follow,max-image-preview:large"><meta name="theme-color" content="#F5EFE3">
<link rel="canonical" href="${url}"><link rel="icon" href="/favicon.ico">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${url}"><meta property="og:type" content="website"><meta property="og:locale" content="pl_PL"><meta property="og:site_name" content="Pyk Łyk"><meta property="og:image" content="https://pyklyk.pl/assets/img/para-mloda-przy-drewnianym-drink-barze-1200.webp"><meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Caveat:wght@600;700&family=Nunito+Sans:wght@400;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/shared/oferta.css?v=20261214-full-photos-2">${css}
<script type="application/ld+json">${json(schema)}</script>
<noscript><style>@media(max-width:760px){.of-nav{display:flex}.of-mobile-toggle{display:none}}</style></noscript>
<script src="/shared/attribution.js"></script>
${reviewStyle}</head><body class="loc-page">`;
  const dir = pathFor(l).slice(1);
  mkdirSync(resolve(root, dir), {recursive:true});
  write(`${dir}index.html`, addFooter(head + body + '</body></html>\n', 'of-wrap', l.slug));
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

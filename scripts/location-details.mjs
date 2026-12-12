// Verified review summaries; these are not quotations or invented testimonials.
// City labels reproduce the locations shown beside the original reviews,
// not the city targeted by the landing page. Checked 2026-12-12.
const reviewSource = 'https://www.weselezklasa.pl/ogloszenia-weselne/barman-na-wesele,25243/';
const reviews = {
  milena: {author:'Milena', city:'Sękocin Stary', date:'25.10.2026', text:'Milena doceniła smak koktajli i to, że barmani uwzględniali upodobania gości.', url:'https://www.weselezklasa.pl/pary-mlode/id/799355/'},
  karolina: {author:'Karolina', city:'Warszawa', date:'19.10.2026', text:'Karolina poleca drinki oraz miłą obsługę, z którą przy barze było wesoło.', url:'https://www.weselezklasa.pl/pary-mlode/id/731831/'},
  julia: {author:'Julia', city:'Warszawa', date:'08.09.2026', text:'Julia podkreśla zadowolenie gości, dobry wybór drinków i realizację zgodną z ustaleniami.', url:'https://www.weselezklasa.pl/pary-mlode/id/606217/'},
  anna: {author:'Anna', city:'Otwock', date:'01.09.2026', text:'Anna chwali różnorodne koktajle, ich wygląd i pozytywną energię barmanów.', url:reviewSource},
  wojciech: {author:'Wojciech', city:'Warszawa', date:'01.09.2026', text:'Wojciech wyróżnia organizację i podejście obsługi; goście chętnie spędzali czas przy barze.', url:reviewSource},
  lukasz: {author:'Łukasz', city:'Gostynin', date:'01.09.2026', text:'Łukasz docenił kontakt, smak drinków i bar, który był również ozdobą przyjęcia.', url:reviewSource}
};

export const regionalDetails = {
  warszawa:{nearby:['Pruszków','Piaseczno'],districts:['Ursus','Wola','Mokotów','Wilanów'],related:['pruszkow','piaseczno'],reviewIds:['julia','wojciech'],
    intro:'Wesele w sali, urodziny w domu czy wieczór dla zespołu? Nasz mobilny drink bar przyjedzie w wybrane miejsce w Warszawie. Przygotujemy drinki, podpowiemy gościom, czego spróbować, i zadbamy o obsługę. Ty możesz dołączyć do rozmowy i spędzić czas ze swoimi gośćmi.',
    heading:'Mobilny drink bar z dojazdem w Warszawie'},
  pruszkow:{nearby:['Piastów','Michałowice','Komorów'],related:['warszawa','grodzisk-mazowiecki'],reviewIds:['milena','karolina']},
  'grodzisk-mazowiecki':{nearby:['Milanówek','Podkowa Leśna'],related:['pruszkow','lodz'],reviewIds:['milena','julia']},
  piaseczno:{nearby:['Józefosław','Zalesie Górne','Konstancin-Jeziorna'],related:['warszawa','otwock'],reviewIds:['milena','wojciech']},
  legionowo:{nearby:['Jabłonna','Nieporęt','Serock'],related:['warszawa','wyszkow'],reviewIds:['karolina','julia']},
  otwock:{nearby:['Józefów','Karczew'],related:['warszawa','garwolin','minsk-mazowiecki'],reviewIds:['anna','julia']},
  'minsk-mazowiecki':{nearby:['Sulejówek','Halinów'],related:['warszawa','siedlce'],reviewIds:['anna','wojciech']},
  garwolin:{nearby:['Pilawa','Łaskarzew','Żelechów'],related:['otwock','siedlce'],reviewIds:['anna','milena']},
  wyszkow:{nearby:['Rybienko Leśne','Brańszczyk'],related:['legionowo','minsk-mazowiecki'],reviewIds:['karolina','wojciech']},
  siedlce:{nearby:['Mordy','Zbuczyn'],related:['minsk-mazowiecki','garwolin'],reviewIds:['anna','karolina']},
  radom:{nearby:['Jedlnia-Letnisko','Skaryszew','Wolanów'],related:['garwolin','warszawa'],reviewIds:['lukasz','wojciech']},
  plock:{nearby:['Słupno','Bielsk','Łąck'],related:['warszawa','lodz'],reviewIds:['lukasz','anna']},
  lodz:{nearby:['Zgierz','Pabianice','Aleksandrów Łódzki'],related:['grodzisk-mazowiecki','warszawa'],reviewIds:['lukasz','julia'],
    intro:'Szukasz mobilnego drink baru na wesele w Łodzi albo barmanów na firmowy event? Przyjedziemy do miejsca Twojej imprezy z własnym barem i zajmiemy się koktajlami dla gości. Wybierz jasne lub drewniane wykończenie i opowiedz nam o ulubionych smakach. Pomożemy dobrać menu na ten wieczór.',
    heading:'Mobilny drink bar z dojazdem w Łodzi i okolicach'}
};

export const fartherCities = new Set(['lodz','radom','plock','siedlce','garwolin','wyszkow']);
export const travelReassurance = 'Koszt transportu uwzględniamy w ofercie przed rezerwacją, a przy weselu zobaczysz go w wycenie z kalkulatora. Menu, szczegóły obsługi i formalności możemy omówić zdalnie — telefonicznie i mailowo.';

// One caption and three factual alt descriptions for each original photograph.
// No city is assigned without confirmed event-location information.
const galleryPool = [
  {file:'barmanka-przy-bialym-barze-weselnym',width:1350,height:1800,caption:'Obsługa przy białym barze.',alts:['Barmanka Pyk Łyk przy białym barze z butelkami i szkłem','Biały mobilny bar i barmanka gotowa do obsługi gości','Barmanka w czarnej koszuli obok jasnego baru koktajlowego']},
  {file:'barman-z-dwoma-kolorowymi-koktajlami',width:1350,height:1800,caption:'Kolorowe koktajle z owocami.',alts:['Barman prezentuje dwa kolorowe drinki z owocowymi dekoracjami','Niebieski i zielony koktajl podane z ozdobami z owoców','Dwa koktajle w wysokich szklankach w rękach barmana Pyk Łyk']},
  {file:'para-mloda-z-koktajlami-na-weselu',width:1024,height:1536,caption:'Chwila z drinkiem na weselu.',alts:['Para młoda trzyma koktajle podane w niskich szklankach','Koktajle z lodem w dłoniach pary młodej','Zbliżenie na drinki pary młodej podczas przyjęcia']},
  {file:'barmani-przygotowujacy-shoty',width:1620,height:1080,caption:'Przygotowanie drinków i shotów.',alts:['Barmani przygotowują shoty obok udekorowanych koktajli','Nalewanie napojów do kieliszków do shotów przy barze','Praca barmanów Pyk Łyk przy rzędzie kieliszków']},
  {file:'barman-nalewajacy-koktajl-z-shakera',width:1620,height:1080,caption:'Koktajl prosto z shakera.',alts:['Barman nalewa koktajl z metalowego shakera do szklanki','Przygotowanie kolorowego drinka z użyciem shakera i sitka','Barman Pyk Łyk przelewa napój do wysokiej szklanki']},
  {file:'barmanka-prezentujaca-owocowe-koktajle',width:1399,height:1727,caption:'Owocowe dekoracje koktajli.',alts:['Barmanka podaje owocowe koktajle z dekoracjami z cytrusów','Barmanka Pyk Łyk prezentuje kolorowe drinki dla gości','Uśmiechnięta barmanka z koktajlami ozdobionymi owocami']},
  {file:'barmanka-przy-drewnianym-barze',width:1800,height:1800,caption:'Drink bar z drewnianym wykończeniem.',alts:['Barmanka z drinkiem przy drewnianym mobilnym barze','Drewniany bar z butelkami i barmanką prezentującą koktajl','Barmanka Pyk Łyk podczas obsługi drewnianego baru']},
  {file:'koktajle-mojito-i-sour',width:1024,height:1536,caption:'Mięta, limonka i delikatna pianka.',alts:['Mojito z miętą obok koktajlu z pianką','Koktajle z limonką, miętą i lodem w różnych szklankach','Zestaw drinków: orzeźwiające mojito i koktajl typu sour']},
  {file:'owocowe-drinki-z-pitaja-i-cytrusami',width:1351,height:1800,caption:'Drinki ozdobione pitają i cytrusami.',alts:['Kolorowe drinki z dekoracjami z pitai i cytrusów','Owocowe koktajle z ozdobnie wyciętymi dodatkami','Zbliżenie na koktajle z różową pitają i plastrami owoców']},
  {file:'koktajle-z-pianka-i-dekoracjami',width:1350,height:1800,caption:'Detale podania koktajli.',alts:['Koktajle z lodem i dekoracjami ze świeżych owoców','Czerwony drink z lodem obok koktajlu z jasną pianką','Zbliżenie na szkło koktajlowe i owocowe ozdoby drinków']},
  {file:'toast-kolorowymi-koktajlami-przy-barze',width:1024,height:1536,caption:'Wspólny toast przy barze.',alts:['Goście wznoszą toast kolorowymi koktajlami','Kolorowe drinki trzymane razem podczas toastu','Toast koktajlami podanymi w wysokich szklankach']},
  {file:'bialy-drink-bar-z-kolorowymi-koktajlami',width:1800,height:1352,caption:'Jasny bar gotowy na przyjęcie.',alts:['Biały drink bar z butelkami i kolorowymi koktajlami na blacie','Mobilny biały bar przygotowany do serwowania drinków','Jasne stanowisko barmańskie z udekorowanymi koktajlami']},
  {file:'goscie-weselni-przy-drewnianym-barze',width:1536,height:1024,caption:'Goście spotykają się przy barze.',alts:['Goście weselni przy drewnianym barze ustawionym na zewnątrz','Drewniany mobilny bar podczas spotkania gości w plenerze','Rozmowy przy drewnianym barze Pyk Łyk na przyjęciu']},
  {file:'barman-za-barem-na-sali-weselnej',width:1350,height:1800,caption:'Koktajle podawane przez barmana.',alts:['Barman prezentuje drinka przy barze z owocami i butelkami','Barman Pyk Łyk podczas obsługi baru na przyjęciu','Koktajl w ręku barmana za wyposażonym drink barem']},
  {file:'koktajle-na-przyjeciu-w-plenerze',width:1320,height:1800,caption:'Kilka smaków do wyboru.',alts:['Kolorowe koktajle z owocami ustawione obok siebie','Rząd udekorowanych drinków z miętą i cytrusami','Koktajle w różnych kolorach gotowe do podania gościom']}
];

const picks = index => [index % 15, (index + 4) % 15, (index + 9) % 15];
export function galleryFor(index) {
  return picks(index).map(id => {
    const p = galleryPool[id];
    const used = Array.from({length:index}, (_, i) => picks(i)).flat().filter(n => n === id).length;
    return {...p, alt:p.alts[used % p.alts.length]};
  });
}
export function reviewsFor(slug) {
  return regionalDetails[slug].reviewIds.map(id => reviews[id]);
}

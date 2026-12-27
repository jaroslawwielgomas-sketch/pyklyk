# Pyk Łyk Drink Bar

Repozytorium strony Pyk Łyk i kalkulatora wyceny mobilnego baru na wesele.

- [Strona główna](https://pyklyk.pl/)
- [Kalkulator wyceny](https://pyklyk.pl/kalkulator/)

## Pliki strony

- `index.html` — strona główna.
- `kalkulator/index.html` — kalkulator wyceny.
- `kalkulator.html` — przekierowanie ze starego adresu kalkulatora.
- `styles.css`, `shared/` i `assets/` — style, skrypty i zasoby strony.
- `polityka-prywatnosci.html` — polityka prywatności.

## Zgłoszenia z kalkulatora

Kalkulator pozwala wysłać zapytanie o dostępność terminu lub poprosić o wycenę indywidualną. Wydarzenia od 2029 roku są wyceniane indywidualnie. Kalkulator pokazuje potwierdzenie zapisu po odpowiedzi Google Apps Script.

Wdrożony projekt Apps Script obsługuje arkusz leadów i powiadomienia na `kontakt@pyklyk.pl`. Plik `google-apps-script-leady-crm.gs` w repozytorium zawiera starszą kopię kodu. Aktywną wersję sprawdzisz w projekcie Apps Script w menu **Wdróż → Zarządzaj wdrożeniami**.

## Test po publikacji

1. Otwórz [kalkulator](https://pyklyk.pl/kalkulator/) i użyj własnego działającego adresu e-mail. CRM może pominąć powiadomienia dla adresów zaczynających się od `test@` lub `demo@`.
2. Wyślij zapytanie o dostępność terminu albo zapytanie indywidualne.
3. Sprawdź potwierdzenie w kalkulatorze, wpis w arkuszu leadów i powiadomienie na skrzynce firmowej.

## Formularz rozmowy na początku strony

`shared/conversation.js` przenosi zaakceptowany prototyp „Pyk Łyk — rozmowa o Twojej imprezie” (projekt `appgprj_6b14bf2847348191ad58f8e207180f69`) bezpośrednio pod główne zdjęcie. Zachowuje pełną szerokość, dymki, kafelki, przedziały co 25 gości, datę i miejscowość oraz animację pisania. Shadow DOM izoluje style prototypu od strony. Końcowy krok wysyła prawdziwe zapytanie przez istniejącą konfigurację Web3Forms. Pokazuje potwierdzenie wyłącznie po odpowiedzi `success: true`, zachowuje dane po błędzie i blokuje wielokrotne wysłanie.

Formularz kontaktowy na końcu strony przywrócono z wersji sprzed zmiany nr 5. Kalkulator nadal korzysta ze swojego endpointu CRM. Formularz rozmowy nie zapisuje zgłoszeń w arkuszu CRM.

## Aktualizacja treści SEO

Po zmianie FAQ lub zdjęć galerii w `shared/content.js` uruchom `node scripts/build-seo.mjs` i dodaj wynikowy `index.html` do tego samego commita. Skrypt korzysta z rendererów strony i zapisuje pełne FAQ, zgodne dane strukturalne oraz wszystkie zdjęcia w HTML. Przycisk galerii zmienia jedynie widoczność istniejących zdjęć.

Daty `lastmod` w `sitemap.xml` aktualizuj zgodnie z rzeczywistą datą istotnej zmiany danej strony.

## Podstrony lokalne i sekcja „Gdzie działamy”

Treści 13 podstron `drink-bar-{miasto}/` znajdują się w `scripts/locations.mjs`.
Po zmianach uruchom `node scripts/build-locations.mjs` i dodaj wynikowe pliki HTML
do commita. Skrypt tworzy pełny HTML, metadane, dane Service/BreadcrumbList/FAQPage,
mapę witryny i statyczne linki w stopkach strony głównej oraz podstron ofertowych.
Korzysta z nagłówka, stopki i formularza oferty imprez firmowych.
Po zmianie ich struktury sprawdź wynik generowania. Style są w
`shared/locations.css`. Oferta weselna korzysta z osobnych plików
`barman-na-wesele/wesele.css` i `barman-na-wesele/wesele.js` oraz ze wspólnej
obsługi formularza. Generator aktualizuje w jej stopce wyłącznie linki do miast.

Każdemu miastu można dodać tablicę `photos` z obiektami `file` (nazwa WebP bez
rozszerzenia z `assets/img/`), `alt` i `caption`. Dla zdjęć z wersjami 480/800/1200
ustaw `responsive: true`. Przypisuj lokalizację realizacji dopiero po jej
potwierdzeniu. Obecne zdjęcia są ogólnymi przykładami pracy Pyk Łyk.
Siedziba we wszystkich danych firmy pozostaje w Warszawie; miasto docelowe
jest obszarem obsługi. Formularze przesyłają adres podstrony w polu
`strona_zapytania` i korzystają z istniejącego mechanizmu wysyłki.

Podstrony miast mają dodatkowo ten sam moduł rozmowy co strona główna:
`#pyk-conversation`, `shared/content.js` i `shared/conversation.js`.
Opis, pytania, wygląd i wysyłka pozostają wspólne, bez wariantów dla miast.
Oba skrypty są ładowane z `defer`, w kolejności konfiguracja → rozmowa.
Klasyczny formularz w `#kontakt` pozostaje bez zmian. Zgłoszenie z kafelków
zawiera istniejące pole `pageUrl`, wskazujące stronę, z której pochodzi kontakt.

`scripts/location-details.mjs` zawiera miejscowości do `areaServed`, kontekstowe
linki do innych miast, wybór prawdziwych opinii i pulę 15 zdjęć do galerii.
Dosłowne fragmenty opinii są oznaczone jako cytaty i odsyłają do pełnych wpisów;
ich autorzy, miejscowości oraz daty pochodzą ze źródeł, bez przypisywania
recenzji do miasta podstrony. Alt opisuje widoczne zdjęcie, a nie niepotwierdzoną
lokalizację realizacji. Sekcja „Gdzie działamy” jest natywną, zwijaną listą
`details`; wszystkie 13 odnośników znajduje się w HTML także bez JavaScript.

## Minifikacja zasobów

Edytuj czytelne pliki `.js` i `.css`, a następnie uruchom `npm ci` i
`npm run build:assets` (również po generatorach SEO/lokalizacji). Dodaj wynikowe
pliki `.min.js`, `.min.css` oraz HTML do tego samego commita. Skrypt zachowuje
nazwy zmiennych i logikę JS, usuwa formatowanie oraz nadaje odnośnikom hash
zawartości, aby przeglądarki pobrały aktualne pliki. CSS pozostaje w tym samym
katalogu, więc ścieżki obrazów i fontów zachowują znaczenie.

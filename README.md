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

# Web Dev Academy

Interaktywna platforma (SPA) do nauki HTML i CSS od zera. Kurs ma **31 modułów** w dwóch ścieżkach (HTML i CSS) oraz projekt finałowy: łącznie **188 działów teorii i 115 zadań** sprawdzanych automatycznie. Aplikacja ma jasny, ciemny i systemowy motyw. Na końcu uczeń ma własną, responsywną stronę-portfolio.

**Technologie:** React 18, Vite 5, Tailwind CSS 3, CodeMirror 6 (motyw VS Code Dark), ikony Lucide.

## Uruchomienie lokalne

Wymagania: **Node.js 18 lub nowszy** (sprawdzisz poleceniem `node -v`). Node.js pobierzesz z https://nodejs.org (wersja LTS).

```bash
# 1. Przejdź do folderu projektu
cd web-dev-academy

# 2. Zainstaluj zależności (tylko za pierwszym razem)
npm install

# 3. Uruchom serwer deweloperski
npm run dev
```

Aplikacja otworzy się sama pod adresem **http://localhost:5173**. Serwer zatrzymasz skrótem `Ctrl + C`.

### Wersja produkcyjna

```bash
npm run build     # tworzy folder dist/ z gotowymi plikami statycznymi
npm run preview   # podgląd zbudowanej wersji pod http://localhost:4173
```

Zawartość `dist/` można wgrać na dowolny hosting statyczny (Netlify, GitHub Pages, Apache/nginx). Aplikacja używa routingu opartego na `#`, więc nie wymaga konfiguracji serwera.

## Program kursu

**Ścieżka HTML**
1. Jak działa strona internetowa
2. Szkielet dokumentu HTML
3. Znaczniki i ich atrybuty
4. Sekcja head
5. Edytor, pliki, ścieżki i DevTools
6. Tekst i odsyłacze
7. Listy
8. Grafika: formaty, responsywność i SVG
9. Tabele
10. Elementy blokowe i liniowe
11. Sekcja body
12. Formularze
13. Multimedia
14. Dostępność, SEO i walidacja

**Ścieżka CSS**
15. Wprowadzenie do CSS
16. Selektory
17. Kaskada, specyficzność i dziedziczenie
18. Kolory i jednostki
19. Tekst i typografia
20. Model pudełkowy (Box Model)
21. Tła i obramowanie
22. Pozycjonowanie elementów
23. Pseudoklasy i pseudoelementy
24. Flexbox
25. CSS Grid
26. Responsywność i media queries
27. Animacje i przejścia
28. Zaawansowane techniki
29. Stylowanie formularzy i tabel
30. Nowoczesny CSS i organizacja kodu

**Projekt finałowy**
31. Portfolio w 5 etapach (każdy etap startuje z kodu poprzedniego)

Kolejność modułów (`src/data/modules/index.js`) odpowiada kolejności lekcji kursów HTML i CSS na szybkie-kursiki.pl.
Link do modułu: `#/modul/<id>` (np. `#/modul/c-flexbox`); używają go lekcje na szybkie-kursiki.pl.

## Funkcje

- **Live Studio:** edytor HTML/CSS z podświetlaniem składni i autouzupełnianiem oraz podgląd na żywo w odizolowanym `iframe`. Podgląd przełączysz na widok komputera, tabletu lub telefonu. Gotową stronę pobierzesz jako plik `.html`. Wysłanie formularza w podglądzie jest symulowane i pokazuje przesłane dane.
- **Sprawdzanie zadań:** testy renderują kod ucznia w ukrytym, odizolowanym `iframe` i sprawdzają prawdziwy DOM, obliczone style, pseudoelementy, animacje oraz układ przy szerokości telefonu (375px). Po pierwszym sprawdzeniu wyniki odświeżają się na bieżąco. Do każdego zadania są podpowiedź i przykładowe rozwiązanie.
- **Interaktywne pomoce:** schemat Box Modelu, plac zabaw Flexbox i plac zabaw Grid.
- **Postępy w LocalStorage** (klucz `wda-progress-v2`): ukończone moduły i zadania oraz zapisany kod. Pasek postępu jest ogólny i osobny dla każdej ścieżki.
- **Piaskownica** do swobodnych eksperymentów i **zbiorcza ściągawka** z wyszukiwarką i filtrem ścieżek.

## Struktura projektu

```
src/
├── data/modules/
│   ├── html1.js … html4.js   # moduły ścieżki HTML
│   ├── css1.js … css5.js     # moduły ścieżki CSS
│   ├── projekt.js            # projekt finałowy
│   ├── helpers.js            # wspólne funkcje testów
│   └── index.js              # kolejność modułów, ścieżki, kolory
├── lib/                      # składanie dokumentu, walidator, podświetlanie
├── components/               # Studio, edytor, podgląd, menu, wizualizacje
├── pages/                    # Pulpit, Moduł, Ściągawka, Piaskownica
└── context/                  # postęp ucznia (LocalStorage)
tests/selftest.html           # automatyczny test wszystkich zadań
```

## Dla nauczyciela: dodawanie i testowanie zadań

Każde zadanie w plikach `src/data/modules/*.js` to obiekt:

```js
{
  id: 'c-kolory-e5',                 // unikalny identyfikator
  title: 'Tytuł zadania',
  goal: 'Jedno zdanie celu',
  instructions: ['Krok z [[kodem]]', 'Krok z **pogrubieniem**'],
  focus: 'css',                      // zakładka edytora aktywna na starcie
  starter:  { html: '...', css: '...' },
  solution: { html: '...', css: '...' },
  hint: 'Podpowiedź',
  checks: [
    { label: 'Nagłówek jest czerwony', test: (c) => c.style('h1', 'color') === 'rgb(255, 0, 0)' },
  ],
}
```

Pomocniki dostępne w `test(c)`:

| Pomocnik | Do czego służy |
| --- | --- |
| `c.$`, `c.$$` | wyszukiwanie elementów (querySelector) |
| `c.style(el, 'prop')`, `c.px(el, 'prop')` | obliczony styl elementu |
| `c.pseudo(el, '::after', 'prop')` | styl pseudoelementu |
| `c.text(el)` | tekst elementu |
| `c.hasDecl(/selektor/, 'wlasciwosc')`, `c.rulesMatching(/:hover/)` | reguły CSS |
| `c.rawDecl(/selektor/, 'wlasciwosc')` | surowe wartości z tekstu CSS (np. czy użyto `rem`, `var()`, `clamp()`) |
| `c.mediaRules()`, `c.keyframes()` | media queries i animacje |
| `c.tracks(el)` | liczba kolumn siatki Grid |
| `c.wellFormed()` | czy znaczniki są poprawnie zagnieżdżone i zamknięte |
| `c.atWidth(375, fn)` | test przy innej szerokości okna |
| `c.isTransparent`, `c.isWhite`, `c.isBlack`, `c.luminance` | porównywanie kolorów |

**Test wszystkich zadań:** przy uruchomionym `npm run dev` otwórz http://localhost:5173/tests/selftest.html. Strona sprawdzi, czy każde rozwiązanie przechodzi wszystkie testy i czy żaden kod startowy nie zalicza zadania. Wynik `BAD=0` oznacza, że wszystko jest w porządku.

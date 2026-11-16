# Web Dev Academy

Interaktywna platforma (SPA) do nauki HTML i CSS od zera. Kurs ma **24 moduły** w dwóch ścieżkach (HTML i CSS) oraz projekt finałowy: łącznie **131 działów teorii i 89 zadań** sprawdzanych automatycznie. Na końcu uczeń ma własną, responsywną stronę-portfolio.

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
1. Szkielet dokumentu HTML
2. Sekcja head
3. Sekcja body
4. Znaczniki i ich atrybuty
5. Tekst i odsyłacze
6. Listy
7. Tabele
8. Formularze
9. Multimedia
10. Elementy blokowe i liniowe

**Ścieżka CSS**
11. Wprowadzenie do CSS
12. Selektory
13. Kolory i jednostki
14. Tekst i typografia
15. Tła i obramowanie
16. Model pudełkowy (Box Model)
17. Pozycjonowanie elementów
18. Flexbox
19. CSS Grid
20. Responsywność i media queries
21. Animacje i przejścia
22. Pseudoklasy i pseudoelementy
23. Zaawansowane techniki

**Projekt finałowy**
24. Portfolio w 5 etapach (każdy etap startuje z kodu poprzedniego)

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
│   ├── html1.js … html3.js   # moduły ścieżki HTML
│   ├── css1.js … css4.js     # moduły ścieżki CSS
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

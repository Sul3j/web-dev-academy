// Ścieżka HTML, część 4: wprowadzenie, narzędzia i ścieżki, grafika, dostępność i SEO
import { before, goodAlt } from './helpers';

const attr = (c, s, a) => (c.$(s)?.getAttribute(a) || '').trim();
const path = (c, s, a) => attr(c, s, a).replace(/^\.\//, '');

export const wstep = {
  id: 'h-wstep',
  track: 'html',
  title: 'Jak działa strona internetowa',
  subtitle: 'Czym jest HTML, jak współpracuje z CSS i JavaScriptem i skąd się wziął',
  icon: 'Globe',
  color: 'amber',
  duration: '25 min',
  goals: ['Wiesz, czym jest HTML i czym nie jest', 'Rozróżniasz role HTML, CSS i JavaScriptu', 'Rozumiesz drogę strony od serwera do ekranu', 'Znasz krótką historię HTML i nowości HTML5'],

  theory: [
    {
      title: 'Czym jest HTML?',
      body: `**HTML** (HyperText Markup Language) to **język znaczników**, którym opisujemy treść strony internetowej: co jest nagłówkiem, co akapitem, co linkiem, a co obrazkiem.

- **HyperText** – tekst z odsyłaczami (linkami), które prowadzą do innych dokumentów
- **Markup** – znaczniki, czyli „etykiety” w nawiasach ostrych, np. [[<h1>]] albo [[<p>]]
- **Language** – zestaw ustalonych reguł, które rozumie każda przeglądarka

HTML **nie jest językiem programowania**: nie ma w nim zmiennych, warunków ani pętli. Opisuje **strukturę i znaczenie** treści, a nie to, jak ma ona wyglądać.`,
      example: { lang: 'html', code: `<h1>Przepis na naleśniki</h1>\n<p>Najprostsze naleśniki na świecie.</p>\n<a href="https://pl.wikipedia.org/wiki/Naleśnik">Więcej o naleśnikach</a>` },
    },
    {
      title: 'HTML, CSS i JavaScript – trzy warstwy strony',
      body: `Każdą nowoczesną stronę tworzą trzy technologie, z których każda ma swoje zadanie:

- **HTML – struktura.** Szkielet i treść: nagłówki, akapity, listy, formularze
- **CSS – wygląd.** Kolory, czcionki, odstępy, układ kolumn, animacje
- **JavaScript – zachowanie.** Reakcje na kliknięcia, pobieranie danych, interaktywne elementy

Porównanie z domem: HTML to **ściany i pokoje**, CSS to **farba i meble**, a JavaScript to **instalacja elektryczna** – dzięki niej po naciśnięciu włącznika coś się dzieje.

Trzymaj te warstwy **osobno**: treść w HTML, wygląd w pliku CSS. Dzięki temu zmiana kolorystyki nie wymaga przepisywania treści.`,
      example: {
        lang: 'html',
        code: `<!-- HTML: treść -->
<button class="przycisk">Kliknij mnie</button>

<!-- CSS: wygląd -->
<style>
  .przycisk { background: royalblue; color: white; }
</style>

<!-- JavaScript: zachowanie -->
<script>
  document.querySelector('.przycisk')
    .addEventListener('click', () => alert('Cześć!'));
</script>`,
      },
    },
    {
      title: 'Jak działa strona internetowa?',
      body: `Gdy wpisujesz adres, np. [[https://example.com]], dzieje się kilka rzeczy:

- **DNS** zamienia nazwę domeny na adres IP serwera (jak książka telefoniczna)
- Przeglądarka wysyła do serwera **żądanie HTTP** (dziś niemal zawsze szyfrowane – HTTPS)
- Serwer odsyła **plik HTML**
- Przeglądarka czyta HTML od góry do dołu i buduje z niego **drzewo DOM**
- Po drodze znajduje odwołania do **CSS, JavaScriptu i obrazów** i pobiera je osobnymi żądaniami
- Na końcu łączy treść ze stylami i **rysuje stronę** na ekranie

Dlatego dużą stronę z wieloma obrazkami widać czasem „po kawałku” – każdy plik przychodzi osobno.`,
    },
    {
      title: 'Krótka historia HTML',
      body: `- **1989–1991** – Tim Berners-Lee w ośrodku **CERN** wymyśla WWW, pierwszą przeglądarkę i pierwszą wersję HTML (kilkanaście znaczników)
- **1995** – HTML 2.0, pierwsza oficjalna specyfikacja
- **1997–1999** – HTML 3.2 i **HTML 4.01**; pojawia się CSS, który przejmuje wygląd stron
- **2000** – **XHTML**: HTML zapisany według ścisłych reguł XML
- **2008–2014** – **HTML5**, oficjalnie zatwierdzony w 2014 roku
- **od 2019** – **HTML Living Standard**: „żywy standard” rozwijany na bieżąco przez **WHATWG** (twórców przeglądarek), bez kolejnych numerów wersji

Dziś mówiąc „HTML” albo „HTML5”, mamy na myśli właśnie ten aktualny standard.`,
    },
    {
      title: 'HTML, XML i XHTML',
      body: `- **XML** to ogólny język do zapisu danych. Nazwy znaczników wymyślasz sam (np. [[<produkt>]]), a każdy błąd składni zatrzymuje odczyt pliku
- **XHTML** to HTML zapisany według reguł XML: wszystko małymi literami, każdy znacznik zamknięty ([[<br />]]), każdy atrybut w cudzysłowie
- **HTML** jest wyrozumiały: przeglądarka **naprawia** wiele błędów sama

Nie wykorzystuj jednak tej wyrozumiałości. Pisz tak, jakby obowiązywały ścisłe zasady – kod będzie czytelniejszy, a różne przeglądarki pokażą go tak samo.`,
    },
    {
      title: 'Co przyniósł HTML5?',
      body: `- **Krótki doctype**: [[<!DOCTYPE html>]] zamiast długiej formułki
- **Znaczniki semantyczne**: [[<header>]], [[<nav>]], [[<main>]], [[<article>]], [[<section>]], [[<aside>]], [[<footer>]] zamiast samych [[<div>]]
- **Multimedia bez wtyczek**: [[<video>]] i [[<audio>]] (koniec z Flashem)
- **Nowe typy pól formularza**: [[email]], [[date]], [[number]], [[range]], [[color]] oraz walidacja w przeglądarce
- **Grafika**: [[<canvas>]] do rysowania i [[<svg>]] bezpośrednio w kodzie
- **API dla JavaScriptu**: localStorage, geolokalizacja, przeciągnij i upuść`,
      example: {
        lang: 'html',
        code: `<!-- Dawniej -->
<div id="header">...</div>
<div id="menu">...</div>
<div id="stopka">...</div>

<!-- W HTML5 -->
<header>...</header>
<nav>...</nav>
<footer>...</footer>`,
      },
    },
    {
      title: 'Czego potrzebujesz do pracy?',
      body: `Do tworzenia stron wystarczą dwie darmowe rzeczy:

- **Przeglądarka** – najlepiej Chrome, Firefox lub Edge, bo mają świetne narzędzia deweloperskie
- **Edytor kodu** – najpopularniejszy jest **Visual Studio Code** (VS Code)

Na początek nie potrzebujesz serwera ani instalowania czegokolwiek więcej: plik [[.html]] otworzysz w przeglądarce podwójnym kliknięciem. W tym kursie piszesz kod w **Live Studio**, które działa jak edytor i przeglądarka w jednym.`,
    },
  ],

  cheatsheet: [
    { title: 'Trzy warstwy', lang: 'html', code: `<!-- HTML: treść  |  CSS: wygląd  |  JS: zachowanie -->\n<link rel="stylesheet" href="style.css">\n<script src="app.js" defer></script>` },
    { title: 'Znaczniki semantyczne HTML5', lang: 'html', code: `<header>  <nav>  <main>  <article>\n<section>  <aside>  <footer>` },
  ],

  exercises: [
    {
      id: 'h-wstep-e1',
      title: 'Pierwsze znaczniki',
      goal: 'Zamień zwykły tekst w treść opisaną znacznikami.',
      instructions: [
        'Pierwszą linię „Moja pierwsza strona” otocz nagłówkiem [[<h1>]].',
        'Dwie kolejne linie zamień na dwa osobne akapity [[<p>]].',
        'Ostatnią linię zamień na link [[<a>]] prowadzący do [[https://developer.mozilla.org]].',
        'Zobacz, jak zmienił się podgląd – przeglądarka wie już, co jest czym!',
      ],
      focus: 'html',
      starter: { html: `Moja pierwsza strona\nUczę się HTML.\nTo jest drugi akapit.\nDokumentacja MDN\n`, css: '' },
      checks: [
        { label: 'Jest [[<h1>]] z tekstem „Moja pierwsza strona”', test: (c) => /moja pierwsza strona/i.test(c.text('h1')) },
        { label: 'Są co najmniej 2 akapity [[<p>]]', test: (c) => c.$$('p').length >= 2 },
        { label: 'Link prowadzi do developer.mozilla.org', test: (c) => /^https:\/\/developer\.mozilla\.org/.test(attr(c, 'a', 'href')) },
        { label: 'Wszystkie znaczniki są poprawnie zamknięte', test: (c) => c.wellFormed() },
      ],
      hint: '[[<h1>Moja pierwsza strona</h1>]], potem [[<p>...</p>]] dwa razy i [[<a href="https://developer.mozilla.org">Dokumentacja MDN</a>]].',
      solution: {
        html: `<h1>Moja pierwsza strona</h1>\n<p>Uczę się HTML.</p>\n<p>To jest drugi akapit.</p>\n<a href="https://developer.mozilla.org">Dokumentacja MDN</a>\n`,
        css: '',
      },
    },
    {
      id: 'h-wstep-e2',
      title: 'Trzy warstwy w praktyce',
      goal: 'Nie zmieniając HTML, nadaj stronie wygląd w CSS.',
      instructions: [
        'Przejdź do zakładki **CSS**. HTML zostaw bez zmian – to warstwa treści.',
        'Ustaw dla [[body]] czcionkę, np. [[font-family: Arial, sans-serif;]].',
        'Nadaj nagłówkowi [[h1]] dowolny kolor inny niż czarny.',
        'Ustaw kolor tekstu akapitów [[p]], np. [[#475569]].',
      ],
      focus: 'css',
      starter: { html: `<h1>Kawiarnia „Pod Lipą”</h1>\n<p>Najlepsza kawa w mieście.</p>\n<p>Zapraszamy codziennie od 8:00.</p>\n`, css: `/* Tutaj wpisz style */\n` },
      checks: [
        { label: '[[body]] ma ustawione [[font-family]]', test: (c) => c.rawDecl(/(^|[\s,])body($|[\s,:])/, 'font-family').length > 0 },
        { label: 'Nagłówek [[h1]] nie jest czarny', test: (c) => !c.isBlack(c.style('h1', 'color')) },
        { label: 'Akapity mają własny kolor', test: (c) => !c.isBlack(c.style('p', 'color')) },
        { label: 'HTML nie zawiera atrybutów [[style]]', test: (c) => !c.$('[style]') },
      ],
      hint: '[[body { font-family: Arial, sans-serif; }]], [[h1 { color: brown; }]], [[p { color: #475569; }]].',
      solution: {
        html: `<h1>Kawiarnia „Pod Lipą”</h1>\n<p>Najlepsza kawa w mieście.</p>\n<p>Zapraszamy codziennie od 8:00.</p>\n`,
        css: `body {\n  font-family: Arial, sans-serif;\n}\n\nh1 {\n  color: brown;\n}\n\np {\n  color: #475569;\n}\n`,
      },
    },
    {
      id: 'h-wstep-e3',
      title: 'Z HTML 4 do HTML5',
      goal: 'Zamień stare kontenery [[<div>]] na znaczniki semantyczne.',
      instructions: [
        '[[<div id="naglowek">]] zamień na [[<header>]].',
        '[[<div id="menu">]] zamień na [[<nav>]].',
        '[[<div id="tresc">]] zamień na [[<main>]].',
        '[[<div id="stopka">]] zamień na [[<footer>]]. Pamiętaj o zmianie znaczników zamykających!',
      ],
      focus: 'html',
      starter: {
        html: `<div id="naglowek">\n  <h1>Klub Szachowy</h1>\n</div>\n<div id="menu">\n  <a href="#">Start</a> | <a href="#">Turnieje</a>\n</div>\n<div id="tresc">\n  <p>Zapraszamy na treningi we wtorki.</p>\n</div>\n<div id="stopka">\n  <p>&copy; 2026 Klub Szachowy</p>\n</div>\n`,
        css: '',
      },
      checks: [
        { label: 'Jest [[<header>]] z nagłówkiem [[<h1>]]', test: (c) => !!c.$('header h1') },
        { label: 'Linki są w [[<nav>]]', test: (c) => c.$$('nav a').length >= 2 },
        { label: 'Treść jest w [[<main>]]', test: (c) => !!c.$('main p') },
        { label: 'Jest [[<footer>]]', test: (c) => !!c.$('footer') },
        { label: 'Nie ma już elementów [[<div>]]', test: (c) => c.$$('div').length === 0 && c.wellFormed() },
      ],
      hint: 'Każdą parę [[<div id="...">]] … [[</div>]] zamień na odpowiedni znacznik, np. [[<header>]] … [[</header>]]. Atrybuty id możesz usunąć.',
      solution: {
        html: `<header>\n  <h1>Klub Szachowy</h1>\n</header>\n<nav>\n  <a href="#">Start</a> | <a href="#">Turnieje</a>\n</nav>\n<main>\n  <p>Zapraszamy na treningi we wtorki.</p>\n</main>\n<footer>\n  <p>&copy; 2026 Klub Szachowy</p>\n</footer>\n`,
        css: '',
      },
    },
  ],
};

export const narzedzia = {
  id: 'h-narzedzia',
  track: 'html',
  title: 'Edytor, pliki, ścieżki i DevTools',
  subtitle: 'Organizacja projektu, ścieżki względne, komentarze i narzędzia deweloperskie przeglądarki',
  icon: 'FolderTree',
  color: 'teal',
  duration: '40 min',
  goals: ['Zakładasz porządny folder projektu', 'Piszesz poprawne ścieżki względne', 'Używasz komentarzy w HTML', 'Szukasz błędów w DevTools'],

  theory: [
    {
      title: 'Edytor kodu',
      body: `Strony możesz pisać nawet w Notatniku, ale **edytor kodu** bardzo ułatwia pracę. Najpopularniejszy jest darmowy **Visual Studio Code**. Daje Ci:

- **kolorowanie składni** – od razu widzisz, co jest znacznikiem, a co tekstem
- **podpowiedzi i autouzupełnianie** – edytor sam zamknie znacznik
- **Emmet** – wpisz [[!]] i naciśnij Tab, a dostaniesz cały szkielet dokumentu; [[ul>li*3]] + Tab tworzy listę z trzema punktami
- **rozszerzenia**, np. **Live Server** (strona odświeża się po każdym zapisie) i **Prettier** (automatyczne formatowanie)

Włącz w ustawieniach **Auto Save** – nie będziesz się zastanawiać, czemu zmiana „nie działa”.`,
    },
    {
      title: 'Folder projektu',
      body: `Każda strona to **folder** z plikami. Strona główna nazywa się zawsze [[index.html]] – serwer otwiera ją domyślnie, gdy ktoś wpisze sam adres domeny.

Pozostałe pliki porządkuj w podfolderach: style w [[css/]], obrazki w [[img/]], skrypty w [[js/]]. Przy kilku plikach to drobiazg, przy pięćdziesięciu – ratunek.`,
      example: {
        lang: 'html',
        code: `moja-strona/
├── index.html        ← strona główna
├── kontakt.html
├── css/
│   └── style.css
├── img/
│   ├── logo.png
│   └── zdjecie-zespolu.jpg
└── js/
    └── app.js`,
      },
    },
    {
      title: 'Nazwy plików i folderów',
      body: `Adresy stron budowane są z nazw plików, dlatego trzymaj się kilku zasad:

- **tylko małe litery** – serwery z Linuksem rozróżniają wielkość liter: [[Logo.png]] i [[logo.png]] to dwa różne pliki
- **bez spacji** – w adresie spacja zamienia się w brzydkie [[%20]]
- **bez polskich znaków** – [[zdjecie.jpg]], nie [[zdjęcie.jpg]]
- słowa rozdzielaj **myślnikiem**: [[o-nas.html]], [[zdjecie-zespolu.jpg]]
- nazwy mają mówić, co jest w pliku: [[cennik.html]] zamiast [[strona2.html]]`,
    },
    {
      title: 'Ścieżki względne i bezwzględne',
      body: `Gdy łączysz pliki (link, obrazek, arkusz CSS), podajesz **ścieżkę**:

- [[kontakt.html]] – plik w **tym samym folderze**
- [[img/logo.png]] – plik w podfolderze [[img]]
- [[../index.html]] – [[..]] oznacza **folder wyżej**; [[../../]] to dwa poziomy wyżej
- [[/css/style.css]] – ukośnik na początku: liczone od **głównego folderu witryny**
- [[https://example.com/plik.html]] – **adres bezwzględny**, do innych stron

Ścieżka względna zawsze liczy się **od pliku, w którym ją piszesz**. To najczęstsze źródło niewyświetlających się obrazków!`,
      example: {
        lang: 'html',
        code: `<!-- W pliku galeria/lato.html -->
<a href="zima.html">Zima</a>          <!-- galeria/zima.html -->
<a href="../index.html">Start</a>     <!-- index.html -->
<img src="../img/logo.png" alt="Logo firmy Kwiatex">`,
      },
    },
    {
      title: 'Komentarze w HTML',
      body: `Komentarz zaczyna się od [[<!--]] i kończy na [[-->]]. Przeglądarka go **nie wyświetla**, ale każdy może go zobaczyć w źródle strony.

Używaj komentarzy, żeby:

- opisać sekcje długiego pliku
- zostawić notatkę dla siebie lub innych („TODO: dodać zdjęcia”)
- tymczasowo **wyłączyć** fragment kodu bez usuwania go

Nigdy nie wpisuj w komentarzach haseł ani danych, które mają zostać tajne – źródło strony jest publiczne.`,
      example: { lang: 'html', code: `<!-- ===== MENU ===== -->\n<nav>...</nav>\n\n<!-- Promocja wyłączona do grudnia\n<p>-20% na wszystko!</p>\n-->` },
    },
    {
      title: 'DevTools – narzędzia deweloperskie',
      body: `Każda przeglądarka ma wbudowane narzędzia dla twórców stron. Otworzysz je:

- klawiszem **F12** albo skrótem **Ctrl + Shift + I** (Mac: Cmd + Option + I)
- klikając prawym przyciskiem na elemencie i wybierając **Zbadaj**

**Źródło strony** (Ctrl + U) pokazuje plik dokładnie tak, jak przyszedł z serwera. Panel **Elements** pokazuje **DOM** – drzewo, które przeglądarka zbudowała, już po naprawieniu Twoich błędów. Jeśli coś wygląda inaczej niż w kodzie, porównaj oba widoki.

Zmiany w DevTools są **tymczasowe** – znikną po odświeżeniu. Świetnie nadają się do eksperymentów, ale poprawki wpisz potem w pliku.`,
    },
    {
      title: 'Najważniejsze panele',
      body: `- **Elements** – drzewo HTML; po prawej **Styles** (reguły CSS elementu, nadpisane są przekreślone) i **Computed** (ostateczne wartości)
- **Console** – błędy JavaScriptu i komunikaty
- **Network** – wszystkie pobierane pliki; czerwony wpis **404** to plik, którego nie ma pod podaną ścieżką
- **Tryb urządzeń** (Ctrl + Shift + M) – podgląd strony jak na telefonie lub tablecie
- **Lighthouse** – raport z oceną wydajności, dostępności i SEO strony`,
    },
    {
      title: 'Najczęstsze problemy',
      body: `- **Obrazek się nie wyświetla** – sprawdź w Network, czy nie ma 404; porównaj ścieżkę i wielkość liter w nazwie pliku
- **Zmiany nie widać** – zapisz plik; odśwież stronę z pominięciem pamięci podręcznej (**Ctrl + F5**)
- **Pół strony jest pogrubione lub jest linkiem** – gdzieś brakuje znacznika zamykającego albo cudzysłowu w atrybucie
- **Styl nie działa** – w panelu Styles zobacz, czy reguła w ogóle pasuje do elementu i czy nie jest przekreślona`,
    },
  ],

  cheatsheet: [
    { title: 'Ścieżki', lang: 'html', code: `plik.html        <!-- ten sam folder -->\nimg/foto.jpg     <!-- podfolder -->\n../index.html    <!-- folder wyżej -->\n/css/style.css   <!-- od głównego folderu -->` },
    { title: 'Komentarz', lang: 'html', code: `<!-- To jest komentarz -->` },
    { title: 'Skróty DevTools', lang: 'html', code: `F12 / Ctrl+Shift+I   narzędzia\nCtrl+U               źródło strony\nCtrl+Shift+M         tryb urządzeń\nCtrl+F5              odśwież bez cache` },
  ],

  exercises: [
    {
      id: 'h-narzedzia-e1',
      title: 'Ścieżki względne',
      goal: 'Uzupełnij ścieżki w pliku leżącym w podfolderze.',
      instructions: [
        'Edytujesz plik [[galeria/lato.html]]. Struktura projektu: [[index.html]], [[kontakt.html]], [[img/logo.png]], [[galeria/lato.html]], [[galeria/zima.html]].',
        'Obrazkowi [[.logo]] ustaw [[src]] prowadzący do [[img/logo.png]].',
        'Link „Strona główna” ma prowadzić do [[index.html]], a „Kontakt” do [[kontakt.html]].',
        'Link „Ferie zimowe” ma prowadzić do [[zima.html]], który leży obok edytowanego pliku.',
      ],
      focus: 'html',
      starter: {
        html: `<!-- Plik: galeria/lato.html -->\n<img class="logo" src="" alt="Logo biura podróży Wakacjusz" width="120">\n<nav>\n  <a class="home" href="">Strona główna</a>\n  <a class="kontakt" href="">Kontakt</a>\n  <a class="zima" href="">Ferie zimowe</a>\n</nav>\n<h1>Wakacje nad morzem</h1>\n`,
        css: '',
      },
      checks: [
        { label: 'Logo: [[../img/logo.png]]', test: (c) => path(c, '.logo', 'src') === '../img/logo.png' },
        { label: 'Strona główna: [[../index.html]]', test: (c) => path(c, '.home', 'href') === '../index.html' },
        { label: 'Kontakt: [[../kontakt.html]]', test: (c) => path(c, '.kontakt', 'href') === '../kontakt.html' },
        { label: 'Ferie zimowe: [[zima.html]] (ten sam folder)', test: (c) => path(c, '.zima', 'href') === 'zima.html' },
      ],
      hint: 'Plik leży w [[galeria/]], więc do plików z folderu głównego dojdziesz przez [[../]]: [[../index.html]], [[../img/logo.png]]. Plik z tego samego folderu to po prostu [[zima.html]].',
      solution: {
        html: `<!-- Plik: galeria/lato.html -->\n<img class="logo" src="../img/logo.png" alt="Logo biura podróży Wakacjusz" width="120">\n<nav>\n  <a class="home" href="../index.html">Strona główna</a>\n  <a class="kontakt" href="../kontakt.html">Kontakt</a>\n  <a class="zima" href="zima.html">Ferie zimowe</a>\n</nav>\n<h1>Wakacje nad morzem</h1>\n`,
        css: '',
      },
    },
    {
      id: 'h-narzedzia-e2',
      title: 'Komentarze',
      goal: 'Opisz kod komentarzem i tymczasowo wyłącz fragment strony.',
      instructions: [
        'Nad menu dodaj komentarz opisujący sekcję, np. [[<!-- MENU -->]].',
        'Akapit z promocją (klasa [[promo]]) „zakomentuj” – otocz go [[<!--]] i [[-->]], żeby zniknął z podglądu, ale został w kodzie.',
      ],
      focus: 'html',
      starter: {
        html: `<nav>\n  <a href="#">Start</a>\n  <a href="#">Menu</a>\n</nav>\n<h1>Pizzeria Napoli</h1>\n<p class="promo">Promocja: druga pizza gratis!</p>\n<p>Otwarte codziennie 12:00–22:00.</p>\n`,
        css: '',
      },
      checks: [
        { label: 'Jest komentarz przed [[<nav>]]', test: (c) => /<!--[\s\S]*?-->\s*<nav/i.test(c.html) },
        { label: 'Promocji nie widać na stronie', test: (c) => !c.$('.promo') && !/promocja/i.test(c.text('body')) },
        { label: 'Tekst promocji został w kodzie (w komentarzu)', test: (c) => /<!--[\s\S]*promocja[\s\S]*?-->/i.test(c.html) },
        { label: 'Reszta strony jest widoczna', test: (c) => !!c.$('h1') && /12:00/.test(c.text('body')) },
      ],
      hint: '[[<!-- MENU -->]] wpisz nad [[<nav>]]. Promocję zapisz tak: [[<!-- <p class="promo">...</p> -->]].',
      solution: {
        html: `<!-- MENU -->\n<nav>\n  <a href="#">Start</a>\n  <a href="#">Menu</a>\n</nav>\n<h1>Pizzeria Napoli</h1>\n<!-- <p class="promo">Promocja: druga pizza gratis!</p> -->\n<p>Otwarte codziennie 12:00–22:00.</p>\n`,
        css: '',
      },
    },
    {
      id: 'h-narzedzia-e3',
      title: 'Znajdź i napraw błędy',
      goal: 'Popraw kod tak, jak zrobiłbyś to po analizie w DevTools.',
      instructions: [
        'Nagłówek „Kim jestem” otwiera [[<h2>]], ale zamyka [[</h3>]] – popraw.',
        'Akapit „Uczę się tworzyć strony.” nie jest zamknięty – dodaj [[</p>]].',
        'Punkty listy [[<li>]] muszą być w [[<ul>]].',
        'W linku brakuje cudzysłowu zamykającego wartość [[href]] – dlatego tekst „kontakt” znika.',
      ],
      focus: 'html',
      starter: {
        html: `<h1>O mnie</h1>\n<h2>Kim jestem</h3>\n<p>Uczę się tworzyć strony.\n<h2>Hobby</h2>\n<li>Rower</li>\n<li>Gry planszowe</li>\n<p>Napisz do mnie: <a href="kontakt.html>kontakt</a></p>\n`,
        css: '',
      },
      checks: [
        { label: 'Znaczniki są poprawnie zamknięte', test: (c) => c.wellFormed() },
        { label: 'Są dwa nagłówki [[<h2>]]', test: (c) => c.$$('h2').length === 2 && !c.$('h3') },
        { label: 'Oba [[<li>]] są w [[<ul>]]', test: (c) => c.$$('ul > li').length === 2 },
        { label: 'Link „kontakt” prowadzi do [[kontakt.html]]', test: (c) => attr(c, 'a', 'href') === 'kontakt.html' && c.text('a') === 'kontakt' },
      ],
      hint: '[[<h2>Kim jestem</h2>]], [[<p>Uczę się tworzyć strony.</p>]], [[<ul><li>…</li><li>…</li></ul>]] oraz [[<a href="kontakt.html">kontakt</a>]].',
      solution: {
        html: `<h1>O mnie</h1>\n<h2>Kim jestem</h2>\n<p>Uczę się tworzyć strony.</p>\n<h2>Hobby</h2>\n<ul>\n  <li>Rower</li>\n  <li>Gry planszowe</li>\n</ul>\n<p>Napisz do mnie: <a href="kontakt.html">kontakt</a></p>\n`,
        css: '',
      },
    },
  ],
};

const IMG = 'https://picsum.photos/id/1018';

export const grafika = {
  id: 'h-grafika',
  track: 'html',
  title: 'Grafika: formaty, responsywność i SVG',
  subtitle: 'Formaty plików, srcset, element picture, leniwe ładowanie, SVG i canvas',
  icon: 'Image',
  color: 'emerald',
  duration: '45 min',
  goals: ['Dobierasz format pliku do obrazu', 'Podajesz wymiary i leniwe ładowanie', 'Tworzysz obrazy responsywne (srcset, picture)', 'Rysujesz proste grafiki SVG'],

  theory: [
    {
      title: 'Formaty graficzne',
      body: `- **JPG (JPEG)** – zdjęcia; mały plik, ale bez przezroczystości
- **PNG** – grafiki z przezroczystością, zrzuty ekranu, ostre krawędzie; pliki zwykle większe
- **GIF** – proste animacje; dziś lepiej zastąpić go wideo lub WebP
- **WebP** – nowoczesny format do wszystkiego: mniejszy od JPG i PNG, obsługuje przezroczystość i animację
- **AVIF** – jeszcze lepsza kompresja niż WebP
- **SVG** – grafika **wektorowa** (logo, ikony, wykresy); ostra w każdym rozmiarze

Zasada: zdjęcie → **WebP/AVIF** (lub JPG), logo i ikony → **SVG**.`,
    },
    {
      title: 'Wymiary: width i height',
      body: `Atrybuty [[width]] i [[height]] (w pikselach, bez [[px]]) mówią przeglądarce, ile miejsca zarezerwować na obraz **zanim się pobierze**. Bez nich treść „podskakuje”, gdy obrazek się wczyta – to irytujące i obniża ocenę strony w Google (wskaźnik **CLS**).

Podaj **prawdziwe proporcje** obrazu. Jeśli w CSS ustawisz [[max-width: 100%; height: auto;]], obraz i tak się zmniejszy na telefonie, a proporcje zostaną zachowane.`,
      example: { lang: 'html', code: `<img src="${IMG}/800/400" alt="Górskie jezioro o świcie"\n     width="800" height="400">` },
    },
    {
      title: 'Obraz jako link',
      body: `Obrazek wstawiony do [[<a>]] staje się linkiem. W takim wypadku tekst [[alt]] opisuje **cel linku**, a nie wygląd obrazka – to on zostanie przeczytany przez czytnik ekranu.`,
      example: { lang: 'html', code: `<a href="index.html">\n  <img src="logo.svg" alt="Kwiatex – strona główna" width="120" height="40">\n</a>` },
    },
    {
      title: 'Obrazy responsywne: srcset i sizes',
      body: `Telefon nie potrzebuje zdjęcia o szerokości 2000 px. Atrybut [[srcset]] podaje **kilka wersji** obrazu, a przeglądarka sama pobiera najlepszą:

- [[srcset="foto-400.jpg 400w, foto-800.jpg 800w"]] – plik i jego **szerokość** z literą [[w]]
- [[sizes="(max-width: 600px) 100vw, 50vw"]] – jak szeroki będzie obraz na stronie: na wąskim ekranie cała szerokość okna, na szerszym połowa
- [[src]] zostaje jako wersja zapasowa dla starych przeglądarek

Prostsza wersja dla ekranów o dużej gęstości pikseli: [[srcset="logo.png 1x, logo@2x.png 2x"]].`,
      example: {
        lang: 'html',
        code: `<img src="${IMG}/800/500"
     srcset="${IMG}/400/250 400w,
             ${IMG}/800/500 800w,
             ${IMG}/1600/1000 1600w"
     sizes="(max-width: 600px) 100vw, 800px"
     alt="Górskie jezioro o świcie" width="800" height="500">`,
      },
    },
    {
      title: 'Element <picture>',
      body: `[[<picture>]] daje pełną kontrolę nad wyborem obrazu. W środku umieszczasz kilka [[<source>]], a na końcu **obowiązkowo** [[<img>]]:

- [[type="image/avif"]] / [[type="image/webp"]] – nowoczesny format; przeglądarka, która go nie zna, przejdzie dalej
- [[media="(max-width: 600px)"]] – inny kadr na telefon (tzw. *art direction*), np. zbliżenie zamiast panoramy
- przeglądarka bierze **pierwsze pasujące** źródło, a [[<img>]] jest wersją zapasową i niesie [[alt]]`,
      example: {
        lang: 'html',
        code: `<picture>
  <source media="(max-width: 600px)" srcset="${IMG}/600/600">
  <source type="image/webp" srcset="${IMG}/1200/500.webp">
  <img src="${IMG}/1200/500" alt="Górskie jezioro o świcie"
       width="1200" height="500">
</picture>`,
      },
    },
    {
      title: 'Leniwe ładowanie',
      body: `Atrybut [[loading="lazy"]] sprawia, że obraz pobiera się dopiero, gdy użytkownik **przewinie stronę w jego pobliże**. Strona ładuje się szybciej i zużywa mniej transferu.

- używaj go dla obrazów **niżej na stronie** (galerie, artykuły)
- **nie** dodawaj go do dużego obrazu na samej górze – ten ma się pokazać od razu
- [[decoding="async"]] pozwala przeglądarce dekodować obraz bez blokowania reszty strony`,
      example: { lang: 'html', code: `<img src="galeria-1.jpg" alt="Molo w Sopocie zimą"\n     width="600" height="400" loading="lazy">` },
    },
    {
      title: 'SVG w kodzie HTML',
      body: `**SVG** to grafika zapisana tekstem – kształty opisane współrzędnymi. Możesz ją wkleić **bezpośrednio** do HTML:

- [[viewBox="0 0 100 100"]] – układ współrzędnych rysunku (tu 100 × 100 jednostek); rysunek skaluje się do rozmiaru [[width]]/[[height]]
- [[<rect>]] – prostokąt ([[x]], [[y]], [[width]], [[height]], [[rx]] – zaokrąglenie)
- [[<circle>]] – koło ([[cx]], [[cy]] – środek, [[r]] – promień)
- [[<line>]], [[<polygon>]], [[<path>]] – linie i dowolne kształty
- [[fill]] – kolor wypełnienia, [[stroke]] – kolor obrysu

Ikonę, która jest tylko ozdobą, ukryj przed czytnikami ekranu atrybutem [[aria-hidden="true"]].`,
      example: {
        lang: 'html',
        code: `<svg width="120" height="120" viewBox="0 0 100 100">
  <rect x="5" y="5" width="90" height="90" rx="16" fill="#e0e7ff" />
  <circle cx="50" cy="50" r="30" fill="#6366f1" />
</svg>`,
      },
    },
    {
      title: 'Canvas – rysowanie JavaScriptem',
      body: `[[<canvas>]] to „płótno” – pusty prostokąt, na którym rysuje się **JavaScriptem** (wykresy, gry, efekty). W HTML ustalasz tylko jego rozmiar, a treść między znacznikami wyświetli się, gdy przeglądarka nie obsługuje canvas.

Różnica: **SVG** to obiekty, które istnieją w DOM i można je stylować CSS-em; **canvas** to piksele – po narysowaniu nie wiadomo już, co jest czym.`,
      example: {
        lang: 'html',
        code: `<canvas id="plotno" width="200" height="100">Wykres sprzedaży</canvas>
<script>
  const ctx = document.getElementById('plotno').getContext('2d');
  ctx.fillStyle = 'tomato';
  ctx.fillRect(20, 20, 160, 60);
</script>`,
      },
    },
    {
      title: 'Optymalizacja obrazów',
      body: `Obrazy to zwykle **największa część** strony. Kilka zasad:

- **zmniejsz** zdjęcie do rozmiaru, w jakim faktycznie się wyświetla (nie wgrywaj 6000 px z aparatu)
- **kompresuj** – np. darmowym narzędziem Squoosh; jakość 75–85% jest zwykle niewidocznie gorsza
- wybieraj **WebP/AVIF** dla zdjęć i **SVG** dla ikon
- podawaj [[width]] i [[height]], a dla obrazów niżej na stronie [[loading="lazy"]]`,
    },
  ],

  cheatsheet: [
    { title: 'Obraz z wymiarami', lang: 'html', code: `<img src="foto.jpg" alt="Opis" width="800" height="500" loading="lazy">` },
    { title: 'srcset i sizes', lang: 'html', code: `<img src="foto-800.jpg"\n     srcset="foto-400.jpg 400w, foto-800.jpg 800w"\n     sizes="(max-width: 600px) 100vw, 800px" alt="Opis">` },
    { title: 'picture', lang: 'html', code: `<picture>\n  <source type="image/webp" srcset="foto.webp">\n  <img src="foto.jpg" alt="Opis">\n</picture>` },
    { title: 'SVG', lang: 'html', code: `<svg width="100" height="100" viewBox="0 0 100 100">\n  <circle cx="50" cy="50" r="40" fill="tomato" />\n</svg>` },
  ],

  exercises: [
    {
      id: 'h-grafika-e1',
      title: 'Wymiary i leniwe ładowanie',
      goal: 'Zarezerwuj miejsce na obrazy i opóźnij pobieranie tych niżej na stronie.',
      instructions: [
        'Obu obrazom dodaj atrybuty [[width="800"]] i [[height="400"]].',
        'Obrazowi w galerii (niżej na stronie) dodaj [[loading="lazy"]].',
        'Dużego obrazu na górze (klasa [[baner]]) **nie** ładuj leniwie.',
        'Popraw tekst [[alt]] drugiego obrazu – „zdjęcie” nic nie mówi.',
      ],
      focus: 'html',
      starter: {
        html: `<img class="baner" src="${IMG}/800/400" alt="Górskie jezioro o świcie">\n<h1>Wyprawa w Alpy</h1>\n<p>Relacja z tygodniowej wędrówki.</p>\n<h2>Galeria</h2>\n<img class="galeria" src="https://picsum.photos/id/1036/800/400" alt="zdjęcie">\n`,
        css: `img { max-width: 100%; height: auto; display: block; }\n`,
      },
      checks: [
        { label: 'Oba obrazy mają [[width]] i [[height]]', test: (c) => c.$$('img').length === 2 && c.$$('img').every((i) => i.getAttribute('width') && i.getAttribute('height')) },
        { label: 'Obraz w galerii ma [[loading="lazy"]]', test: (c) => attr(c, '.galeria', 'loading') === 'lazy' },
        { label: 'Baner ładuje się od razu', test: (c) => attr(c, '.baner', 'loading') !== 'lazy' },
        { label: 'Obraz w galerii ma opisowy [[alt]]', test: (c) => goodAlt(c.$('.galeria')) },
      ],
      hint: '[[<img class="galeria" src="..." alt="Ośnieżony szczyt nad doliną" width="800" height="400" loading="lazy">]].',
      solution: {
        html: `<img class="baner" src="${IMG}/800/400" alt="Górskie jezioro o świcie" width="800" height="400">\n<h1>Wyprawa w Alpy</h1>\n<p>Relacja z tygodniowej wędrówki.</p>\n<h2>Galeria</h2>\n<img class="galeria" src="https://picsum.photos/id/1036/800/400" alt="Ośnieżony szczyt nad zieloną doliną" width="800" height="400" loading="lazy">\n`,
        css: `img { max-width: 100%; height: auto; display: block; }\n`,
      },
    },
    {
      id: 'h-grafika-e2',
      title: 'Obraz responsywny – srcset',
      goal: 'Daj przeglądarce trzy wersje zdjęcia do wyboru.',
      instructions: [
        `Dodaj atrybut [[srcset]] z trzema wersjami: [[${IMG}/400/250 400w]], [[${IMG}/800/500 800w]] i [[${IMG}/1600/1000 1600w]] (oddziel je przecinkami).`,
        'Dodaj atrybut [[sizes]]: na ekranach do 600 px obraz zajmuje [[100vw]], na większych [[800px]].',
        'Zostaw [[src]] i [[alt]] jako wersję zapasową.',
      ],
      focus: 'html',
      starter: {
        html: `<h1>Jezioro Braies</h1>\n<img src="${IMG}/800/500"\n     alt="Górskie jezioro o świcie"\n     width="800" height="500">\n`,
        css: `img { max-width: 100%; height: auto; }\n`,
      },
      checks: [
        { label: '[[srcset]] zawiera wersje 400w, 800w i 1600w', test: (c) => ['400w', '800w', '1600w'].every((w) => attr(c, 'img', 'srcset').includes(w)) },
        { label: 'Wersje w [[srcset]] są oddzielone przecinkami', test: (c) => attr(c, 'img', 'srcset').split(',').length === 3 },
        { label: '[[sizes]] zawiera warunek [[(max-width: 600px)]]', test: (c) => /\(\s*max-width:\s*600px\s*\)\s*100vw/.test(attr(c, 'img', 'sizes')) },
        { label: 'Obraz nadal ma [[src]] i [[alt]]', test: (c) => !!attr(c, 'img', 'src') && goodAlt(c.$('img')) },
      ],
      hint: `[[srcset="${IMG}/400/250 400w, ${IMG}/800/500 800w, ${IMG}/1600/1000 1600w"]] oraz [[sizes="(max-width: 600px) 100vw, 800px"]].`,
      solution: {
        html: `<h1>Jezioro Braies</h1>\n<img src="${IMG}/800/500"\n     srcset="${IMG}/400/250 400w, ${IMG}/800/500 800w, ${IMG}/1600/1000 1600w"\n     sizes="(max-width: 600px) 100vw, 800px"\n     alt="Górskie jezioro o świcie"\n     width="800" height="500">\n`,
        css: `img { max-width: 100%; height: auto; }\n`,
      },
    },
    {
      id: 'h-grafika-e3',
      title: 'Element picture',
      goal: 'Podaj nowoczesny format i osobny kadr na telefon.',
      instructions: [
        'Otocz obraz elementem [[<picture>]].',
        `Jako pierwsze źródło dodaj [[<source>]] z [[media="(max-width: 600px)"]] i [[srcset="${IMG}/600/600"]] (kwadratowy kadr na telefon).`,
        `Jako drugie: [[<source type="image/webp" srcset="${IMG}/1200/500.webp">]].`,
        '[[<img>]] zostaw na końcu, wewnątrz [[<picture>]]. Zmień podgląd na telefon i zobacz inny kadr!',
      ],
      focus: 'html',
      starter: {
        html: `<h1>Dolomity</h1>\n<img src="${IMG}/1200/500" alt="Górskie jezioro o świcie" width="1200" height="500">\n`,
        css: `img { max-width: 100%; height: auto; display: block; }\n`,
      },
      checks: [
        { label: 'Jest [[<picture>]] z [[<img>]] w środku', test: (c) => !!c.$('picture > img') },
        { label: 'Jest [[<source>]] z [[media]] dla telefonu', test: (c) => /max-width/.test(attr(c, 'picture > source[media]', 'media')) && !!attr(c, 'picture > source[media]', 'srcset') },
        { label: 'Jest [[<source type="image/webp">]]', test: (c) => !!attr(c, 'picture > source[type="image/webp"]', 'srcset') },
        { label: '[[<img>]] jest ostatni, po wszystkich [[<source>]]', test: (c) => c.$('picture')?.lastElementChild?.tagName === 'IMG' && c.$$('picture > source').every((s) => before(s, c.$('picture > img'))) },
        { label: '[[<img>]] ma opisowy [[alt]]', test: (c) => goodAlt(c.$('picture > img')) },
      ],
      hint: `[[<picture>]], w nim dwa [[<source>]] i na końcu Twój [[<img>]], potem [[</picture>]].`,
      solution: {
        html: `<h1>Dolomity</h1>\n<picture>\n  <source media="(max-width: 600px)" srcset="${IMG}/600/600">\n  <source type="image/webp" srcset="${IMG}/1200/500.webp">\n  <img src="${IMG}/1200/500" alt="Górskie jezioro o świcie" width="1200" height="500">\n</picture>\n`,
        css: `img { max-width: 100%; height: auto; display: block; }\n`,
      },
    },
    {
      id: 'h-grafika-e4',
      title: 'Ikona w SVG',
      goal: 'Narysuj prostą ikonę bezpośrednio w kodzie.',
      instructions: [
        'W [[<div class="ikona">]] wstaw [[<svg>]] o szerokości i wysokości [[100]] oraz [[viewBox="0 0 100 100"]].',
        'Narysuj tło: [[<rect>]] na cały obszar, z zaokrągleniem [[rx]] i dowolnym kolorem [[fill]].',
        'Na środku narysuj koło [[<circle>]] ([[cx="50" cy="50"]], promień [[r]] od 10 do 45).',
      ],
      focus: 'html',
      starter: { html: `<h1>Moja ikona</h1>\n<div class="ikona">\n  <!-- Tutaj wstaw SVG -->\n</div>\n`, css: '' },
      checks: [
        { label: 'Jest [[<svg>]] z atrybutem [[viewBox]]', test: (c) => !!attr(c, '.ikona svg', 'viewBox') },
        { label: 'SVG ma co najmniej 50 px szerokości', test: (c) => (c.$('.ikona svg')?.getBoundingClientRect().width || 0) >= 50 },
        { label: 'Jest [[<rect>]] z [[fill]]', test: (c) => !!c.$('.ikona svg rect[fill]') },
        { label: 'Jest [[<circle>]] na środku, z promieniem 10–45', test: (c) => { const k = c.$('.ikona svg circle'); const r = parseFloat(k?.getAttribute('r')); return !!k && k.getAttribute('cx') === '50' && k.getAttribute('cy') === '50' && r >= 10 && r <= 45; } },
      ],
      hint: '[[<svg width="100" height="100" viewBox="0 0 100 100">]], w środku [[<rect width="100" height="100" rx="20" fill="#e0e7ff" />]] i [[<circle cx="50" cy="50" r="30" fill="#6366f1" />]].',
      solution: {
        html: `<h1>Moja ikona</h1>\n<div class="ikona">\n  <svg width="100" height="100" viewBox="0 0 100 100">\n    <rect width="100" height="100" rx="20" fill="#e0e7ff" />\n    <circle cx="50" cy="50" r="30" fill="#6366f1" />\n  </svg>\n</div>\n`,
        css: '',
      },
    },
  ],
};

const levels = (c) => c.$$('h1, h2, h3, h4, h5, h6').map((h) => Number(h.tagName[1]));

export const dostepnosc = {
  id: 'h-dostepnosc',
  track: 'html',
  title: 'Dostępność, SEO i walidacja',
  subtitle: 'Strona dla każdego użytkownika i dla wyszukiwarek: semantyka, ARIA, meta tagi i sprawdzanie kodu',
  icon: 'Accessibility',
  color: 'blue',
  duration: '45 min',
  goals: ['Wiesz, czym jest dostępność i kogo dotyczy', 'Stosujesz semantyczne znaczniki zamiast div', 'Używasz ARIA tylko tam, gdzie trzeba', 'Przygotowujesz stronę pod wyszukiwarki i ją walidujesz'],

  theory: [
    {
      title: 'Czym jest dostępność?',
      body: `**Dostępność** (ang. *accessibility*, w skrócie **a11y**) oznacza, że ze strony mogą korzystać **wszyscy**, także:

- osoby **niewidome**, które słuchają strony za pomocą **czytnika ekranu**
- osoby **słabowidzące** – powiększają tekst, potrzebują dobrego kontrastu
- osoby, które **nie używają myszy** – poruszają się klawiszem Tab
- osoby **niesłyszące** – potrzebują napisów do filmów
- każdy z nas na telefonie w słońcu albo z ręką w gipsie

Zasady opisuje standard **WCAG**. Od 2025 roku w całej Unii Europejskiej obowiązuje **Europejski Akt o Dostępności**, który wymaga dostępności m.in. od sklepów internetowych i banków.`,
    },
    {
      title: 'Semantyczny HTML – fundament dostępności',
      body: `Najwięcej dla dostępności robisz, **wybierając właściwy znacznik**. Czytnik ekranu wie, czym jest [[<button>]], [[<nav>]] czy [[<h2>]], ale [[<div>]] to dla niego zwykły tekst.

- **przycisk** to [[<button>]], nie [[<div onclick>]] – działa z klawiatury (Enter, Spacja) i jest ogłaszany jako przycisk
- **nagłówki** tworzą spis treści: jeden [[<h1>]], potem [[<h2>]], w nich [[<h3>]] – **bez przeskakiwania poziomów**. Nie wybieraj nagłówka ze względu na wielkość tekstu, od tego jest CSS
- **regiony strony** ([[<header>]], [[<nav>]], [[<main>]], [[<footer>]]) pozwalają przeskakiwać między częściami strony
- **listy**, **tabele** i **etykiety** pól ([[<label>]]) mówią, jak treść jest zorganizowana`,
      example: { lang: 'html', code: `<!-- Źle -->\n<div class="btn" onclick="zapisz()">Zapisz</div>\n\n<!-- Dobrze -->\n<button type="button" onclick="zapisz()">Zapisz</button>` },
    },
    {
      title: 'Lista kontrolna dostępności',
      body: `- [[lang="pl"]] w [[<html>]] – czytnik użyje polskiej wymowy
- każdy obraz ma [[alt]]; obraz czysto ozdobny ma **pusty** [[alt=""]] (czytnik go pominie)
- każde pole formularza ma [[<label>]]
- linki mówią, dokąd prowadzą: „Zobacz cennik”, a nie „kliknij tutaj”
- tekst ma wystarczający **kontrast** z tłem
- widać, który element ma **fokus** (nie usuwaj [[outline]] bez zamiennika)
- informacja nie jest przekazywana **tylko kolorem** („pola na czerwono są błędne”)
- filmy mają napisy, a nic nie miga szybciej niż 3 razy na sekundę`,
    },
    {
      title: 'ARIA – gdy HTML nie wystarcza',
      body: `**ARIA** to atrybuty, które dodają informacje dla czytników ekranu. **Pierwsza zasada ARIA**: jeśli istnieje znacznik HTML, który robi to, czego potrzebujesz – użyj go zamiast ARIA.

Najprzydatniejsze atrybuty:

- [[aria-label="Zamknij"]] – nazwa elementu bez widocznego tekstu (np. przycisk z samą ikoną ✕)
- [[aria-hidden="true"]] – ukrywa ozdobny element przed czytnikiem
- [[aria-current="page"]] – oznacza w menu link do bieżącej strony
- [[aria-expanded="true"]] / [["false"]] – czy rozwijane menu jest otwarte
- [[aria-label]] na [[<nav>]] – rozróżnia kilka menu na stronie, np. „Główne menu” i „Stopka”`,
      example: {
        lang: 'html',
        code: `<button type="button" aria-label="Zamknij okno">✕</button>

<nav aria-label="Główne menu">
  <a href="index.html" aria-current="page">Start</a>
  <a href="oferta.html">Oferta</a>
</nav>`,
      },
    },
    {
      title: 'Link „Przejdź do treści”',
      body: `Użytkownik klawiatury na każdej podstronie musiałby przechodzić Tabem przez całe menu. Rozwiązaniem jest **skip link** – pierwszy element strony, który prowadzi prosto do [[<main>]].

Link jest ukryty poza ekranem i **pojawia się dopiero po fokusie** (pierwsze naciśnięcie Tab).`,
      example: {
        lang: 'html',
        code: `<a href="#tresc" class="skip">Przejdź do treści</a>
<header>...</header>
<main id="tresc">...</main>

<style>
  .skip { position: absolute; left: -9999px; }
  .skip:focus { left: 1rem; top: 1rem; }
</style>`,
      },
    },
    {
      title: 'SEO – podstawy w HTML',
      body: `**SEO** (optymalizacja pod wyszukiwarki) w dużej mierze pokrywa się z dostępnością – robot Google też „czyta” stronę bez oczu.

- [[<title>]] – unikalny dla każdej podstrony, ok. **50–60 znaków**; to niebieski link w wynikach wyszukiwania
- [[<meta name="description">]] – opis pod linkiem, ok. **120–160 znaków**
- jeden [[<h1>]] opisujący temat strony i logiczna hierarchia nagłówków
- **semantyczne znaczniki**, opisowe [[alt]] i teksty linków
- czytelne adresy: [[/oferta/strony-www]], nie [[/p?id=17]]
- [[<link rel="canonical" href="...">]] – wskazuje główny adres strony, gdy ta sama treść jest pod kilkoma adresami
- strona **szybka** i **responsywna** – Google ocenia przede wszystkim wersję mobilną`,
      example: {
        lang: 'html',
        code: `<head>
  <title>Strony internetowe dla firm – Kraków | WebStudio</title>
  <meta name="description" content="Projektujemy szybkie i responsywne strony dla małych firm. Bezpłatna wycena w 24 godziny.">
  <link rel="canonical" href="https://webstudio.pl/strony-www">
</head>`,
      },
    },
    {
      title: 'Walidacja i testowanie',
      body: `- **Walidator W3C** ([[validator.w3.org]]) – sprawdza poprawność kodu HTML: niezamknięte znaczniki, złe zagnieżdżenia, brakujące atrybuty
- **Lighthouse** w DevTools – raport z ocenami: wydajność, dostępność, dobre praktyki, SEO
- rozszerzenia **WAVE** i **axe DevTools** – szczegółowe raporty dostępności
- **test klawiaturą** – odłóż mysz i przejdź stronę Tabem; czy wszystko da się kliknąć i czy widzisz, gdzie jesteś?
- **czytnik ekranu** – NVDA (Windows, darmowy) lub VoiceOver (Mac, iPhone)

Automatyczne narzędzia wykrywają tylko część problemów – zawsze sprawdź stronę także samodzielnie.`,
    },
  ],

  cheatsheet: [
    { title: 'Przycisk z ikoną', lang: 'html', code: `<button type="button" aria-label="Zamknij">✕</button>` },
    { title: 'Obraz ozdobny', lang: 'html', code: `<img src="ornament.svg" alt="">` },
    { title: 'Skip link', lang: 'html', code: `<a href="#tresc" class="skip">Przejdź do treści</a>\n<main id="tresc">...</main>` },
    { title: 'SEO w head', lang: 'html', code: `<title>Tytuł strony | Firma</title>\n<meta name="description" content="Opis 120–160 znaków">\n<link rel="canonical" href="https://...">` },
  ],

  exercises: [
    {
      id: 'h-dostepnosc-e1',
      title: 'Przyciski i obrazy',
      goal: 'Popraw elementy, których nie obsłuży czytnik ekranu ani klawiatura.',
      instructions: [
        '[[<div class="btn">Zapisz</div>]] zamień na prawdziwy [[<button>]].',
        'Przycisk [[.zamknij]] zawiera tylko znak ✕ – dodaj mu [[aria-label]] z opisem, np. „Zamknij okno”.',
        'Logo potrzebuje opisowego [[alt]] (np. nazwa firmy).',
        'Ozdobnik [[.ozdobnik]] nic nie wnosi – nadaj mu pusty [[alt=""]].',
      ],
      focus: 'html',
      starter: {
        html: `<img class="logo" src="https://picsum.photos/id/20/120/40" width="120" height="40">\n<h1>Ustawienia konta</h1>\n<img class="ozdobnik" src="https://picsum.photos/id/30/300/20" width="300" height="20">\n<div class="btn">Zapisz</div>\n<button type="button" class="zamknij">✕</button>\n`,
        css: `.btn, button { padding: 8px 16px; cursor: pointer; }\n`,
      },
      checks: [
        { label: 'Nie ma już [[div.btn]]', test: (c) => !c.$('div.btn') },
        { label: 'Jest [[<button>]] z tekstem „Zapisz”', test: (c) => c.$$('button').some((b) => /zapisz/i.test(b.textContent)) },
        { label: '[[.zamknij]] ma [[aria-label]] (min. 3 znaki)', test: (c) => attr(c, 'button.zamknij', 'aria-label').length >= 3 },
        { label: 'Logo ma opisowy [[alt]]', test: (c) => goodAlt(c.$('.logo')) },
        { label: 'Ozdobnik ma pusty [[alt=""]]', test: (c) => c.$('.ozdobnik')?.getAttribute('alt') === '' },
      ],
      hint: '[[<button type="button">Zapisz</button>]], [[<button type="button" class="zamknij" aria-label="Zamknij okno">✕</button>]], [[<img class="ozdobnik" ... alt="">]].',
      solution: {
        html: `<img class="logo" src="https://picsum.photos/id/20/120/40" alt="Logo firmy Notesik" width="120" height="40">\n<h1>Ustawienia konta</h1>\n<img class="ozdobnik" src="https://picsum.photos/id/30/300/20" alt="" width="300" height="20">\n<button type="button" class="btn">Zapisz</button>\n<button type="button" class="zamknij" aria-label="Zamknij okno">✕</button>\n`,
        css: `.btn, button { padding: 8px 16px; cursor: pointer; }\n`,
      },
    },
    {
      id: 'h-dostepnosc-e2',
      title: 'Nagłówki i regiony strony',
      goal: 'Uporządkuj spis treści strony i jej główne regiony.',
      instructions: [
        'Na stronie ma być **dokładnie jeden** [[<h1>]].',
        'Popraw poziomy nagłówków, aby nie przeskakiwały (po [[h1]] jest [[h2]], po [[h2]] może być [[h3]]…).',
        'Linki menu umieść w [[<nav>]] z atrybutem [[aria-label="Główne menu"]].',
        'Treść artykułu (od pierwszego [[h2]]) umieść w [[<main>]].',
      ],
      focus: 'html',
      starter: {
        html: `<h1>Ogród na balkonie</h1>\n<a href="#">Start</a> <a href="#">Porady</a> <a href="#">Kontakt</a>\n<h1>Jakie rośliny wybrać?</h1>\n<p>Na słoneczny balkon najlepsze są zioła.</p>\n<h4>Bazylia</h4>\n<p>Lubi ciepło i regularne podlewanie.</p>\n<h4>Rozmaryn</h4>\n<p>Znosi suszę i pełne słońce.</p>\n<h3>Podlewanie</h3>\n<p>Podlewaj rano lub wieczorem.</p>\n`,
        css: '',
      },
      checks: [
        { label: 'Jest dokładnie jeden [[<h1>]] i jest pierwszym nagłówkiem', test: (c) => c.$$('h1').length === 1 && levels(c)[0] === 1 },
        { label: 'Poziomy nagłówków nie przeskakują', test: (c) => levels(c).every((l, i, a) => i === 0 || l <= a[i - 1] + 1) },
        { label: 'Menu jest w [[<nav aria-label="...">]]', test: (c) => c.$$('nav a').length === 3 && attr(c, 'nav', 'aria-label').length >= 3 },
        { label: 'Treść artykułu jest w [[<main>]]', test: (c) => c.$$('main p').length >= 4 && !!c.$('main h2') },
      ],
      hint: 'Drugi [[h1]] zamień na [[h2]], a nagłówki „Bazylia” i „Rozmaryn” na [[h3]]. „Podlewanie” to kolejny dział – [[h2]].',
      solution: {
        html: `<h1>Ogród na balkonie</h1>\n<nav aria-label="Główne menu">\n  <a href="#">Start</a> <a href="#">Porady</a> <a href="#">Kontakt</a>\n</nav>\n<main>\n  <h2>Jakie rośliny wybrać?</h2>\n  <p>Na słoneczny balkon najlepsze są zioła.</p>\n  <h3>Bazylia</h3>\n  <p>Lubi ciepło i regularne podlewanie.</p>\n  <h3>Rozmaryn</h3>\n  <p>Znosi suszę i pełne słońce.</p>\n  <h2>Podlewanie</h2>\n  <p>Podlewaj rano lub wieczorem.</p>\n</main>\n`,
        css: '',
      },
    },
    {
      id: 'h-dostepnosc-e3',
      title: 'Przejdź do treści',
      goal: 'Dodaj skip link i oznacz język obcojęzycznego cytatu.',
      instructions: [
        'Jako **pierwszy** element strony dodaj link [[<a href="#tresc" class="skip">Przejdź do treści</a>]].',
        'Elementowi [[<main>]] nadaj [[id="tresc"]].',
        'W CSS ukryj [[.skip]] poza ekranem ([[position: absolute; left: -9999px;]]), a w regule [[.skip:focus]] pokaż go (np. [[left: 1rem;]]).',
        'Cytat po angielsku oznacz atrybutem [[lang="en"]].',
      ],
      focus: 'html',
      starter: {
        html: `<header>\n  <nav aria-label="Główne menu">\n    <a href="#">Start</a> <a href="#">Blog</a> <a href="#">O mnie</a>\n  </nav>\n</header>\n<main>\n  <h1>Motywacja do nauki</h1>\n  <blockquote>Stay hungry, stay foolish.</blockquote>\n</main>\n`,
        css: `nav a { margin-right: 12px; }\n`,
      },
      checks: [
        { label: 'Pierwszym elementem strony jest link do [[#tresc]]', test: (c) => { const f = c.doc.body.firstElementChild; return f?.tagName === 'A' && f.getAttribute('href') === '#tresc'; } },
        { label: '[[<main>]] ma [[id="tresc"]]', test: (c) => c.$('#tresc')?.tagName === 'MAIN' },
        { label: '[[.skip]] jest ukryty poza ekranem', test: (c) => c.style('.skip', 'position') === 'absolute' && c.$('.skip').getBoundingClientRect().right < 0 },
        { label: 'Jest reguła [[.skip:focus]]', test: (c) => c.rulesMatching(/\.skip:focus/).length > 0 },
        { label: 'Cytat ma [[lang="en"]]', test: (c) => attr(c, 'blockquote', 'lang') === 'en' },
      ],
      hint: 'CSS: [[.skip { position: absolute; left: -9999px; }]] i [[.skip:focus { left: 1rem; top: 1rem; }]]. Cytat: [[<blockquote lang="en">]].',
      solution: {
        html: `<a href="#tresc" class="skip">Przejdź do treści</a>\n<header>\n  <nav aria-label="Główne menu">\n    <a href="#">Start</a> <a href="#">Blog</a> <a href="#">O mnie</a>\n  </nav>\n</header>\n<main id="tresc">\n  <h1>Motywacja do nauki</h1>\n  <blockquote lang="en">Stay hungry, stay foolish.</blockquote>\n</main>\n`,
        css: `nav a { margin-right: 12px; }\n\n.skip {\n  position: absolute;\n  left: -9999px;\n  background: #1e293b;\n  color: white;\n  padding: 8px 12px;\n}\n\n.skip:focus {\n  left: 1rem;\n  top: 1rem;\n}\n`,
      },
    },
    {
      id: 'h-dostepnosc-e4',
      title: 'SEO w sekcji head',
      goal: 'Przygotuj stronę tak, by dobrze wyglądała w wynikach wyszukiwania.',
      instructions: [
        'Ustaw w [[<html>]] atrybut [[lang="pl"]].',
        'Wpisz [[<title>]] o długości 10–60 znaków, opisujący stronę.',
        'Dodaj [[<meta name="description" content="...">]] z opisem o długości 50–160 znaków.',
        'Dodaj [[<link rel="canonical">]] z adresem zaczynającym się od [[https://]].',
      ],
      focus: 'html',
      starter: {
        html: `<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title></title>\n</head>\n<body>\n  <h1>Piekarnia Złoty Kłos</h1>\n  <p>Chleb na zakwasie wypiekany codziennie od 5:00.</p>\n</body>\n</html>\n`,
        css: '',
      },
      checks: [
        { label: '[[<html lang="pl">]]', test: (c) => c.doc.documentElement.getAttribute('lang') === 'pl' },
        { label: 'Tytuł ma 10–60 znaków', test: (c) => c.doc.title.trim().length >= 10 && c.doc.title.trim().length <= 60 },
        { label: 'Opis [[description]] ma 50–160 znaków', test: (c) => { const n = (c.$('meta[name="description"]')?.getAttribute('content') || '').trim().length; return n >= 50 && n <= 160; } },
        { label: 'Jest [[<link rel="canonical">]] z adresem https', test: (c) => /^https:\/\//.test(attr(c, 'link[rel="canonical"]', 'href')) },
      ],
      hint: '[[<title>Piekarnia Złoty Kłos – chleb na zakwasie</title>]], [[<meta name="description" content="...">]], [[<link rel="canonical" href="https://zlotyklos.pl/">]].',
      solution: {
        html: `<!DOCTYPE html>\n<html lang="pl">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Piekarnia Złoty Kłos – chleb na zakwasie</title>\n  <meta name="description" content="Tradycyjna piekarnia rzemieślnicza. Chleb na zakwasie i drożdżówki wypiekane codziennie od 5:00.">\n  <link rel="canonical" href="https://zlotyklos.pl/">\n</head>\n<body>\n  <h1>Piekarnia Złoty Kłos</h1>\n  <p>Chleb na zakwasie wypiekany codziennie od 5:00.</p>\n</body>\n</html>\n`,
        css: '',
      },
    },
  ],
};

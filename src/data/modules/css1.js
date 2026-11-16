// Ścieżka CSS, część 1: wprowadzenie, selektory, kolory i jednostki, tekst i typografia
import { sel } from './helpers';

export const wprowadzenie = {
  id: 'c-wprowadzenie',
  track: 'css',
  title: 'Wprowadzenie do CSS',
  subtitle: 'Czym są style, jak je dołączyć, składnia reguły, kaskada i dziedziczenie',
  icon: 'Paintbrush',
  color: 'sky',
  duration: '35 min',
  goals: ['Rozumiesz rolę CSS', 'Znasz 3 sposoby dołączania stylów', 'Piszesz poprawne reguły', 'Rozumiesz kaskadę i dziedziczenie'],

  theory: [
    {
      title: 'Czym jest CSS?',
      body: `**CSS** (Cascading Style Sheets – kaskadowe arkusze stylów) to język opisujący **wygląd** elementów HTML: kolory, czcionki, odstępy, rozmiary, układ, a nawet animacje.

Rozdzielenie treści (HTML) od wyglądu (CSS) to jedna z najważniejszych zasad tworzenia stron:

- jeden plik CSS może stylować **setki podstron** – zmieniasz kolor w jednym miejscu, a zmienia się wszędzie
- kod HTML jest krótszy i czytelniejszy
- ta sama treść może wyglądać inaczej na telefonie, komputerze i w druku`,
    },
    {
      title: 'Trzy sposoby dołączania CSS',
      body: `- **Zewnętrzny plik** (zalecany): w [[<head>]] dodajesz [[<link rel="stylesheet" href="style.css">]]. Style są w osobnym pliku i można je współdzielić między podstronami
- **Wewnętrzny arkusz**: znacznik [[<style>]] w [[<head>]] – style tylko dla tej jednej strony
- **Style liniowe**: atrybut [[style="color: red"]] bezpośrednio na elemencie – działa tylko na ten element, miesza wygląd z treścią i ma najwyższy priorytet, przez co trudno go potem nadpisać. **Unikaj**

W Live Studio zakładka **style.css** działa jak zewnętrzny plik – jest automatycznie podłączona do Twojego HTML.`,
      example: {
        lang: 'html',
        code: `<!-- 1. Zewnętrzny plik -->
<link rel="stylesheet" href="style.css">

<!-- 2. Wewnętrzny arkusz -->
<style>
  h1 { color: navy; }
</style>

<!-- 3. Styl liniowy (unikaj) -->
<p style="color: red;">Tekst</p>`,
      },
    },
    {
      title: 'Budowa reguły CSS',
      body: `Arkusz CSS składa się z **reguł**. Każda reguła ma:

- **selektor** – wskazuje, które elementy stylujemy
- **blok deklaracji** w nawiasach klamrowych [[{ }]]
- **deklaracje** – pary [[właściwość: wartość;]]

Każdą deklarację kończ **średnikiem**. Brak średnika lub literówka w nazwie właściwości sprawi, że przeglądarka **po cichu zignoruje** deklarację – nie zobaczysz błędu, tylko brak efektu. Dlatego warto sprawdzać style w narzędziach deweloperskich ([[F12]] → zakładka Elements/Elementy), które przekreślają niepoprawne deklaracje.`,
      example: {
        lang: 'css',
        code: `/* selektor { właściwość: wartość; } */
h1 {
  color: navy;
  font-size: 32px;
  text-align: center;
}`,
      },
    },
    {
      title: 'Kaskada: która reguła wygrywa?',
      body: `Słowo „kaskadowe” oznacza, że do jednego elementu może pasować **wiele reguł** naraz. Gdy ustawiają tę samą właściwość, o zwycięstwie decyduje kolejno:

- **ważność** – deklaracja z [[!important]] wygrywa ze wszystkim (używaj w ostateczności!)
- **specyficzność** selektora – bardziej szczegółowy wygrywa: styl liniowy > [[#id]] > [[.klasa]] > znacznik (więcej w module „Selektory”)
- **kolejność** – przy równej specyficzności wygrywa reguła zapisana **później**`,
      example: {
        lang: 'css',
        code: `p { color: blue; }
p { color: green; }   /* wygrywa – jest później */

.wazne { color: red; } /* wygrywa z p – klasa jest bardziej szczegółowa */`,
      },
    },
    {
      title: 'Dziedziczenie',
      body: `Niektóre właściwości są **dziedziczone** – rodzic przekazuje je dzieciom. Jeśli ustawisz [[color]] i [[font-family]] dla [[body]], wszystkie akapity, nagłówki i listy na stronie przejmą je automatycznie.

- Dziedziczą się głównie właściwości **tekstu**: [[color]], [[font-family]], [[font-size]], [[line-height]], [[text-align]]
- **Nie** dziedziczą się właściwości „pudełka”: [[border]], [[margin]], [[padding]], [[background]], [[width]]

Dzięki dziedziczeniu style ogólne ustawiasz raz – na [[body]] – i nadpisujesz tylko tam, gdzie trzeba. Wartość [[inherit]] wymusza dziedziczenie dowolnej właściwości.`,
    },
  ],

  cheatsheet: [
    { title: 'Reguła CSS', lang: 'css', code: `selektor {\n  wlasciwosc: wartosc;\n}` },
    { title: 'Podpięcie pliku', lang: 'html', code: `<link rel="stylesheet" href="style.css">` },
    { title: 'Style bazowe strony', lang: 'css', code: `body {\n  font-family: Arial, sans-serif;\n  color: #1f2937;\n  line-height: 1.6;\n}` },
    { title: 'Komentarz', lang: 'css', code: `/* To jest komentarz w CSS */` },
  ],

  exercises: [
    {
      id: 'c-wprowadzenie-e1',
      title: 'Pierwsza reguła CSS',
      goal: 'Pokoloruj nagłówek i akapity.',
      instructions: [
        'Przejdź do zakładki **style.css**.',
        'Napisz regułę dla [[h1]], która zmieni jego kolor ([[color]]) na dowolny inny niż czarny.',
        'Napisz regułę dla [[p]], która zmieni kolor wszystkich akapitów.',
      ],
      focus: 'css',
      starter: { html: `<h1>Witaj w świecie CSS</h1>\n<p>CSS pozwala zmienić wygląd każdego elementu.</p>\n<p>Ten akapit też zmieni kolor!</p>\n`, css: `/* Napisz regułę dla h1 */\n\n\n/* Napisz regułę dla p */\n` },
      checks: [
        { label: 'Istnieje reguła dla [[h1]] z [[color]]', test: (c) => c.hasDecl(sel('h1'), 'color') },
        { label: 'Kolor [[h1]] nie jest czarny', test: (c) => !c.isBlack(c.style('h1', 'color')) },
        { label: 'Istnieje reguła dla [[p]] z [[color]]', test: (c) => c.hasDecl(sel('p'), 'color') },
        { label: 'Wszystkie akapity zmieniły kolor', test: (c) => c.$$('p').every((p) => !c.isBlack(c.style(p, 'color'))) },
      ],
      hint: '[[h1 { color: tomato; }]] i [[p { color: #555; }]]. Nie zapomnij o dwukropku i średniku!',
      solution: { html: `<h1>Witaj w świecie CSS</h1>\n<p>CSS pozwala zmienić wygląd każdego elementu.</p>\n<p>Ten akapit też zmieni kolor!</p>\n`, css: `h1 {\n  color: tomato;\n}\n\np {\n  color: #4b5563;\n}\n` },
    },
    {
      id: 'c-wprowadzenie-e2',
      title: 'Z atrybutu style do arkusza',
      goal: 'Przenieś style liniowe do pliku CSS.',
      instructions: [
        'W HTML elementy mają style wpisane w atrybut [[style]]. To zła praktyka.',
        'Usuń **wszystkie** atrybuty [[style]] z HTML.',
        'Odtwórz ten sam wygląd w **style.css**: nagłówek w kolorze [[purple]], wyśrodkowany; akapity w kolorze [[gray]].',
      ],
      focus: 'html',
      starter: {
        html: `<h1 style="color: purple; text-align: center;">Klub Książki</h1>\n<p style="color: gray;">Spotykamy się w każdy piątek.</p>\n<p style="color: gray;">Zapraszamy do biblioteki szkolnej.</p>\n`,
        css: `/* Przenieś tutaj style z HTML */\n`,
      },
      checks: [
        { label: 'W HTML nie ma atrybutów [[style]]', test: (c) => !c.$('[style]') },
        { label: 'Nagłówek jest fioletowy i wyśrodkowany', test: (c) => c.style('h1', 'color') === 'rgb(128, 0, 128)' && c.style('h1', 'textAlign') === 'center' },
        { label: 'Akapity są szare', test: (c) => c.$$('p').every((p) => c.style(p, 'color') === 'rgb(128, 128, 128)') },
      ],
      hint: 'W CSS: [[h1 { color: purple; text-align: center; }]] i [[p { color: gray; }]]. W HTML zostaw same znaczniki, np. [[<h1>Klub Książki</h1>]].',
      solution: {
        html: `<h1>Klub Książki</h1>\n<p>Spotykamy się w każdy piątek.</p>\n<p>Zapraszamy do biblioteki szkolnej.</p>\n`,
        css: `h1 {\n  color: purple;\n  text-align: center;\n}\n\np {\n  color: gray;\n}\n`,
      },
    },
    {
      id: 'c-wprowadzenie-e3',
      title: 'Dziedziczenie',
      goal: 'Ostyluj całą stronę jedną regułą.',
      instructions: [
        'Napisz **tylko jedną** regułę – dla [[body]].',
        'Ustaw w niej kolor tekstu ([[color]]) inny niż czarny oraz czcionkę ([[font-family]]).',
        'Zauważ, że nagłówek, akapit i lista przejęły styl – to dziedziczenie!',
      ],
      focus: 'css',
      starter: { html: `<h1>Wycieczka klasowa</h1>\n<p>Jedziemy do Krakowa! Zabierz ze sobą:</p>\n<ul>\n  <li>Legitymację</li>\n  <li>Drugie śniadanie</li>\n</ul>\n`, css: `body {\n\n}\n` },
      checks: [
        { label: '[[body]] ma ustawiony [[color]] (nie czarny)', test: (c) => c.hasDecl(sel('body'), 'color') && !c.isBlack(c.style('body', 'color')) },
        { label: '[[body]] ma ustawioną [[font-family]]', test: (c) => c.hasDecl(sel('body'), 'font-family') },
        { label: 'Akapit i lista odziedziczyły kolor', test: (c) => { const b = c.style('body', 'color'); return c.style('p', 'color') === b && c.style('li', 'color') === b; } },
        { label: 'Nie ma osobnych reguł dla [[p]] ani [[li]]', test: (c) => !c.rules().some((r) => /(^|[\s,])(p|li)($|[\s,:])/.test(r.selectorText)) },
      ],
      hint: '[[body { color: #1e3a8a; font-family: Verdana, sans-serif; }]]',
      solution: { html: `<h1>Wycieczka klasowa</h1>\n<p>Jedziemy do Krakowa! Zabierz ze sobą:</p>\n<ul>\n  <li>Legitymację</li>\n  <li>Drugie śniadanie</li>\n</ul>\n`, css: `body {\n  color: #1e3a8a;\n  font-family: Verdana, sans-serif;\n}\n` },
    },
  ],
};

export const selektory = {
  id: 'c-selektory',
  track: 'css',
  title: 'Selektory',
  subtitle: 'Znacznik, klasa, id, kombinatory, selektory atrybutów i specyficzność',
  icon: 'Crosshair',
  color: 'blue',
  duration: '45 min',
  goals: ['Używasz selektorów: znacznik, [[.klasa]], [[#id]]', 'Łączysz selektory kombinatorami', 'Stosujesz selektory atrybutów', 'Obliczasz specyficzność'],

  theory: [
    {
      title: 'Selektory podstawowe',
      body: `- **Uniwersalny** [[*]] – wszystkie elementy (np. reset marginesów)
- **Znacznika** [[p]] – wszystkie elementy danego typu
- **Klasy** [[.wazne]] – elementy z [[class="wazne"]]. Klasę może mieć **wiele** elementów, a element może mieć **kilka** klas: [[class="karta wazne"]]
- **Identyfikatora** [[#baner]] – jeden element z [[id="baner"]] (id jest unikalne na stronie)

W praktyce do stylowania używaj głównie **klas** – są elastyczne i łatwo je ponownie wykorzystać. Identyfikatory zostaw dla kotwic i JavaScriptu.`,
      example: { lang: 'css', code: `* { box-sizing: border-box; }\np { color: #333; }\n.wazne { font-weight: bold; }\n#baner { background-color: gold; }` },
    },
    {
      title: 'Łączenie i grupowanie',
      body: `- **Grupowanie** przecinkiem: [[h1, h2, h3]] – ta sama reguła dla kilku selektorów
- **Łączenie bez spacji**: [[p.wazne]] – akapit, który ma klasę [[wazne]]; [[.karta.promo]] – element z **obiema** klasami

Uwaga na spację! [[p.wazne]] (akapit z klasą) to coś zupełnie innego niż [[p .wazne]] (element z klasą **wewnątrz** akapitu).`,
    },
    {
      title: 'Kombinatory – relacje między elementami',
      body: `Kombinatory wybierają elementy na podstawie ich **położenia w drzewie DOM**:

- **Potomek** (spacja): [[nav a]] – każdy link na dowolnej głębokości wewnątrz [[nav]]
- **Dziecko** ([[>]]): [[ul > li]] – tylko **bezpośrednie** dzieci listy (nie elementy list zagnieżdżonych)
- **Sąsiad** ([[+]]): [[h2 + p]] – akapit stojący **zaraz po** nagłówku h2
- **Rodzeństwo** ([[~]]): [[h2 ~ p]] – wszystkie akapity **po** h2 o tym samym rodzicu`,
      example: { lang: 'css', code: `nav a { color: white; }\n.menu > li { border-bottom: 1px solid #ccc; }\nh2 + p { font-size: 1.2em; }` },
    },
    {
      title: 'Selektory atrybutów',
      body: `Wybierają elementy na podstawie atrybutów i ich wartości:

- [[[title]]] – element **ma** atrybut title
- [[[type="email"]]] – wartość dokładnie równa
- [[[href^="https"]]] – wartość **zaczyna się** od…
- [[[href$=".pdf"]]] – wartość **kończy się** na…
- [[[class*="btn"]]] – wartość **zawiera**…

Przydają się np. do oznaczenia linków zewnętrznych lub do stylowania pól formularza różnych typów.`,
      example: { lang: 'css', code: `a[href^="https"] { color: green; }\na[href$=".pdf"] { font-weight: bold; }\ninput[type="email"] { border-color: blue; }` },
    },
    {
      title: 'Specyficzność',
      body: `Gdy dwie reguły ustawiają tę samą właściwość, wygrywa ta o wyższej **specyficzności**. Liczymy ją jak trzycyfrowy wynik **(id, klasy, znaczniki)**:

- [[p]] → (0, 0, 1)
- [[.menu a]] → (0, 1, 1)
- [[#naglowek]] → (1, 0, 0)
- [[#naglowek .menu a]] → (1, 1, 1)

Do drugiej kolumny wliczają się też selektory atrybutów i pseudoklasy. Porównujemy od lewej – jedno id bije dowolną liczbę klas. Styl liniowy [[style="..."]] bije wszystko, a [[!important]] bije nawet styl liniowy.

Dobra praktyka: utrzymuj **niską** specyficzność (głównie pojedyncze klasy) – wtedy łatwo nadpisywać style i nie trzeba walczyć z [[!important]].`,
    },
  ],

  cheatsheet: [
    { title: 'Selektory podstawowe', lang: 'css', code: `* { }\np { }\n.klasa { }\n#id { }\np.klasa { }\nh1, h2 { }` },
    { title: 'Kombinatory', lang: 'css', code: `nav a { }      /* potomek */\nul > li { }    /* dziecko */\nh2 + p { }     /* sąsiad */\nh2 ~ p { }     /* rodzeństwo */` },
    { title: 'Atrybuty', lang: 'css', code: `[title] { }\n[type="email"] { }\n[href^="https"] { }\n[href$=".pdf"] { }` },
    { title: 'Klasy w HTML', lang: 'html', code: `<p class="karta wazne">...</p>\n<header id="baner">...</header>` },
  ],

  exercises: [
    {
      id: 'c-selektory-e1',
      title: 'Klasy i identyfikator',
      goal: 'Ostyluj wybrane elementy klasą i id.',
      instructions: [
        'W HTML dodaj **drugiemu** akapitowi klasę [[wazne]].',
        'W CSS reguła [[.wazne]]: kolor tła ([[background-color]]) i pogrubienie ([[font-weight: bold]]).',
        'Nagłówek [[<header>]] ma [[id="baner"]] – napisz regułę [[#baner]] z kolorem tła i białym tekstem ([[color: white]]).',
      ],
      focus: 'css',
      starter: {
        html: `<header id="baner">\n  <h1>Regulamin pracowni</h1>\n</header>\n<p>Do pracowni wchodzimy tylko z nauczycielem.</p>\n<p>Nie jemy i nie pijemy przy komputerach.</p>\n<p>Po lekcji wylogowujemy się z konta.</p>\n`,
        css: `/* .wazne */\n\n\n/* #baner */\n`,
      },
      checks: [
        { label: 'Drugi akapit ma klasę [[wazne]]', test: (c) => c.$$('p')[1]?.classList.contains('wazne') },
        { label: 'Tylko jeden akapit ma tę klasę', test: (c) => c.$$('p.wazne').length === 1 },
        { label: '[[.wazne]] ma tło i jest pogrubiony', test: (c) => !c.isTransparent(c.style('.wazne', 'backgroundColor')) && Number(c.style('.wazne', 'fontWeight')) >= 600 },
        { label: '[[#baner]] ma tło i biały tekst', test: (c) => c.hasDecl(/#baner/) && !c.isTransparent(c.style('#baner', 'backgroundColor')) && c.isWhite(c.style('#baner', 'color')) },
      ],
      hint: 'HTML: [[<p class="wazne">]]. CSS: [[.wazne { background-color: #fef08a; font-weight: bold; }]] oraz [[#baner { background-color: #4f46e5; color: white; }]]',
      solution: {
        html: `<header id="baner">\n  <h1>Regulamin pracowni</h1>\n</header>\n<p>Do pracowni wchodzimy tylko z nauczycielem.</p>\n<p class="wazne">Nie jemy i nie pijemy przy komputerach.</p>\n<p>Po lekcji wylogowujemy się z konta.</p>\n`,
        css: `.wazne {\n  background-color: #fef08a;\n  font-weight: bold;\n}\n\n#baner {\n  background-color: #4f46e5;\n  color: white;\n}\n`,
      },
    },
    {
      id: 'c-selektory-e2',
      title: 'Potomek czy dziecko?',
      goal: 'Użyj kombinatorów, by trafić we właściwe elementy.',
      instructions: [
        'Linki w menu [[nav]] mają być białe – użyj selektora potomka [[nav a]]. Link w stopce ma zostać bez zmian.',
        'Tylko punkty **głównej** listy [[.lista]] (nie zagnieżdżonej!) mają dostać lewą ramkę [[border-left]] – użyj selektora dziecka [[>]].',
      ],
      focus: 'css',
      starter: {
        html: `<nav>\n  <a href="#">Start</a>\n  <a href="#">Galeria</a>\n</nav>\n\n<ul class="lista">\n  <li>Owoce\n    <ul>\n      <li>Jabłka</li>\n      <li>Gruszki</li>\n    </ul>\n  </li>\n  <li>Warzywa</li>\n</ul>\n\n<footer><a href="#">Polityka prywatności</a></footer>\n`,
        css: `nav {\n  background-color: #1e293b;\n  padding: 12px;\n}\n\n/* linki w nav */\n\n\n/* tylko bezpośrednie li listy .lista */\n`,
      },
      checks: [
        { label: 'Linki w [[nav]] są białe', test: (c) => c.$$('nav a').every((a) => c.isWhite(c.style(a, 'color'))) },
        { label: 'Link w stopce NIE jest biały', test: (c) => !c.isWhite(c.style('footer a', 'color')) },
        { label: 'Główne punkty listy mają lewą ramkę', test: (c) => c.$$('.lista > li').every((li) => c.px(li, 'borderLeftWidth') >= 1) },
        { label: 'Punkty zagnieżdżone NIE mają lewej ramki', test: (c) => c.$$('.lista li li').every((li) => c.px(li, 'borderLeftWidth') === 0) },
        { label: 'Użyto kombinatora [[>]]', test: (c) => c.rules().some((r) => />/.test(r.selectorText)) },
      ],
      hint: '[[nav a { color: white; }]] oraz [[.lista > li { border-left: 4px solid #6366f1; }]]',
      solution: {
        html: `<nav>\n  <a href="#">Start</a>\n  <a href="#">Galeria</a>\n</nav>\n\n<ul class="lista">\n  <li>Owoce\n    <ul>\n      <li>Jabłka</li>\n      <li>Gruszki</li>\n    </ul>\n  </li>\n  <li>Warzywa</li>\n</ul>\n\n<footer><a href="#">Polityka prywatności</a></footer>\n`,
        css: `nav {\n  background-color: #1e293b;\n  padding: 12px;\n}\n\nnav a {\n  color: white;\n}\n\n.lista > li {\n  border-left: 4px solid #6366f1;\n  padding-left: 8px;\n}\n`,
      },
    },
    {
      id: 'c-selektory-e3',
      title: 'Selektory atrybutów',
      goal: 'Wyróżnij linki zewnętrzne i pliki PDF.',
      instructions: [
        'Linki prowadzące do zewnętrznych stron (adres zaczyna się od [[https]]) zrób zielone: [[a[href^="https"]]].',
        'Linki do plików PDF (adres kończy się na [[.pdf]]) pogrub: [[a[href$=".pdf"]]].',
        'Link wewnętrzny [[#kontakt]] ma pozostać bez zmian.',
      ],
      focus: 'css',
      starter: {
        html: `<ul>\n  <li><a class="zew" href="https://wikipedia.org">Wikipedia</a></li>\n  <li><a class="pdf" href="plan-lekcji.pdf">Plan lekcji (PDF)</a></li>\n  <li><a class="wew" href="#kontakt">Kontakt</a></li>\n</ul>\n`,
        css: `/* Linki zewnętrzne */\n\n\n/* Pliki PDF */\n`,
      },
      checks: [
        { label: 'Użyto selektora [[[href^=...]]]', test: (c) => c.rules().some((r) => /\[href\^=/.test(r.selectorText)) },
        { label: 'Link zewnętrzny jest zielony', test: (c) => { const m = c.style('.zew', 'color').match(/\d+/g)?.map(Number); return !!m && m[1] > m[0] && m[1] > m[2]; } },
        { label: 'Użyto selektora [[[href$=".pdf"]]] i link PDF jest pogrubiony', test: (c) => c.rules().some((r) => /\[href\$=/.test(r.selectorText)) && Number(c.style('.pdf', 'fontWeight')) >= 600 },
        { label: 'Link wewnętrzny jest bez zmian', test: (c) => c.style('.wew', 'color') !== c.style('.zew', 'color') && Number(c.style('.wew', 'fontWeight')) < 600 },
      ],
      hint: '[[a[href^="https"] { color: green; }]] i [[a[href$=".pdf"] { font-weight: bold; }]]',
      solution: {
        html: `<ul>\n  <li><a class="zew" href="https://wikipedia.org">Wikipedia</a></li>\n  <li><a class="pdf" href="plan-lekcji.pdf">Plan lekcji (PDF)</a></li>\n  <li><a class="wew" href="#kontakt">Kontakt</a></li>\n</ul>\n`,
        css: `a[href^="https"] {\n  color: green;\n}\n\na[href$=".pdf"] {\n  font-weight: bold;\n}\n`,
      },
    },
    {
      id: 'c-selektory-e4',
      title: 'Wojna specyficzności',
      goal: 'Wygraj z regułą o wyższej specyficzności bez !important.',
      instructions: [
        'Przycisk ma być **zielony**, ale reguła [[#sklep .przycisk]] (specyficzność 1,1,0) wymusza czerwony.',
        'Nie zmieniaj istniejącej reguły i nie używaj [[!important]].',
        'Dopisz regułę o **wyższej** specyficzności, która ustawi zielone tło – np. dodając kolejną klasę [[.kup]], którą przycisk już ma.',
      ],
      focus: 'css',
      starter: {
        html: `<section id="sklep">\n  <button class="przycisk kup">Kup teraz</button>\n</section>\n`,
        css: `#sklep .przycisk {\n  background-color: red;\n  color: white;\n  padding: 10px 20px;\n  border: none;\n}\n\n/* Twoja reguła poniżej */\n`,
      },
      checks: [
        { label: 'Przycisk ma zielone tło', test: (c) => { const m = c.style('.przycisk', 'backgroundColor').match(/\d+/g)?.map(Number); return !!m && m[1] > m[0] + 40 && m[1] > m[2]; } },
        { label: 'Nie użyto [[!important]]', test: (c) => !/!important/i.test(c.rawCss) },
        { label: 'Oryginalna reguła wciąż istnieje', test: (c) => /#sklep\s+\.przycisk\s*\{[^}]*red/i.test(c.rawCss) },
        { label: 'W HTML nie ma atrybutu [[style]]', test: (c) => !c.$('[style]') },
      ],
      hint: '[[#sklep .przycisk.kup { background-color: green; }]] ma specyficzność (1, 2, 0) – więcej niż (1, 1, 0).',
      solution: {
        html: `<section id="sklep">\n  <button class="przycisk kup">Kup teraz</button>\n</section>\n`,
        css: `#sklep .przycisk {\n  background-color: red;\n  color: white;\n  padding: 10px 20px;\n  border: none;\n}\n\n#sklep .przycisk.kup {\n  background-color: green;\n}\n`,
      },
    },
  ],
};

export const kolory = {
  id: 'c-kolory',
  track: 'css',
  title: 'Kolory i jednostki',
  subtitle: 'Zapis kolorów, przezroczystość, kontrast oraz jednostki px, %, em, rem, vw, vh',
  icon: 'Pipette',
  color: 'indigo',
  duration: '40 min',
  goals: ['Zapisujesz kolory: nazwa, HEX, RGB, HSL', 'Stosujesz przezroczystość', 'Rozumiesz różnicę em i rem', 'Używasz jednostek względnych'],

  theory: [
    {
      title: 'Sposoby zapisu kolorów',
      body: `CSS pozwala zapisać ten sam kolor na wiele sposobów:

- **Nazwa**: [[tomato]], [[navy]], [[white]] – ok. 140 nazw; wygodne do testów
- **HEX**: [[#ff6347]] – trzy pary cyfr szesnastkowych (00–ff) dla składowych **czerwonej, zielonej i niebieskiej**. Skrót trzyznakowy: [[#f60]] = [[#ff6600]]. Najpopularniejszy zapis w projektach
- **RGB**: [[rgb(255, 99, 71)]] – te same składowe jako liczby 0–255
- **HSL**: [[hsl(9, 100%, 64%)]] – **odcień** (0–360° na kole barw), **nasycenie** (0% szarość – 100% żywy kolor), **jasność** (0% czerń – 100% biel). Najwygodniejszy do tworzenia odmian koloru: zmieniasz tylko jasność

Kolory ustawiamy m.in. właściwościami [[color]] (tekst), [[background-color]] (tło) i [[border-color]] (ramka).`,
      example: { lang: 'css', code: `h1 { color: tomato; }\nh2 { color: #1e40af; }\np  { color: rgb(55, 65, 81); }\nbody { background-color: hsl(210, 40%, 96%); }` },
    },
    {
      title: 'Przezroczystość',
      body: `- **Kanał alfa** w kolorze: [[rgba(0, 0, 0, 0.5)]], [[hsla(...)]] lub nowoczesny zapis [[rgb(0 0 0 / 50%)]] i [[#00000080]]. Wartość 0 = całkowicie przezroczysty, 1 = pełny kolor. Dotyczy **tylko tego koloru**
- [[opacity: 0.5]] – przezroczystość **całego elementu** razem z tekstem i dziećmi
- [[transparent]] – kolor całkowicie przezroczysty

Typowe zastosowanie: półprzezroczysta ciemna nakładka na zdjęcie, dzięki której biały tekst jest czytelny.`,
      example: { lang: 'css', code: `.nakladka { background-color: rgba(0, 0, 0, 0.6); }\n.wyszarzony { opacity: 0.5; }` },
    },
    {
      title: 'Kontrast i dostępność',
      body: `Tekst musi być czytelny dla wszystkich – także osób słabowidzących i czytających w pełnym słońcu. Standard **WCAG** wymaga współczynnika kontrastu co najmniej **4.5:1** dla zwykłego tekstu i 3:1 dla dużego.

Jasnoszary tekst na białym tle wygląda „elegancko”, ale bywa nieczytelny. Kontrast sprawdzisz w narzędziach deweloperskich przeglądarki (kliknij próbkę koloru) lub w darmowych kalkulatorach kontrastu online.`,
    },
    {
      title: 'Jednostki bezwzględne i procenty',
      body: `- [[px]] – **piksel**, jednostka stała. Dobra do ramek, cieni, drobnych odstępów
- [[%]] – procent **wartości rodzica**: [[width: 50%]] to połowa szerokości rodzica
- Jednostki [[cm]], [[mm]], [[pt]] mają sens głównie w stylach do druku`,
    },
    {
      title: 'em i rem',
      body: `- [[em]] – wielokrotność **rozmiaru czcionki bieżącego elementu** (a dla [[font-size]] – rodzica). [[padding: 1em]] na przycisku z czcionką 20px = 20px. Odstępy rosną razem z tekstem – świetne do przycisków
- [[rem]] (root em) – wielokrotność rozmiaru czcionki **elementu [[html]]**, domyślnie **16px**. [[2rem]] = 32px **zawsze**, niezależnie od rodzica

Pułapka [[em]]: przy zagnieżdżaniu wartości się **mnożą**. Lista z [[font-size: 1.2em]] w liście z [[1.2em]] ma już 1.44 razy większy tekst. Dlatego rozmiary czcionek ustawiaj zwykle w [[rem]].

Ważne: jednostki [[rem]] szanują ustawienia użytkownika – osoba, która powiększyła czcionkę w przeglądarce, zobaczy większy tekst. Sztywne [[px]] tego nie robią.`,
      example: { lang: 'css', code: `h1 { font-size: 2.5rem; }      /* 40px */\np  { font-size: 1.125rem; }    /* 18px */\n.przycisk { padding: 0.5em 1em; }` },
    },
    {
      title: 'Jednostki widoku: vw i vh',
      body: `- [[vw]] – 1% **szerokości okna** przeglądarki (viewport width)
- [[vh]] – 1% **wysokości okna** (viewport height)
- [[vmin]] / [[vmax]] – 1% mniejszego / większego z wymiarów

[[height: 100vh]] to sekcja na cały ekran – popularne dla „hero” na górze strony. Uwaga: na telefonach [[100vh]] bywa wyższe niż widoczny obszar (pasek adresu); nowsze jednostki [[dvh]] rozwiązują ten problem.

Jednostka [[ch]] to szerokość znaku „0” – [[max-width: 65ch]] daje wygodną długość linii tekstu.`,
    },
  ],

  cheatsheet: [
    { title: 'Zapisy kolorów', lang: 'css', code: `color: tomato;\ncolor: #ff6347;\ncolor: rgb(255, 99, 71);\ncolor: hsl(9, 100%, 64%);` },
    { title: 'Przezroczystość', lang: 'css', code: `background-color: rgba(0, 0, 0, 0.5);\nopacity: 0.8;` },
    { title: 'Jednostki', lang: 'css', code: `font-size: 1.25rem;   /* 20px */\npadding: 0.5em 1em;\nwidth: 50%;\nheight: 100vh;\nmax-width: 65ch;` },
  ],

  exercises: [
    {
      id: 'c-kolory-e1',
      title: 'Trzy zapisy kolorów',
      goal: 'Użyj zapisu HEX, RGB i HSL.',
      instructions: [
        'Nadaj nagłówkowi [[h1]] kolor w formacie **HEX**, np. [[#1e40af]].',
        'Nadaj akapitom [[p]] kolor w formacie **RGB**, np. [[rgb(55, 65, 81)]].',
        'Nadaj [[body]] kolor tła w formacie **HSL**, np. [[hsl(210, 40%, 96%)]].',
      ],
      focus: 'css',
      starter: { html: `<h1>Paleta barw</h1>\n<p>Kolory można zapisać na wiele sposobów.</p>\n<p>Każdy z nich opisuje ten sam model RGB.</p>\n`, css: `` },
      checks: [
        { label: '[[h1]] ma kolor w HEX', test: (c) => c.rawDecl(sel('h1'), 'color').some((v) => /^#[0-9a-f]{3,8}$/i.test(v)) },
        { label: '[[p]] ma kolor w RGB', test: (c) => c.rawDecl(sel('p'), 'color').some((v) => /^rgba?\(/i.test(v)) },
        { label: '[[body]] ma tło w HSL', test: (c) => [...c.rawDecl(sel('body'), 'background-color'), ...c.rawDecl(sel('body'), 'background')].some((v) => /hsla?\(/i.test(v)) },
        { label: 'Tło strony nie jest przezroczyste', test: (c) => !c.isTransparent(c.style('body', 'backgroundColor')) },
      ],
      hint: '[[h1 { color: #1e40af; }]], [[p { color: rgb(55, 65, 81); }]], [[body { background-color: hsl(210, 40%, 96%); }]]',
      solution: { html: `<h1>Paleta barw</h1>\n<p>Kolory można zapisać na wiele sposobów.</p>\n<p>Każdy z nich opisuje ten sam model RGB.</p>\n`, css: `h1 {\n  color: #1e40af;\n}\n\np {\n  color: rgb(55, 65, 81);\n}\n\nbody {\n  background-color: hsl(210, 40%, 96%);\n}\n` },
    },
    {
      id: 'c-kolory-e2',
      title: 'Nakładka na zdjęcie',
      goal: 'Użyj półprzezroczystego tła i opacity.',
      instructions: [
        'Element [[.nakladka]] leży na zdjęciu. Nadaj mu tło **półprzezroczyste** [[rgba(...)]] z kanałem alfa między 0 a 1 (np. 0.6) i biały tekst.',
        'Elementowi [[.wyprzedane]] nadaj [[opacity]] mniejsze niż 1 (np. 0.5).',
      ],
      focus: 'css',
      starter: {
        html: `<div class="zdjecie">\n  <div class="nakladka">Wycieczka w Bieszczady</div>\n</div>\n<p class="wyprzedane">Wyjazd w lipcu – brak miejsc</p>\n`,
        css: `.zdjecie {\n  background-image: url(https://picsum.photos/seed/bieszczady/600/300);\n  background-size: cover;\n  height: 220px;\n  display: flex;\n  align-items: flex-end;\n}\n\n.nakladka {\n  width: 100%;\n  padding: 16px;\n  font: bold 22px sans-serif;\n  /* tło rgba i biały tekst */\n}\n\n.wyprzedane {\n  /* opacity */\n}\n`,
      },
      checks: [
        { label: '[[.nakladka]] ma półprzezroczyste tło', test: (c) => { const m = c.style('.nakladka', 'backgroundColor').match(/rgba\([^)]*,\s*([\d.]+)\)/); return !!m && Number(m[1]) > 0 && Number(m[1]) < 1; } },
        { label: 'Tekst nakładki jest biały', test: (c) => c.isWhite(c.style('.nakladka', 'color')) },
        { label: '[[.wyprzedane]] ma [[opacity]] < 1', test: (c) => Number(c.style('.wyprzedane', 'opacity')) < 1 && Number(c.style('.wyprzedane', 'opacity')) > 0 },
      ],
      hint: '[[background-color: rgba(0, 0, 0, 0.6); color: white;]] oraz [[.wyprzedane { opacity: 0.5; }]]',
      solution: {
        html: `<div class="zdjecie">\n  <div class="nakladka">Wycieczka w Bieszczady</div>\n</div>\n<p class="wyprzedane">Wyjazd w lipcu – brak miejsc</p>\n`,
        css: `.zdjecie {\n  background-image: url(https://picsum.photos/seed/bieszczady/600/300);\n  background-size: cover;\n  height: 220px;\n  display: flex;\n  align-items: flex-end;\n}\n\n.nakladka {\n  width: 100%;\n  padding: 16px;\n  font: bold 22px sans-serif;\n  background-color: rgba(0, 0, 0, 0.6);\n  color: white;\n}\n\n.wyprzedane {\n  opacity: 0.5;\n}\n`,
      },
    },
    {
      id: 'c-kolory-e3',
      title: 'rem i em w praktyce',
      goal: 'Ustaw rozmiary w jednostkach względnych.',
      instructions: [
        'Nadaj [[h1]] rozmiar czcionki [[2.5rem]] (= 40px).',
        'Nadaj [[p]] rozmiar [[1.125rem]] (= 18px).',
        'Przyciskowi [[.przycisk]] nadaj [[padding]] w jednostkach [[em]], np. [[0.5em 1em]]. Potem zmień jego [[font-size]] – odstępy urosną razem z tekstem!',
      ],
      focus: 'css',
      starter: { html: `<h1>Zapisy na warsztaty</h1>\n<p>Zostało tylko 5 wolnych miejsc!</p>\n<button class="przycisk">Zapisz się</button>\n`, css: `.przycisk {\n  font-size: 20px;\n  background-color: #4f46e5;\n  color: white;\n  border: none;\n  border-radius: 6px;\n}\n` },
      checks: [
        { label: '[[h1]] ma rozmiar w [[rem]] równy 40px', test: (c) => c.rawDecl(sel('h1'), 'font-size').some((v) => /rem$/.test(v)) && Math.abs(c.px('h1', 'fontSize') - 40) < 1 },
        { label: '[[p]] ma rozmiar w [[rem]] równy 18px', test: (c) => c.rawDecl(sel('p'), 'font-size').some((v) => /rem$/.test(v)) && Math.abs(c.px('p', 'fontSize') - 18) < 1 },
        { label: '[[.przycisk]] ma [[padding]] w [[em]]', test: (c) => c.rawDecl(/\.przycisk/, 'padding').some((v) => /em\b/.test(v) && !/rem/.test(v)) && c.px('.przycisk', 'paddingLeft') > 0 },
      ],
      hint: '[[h1 { font-size: 2.5rem; }]], [[p { font-size: 1.125rem; }]], a w [[.przycisk]]: [[padding: 0.5em 1em;]]',
      solution: { html: `<h1>Zapisy na warsztaty</h1>\n<p>Zostało tylko 5 wolnych miejsc!</p>\n<button class="przycisk">Zapisz się</button>\n`, css: `h1 {\n  font-size: 2.5rem;\n}\n\np {\n  font-size: 1.125rem;\n}\n\n.przycisk {\n  font-size: 20px;\n  padding: 0.5em 1em;\n  background-color: #4f46e5;\n  color: white;\n  border: none;\n  border-radius: 6px;\n}\n` },
    },
    {
      id: 'c-kolory-e4',
      title: 'Procenty i jednostki widoku',
      goal: 'Zbuduj sekcję na pół ekranu i kolumnę na pół szerokości.',
      instructions: [
        'Nadaj [[.hero]] wysokość [[50vh]] – połowę wysokości okna.',
        'Nadaj [[.polowa]] szerokość [[50%]] – połowę szerokości rodzica.',
        'Zmień rozmiar okna podglądu (przełącz na tablet/telefon) i obserwuj.',
      ],
      focus: 'css',
      starter: {
        html: `<section class="hero">Sekcja hero</section>\n<div class="polowa">Kolumna na pół szerokości</div>\n`,
        css: `body { margin: 0; font-family: sans-serif; }\n\n.hero {\n  background-color: #312e81;\n  color: white;\n  /* wysokość 50vh */\n}\n\n.polowa {\n  background-color: #fde68a;\n  /* szerokość 50% */\n}\n`,
      },
      checks: [
        { label: '[[.hero]] ma wysokość w [[vh]]', test: (c) => c.rawDecl(/\.hero/, 'height').some((v) => /vh$/.test(v)) || c.rawDecl(/\.hero/, 'min-height').some((v) => /vh$/.test(v)) },
        { label: 'Hero zajmuje ok. połowy wysokości okna', test: (c) => Math.abs(c.$('.hero').offsetHeight - c.win.innerHeight / 2) < 3 },
        { label: '[[.polowa]] ma szerokość połowy rodzica', test: (c) => Math.abs(c.$('.polowa').offsetWidth - c.doc.body.clientWidth / 2) < 3 && c.rawDecl(/\.polowa/, 'width').some((v) => /%$/.test(v)) },
      ],
      hint: '[[.hero { height: 50vh; }]] i [[.polowa { width: 50%; }]]',
      solution: {
        html: `<section class="hero">Sekcja hero</section>\n<div class="polowa">Kolumna na pół szerokości</div>\n`,
        css: `body { margin: 0; font-family: sans-serif; }\n\n.hero {\n  background-color: #312e81;\n  color: white;\n  height: 50vh;\n}\n\n.polowa {\n  background-color: #fde68a;\n  width: 50%;\n}\n`,
      },
    },
  ],
};

export const typografia = {
  id: 'c-typografia',
  track: 'css',
  title: 'Tekst i typografia',
  subtitle: 'Kroje pisma, rozmiary, interlinia, wyrównanie, dekoracje i czytelność',
  icon: 'CaseSensitive',
  color: 'violet',
  duration: '40 min',
  goals: ['Dobierasz kroje pisma i stosy czcionek', 'Używasz czcionek Google Fonts', 'Stylujesz tekst: odstępy, dekoracje, cienie', 'Projektujesz czytelny tekst'],

  theory: [
    {
      title: 'Krój pisma: font-family',
      body: `[[font-family]] ustala krój pisma. Podajemy **stos czcionek** – listę oddzieloną przecinkami. Przeglądarka użyje pierwszej dostępnej na komputerze użytkownika:

[[font-family: "Segoe UI", Roboto, Arial, sans-serif;]]

Na końcu zawsze wpisz **rodzinę ogólną**:
- [[sans-serif]] – bezszeryfowe (Arial, Verdana) – najczęściej na ekranach
- [[serif]] – szeryfowe, z „ozdobnikami” (Times, Georgia) – klasyczne, książkowe
- [[monospace]] – o stałej szerokości znaków (Courier) – do kodu
- [[cursive]], [[fantasy]] – ozdobne

Nazwy ze spacjami ujmij w cudzysłów.`,
    },
    {
      title: 'Czcionki z Google Fonts',
      body: `Aby mieć pewność, że każdy zobaczy tę samą czcionkę, możesz ją pobrać z serwisu **Google Fonts** (fonts.google.com) – za darmo. Wybierasz krój, a serwis daje gotowy kod:

- w HTML: [[<link>]] do arkusza z czcionką (w [[<head>]])
- lub w CSS: [[@import url(...)]] na samym początku arkusza
- potem używasz nazwy w [[font-family]]

Nie przesadzaj – 2 kroje na stronę (jeden do nagłówków, jeden do tekstu) to w zupełności wystarczy. Każda czcionka spowalnia ładowanie strony.`,
      example: { lang: 'css', code: `@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&display=swap');\n\nbody {\n  font-family: 'Poppins', sans-serif;\n}` },
    },
    {
      title: 'Rozmiar, grubość i styl',
      body: `- [[font-size]] – rozmiar: [[16px]], [[1.25rem]], [[120%]]. Tekst główny nie powinien być mniejszy niż 16px
- [[font-weight]] – grubość: [[normal]] (400), [[bold]] (700) lub liczby 100–900 (jeśli czcionka je ma)
- [[font-style]] – [[italic]] (kursywa) lub [[normal]]
- [[font]] – skrót: [[font: italic bold 18px/1.5 Georgia, serif;]] (styl, grubość, rozmiar/interlinia, krój)`,
    },
    {
      title: 'Odstępy w tekście',
      body: `- [[line-height]] – **interlinia** (wysokość linii). Najlepiej podawać **bez jednostki**: [[1.6]] = 1,6 × rozmiar czcionki. Dla tekstu ciągłego zalecane 1.5–1.7
- [[letter-spacing]] – odstęp między literami, np. [[2px]] lub [[0.1em]] – ładnie wygląda w nagłówkach pisanych wersalikami
- [[word-spacing]] – odstęp między słowami
- [[text-indent]] – wcięcie pierwszej linii akapitu`,
    },
    {
      title: 'Wyrównanie i dekoracje',
      body: `- [[text-align]] – [[left]], [[center]], [[right]], [[justify]] (wyjustowanie – na stronach często tworzy brzydkie „rzeki” odstępów, lepiej unikać)
- [[text-decoration]] – [[underline]] (podkreślenie), [[line-through]] (przekreślenie), [[none]] (usunięcie – np. podkreślenia linków)
- [[text-transform]] – [[uppercase]] (WIELKIE), [[lowercase]], [[capitalize]] (Pierwsze Litery)
- [[text-shadow]] – cień tekstu: [[2px 2px 4px rgba(0,0,0,.3)]] (przesunięcie X, Y, rozmycie, kolor)

Uwaga: usuwając podkreślenie linków, zadbaj o to, by nadal było widać, że to link (kolor, pogrubienie, podkreślenie po najechaniu).`,
      example: { lang: 'css', code: `h1 {\n  text-transform: uppercase;\n  letter-spacing: 3px;\n  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);\n}\n\na { text-decoration: none; }\na:hover { text-decoration: underline; }` },
    },
    {
      title: 'Czytelność tekstu',
      body: `Złote zasady typografii na ekranie:

- **długość linii** 45–75 znaków – dłuższe linie męczą wzrok. Użyj [[max-width: 65ch]]
- **interlinia** ok. 1.5–1.7
- **kontrast** – ciemnoszary ([[#1f2937]]) na białym zamiast czystej czerni bywa przyjemniejszy, ale wciąż mocno kontrastowy
- **hierarchia** – nagłówki wyraźnie większe i grubsze niż tekst
- nie pisz długich tekstów WIELKIMI LITERAMI ani kursywą`,
    },
    {
      title: 'Gdy tekst się nie mieści',
      body: `Długie słowa, adresy i tytuły potrafią „rozsadzić” wąską kolumnę. Masz kilka narzędzi:

- [[overflow-wrap: anywhere]] – łamie bardzo długie słowa (np. adres URL), gdy nie mieszczą się w linii
- [[hyphens: auto]] – dzielenie wyrazów z myślnikiem; działa, gdy dokument ma ustawiony język ([[lang="pl"]])
- **wielokropek w jednej linii** – trzy właściwości razem: [[white-space: nowrap]], [[overflow: hidden]] i [[text-overflow: ellipsis]]
- **kilka linii i wielokropek** – [[line-clamp: 3]] (w starszych przeglądarkach: [[display: -webkit-box]], [[-webkit-line-clamp: 3]], [[-webkit-box-orient: vertical]], [[overflow: hidden]])
- [[text-wrap: balance]] – równoważy długość linii w nagłówkach, [[text-wrap: pretty]] unika pojedynczych słów w ostatniej linii akapitu`,
      example: {
        lang: 'css',
        code: `.tytul-karty {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;   /* Bardzo długi tytuł produ… */
}

.opis {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

h1 { text-wrap: balance; }`,
      },
    },
  ],

  cheatsheet: [
    { title: 'Czcionka strony', lang: 'css', code: `body {\n  font-family: "Segoe UI", Roboto, Arial, sans-serif;\n  font-size: 1rem;\n  line-height: 1.6;\n  color: #1f2937;\n}` },
    { title: 'Nagłówek z charakterem', lang: 'css', code: `h1 {\n  text-transform: uppercase;\n  letter-spacing: 0.1em;\n  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.25);\n}` },
    { title: 'Linki', lang: 'css', code: `a { color: #4f46e5; text-decoration: none; }\na:hover { text-decoration: underline; }` },
    { title: 'Google Fonts', lang: 'css', code: `@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&display=swap');` },
  ],

  exercises: [
    {
      id: 'c-typografia-e1',
      title: 'Styl całej strony',
      goal: 'Nadaj stronie czcionkę, interlinię i tło.',
      instructions: [
        'Napisz regułę dla [[body]]: kolor tła **inny niż biały** i stos czcionek [[font-family]] zakończony rodziną ogólną (np. [[sans-serif]]).',
        'Ustaw akapitom interlinię [[line-height]] między 1.4 a 2 (bez jednostki).',
      ],
      focus: 'css',
      starter: { html: `<h1>Mój blog</h1>\n<p>Witaj na moim blogu! Piszę tu o programowaniu, grach i podróżach. Nowe wpisy pojawiają się w każdy weekend.</p>\n<p>Zostań na dłużej i zostaw komentarz pod wpisem!</p>\n`, css: `body {\n\n}\n` },
      checks: [
        { label: '[[body]] ma tło inne niż białe', test: (c) => { const bg = c.style('body', 'backgroundColor'); return !c.isTransparent(bg) && !c.isWhite(bg); } },
        { label: 'Stos czcionek kończy się rodziną ogólną', test: (c) => c.rawDecl(sel('body'), 'font-family').some((v) => /(sans-serif|serif|monospace|cursive|system-ui)\s*$/i.test(v)) },
        { label: 'Akapity mają interlinię 1.4–2', test: (c) => { const r = c.px('p', 'lineHeight') / c.px('p', 'fontSize'); return r >= 1.4 && r <= 2.05; } },
      ],
      hint: '[[body { background-color: #f1f5f9; font-family: Verdana, Arial, sans-serif; }]], [[p { line-height: 1.6; }]]',
      solution: { html: `<h1>Mój blog</h1>\n<p>Witaj na moim blogu! Piszę tu o programowaniu, grach i podróżach. Nowe wpisy pojawiają się w każdy weekend.</p>\n<p>Zostań na dłużej i zostaw komentarz pod wpisem!</p>\n`, css: `body {\n  background-color: #f1f5f9;\n  font-family: Verdana, Arial, sans-serif;\n}\n\np {\n  line-height: 1.6;\n}\n` },
    },
    {
      id: 'c-typografia-e2',
      title: 'Nagłówek z charakterem',
      goal: 'Ostyluj efektowny nagłówek.',
      instructions: [
        'Zamień tekst [[h1]] na wielkie litery za pomocą [[text-transform]] (nie zmieniaj HTML!).',
        'Dodaj odstęp między literami [[letter-spacing]] (min. 2px).',
        'Dodaj cień tekstu [[text-shadow]].',
        'Wyśrodkuj nagłówek.',
      ],
      focus: 'css',
      starter: { html: `<h1>Festiwal nauki</h1>\n<p>Zapraszamy 15 maja do auli szkolnej.</p>\n`, css: `h1 {\n  color: #7c3aed;\n}\n` },
      checks: [
        { label: '[[text-transform: uppercase]]', test: (c) => c.style('h1', 'textTransform') === 'uppercase' },
        { label: '[[letter-spacing]] ≥ 2px', test: (c) => c.px('h1', 'letterSpacing') >= 2 },
        { label: 'Nagłówek ma [[text-shadow]]', test: (c) => c.style('h1', 'textShadow') !== 'none' },
        { label: 'Nagłówek jest wyśrodkowany', test: (c) => c.style('h1', 'textAlign') === 'center' },
        { label: 'Tekst w HTML nie został zmieniony na wielkie litery', test: (c) => /Festiwal nauki/.test(c.html) },
      ],
      hint: '[[text-transform: uppercase; letter-spacing: 3px; text-shadow: 2px 2px 4px rgba(0,0,0,.3); text-align: center;]]',
      solution: { html: `<h1>Festiwal nauki</h1>\n<p>Zapraszamy 15 maja do auli szkolnej.</p>\n`, css: `h1 {\n  color: #7c3aed;\n  text-transform: uppercase;\n  letter-spacing: 3px;\n  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);\n  text-align: center;\n}\n` },
    },
    {
      id: 'c-typografia-e3',
      title: 'Linki i ceny',
      goal: 'Użyj text-decoration na kilka sposobów.',
      instructions: [
        'Usuń podkreślenie linków w menu [[nav a]] ([[text-decoration: none]]).',
        'Dodaj regułę [[nav a:hover]], która przywraca podkreślenie po najechaniu.',
        'Starą cenę [[.stara-cena]] przekreśl ([[line-through]]).',
      ],
      focus: 'css',
      starter: {
        html: `<nav>\n  <a href="#">Promocje</a>\n  <a href="#">Nowości</a>\n</nav>\n<p>Słuchawki: <span class="stara-cena">199 zł</span> <strong>149 zł</strong></p>\n`,
        css: `nav a {\n  color: #4f46e5;\n  margin-right: 12px;\n}\n`,
      },
      checks: [
        { label: 'Linki w menu nie są podkreślone', test: (c) => !/underline/.test(c.style('nav a', 'textDecorationLine')) },
        { label: 'Reguła [[:hover]] przywraca podkreślenie', test: (c) => c.rulesMatching(/nav a:hover/).some((r) => /underline/.test(r.style.textDecoration || r.style.textDecorationLine)) },
        { label: 'Stara cena jest przekreślona', test: (c) => /line-through/.test(c.style('.stara-cena', 'textDecorationLine')) },
      ],
      hint: '[[text-decoration: none;]] w [[nav a]], [[nav a:hover { text-decoration: underline; }]], [[.stara-cena { text-decoration: line-through; }]]',
      solution: {
        html: `<nav>\n  <a href="#">Promocje</a>\n  <a href="#">Nowości</a>\n</nav>\n<p>Słuchawki: <span class="stara-cena">199 zł</span> <strong>149 zł</strong></p>\n`,
        css: `nav a {\n  color: #4f46e5;\n  margin-right: 12px;\n  text-decoration: none;\n}\n\nnav a:hover {\n  text-decoration: underline;\n}\n\n.stara-cena {\n  text-decoration: line-through;\n  color: gray;\n}\n`,
      },
    },
    {
      id: 'c-typografia-e4',
      title: 'Czytelny artykuł',
      goal: 'Zastosuj zasady czytelnej typografii.',
      instructions: [
        'Ogranicz szerokość artykułu [[article]] do ok. 60–75 znaków: [[max-width]] w jednostkach [[ch]].',
        'Ustaw tekstowi rozmiar co najmniej 16px i interlinię 1.5–1.8.',
        'Wyśrodkuj artykuł na stronie: [[margin: 0 auto]].',
      ],
      focus: 'css',
      starter: {
        html: `<article>\n  <h1>Jak uczyć się programowania?</h1>\n  <p>Nauka programowania przypomina naukę języka obcego. Najważniejsza jest regularność – lepiej poświęcić dwadzieścia minut każdego dnia niż pięć godzin raz w tygodniu. Pisz dużo kodu, popełniaj błędy i ucz się na nich.</p>\n  <p>Nie bój się szukać odpowiedzi w dokumentacji i na forach. Każdy programista, nawet najbardziej doświadczony, robi to codziennie.</p>\n</article>\n`,
        css: `body {\n  font-family: Georgia, serif;\n  color: #1f2937;\n}\n\narticle {\n\n}\n`,
      },
      checks: [
        { label: '[[max-width]] artykułu w jednostkach [[ch]]', test: (c) => c.rawDecl(/article/, 'max-width').some((v) => /ch$/.test(v)) },
        { label: 'Szerokość odpowiada 45–80 znakom', test: (c) => { const w = c.$('article').offsetWidth / c.px('article', 'fontSize'); return w >= 20 && w <= 45; } },
        { label: 'Tekst ma min. 16px', test: (c) => c.px('article p', 'fontSize') >= 16 },
        { label: 'Interlinia akapitów 1.5–1.8', test: (c) => { const r = c.px('article p', 'lineHeight') / c.px('article p', 'fontSize'); return r >= 1.45 && r <= 1.85; } },
        { label: 'Artykuł jest wyśrodkowany', test: (c) => { const l = c.px('article', 'marginLeft'); return l > 10 && Math.abs(l - c.px('article', 'marginRight')) < 2; } },
      ],
      hint: '[[article { max-width: 65ch; margin: 0 auto; font-size: 18px; line-height: 1.6; }]]',
      solution: {
        html: `<article>\n  <h1>Jak uczyć się programowania?</h1>\n  <p>Nauka programowania przypomina naukę języka obcego. Najważniejsza jest regularność – lepiej poświęcić dwadzieścia minut każdego dnia niż pięć godzin raz w tygodniu. Pisz dużo kodu, popełniaj błędy i ucz się na nich.</p>\n  <p>Nie bój się szukać odpowiedzi w dokumentacji i na forach. Każdy programista, nawet najbardziej doświadczony, robi to codziennie.</p>\n</article>\n`,
        css: `body {\n  font-family: Georgia, serif;\n  color: #1f2937;\n}\n\narticle {\n  max-width: 65ch;\n  margin: 0 auto;\n  font-size: 18px;\n  line-height: 1.6;\n}\n`,
      },
    },
  ],
};

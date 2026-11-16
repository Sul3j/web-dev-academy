// Ścieżka CSS, część 3: Flexbox, Grid, responsywność
import { sameRow, stacked } from './helpers';

const BOXES_HTML = `<div class="kontener">
  <div class="element">1</div>
  <div class="element">2</div>
  <div class="element">3</div>
</div>
`;

const BOXES_CSS = `.kontener {
  background-color: #f1f5f9;
  border: 2px dashed #94a3b8;
  padding: 16px;
  /* Twoje style flexbox */
}

.element {
  background-color: #6366f1;
  color: white;
  font: bold 24px sans-serif;
  padding: 20px 28px;
  border-radius: 8px;
}
`;

const boxes = (extra) => BOXES_CSS.replace('/* Twoje style flexbox */', extra);

export const flexbox = {
  id: 'c-flexbox',
  track: 'css',
  title: 'Flexbox',
  subtitle: 'Układ jednowymiarowy: rzędy, kolumny, rozmieszczanie i wyrównywanie',
  icon: 'Columns3',
  color: 'cyan',
  duration: '45 min',
  goals: ['Włączasz [[display: flex]]', 'Rozmieszczasz elementy: [[justify-content]]', 'Wyrównujesz w pionie: [[align-items]]', 'Budujesz pasek nawigacji'],

  theory: [
    {
      title: 'Po co nam Flexbox?',
      body: `Elementy blokowe domyślnie układają się **jeden pod drugim**. A co, jeśli chcesz menu w jednym rzędzie albo trzy karty obok siebie?

**Flexbox** (Flexible Box Layout) to system układu **jednowymiarowego** – układa elementy w jednym rzędzie **albo** w jednej kolumnie. **Rodzic** (kontener) decyduje, jak ułożyć swoje **dzieci** (elementy). Wystarczy jedna linijka na kontenerze: [[display: flex]] – i wszystkie bezpośrednie dzieci stają w rzędzie.

Pamiętaj: [[justify-content]], [[align-items]], [[gap]] piszesz na **kontenerze**, nie na elementach!`,
      example: { lang: 'css', code: `.kontener {\n  display: flex;   /* dzieci ustawiają się w rzędzie */\n}` },
    },
    {
      title: 'Osie: główna i poprzeczna',
      body: `Flexbox działa wzdłuż dwóch osi:

- **Oś główna** – kierunek układania elementów. Domyślnie poziomo ([[flex-direction: row]]). [[flex-direction: column]] – pionowo
- **Oś poprzeczna** – prostopadła do głównej

[[justify-content]] rozmieszcza elementy wzdłuż **osi głównej**:
- [[flex-start]] (domyślnie), [[center]], [[flex-end]]
- [[space-between]] – pierwszy przy lewej krawędzi, ostatni przy prawej, reszta po równo
- [[space-around]], [[space-evenly]] – równe odstępy także przy krawędziach

[[align-items]] wyrównuje elementy na **osi poprzecznej**:
- [[stretch]] (domyślnie – rozciąga), [[flex-start]], [[center]], [[flex-end]]

[[gap]] ustawia odstęp **między** elementami.`,
    },
    {
      title: 'Plac zabaw Flexbox',
      body: `Zmieniaj ustawienia i obserwuj, jak zachowują się elementy. Kod CSS na dole aktualizuje się automatycznie.`,
      visual: 'flexplayground',
    },
    {
      title: 'Zawijanie i elastyczne elementy',
      body: `[[flex-wrap: wrap]] pozwala elementom przejść do nowego rzędu, zamiast ściskać się w jednym.

Właściwości **elementów** (dzieci):
- [[flex: 1]] – element zajmuje dostępne miejsce; kilka elementów z [[flex: 1]] dzieli je po równo (równe kolumny). [[flex: 2]] dostaje dwa razy więcej
- [[flex-shrink: 0]] – element nie będzie ściskany
- [[order]] – zmienia kolejność wyświetlania bez zmiany HTML
- [[align-self]] – nadpisuje [[align-items]] dla jednego elementu
- [[margin-left: auto]] – wypycha element maksymalnie w prawo`,
      example: { lang: 'css', code: `.karty {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 20px;\n}\n\n.karta {\n  flex: 1;\n  min-width: 220px;\n}` },
    },
    {
      title: 'Klasyczny przykład: pasek nawigacji',
      body: `Kontener [[nav]] z [[justify-content: space-between]] rozpycha logo i menu na boki, a [[align-items: center]] wyrównuje je w pionie. Lista linków [[ul]] też dostaje [[display: flex]], żeby linki stanęły w rzędzie.`,
      example: { lang: 'css', code: `nav {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n\nnav ul {\n  display: flex;\n  gap: 24px;\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}` },
    },
  ],

  cheatsheet: [
    { title: 'Kontener flex', lang: 'css', code: `.kontener {\n  display: flex;\n  gap: 16px;\n}` },
    { title: 'Rozmieszczenie', lang: 'css', code: `justify-content: center;\njustify-content: space-between;\nalign-items: center;` },
    { title: 'Idealne wyśrodkowanie', lang: 'css', code: `.kontener {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: 100vh;\n}` },
    { title: 'Kierunek i zawijanie', lang: 'css', code: `flex-direction: column;\nflex-wrap: wrap;` },
    { title: 'Równe kolumny', lang: 'css', code: `.kolumna { flex: 1; }` },
  ],

  exercises: [
    {
      id: 'c-flexbox-e1',
      title: 'Elementy obok siebie',
      goal: 'Ustaw trzy pudełka w jednym rzędzie.',
      instructions: ['Dodaj do reguły [[.kontener]] właściwość [[display: flex]].', 'Zauważ: style dodajesz **rodzicowi**, a zmieniają się **dzieci**.'],
      focus: 'css',
      starter: { html: BOXES_HTML, css: BOXES_CSS },
      checks: [
        { label: '[[.kontener]] ma [[display: flex]]', test: (c) => c.style('.kontener', 'display') === 'flex' },
        { label: 'Wszystkie pudełka są w jednym rzędzie', test: (c) => sameRow(c, '.element') },
      ],
      hint: 'W miejscu komentarza wpisz [[display: flex;]]',
      solution: { html: BOXES_HTML, css: boxes('display: flex;') },
    },
    {
      id: 'c-flexbox-e2',
      title: 'Odstępy i rozmieszczenie',
      goal: 'Rozłóż pudełka na całej szerokości kontenera.',
      instructions: ['Rozmieść pudełka wartością [[space-between]], [[space-around]] lub [[space-evenly]].', 'Dodaj odstęp [[gap]] (min. 16px).'],
      focus: 'css',
      starter: { html: BOXES_HTML, css: boxes('display: flex;\n  /* justify-content i gap */') },
      checks: [
        { label: '[[justify-content]] rozkłada elementy (space-*)', test: (c) => /^space-(between|around|evenly)$/.test(c.style('.kontener', 'justifyContent')) },
        { label: '[[gap]] ≥ 16px', test: (c) => c.px('.kontener', 'columnGap') >= 16 },
      ],
      hint: '[[justify-content: space-between; gap: 20px;]]',
      solution: { html: BOXES_HTML, css: boxes('display: flex;\n  justify-content: space-between;\n  gap: 20px;') },
    },
    {
      id: 'c-flexbox-e3',
      title: 'Idealne wyśrodkowanie',
      goal: 'Wyśrodkuj pudełka w pionie i w poziomie.',
      instructions: ['Nadaj kontenerowi [[min-height]] co najmniej [[300px]].', 'Wyśrodkuj pudełka: [[justify-content: center]] i [[align-items: center]].'],
      focus: 'css',
      starter: { html: BOXES_HTML, css: boxes('display: flex;\n  gap: 16px;') },
      checks: [
        { label: 'Kontener ma wysokość ≥ 300px', test: (c) => c.$('.kontener').offsetHeight >= 300 },
        { label: '[[justify-content: center]]', test: (c) => c.style('.kontener', 'justifyContent') === 'center' },
        { label: '[[align-items: center]]', test: (c) => c.style('.kontener', 'alignItems') === 'center' },
      ],
      hint: '[[min-height: 300px; justify-content: center; align-items: center;]]',
      solution: { html: BOXES_HTML, css: boxes('display: flex;\n  gap: 16px;\n  min-height: 300px;\n  justify-content: center;\n  align-items: center;') },
    },
    {
      id: 'c-flexbox-e4',
      title: 'Pasek nawigacji',
      goal: 'Zbuduj nowoczesny pasek menu z logo.',
      instructions: [
        'Ustaw [[nav]] jako kontener flex: logo po lewej, menu po prawej ([[space-between]]), wyrównane w pionie ([[align-items: center]]).',
        'Ustaw [[nav ul]] jako kontener flex z [[gap]] (min. 12px) i usuń kropki: [[list-style: none]].',
      ],
      focus: 'css',
      starter: {
        html: `<nav>\n  <div class="logo">MojaStrona</div>\n  <ul>\n    <li><a href="#">Start</a></li>\n    <li><a href="#">O mnie</a></li>\n    <li><a href="#">Kontakt</a></li>\n  </ul>\n</nav>\n`,
        css: `body { margin: 0; font-family: Arial, sans-serif; }\n\nnav {\n  background-color: #1e293b;\n  padding: 16px 24px;\n}\n\n.logo { color: white; font-weight: bold; font-size: 22px; }\n\nnav a { color: #e2e8f0; text-decoration: none; }\n\nnav ul {\n  margin: 0;\n  padding: 0;\n}\n`,
      },
      checks: [
        { label: '[[nav]] ma [[display: flex]] i [[space-between]]', test: (c) => c.style('nav', 'display') === 'flex' && c.style('nav', 'justifyContent') === 'space-between' },
        { label: '[[nav]] ma [[align-items: center]]', test: (c) => c.style('nav', 'alignItems') === 'center' },
        { label: 'Linki menu są w jednym rzędzie', test: (c) => c.style('nav ul', 'display') === 'flex' && sameRow(c, 'nav li') },
        { label: 'Lista ma [[gap]] ≥ 12px i brak kropek', test: (c) => c.px('nav ul', 'columnGap') >= 12 && c.style('nav li', 'listStyleType') === 'none' },
      ],
      hint: '[[nav { display: flex; justify-content: space-between; align-items: center; }]] oraz [[nav ul { display: flex; gap: 24px; list-style: none; }]]',
      solution: {
        html: `<nav>\n  <div class="logo">MojaStrona</div>\n  <ul>\n    <li><a href="#">Start</a></li>\n    <li><a href="#">O mnie</a></li>\n    <li><a href="#">Kontakt</a></li>\n  </ul>\n</nav>\n`,
        css: `body { margin: 0; font-family: Arial, sans-serif; }\n\nnav {\n  background-color: #1e293b;\n  padding: 16px 24px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n\n.logo { color: white; font-weight: bold; font-size: 22px; }\n\nnav a { color: #e2e8f0; text-decoration: none; }\n\nnav ul {\n  margin: 0;\n  padding: 0;\n  display: flex;\n  gap: 24px;\n  list-style: none;\n}\n`,
      },
    },
  ],
};

const GALLERY_HTML = `<div class="galeria">
  <div class="kafel">1</div>
  <div class="kafel">2</div>
  <div class="kafel">3</div>
  <div class="kafel">4</div>
  <div class="kafel">5</div>
  <div class="kafel">6</div>
</div>
`;

const GALLERY_CSS = `.galeria {
  /* Twoje style grid */
}

.kafel {
  background-color: #10b981;
  color: white;
  font: bold 24px sans-serif;
  padding: 24px;
  border-radius: 8px;
  text-align: center;
}
`;

const gallery = (extra) => GALLERY_CSS.replace('/* Twoje style grid */', extra);

const LAYOUT_HTML = `<div class="strona">
  <header class="naglowek">Nagłówek</header>
  <aside class="boczny">Menu boczne</aside>
  <main class="tresc">Treść główna</main>
  <footer class="stopka">Stopka</footer>
</div>
`;

const LAYOUT_CSS = `.strona {
  /* Twój układ grid */
}

.strona > * {
  padding: 20px;
  font: bold 18px sans-serif;
  color: white;
  border-radius: 6px;
}

.naglowek { background: #6366f1; }
.boczny   { background: #f59e0b; }
.tresc    { background: #10b981; min-height: 150px; }
.stopka   { background: #64748b; }
`;

export const grid = {
  id: 'c-grid',
  track: 'css',
  title: 'CSS Grid',
  subtitle: 'Układ dwuwymiarowy: kolumny, wiersze, obszary i responsywne siatki',
  icon: 'LayoutGrid',
  color: 'emerald',
  duration: '50 min',
  goals: ['Tworzysz siatki [[display: grid]]', 'Używasz jednostki [[fr]] i [[repeat()]]', 'Rozciągasz elementy na wiele komórek', 'Budujesz układ z [[grid-template-areas]]'],

  theory: [
    {
      title: 'Grid czy Flexbox?',
      body: `**CSS Grid** to system układu **dwuwymiarowego** – kontrolujesz jednocześnie **kolumny i wiersze**, jak w arkuszu kalkulacyjnym.

- **Flexbox** – jeden wymiar (rząd LUB kolumna). Idealny do menu, pasków narzędzi, wyrównywania kilku elementów
- **Grid** – dwa wymiary. Idealny do galerii, siatek kart i całego układu strony (nagłówek, panel boczny, treść, stopka)

Oba systemy świetnie się uzupełniają: często cała strona to Grid, a poszczególne komponenty w środku używają Flexboxa.`,
    },
    {
      title: 'Kolumny, wiersze i jednostka fr',
      body: `Siatkę tworzysz na kontenerze: [[display: grid]], a następnie definiujesz **kolumny**:

- [[grid-template-columns: 200px 200px 200px]] – trzy kolumny po 200px
- [[grid-template-columns: 1fr 1fr 1fr]] – trzy **równe** kolumny. [[fr]] (fraction – ułamek) to część **wolnego miejsca**
- [[grid-template-columns: 2fr 1fr]] – pierwsza kolumna dwa razy szersza
- [[grid-template-columns: 250px 1fr]] – stały panel boczny + reszta dla treści
- [[repeat(4, 1fr)]] – skrót: 4 równe kolumny

Podobnie [[grid-template-rows]] definiuje wiersze. Jeśli elementów jest więcej niż komórek, Grid **automatycznie** tworzy kolejne wiersze.

[[gap]] ustala odstęp między komórkami (lub osobno [[row-gap]] i [[column-gap]]).`,
      example: { lang: 'css', code: `.galeria {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n}` },
    },
    {
      title: 'Plac zabaw Grid',
      body: `Zmieniaj liczbę kolumn, odstęp i to, na ile kolumn rozciąga się pierwszy element.`,
      visual: 'gridplayground',
    },
    {
      title: 'Rozciąganie elementów',
      body: `Linie siatki są numerowane od 1 (lewa krawędź) – trzy kolumny mają linie 1, 2, 3, 4. Element możesz rozciągnąć:

- [[grid-column: 1 / 3]] – od linii 1 do linii 3, czyli przez **2 kolumny**
- [[grid-column: span 2]] – przez 2 kolumny, od miejsca, w którym i tak by się znalazł
- [[grid-column: 1 / -1]] – przez **całą szerokość** ([[-1]] to ostatnia linia)
- [[grid-row: span 2]] – przez 2 wiersze`,
      example: { lang: 'css', code: `.wyrozniony {\n  grid-column: span 2;\n  grid-row: span 2;\n}` },
    },
    {
      title: 'Obszary: grid-template-areas',
      body: `Najbardziej czytelny sposób budowania układu strony: **rysujesz** układ nazwami obszarów, a potem przypisujesz elementom te nazwy przez [[grid-area]].

Każdy cudzysłów to jeden wiersz, każde słowo to jedna kolumna. Powtórzenie nazwy rozciąga obszar na kilka komórek. Kropka [[.]] oznacza pustą komórkę.`,
      example: {
        lang: 'css',
        code: `.strona {
  display: grid;
  grid-template-columns: 200px 1fr;
  grid-template-areas:
    "naglowek naglowek"
    "boczny   tresc"
    "stopka   stopka";
  gap: 12px;
}

.naglowek { grid-area: naglowek; }
.boczny   { grid-area: boczny; }
.tresc    { grid-area: tresc; }
.stopka   { grid-area: stopka; }`,
      },
    },
    {
      title: 'Responsywna siatka bez media queries',
      body: `Magiczna linijka, którą warto zapamiętać:

[[grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));]]

- [[minmax(200px, 1fr)]] – kolumna ma co najmniej 200px, a maksymalnie równą część wolnego miejsca
- [[auto-fit]] – zmieść **tyle kolumn, ile się da**

Efekt: na szerokim ekranie 5 kolumn, na tablecie 3, na telefonie 1 – bez ani jednego media query! ([[auto-fill]] działa podobnie, ale zostawia puste kolumny, gdy elementów jest mało.)

Wyrównanie w komórkach: [[justify-items]] (poziomo) i [[align-items]] (pionowo), a [[place-items: center]] wyśrodkowuje w obu osiach.`,
    },
  ],

  cheatsheet: [
    { title: 'Siatka 3 kolumn', lang: 'css', code: `.siatka {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n}` },
    { title: 'Panel + treść', lang: 'css', code: `.strona {\n  display: grid;\n  grid-template-columns: 250px 1fr;\n}` },
    { title: 'Rozciąganie', lang: 'css', code: `.duzy { grid-column: span 2; }\n.pelny { grid-column: 1 / -1; }` },
    { title: 'Obszary', lang: 'css', code: `grid-template-areas:\n  "a a"\n  "b c";\n\n.x { grid-area: a; }` },
    { title: 'Auto-responsywna galeria', lang: 'css', code: `grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));` },
  ],

  exercises: [
    {
      id: 'c-grid-e1',
      title: 'Pierwsza siatka',
      goal: 'Ułóż 6 kafelków w siatce 3 × 2.',
      instructions: [
        'Nadaj [[.galeria]] [[display: grid]].',
        'Utwórz **3 równe kolumny**: [[grid-template-columns: repeat(3, 1fr)]].',
        'Dodaj [[gap]] (min. 10px).',
      ],
      focus: 'css',
      starter: { html: GALLERY_HTML, css: GALLERY_CSS },
      checks: [
        { label: '[[.galeria]] ma [[display: grid]]', test: (c) => c.style('.galeria', 'display') === 'grid' },
        { label: 'Siatka ma 3 kolumny', test: (c) => c.tracks('.galeria') === 3 },
        { label: 'Kolumny są równe', test: (c) => { const w = c.style('.galeria', 'gridTemplateColumns').split(' ').map(parseFloat); return w.length === 3 && Math.max(...w) - Math.min(...w) < 1; } },
        { label: '[[gap]] ≥ 10px', test: (c) => c.px('.galeria', 'columnGap') >= 10 && c.px('.galeria', 'rowGap') >= 10 },
      ],
      hint: '[[display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;]]',
      solution: { html: GALLERY_HTML, css: gallery('display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;') },
    },
    {
      id: 'c-grid-e2',
      title: 'Wyróżniony kafelek',
      goal: 'Rozciągnij pierwszy element na kilka komórek.',
      instructions: [
        'Pierwszy kafelek ma klasę [[wyrozniony]]. Rozciągnij go na **2 kolumny**: [[grid-column: span 2]].',
        'Bonus: rozciągnij go też na 2 wiersze ([[grid-row: span 2]]).',
      ],
      focus: 'css',
      starter: { html: GALLERY_HTML.replace('<div class="kafel">1</div>', '<div class="kafel wyrozniony">1</div>'), css: gallery('display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;') + `\n.wyrozniony {\n  background-color: #f59e0b;\n}\n` },
      checks: [
        { label: 'Wyróżniony kafelek zajmuje 2 kolumny', test: (c) => { const a = c.$('.wyrozniony').offsetWidth; const b = c.$$('.kafel')[2].offsetWidth; return a > b * 1.8; } },
        { label: 'Użyto [[grid-column]]', test: (c) => c.hasDecl(/\.wyrozniony/, 'grid-column-end') || c.hasDecl(/\.wyrozniony/, 'grid-column') },
      ],
      hint: '[[.wyrozniony { grid-column: span 2; }]]',
      solution: { html: GALLERY_HTML.replace('<div class="kafel">1</div>', '<div class="kafel wyrozniony">1</div>'), css: gallery('display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;') + `\n.wyrozniony {\n  background-color: #f59e0b;\n  grid-column: span 2;\n  grid-row: span 2;\n}\n` },
    },
    {
      id: 'c-grid-e3',
      title: 'Układ strony z obszarami',
      goal: 'Zbuduj klasyczny układ strony z grid-template-areas.',
      instructions: [
        'Nadaj [[.strona]] [[display: grid]], dwie kolumny ([[200px 1fr]]) i [[gap]].',
        'Narysuj układ: nagłówek na całą szerokość, pod nim menu boczne i treść obok siebie, na dole stopka na całą szerokość ([[grid-template-areas]]).',
        'Przypisz każdemu elementowi obszar właściwością [[grid-area]].',
      ],
      focus: 'css',
      starter: { html: LAYOUT_HTML, css: LAYOUT_CSS },
      checks: [
        { label: '[[.strona]] ma [[display: grid]] i 2 kolumny', test: (c) => c.style('.strona', 'display') === 'grid' && c.tracks('.strona') === 2 },
        { label: 'Użyto [[grid-template-areas]]', test: (c) => c.style('.strona', 'gridTemplateAreas') !== 'none' },
        { label: 'Nagłówek i stopka mają pełną szerokość', test: (c) => { const w = c.$('.strona').clientWidth; return c.$('.naglowek').offsetWidth >= w - 2 && c.$('.stopka').offsetWidth >= w - 2; } },
        { label: 'Menu boczne i treść są obok siebie', test: (c) => sameRow(c, '.boczny, .tresc') && c.$('.boczny').getBoundingClientRect().left < c.$('.tresc').getBoundingClientRect().left },
        { label: 'Stopka jest na dole', test: (c) => c.$('.stopka').getBoundingClientRect().top > c.$('.tresc').getBoundingClientRect().top },
      ],
      hint: 'Zajrzyj do przykładu „Obszary: grid-template-areas” w teorii – możesz go wstawić przyciskiem.',
      solution: {
        html: LAYOUT_HTML,
        css: LAYOUT_CSS.replace(
          '/* Twój układ grid */',
          `display: grid;\n  grid-template-columns: 200px 1fr;\n  grid-template-areas:\n    "naglowek naglowek"\n    "boczny   tresc"\n    "stopka   stopka";\n  gap: 12px;`,
        ) + `\n.naglowek { grid-area: naglowek; }\n.boczny   { grid-area: boczny; }\n.tresc    { grid-area: tresc; }\n.stopka   { grid-area: stopka; }\n`,
      },
    },
    {
      id: 'c-grid-e4',
      title: 'Galeria auto-responsywna',
      goal: 'Siatka sama dopasuje liczbę kolumn do ekranu.',
      instructions: [
        'Ustaw [[.galeria]] jako grid z kolumnami [[repeat(auto-fit, minmax(150px, 1fr))]].',
        'Przełącz podgląd na telefon – kolumn będzie mniej, bez żadnego media query!',
      ],
      focus: 'css',
      starter: { html: GALLERY_HTML, css: gallery('display: grid;\n  gap: 12px;\n  /* grid-template-columns z auto-fit i minmax */') },
      checks: [
        { label: 'Użyto [[auto-fit]] lub [[auto-fill]] z [[minmax()]]', test: (c) => c.rawDecl(/\.galeria/, 'grid-template-columns').some((v) => /auto-(fit|fill)/.test(v) && /minmax\(/.test(v)) },
        { label: 'Na komputerze są min. 4 kolumny', test: (c) => c.tracks('.galeria') >= 4 },
        { label: 'Na telefonie (375px) są maks. 2 kolumny', test: (c) => c.atWidth(375, (m) => m.tracks('.galeria') <= 2 && m.tracks('.galeria') >= 1) },
      ],
      hint: '[[grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));]]',
      solution: { html: GALLERY_HTML, css: gallery('display: grid;\n  gap: 12px;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));') },
    },
  ],
};

export const responsywnosc = {
  id: 'c-responsywnosc',
  track: 'css',
  title: 'Responsywność i media queries',
  subtitle: 'Strony dopasowane do każdego ekranu: viewport, elastyczne układy, @media',
  icon: 'Smartphone',
  color: 'blue',
  duration: '45 min',
  goals: ['Rozumiesz podejście mobile first', 'Tworzysz elastyczne obrazy i układy', 'Piszesz media queries', 'Obsługujesz tryb ciemny'],

  theory: [
    {
      title: 'Czym jest strona responsywna?',
      body: `**Responsywna** (RWD – Responsive Web Design) strona dopasowuje układ do szerokości ekranu: na komputerze trzy kolumny, na tablecie dwie, na telefonie jedna. Ponad połowa ruchu w internecie pochodzi z telefonów, a Google lepiej ocenia strony przyjazne urządzeniom mobilnym.

Trzy filary responsywności:
- **elastyczne układy** – szerokości w [[%]], [[fr]], [[max-width]] zamiast sztywnych pikseli
- **elastyczne media** – obrazy, które nie wychodzą poza ekran
- **media queries** – różne style dla różnych ekranów`,
    },
    {
      title: 'Meta viewport',
      body: `Bez tej linijki w [[<head>]] telefon „udaje” ekran komputera i pomniejsza stronę – responsywne style nie zadziałają:

[[<meta name="viewport" content="width=device-width, initial-scale=1.0">]]

(W Live Studio jest dodawana automatycznie, ale w swoich projektach pamiętaj o niej zawsze!)`,
    },
    {
      title: 'Elastyczne obrazy i kontenery',
      body: `- [[img { max-width: 100%; height: auto; }]] – obrazek nigdy nie będzie szerszy niż jego kontener, a proporcje zostaną zachowane
- [[max-width]] zamiast [[width]] dla kontenerów: [[.kontener { max-width: 1100px; margin: 0 auto; padding: 0 16px; }]] – na dużym ekranie wyśrodkowany, na małym zajmuje całą szerokość z marginesem
- unikaj sztywnych szerokości w pikselach dla dużych elementów – to najczęstsza przyczyna **poziomego przewijania** na telefonie`,
    },
    {
      title: 'Media queries',
      body: `Media query to blok stylów, który działa **tylko wtedy**, gdy spełniony jest warunek – najczęściej dotyczący szerokości okna:

- [[@media (max-width: 600px) { ... }]] – gdy okno ma **najwyżej** 600px (małe ekrany)
- [[@media (min-width: 768px) { ... }]] – gdy okno ma **co najmniej** 768px (większe ekrany)
- warunki można łączyć: [[@media (min-width: 600px) and (max-width: 900px)]]

Typowe progi (breakpoints): ok. **600px** (telefon/tablet), **900px** (tablet/laptop), **1200px** (duże ekrany). Nie trzymaj się ich ślepo – dodawaj próg tam, gdzie **Twój** układ zaczyna źle wyglądać.

Media queries umieszczaj zwykle na **końcu** arkusza, bo muszą nadpisać wcześniejsze reguły (kolejność ma znaczenie!).`,
      example: { lang: 'css', code: `.kolumny {\n  display: flex;\n  gap: 20px;\n}\n\n@media (max-width: 600px) {\n  .kolumny {\n    flex-direction: column;\n  }\n}` },
    },
    {
      title: 'Mobile first',
      body: `Podejście **mobile first** (najpierw telefon) zaleca:

- style **bazowe** (poza media queries) piszesz dla **telefonu** – zwykle prosty układ w jednej kolumnie
- media queries z [[min-width]] **dodają** komplikacje dla większych ekranów

Zalety: kod dla telefonów jest prostszy i szybszy, a zmuszasz się do przemyślenia, co jest najważniejsze na stronie.`,
      example: { lang: 'css', code: `/* telefon (bazowo) */\nh1 { font-size: 1.5rem; }\n.siatka { display: grid; gap: 16px; }\n\n/* tablet i większe */\n@media (min-width: 768px) {\n  h1 { font-size: 2.5rem; }\n  .siatka { grid-template-columns: 1fr 1fr; }\n}` },
    },
    {
      title: 'Inne zapytania: tryb ciemny, druk, ruch',
      body: `Media queries potrafią więcej niż sprawdzanie szerokości:

- [[@media (prefers-color-scheme: dark)]] – użytkownik ma włączony **tryb ciemny** w systemie
- [[@media (prefers-reduced-motion: reduce)]] – użytkownik prosi o ograniczenie animacji (np. przez chorobę lokomocyjną)
- [[@media (orientation: landscape)]] – ekran ułożony poziomo
- [[@media print]] – style do **druku** (np. ukrycie menu i reklam)

Testowanie: w narzędziach deweloperskich ([[F12]]) włącz tryb urządzeń ([[Ctrl + Shift + M]]) – możesz symulować różne telefony. W Live Studio użyj przełącznika komputer/tablet/telefon.`,
      example: { lang: 'css', code: `@media (prefers-color-scheme: dark) {\n  body {\n    background-color: #0f172a;\n    color: #e2e8f0;\n  }\n}\n\n@media print {\n  nav { display: none; }\n}` },
    },
  ],

  cheatsheet: [
    { title: 'Meta viewport', lang: 'html', code: `<meta name="viewport" content="width=device-width, initial-scale=1.0">` },
    { title: 'Elastyczne obrazy', lang: 'css', code: `img {\n  max-width: 100%;\n  height: auto;\n}` },
    { title: 'Media query (max-width)', lang: 'css', code: `@media (max-width: 600px) {\n  .kolumny { flex-direction: column; }\n}` },
    { title: 'Mobile first (min-width)', lang: 'css', code: `@media (min-width: 768px) {\n  h1 { font-size: 2.5rem; }\n}` },
    { title: 'Tryb ciemny', lang: 'css', code: `@media (prefers-color-scheme: dark) {\n  body { background: #0f172a; color: #e2e8f0; }\n}` },
  ],

  exercises: [
    {
      id: 'c-responsywnosc-e1',
      title: 'Bez poziomego przewijania',
      goal: 'Napraw stronę, która „rozjeżdża się” na telefonie.',
      instructions: [
        'Obrazek ma 800px szerokości i wychodzi poza ekran telefonu. Dodaj [[img { max-width: 100%; height: auto; }]].',
        'Kontener [[.kontener]] ma sztywne [[width: 700px]] – zamień je na [[max-width]].',
        'Przełącz podgląd na telefon i sprawdź efekt.',
      ],
      focus: 'css',
      starter: {
        html: `<div class="kontener">\n  <h1>Wakacje nad morzem</h1>\n  <img src="https://picsum.photos/seed/morze/800/400" alt="Plaża i spokojne morze o zachodzie słońca" width="800" height="400">\n  <p>Tegoroczne wakacje spędziliśmy na Helu.</p>\n</div>\n`,
        css: `body { margin: 0; font-family: sans-serif; }\n\n.kontener {\n  width: 700px;\n  margin: 0 auto;\n  padding: 0 16px;\n}\n`,
      },
      checks: [
        { label: 'Obrazki mają [[max-width: 100%]]', test: (c) => c.style('img', 'maxWidth') === '100%' },
        { label: 'Kontener używa [[max-width]]', test: (c) => c.hasDecl(/\.kontener/, 'max-width') && !c.rawDecl(/\.kontener/, 'width').length },
        { label: 'Na telefonie (375px) brak poziomego przewijania', test: (c) => c.atWidth(375, (m) => m.doc.documentElement.scrollWidth <= 376) },
        { label: 'Obrazek zachowuje proporcje ([[height: auto]])', test: (c) => c.atWidth(375, (m) => { const i = m.$('img'); return Math.abs(i.offsetWidth / i.offsetHeight - 2) < 0.1; }) },
      ],
      hint: '[[img { max-width: 100%; height: auto; }]], a w [[.kontener]] zmień [[width: 700px]] na [[max-width: 700px]].',
      solution: {
        html: `<div class="kontener">\n  <h1>Wakacje nad morzem</h1>\n  <img src="https://picsum.photos/seed/morze/800/400" alt="Plaża i spokojne morze o zachodzie słońca" width="800" height="400">\n  <p>Tegoroczne wakacje spędziliśmy na Helu.</p>\n</div>\n`,
        css: `body { margin: 0; font-family: sans-serif; }\n\n.kontener {\n  max-width: 700px;\n  margin: 0 auto;\n  padding: 0 16px;\n}\n\nimg {\n  max-width: 100%;\n  height: auto;\n}\n`,
      },
    },
    {
      id: 'c-responsywnosc-e2',
      title: 'Kolumny na telefonie',
      goal: 'Ułóż kolumny jedna pod drugą na wąskich ekranach.',
      instructions: [
        'Trzy kolumny stoją obok siebie (Flexbox). Na telefonie są za wąskie.',
        'Dodaj media query [[@media (max-width: 600px)]], w którym [[.kolumny]] dostaje [[flex-direction: column]].',
      ],
      focus: 'css',
      starter: {
        html: `<div class="kolumny">\n  <div class="kolumna">Szybka dostawa</div>\n  <div class="kolumna">Bezpieczne płatności</div>\n  <div class="kolumna">Zwrot do 30 dni</div>\n</div>\n`,
        css: `.kolumny {\n  display: flex;\n  gap: 16px;\n  font-family: sans-serif;\n}\n\n.kolumna {\n  flex: 1;\n  padding: 24px;\n  background-color: #e0f2fe;\n  border-radius: 8px;\n}\n\n/* media query */\n`,
      },
      checks: [
        { label: 'Jest media query z [[max-width]]', test: (c) => c.mediaRules().some((m) => /max-width/.test(m.media.mediaText) && m.cssRules.length) },
        { label: 'Na komputerze kolumny są obok siebie', test: (c) => sameRow(c, '.kolumna') },
        { label: 'Na telefonie (375px) kolumny są jedna pod drugą', test: (c) => c.atWidth(375, (m) => stacked(m, '.kolumna')) },
      ],
      hint: '[[@media (max-width: 600px) { .kolumny { flex-direction: column; } }]]',
      solution: {
        html: `<div class="kolumny">\n  <div class="kolumna">Szybka dostawa</div>\n  <div class="kolumna">Bezpieczne płatności</div>\n  <div class="kolumna">Zwrot do 30 dni</div>\n</div>\n`,
        css: `.kolumny {\n  display: flex;\n  gap: 16px;\n  font-family: sans-serif;\n}\n\n.kolumna {\n  flex: 1;\n  padding: 24px;\n  background-color: #e0f2fe;\n  border-radius: 8px;\n}\n\n@media (max-width: 600px) {\n  .kolumny {\n    flex-direction: column;\n  }\n}\n`,
      },
    },
    {
      id: 'c-responsywnosc-e3',
      title: 'Mobile first',
      goal: 'Napisz style najpierw dla telefonu, potem dla komputera.',
      instructions: [
        'Bazowo (dla telefonu) nadaj [[h1]] rozmiar [[1.5rem]], a [[.siatka]] – [[display: grid]] z jedną kolumną.',
        'W media query [[@media (min-width: 768px)]] powiększ [[h1]] (np. [[2.5rem]]) i ustaw [[.siatka]] na 2 kolumny.',
      ],
      focus: 'css',
      starter: {
        html: `<h1>Nasze usługi</h1>\n<div class="siatka">\n  <div class="usluga">Projektowanie stron</div>\n  <div class="usluga">Grafika</div>\n  <div class="usluga">Social media</div>\n  <div class="usluga">Fotografia</div>\n</div>\n`,
        css: `body { font-family: sans-serif; }\n\n.siatka { gap: 12px; }\n\n.usluga {\n  padding: 20px;\n  background-color: #fef3c7;\n  border-radius: 8px;\n}\n`,
      },
      checks: [
        { label: 'Jest media query z [[min-width]]', test: (c) => c.mediaRules().some((m) => /min-width/.test(m.media.mediaText) && m.cssRules.length) },
        { label: 'Na telefonie [[h1]] jest mniejszy niż na komputerze', test: (c) => c.atWidth(375, (m) => m.px('h1', 'fontSize')) < c.px('h1', 'fontSize') },
        { label: 'Na telefonie siatka ma 1 kolumnę', test: (c) => c.atWidth(375, (m) => m.style('.siatka', 'display') === 'grid' && m.tracks('.siatka') === 1) },
        { label: 'Na komputerze siatka ma 2 kolumny', test: (c) => c.tracks('.siatka') === 2 },
      ],
      hint: 'Bazowo: [[h1 { font-size: 1.5rem; } .siatka { display: grid; }]]. Potem: [[@media (min-width: 768px) { h1 { font-size: 2.5rem; } .siatka { grid-template-columns: 1fr 1fr; } }]]',
      solution: {
        html: `<h1>Nasze usługi</h1>\n<div class="siatka">\n  <div class="usluga">Projektowanie stron</div>\n  <div class="usluga">Grafika</div>\n  <div class="usluga">Social media</div>\n  <div class="usluga">Fotografia</div>\n</div>\n`,
        css: `body { font-family: sans-serif; }\n\nh1 { font-size: 1.5rem; }\n\n.siatka {\n  display: grid;\n  gap: 12px;\n}\n\n.usluga {\n  padding: 20px;\n  background-color: #fef3c7;\n  border-radius: 8px;\n}\n\n@media (min-width: 768px) {\n  h1 { font-size: 2.5rem; }\n\n  .siatka {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n`,
      },
    },
    {
      id: 'c-responsywnosc-e4',
      title: 'Tryb ciemny',
      goal: 'Dostosuj stronę do systemowego trybu ciemnego.',
      instructions: [
        'Dodaj media query [[@media (prefers-color-scheme: dark)]].',
        'W nim nadaj [[body]] ciemne tło i jasny tekst.',
        'Włącz tryb ciemny w systemie (lub w narzędziach deweloperskich: Rendering → Emulate CSS prefers-color-scheme) i sprawdź efekt.',
      ],
      focus: 'css',
      starter: { html: `<h1>Dziennik czytelnika</h1>\n<p>Wieczorem lepiej czyta się w trybie ciemnym.</p>\n`, css: `body {\n  background-color: white;\n  color: #1f2937;\n  font-family: sans-serif;\n}\n` },
      checks: [
        { label: 'Jest media query [[prefers-color-scheme: dark]]', test: (c) => c.mediaRules().some((m) => /prefers-color-scheme:\s*dark/.test(m.media.mediaText)) },
        {
          label: 'W trybie ciemnym [[body]] ma ciemne tło i jasny tekst',
          test: (c) => {
            const m = c.mediaRules().find((x) => /prefers-color-scheme:\s*dark/.test(x.media.mediaText));
            if (!m) return false;
            const r = Array.from(m.cssRules).find((x) => /(^|[\s,])body($|[\s,])/.test(x.selectorText || ''));
            if (!r) return false;
            const probe = c.doc.createElement('div');
            probe.style.backgroundColor = r.style.backgroundColor || r.style.background;
            probe.style.color = r.style.color;
            c.doc.body.appendChild(probe);
            const ok = c.luminance(c.win.getComputedStyle(probe).backgroundColor) < 0.35 && c.luminance(c.win.getComputedStyle(probe).color) > 0.6;
            probe.remove();
            return ok;
          },
        },
      ],
      hint: '[[@media (prefers-color-scheme: dark) { body { background-color: #0f172a; color: #e2e8f0; } }]]',
      solution: {
        html: `<h1>Dziennik czytelnika</h1>\n<p>Wieczorem lepiej czyta się w trybie ciemnym.</p>\n`,
        css: `body {\n  background-color: white;\n  color: #1f2937;\n  font-family: sans-serif;\n}\n\n@media (prefers-color-scheme: dark) {\n  body {\n    background-color: #0f172a;\n    color: #e2e8f0;\n  }\n}\n`,
      },
    },
  ],
};

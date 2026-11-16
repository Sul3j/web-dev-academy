// Ścieżka CSS, część 2: tła i obramowanie, model pudełkowy, pozycjonowanie
import { allSides } from './helpers';

export const tla = {
  id: 'c-tla',
  track: 'css',
  title: 'Tła i obramowanie',
  subtitle: 'Kolory i obrazy w tle, gradienty, ramki, zaokrąglenia i cienie',
  icon: 'Frame',
  color: 'pink',
  duration: '40 min',
  goals: ['Ustawiasz obrazy i gradienty w tle', 'Kontrolujesz rozmiar i pozycję tła', 'Tworzysz ramki i zaokrąglenia', 'Dodajesz cienie'],

  theory: [
    {
      title: 'Kolor i obraz w tle',
      body: `- [[background-color]] – kolor tła
- [[background-image: url("obraz.jpg")]] – obraz w tle (ścieżka lub pełny adres)

Obraz w tle to element **dekoracyjny** – nie ma tekstu alternatywnego. Jeśli obraz niesie treść (np. zdjęcie produktu), użyj [[<img>]] w HTML. Warto też ustawić kolor tła jako „zapas” na czas ładowania obrazka.`,
    },
    {
      title: 'Kontrola obrazu w tle',
      body: `- [[background-size]]: [[cover]] – obraz **wypełnia** cały element (może zostać przycięty); [[contain]] – **cały obraz** jest widoczny (mogą zostać puste pasy); albo konkretny rozmiar, np. [[100px auto]]
- [[background-position]]: [[center]], [[top right]], [[50% 20%]] – który fragment obrazu ma być widoczny
- [[background-repeat]]: [[no-repeat]], [[repeat]] (domyślnie – kafelkowanie), [[repeat-x]]
- [[background-attachment: fixed]] – tło stoi w miejscu podczas przewijania (efekt paralaksy)

Skrót [[background]] łączy wszystko w jednej linii.`,
      example: { lang: 'css', code: `.hero {\n  background-image: url("https://picsum.photos/seed/miasto/1200/600");\n  background-size: cover;\n  background-position: center;\n  background-repeat: no-repeat;\n  min-height: 300px;\n}\n\n/* skrót */\n.hero { background: #333 url("tlo.jpg") center / cover no-repeat; }` },
    },
    {
      title: 'Gradienty',
      body: `Gradient to płynne przejście kolorów – generowane przez przeglądarkę, więc nie trzeba pobierać pliku. Technicznie jest **obrazem**, dlatego ustawiamy go przez [[background-image]] (lub [[background]]).

- [[linear-gradient(kierunek, kolor1, kolor2, ...)]] – liniowy. Kierunek: [[to right]], [[to bottom right]] lub kąt [[135deg]]
- [[radial-gradient(circle, kolor1, kolor2)]] – promienisty, od środka
- Punkty zatrzymania: [[linear-gradient(90deg, red 0%, red 50%, blue 50%)]] tworzy ostrą granicę

Gradient i obraz można łączyć warstwami (oddzielone przecinkiem) – np. przyciemniający gradient na zdjęciu.`,
      example: { lang: 'css', code: `.baner {\n  background-image: linear-gradient(135deg, #6366f1, #ec4899);\n}\n\n.hero {\n  background-image:\n    linear-gradient(rgba(0,0,0,.5), rgba(0,0,0,.5)),\n    url("zdjecie.jpg");\n}` },
    },
    {
      title: 'Ramki: border',
      body: `Ramka ma trzy cechy: **grubość**, **styl** i **kolor** – zapisywane razem w skrócie: [[border: 2px solid #6366f1;]]

- Style: [[solid]] (ciągła), [[dashed]] (kreski), [[dotted]] (kropki), [[double]] (podwójna), [[none]]
- Pojedyncze boki: [[border-top]], [[border-right]], [[border-bottom]], [[border-left]]
- Pojedyncze cechy: [[border-width]], [[border-style]], [[border-color]]

Bez stylu ramka **nie pojawi się** – [[border: 2px red]] nic nie da, bo domyślny styl to [[none]].

[[outline]] wygląda podobnie, ale nie zajmuje miejsca w układzie i nie ma zaokrągleń per róg – przeglądarki używają go do zaznaczania elementu z fokusem klawiatury.`,
    },
    {
      title: 'Zaokrąglenia: border-radius',
      body: `[[border-radius]] zaokrągla rogi elementu (także tło i obrazek):

- [[border-radius: 8px]] – wszystkie rogi
- [[border-radius: 20px 0]] – lewy górny i prawy dolny / pozostałe
- [[border-radius: 50%]] – na kwadracie daje **koło** (np. zdjęcie profilowe)
- [[border-radius: 999px]] – kształt „pigułki” dla przycisków`,
    },
    {
      title: 'Cienie: box-shadow',
      body: `[[box-shadow: X Y rozmycie rozciągnięcie kolor]]

- **X, Y** – przesunięcie cienia w poziomie i pionie
- **rozmycie** – im większe, tym bardziej miękki cień
- **rozciągnięcie** (opcjonalne) – powiększa/zmniejsza cień
- [[inset]] – cień wewnątrz elementu

Subtelne cienie z niską przezroczystością wyglądają najbardziej naturalnie. Można podać kilka cieni po przecinku.`,
      example: { lang: 'css', code: `.karta {\n  border-radius: 12px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);\n}\n\n.karta:hover {\n  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);\n}` },
    },
  ],

  cheatsheet: [
    { title: 'Obraz w tle', lang: 'css', code: `background-image: url("obraz.jpg");\nbackground-size: cover;\nbackground-position: center;\nbackground-repeat: no-repeat;` },
    { title: 'Gradient', lang: 'css', code: `background-image: linear-gradient(135deg, #6366f1, #ec4899);` },
    { title: 'Ramka i zaokrąglenie', lang: 'css', code: `border: 2px solid #6366f1;\nborder-left: 5px solid gold;\nborder-radius: 12px;` },
    { title: 'Cień', lang: 'css', code: `box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);` },
    { title: 'Okrągłe zdjęcie', lang: 'css', code: `.awatar {\n  width: 120px;\n  height: 120px;\n  border-radius: 50%;\n}` },
  ],

  exercises: [
    {
      id: 'c-tla-e1',
      title: 'Baner z gradientem',
      goal: 'Utwórz baner z gradientowym tłem.',
      instructions: [
        'Nadaj [[.baner]] tło z gradientem liniowym [[linear-gradient(...)]] z co najmniej dwoma kolorami.',
        'Ustaw biały kolor tekstu i [[padding]] (min. 24px).',
      ],
      focus: 'css',
      starter: { html: `<div class="baner">\n  <h1>Dzień Programisty</h1>\n  <p>Warsztaty, konkursy i pizza!</p>\n</div>\n`, css: `.baner {\n  font-family: sans-serif;\n  text-align: center;\n}\n` },
      checks: [
        { label: 'Tło to gradient liniowy', test: (c) => /linear-gradient/.test(c.style('.baner', 'backgroundImage')) },
        { label: 'Tekst jest biały', test: (c) => c.isWhite(c.style('.baner', 'color')) },
        { label: '[[padding]] ≥ 24px', test: (c) => allSides(c, '.baner', 'padding', 24) },
      ],
      hint: '[[background-image: linear-gradient(135deg, #6366f1, #ec4899); color: white; padding: 32px;]]',
      solution: { html: `<div class="baner">\n  <h1>Dzień Programisty</h1>\n  <p>Warsztaty, konkursy i pizza!</p>\n</div>\n`, css: `.baner {\n  font-family: sans-serif;\n  text-align: center;\n  background-image: linear-gradient(135deg, #6366f1, #ec4899);\n  color: white;\n  padding: 32px;\n}\n` },
    },
    {
      id: 'c-tla-e2',
      title: 'Zdjęcie w tle',
      goal: 'Zbuduj sekcję hero ze zdjęciem w tle.',
      instructions: [
        'Nadaj [[.hero]] obraz w tle: [[url("https://picsum.photos/seed/miasto/1200/600")]].',
        'Ustaw [[background-size: cover]] i [[background-position: center]].',
        'Nadaj sekcji wysokość min. 300px ([[min-height]]).',
      ],
      focus: 'css',
      starter: { html: `<section class="hero">\n  <h1>Odkryj miasto nocą</h1>\n</section>\n`, css: `.hero {\n  color: white;\n  font-family: sans-serif;\n  padding: 24px;\n  background-color: #1e293b;\n}\n` },
      checks: [
        { label: 'Tło zawiera obraz [[url(...)]]', test: (c) => /url\(/.test(c.style('.hero', 'backgroundImage')) },
        { label: '[[background-size: cover]]', test: (c) => c.style('.hero', 'backgroundSize') === 'cover' },
        { label: 'Tło wyśrodkowane', test: (c) => /50% 50%/.test(c.style('.hero', 'backgroundPosition')) },
        { label: 'Wysokość ≥ 300px', test: (c) => c.$('.hero').offsetHeight >= 300 },
      ],
      hint: '[[background-image: url("..."); background-size: cover; background-position: center; min-height: 300px;]]',
      solution: { html: `<section class="hero">\n  <h1>Odkryj miasto nocą</h1>\n</section>\n`, css: `.hero {\n  color: white;\n  font-family: sans-serif;\n  padding: 24px;\n  background-color: #1e293b;\n  background-image: url("https://picsum.photos/seed/miasto/1200/600");\n  background-size: cover;\n  background-position: center;\n  min-height: 300px;\n}\n` },
    },
    {
      id: 'c-tla-e3',
      title: 'Awatar i cytat',
      goal: 'Użyj zaokrągleń i ramek pojedynczych boków.',
      instructions: [
        'Zrób z obrazka [[.awatar]] koło: [[border-radius: 50%]] oraz dodaj ramkę min. 3px.',
        'Cytatowi [[.cytat]] dodaj **tylko lewą** ramkę ([[border-left]]) o grubości min. 4px.',
      ],
      focus: 'css',
      starter: {
        html: `<img class="awatar" src="https://picsum.photos/seed/portret/150/150" alt="Portret autorki bloga" width="150" height="150">\n<blockquote class="cytat">Kod jest jak humor. Jeśli trzeba go tłumaczyć – jest zły.</blockquote>\n`,
        css: `.cytat {\n  font-style: italic;\n  padding-left: 16px;\n}\n`,
      },
      checks: [
        { label: 'Awatar jest okrągły ([[50%]])', test: (c) => /50%/.test(c.style('.awatar', 'borderTopLeftRadius')) || c.px('.awatar', 'borderTopLeftRadius') >= 75 },
        { label: 'Awatar ma ramkę ≥ 3px', test: (c) => allSides(c, '.awatar', 'border', 3) && c.style('.awatar', 'borderTopStyle') !== 'none' },
        { label: 'Cytat ma lewą ramkę ≥ 4px', test: (c) => c.px('.cytat', 'borderLeftWidth') >= 4 && c.style('.cytat', 'borderLeftStyle') !== 'none' },
        { label: 'Cytat nie ma pozostałych ramek', test: (c) => ['Top', 'Right', 'Bottom'].every((s) => c.px('.cytat', `border${s}Width`) === 0) },
      ],
      hint: '[[.awatar { border-radius: 50%; border: 4px solid #6366f1; }]] i [[.cytat { border-left: 5px solid #f59e0b; }]]',
      solution: {
        html: `<img class="awatar" src="https://picsum.photos/seed/portret/150/150" alt="Portret autorki bloga" width="150" height="150">\n<blockquote class="cytat">Kod jest jak humor. Jeśli trzeba go tłumaczyć – jest zły.</blockquote>\n`,
        css: `.awatar {\n  border-radius: 50%;\n  border: 4px solid #6366f1;\n}\n\n.cytat {\n  font-style: italic;\n  padding-left: 16px;\n  border-left: 5px solid #f59e0b;\n}\n`,
      },
    },
    {
      id: 'c-tla-e4',
      title: 'Karta z cieniem',
      goal: 'Zaprojektuj elegancką kartę.',
      instructions: ['Nadaj [[.karta]] białe tło, zaokrąglone rogi (min. 8px) i [[padding]].', 'Dodaj delikatny cień [[box-shadow]].'],
      focus: 'css',
      starter: { html: `<div class="karta">\n  <h2>Kurs CSS</h2>\n  <p>Od zera do własnej strony.</p>\n</div>\n`, css: `body {\n  background-color: #f1f5f9;\n  font-family: sans-serif;\n  padding: 24px;\n}\n` },
      checks: [
        { label: 'Karta ma białe tło', test: (c) => c.isWhite(c.style('.karta', 'backgroundColor')) },
        { label: 'Rogi zaokrąglone ≥ 8px', test: (c) => c.px('.karta', 'borderTopLeftRadius') >= 8 },
        { label: 'Karta ma [[padding]] ≥ 12px', test: (c) => allSides(c, '.karta', 'padding', 12) },
        { label: 'Karta ma cień', test: (c) => c.style('.karta', 'boxShadow') !== 'none' },
      ],
      hint: '[[.karta { background-color: white; border-radius: 12px; padding: 20px; box-shadow: 0 4px 12px rgba(0,0,0,.1); }]]',
      solution: { html: `<div class="karta">\n  <h2>Kurs CSS</h2>\n  <p>Od zera do własnej strony.</p>\n</div>\n`, css: `body {\n  background-color: #f1f5f9;\n  font-family: sans-serif;\n  padding: 24px;\n}\n\n.karta {\n  background-color: white;\n  border-radius: 12px;\n  padding: 20px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);\n}\n` },
    },
  ],
};

const CARD_HTML = `<div class="karta">
  <h2>Kurs HTML i CSS</h2>
  <p>Naucz się tworzyć strony internetowe od zera – krok po kroku.</p>
</div>
`;

export const pudelkowy = {
  id: 'c-pudelkowy',
  track: 'css',
  title: 'Model pudełkowy (Box Model)',
  subtitle: 'Treść, padding, border, margin, wymiary, box-sizing i overflow',
  icon: 'Box',
  color: 'amber',
  duration: '40 min',
  goals: ['Rozumiesz model pudełkowy', 'Ustawiasz [[padding]], [[border]], [[margin]]', 'Wyśrodkowujesz blok przez [[margin: auto]]', 'Znasz [[box-sizing]] i [[overflow]]'],

  theory: [
    {
      title: 'Każdy element to pudełko',
      body: `Przeglądarka traktuje **każdy** element HTML jak prostokątne pudełko. Pudełko składa się z czterech warstw – od środka:

- **content** (treść) – tekst, obrazek; jego rozmiar to [[width]] i [[height]]
- **padding** (dopełnienie) – odstęp **wewnątrz** pudełka, między treścią a ramką. Ma kolor tła elementu
- **border** (ramka) – linia wokół paddingu
- **margin** (margines) – odstęp **na zewnątrz**, od sąsiednich elementów. Zawsze przezroczysty

Najedź na warstwy schematu poniżej. W narzędziach deweloperskich ([[F12]]) zobaczysz taki sam schemat dla każdego elementu strony.`,
      visual: 'boxmodel',
    },
    {
      title: 'padding i margin – zapis skrócony',
      body: `Odstępy możesz ustawić osobno dla każdej strony ([[padding-top]], [[margin-left]]…) albo skrótem z 1–4 wartościami. Kolejność jak wskazówki zegara, od góry: **góra, prawo, dół, lewo**.

**Zlewanie marginesów** (margin collapsing): pionowe marginesy sąsiednich elementów blokowych **nie sumują się** – z 20px i 30px powstaje odstęp 30px, a nie 50px. Poziome marginesy i elementy flex/grid tego nie robią.

Marginesy mogą być **ujemne** – wtedy element „wjeżdża” na sąsiada.`,
      example: { lang: 'css', code: `padding: 20px;               /* wszystkie strony */\npadding: 10px 20px;          /* góra/dół  lewo/prawo */\npadding: 10px 20px 30px;     /* góra  lewo/prawo  dół */\npadding: 5px 10px 15px 20px; /* góra prawo dół lewo */\n\nmargin-bottom: 24px;` },
    },
    {
      title: 'Szerokość, wysokość i wyśrodkowanie',
      body: `[[width]] i [[height]] ustawiają rozmiar elementu. Zamiast sztywnej szerokości często lepiej użyć:

- [[max-width]] – element może się zwęzić na małym ekranie, ale nie urośnie ponad limit
- [[min-height]] – element ma co najmniej tyle wysokości, ale urośnie, gdy treści przybędzie

Ustawianie sztywnej [[height]] dla elementów z tekstem to częsty błąd – gdy tekstu będzie więcej, wyleje się poza pudełko.

Element blokowy z ustaloną szerokością wyśrodkujesz w poziomie przez [[margin: 0 auto]] – przeglądarka podzieli wolne miejsce po równo na lewy i prawy margines.`,
      example: { lang: 'css', code: `.kontener {\n  max-width: 800px;\n  margin: 0 auto;\n}` },
    },
    {
      title: 'box-sizing: border-box',
      body: `Domyślnie ([[content-box]]) [[width]] obejmuje **tylko treść**. Element z [[width: 300px]], [[padding: 20px]] i [[border: 2px]] ma w rzeczywistości 300 + 40 + 4 = **344px**. To bywa bardzo mylące!

Po ustawieniu [[box-sizing: border-box]] padding i ramka **mieszczą się** w podanej szerokości – element ma dokładnie 300px. Dlatego prawie każdy projekt zaczyna się od reguły poniżej.`,
      example: { lang: 'css', code: `*, *::before, *::after {\n  box-sizing: border-box;\n}` },
    },
    {
      title: 'Przepełnienie: overflow',
      body: `Co się dzieje, gdy treść nie mieści się w pudełku o stałym rozmiarze? Decyduje [[overflow]]:

- [[visible]] (domyślnie) – treść wylewa się poza pudełko
- [[hidden]] – nadmiar jest obcinany
- [[scroll]] – zawsze pojawiają się paski przewijania
- [[auto]] – paski pojawiają się tylko wtedy, gdy są potrzebne (najczęściej używane)

Można osobno sterować osiami: [[overflow-x]], [[overflow-y]].`,
      example: { lang: 'css', code: `.okno-czatu {\n  height: 200px;\n  overflow-y: auto;\n}` },
    },
    {
      title: 'display: block, inline, inline-block, none',
      body: `Właściwość [[display]] decyduje, jak element uczestniczy w układzie:

- [[block]] – nowa linia, pełna szerokość, działają wszystkie wymiary
- [[inline]] – płynie w tekście, ignoruje [[width]]/[[height]] i pionowe marginesy
- [[inline-block]] – płynie w tekście, ale przyjmuje wymiary i marginesy
- [[none]] – element znika całkowicie (nie zajmuje miejsca). Porównaj z [[visibility: hidden]], które ukrywa element, ale zostawia puste miejsce

Kolejne wartości – [[flex]] i [[grid]] – poznasz w dalszych modułach.`,
    },
  ],

  cheatsheet: [
    { title: 'Odstępy', lang: 'css', code: `padding: 20px;\npadding: 10px 20px;\nmargin: 0 0 24px 0;\nmargin-bottom: 24px;` },
    { title: 'Wyśrodkowanie bloku', lang: 'css', code: `.kontener {\n  max-width: 800px;\n  margin: 0 auto;\n}` },
    { title: 'Reset box-sizing', lang: 'css', code: `*, *::before, *::after {\n  box-sizing: border-box;\n}` },
    { title: 'Przewijanie', lang: 'css', code: `.lista {\n  max-height: 200px;\n  overflow-y: auto;\n}` },
    { title: 'display', lang: 'css', code: `display: block;\ndisplay: inline-block;\ndisplay: none;` },
  ],

  exercises: [
    {
      id: 'c-pudelkowy-e1',
      title: 'Padding i ramka',
      goal: 'Daj treści „oddech” i obramuj kartę.',
      instructions: [
        'Dodaj do reguły [[.karta]] dopełnienie [[padding]] co najmniej 16px z każdej strony.',
        'Dodaj ramkę, np. [[border: 2px solid #6366f1]], i zaokrąglij rogi (min. 8px).',
      ],
      focus: 'css',
      starter: { html: CARD_HTML, css: `.karta {\n  background-color: #e0e7ff;\n  /* padding, border, border-radius */\n}\n` },
      checks: [
        { label: 'Karta ma [[padding]] ≥ 16px z każdej strony', test: (c) => allSides(c, '.karta', 'padding', 16) },
        { label: 'Karta ma widoczną ramkę', test: (c) => allSides(c, '.karta', 'border', 1) && c.style('.karta', 'borderTopStyle') !== 'none' },
        { label: 'Rogi są zaokrąglone ≥ 8px', test: (c) => c.px('.karta', 'borderTopLeftRadius') >= 8 },
      ],
      hint: '[[padding: 20px; border: 2px solid #6366f1; border-radius: 12px;]]',
      solution: { html: CARD_HTML, css: `.karta {\n  background-color: #e0e7ff;\n  padding: 20px 24px;\n  border: 2px solid #6366f1;\n  border-radius: 12px;\n}\n` },
    },
    {
      id: 'c-pudelkowy-e2',
      title: 'Szerokość i wyśrodkowanie',
      goal: 'Zwęź kartę i ustaw ją na środku strony.',
      instructions: [
        'Ustaw karcie [[max-width]] (lub [[width]]) z zakresu 250–500px.',
        'Wyśrodkuj kartę w poziomie za pomocą [[margin: 0 auto]].',
      ],
      focus: 'css',
      starter: { html: CARD_HTML, css: `.karta {\n  background-color: #e0e7ff;\n  padding: 20px 24px;\n  border: 2px solid #6366f1;\n  border-radius: 12px;\n}\n` },
      checks: [
        { label: 'Karta ma [[width]] lub [[max-width]]', test: (c) => c.hasDecl(/\.karta/, 'width') || c.hasDecl(/\.karta/, 'max-width') },
        { label: 'Szerokość karty 250–550px', test: (c) => { const w = c.$('.karta').offsetWidth; return w >= 250 && w <= 550; } },
        { label: 'Karta jest wyśrodkowana', test: (c) => { const l = c.px('.karta', 'marginLeft'); return l > 20 && Math.abs(l - c.px('.karta', 'marginRight')) < 2; } },
      ],
      hint: '[[max-width: 400px; margin: 0 auto;]]',
      solution: { html: CARD_HTML, css: `.karta {\n  background-color: #e0e7ff;\n  padding: 20px 24px;\n  border: 2px solid #6366f1;\n  border-radius: 12px;\n  max-width: 400px;\n  margin: 0 auto;\n}\n` },
    },
    {
      id: 'c-pudelkowy-e3',
      title: 'box-sizing i marginesy',
      goal: 'Rozsuń karty i spraw, by miały dokładnie zadaną szerokość.',
      instructions: [
        'Trzy karty sklejają się ze sobą – dodaj im [[margin-bottom]] (min. 16px).',
        'Na początku CSS dodaj [[* { box-sizing: border-box; }]] – karta będzie miała dokładnie 360px szerokości (razem z paddingiem i ramką).',
      ],
      focus: 'css',
      starter: {
        html: `<div class="karta"><h2>HTML</h2><p>Struktura i treść.</p></div>\n<div class="karta"><h2>CSS</h2><p>Wygląd i układ.</p></div>\n<div class="karta"><h2>Projekt</h2><p>Twoja własna strona!</p></div>\n`,
        css: `.karta {\n  width: 360px;\n  padding: 20px;\n  border: 2px solid #6366f1;\n  border-radius: 12px;\n  background-color: #e0e7ff;\n}\n\n.karta h2 {\n  margin-top: 0;\n}\n`,
      },
      checks: [
        { label: 'Karty mają [[margin-bottom]] ≥ 16px', test: (c) => c.px('.karta', 'marginBottom') >= 16 },
        { label: 'Karty mają [[box-sizing: border-box]]', test: (c) => c.style('.karta', 'boxSizing') === 'border-box' },
        { label: 'Rzeczywista szerokość karty = 360px', test: (c) => Math.abs(c.$('.karta').offsetWidth - 360) <= 1 },
      ],
      hint: 'Na górze CSS: [[* { box-sizing: border-box; }]]. W [[.karta]] dopisz [[margin-bottom: 20px;]]',
      solution: {
        html: `<div class="karta"><h2>HTML</h2><p>Struktura i treść.</p></div>\n<div class="karta"><h2>CSS</h2><p>Wygląd i układ.</p></div>\n<div class="karta"><h2>Projekt</h2><p>Twoja własna strona!</p></div>\n`,
        css: `* {\n  box-sizing: border-box;\n}\n\n.karta {\n  width: 360px;\n  padding: 20px;\n  border: 2px solid #6366f1;\n  border-radius: 12px;\n  background-color: #e0e7ff;\n  margin-bottom: 20px;\n}\n\n.karta h2 {\n  margin-top: 0;\n}\n`,
      },
    },
    {
      id: 'c-pudelkowy-e4',
      title: 'Okno czatu z przewijaniem',
      goal: 'Opanuj przepełnienie i inline-block.',
      instructions: [
        'Okno [[.czat]] ma stałą wysokość 150px, a wiadomości się z niego wylewają. Dodaj [[overflow-y: auto]].',
        'Etykiety [[.tag]] to elementy [[<span>]] – ustaw im [[display: inline-block]] i [[padding]], aby przyjęły odstępy z każdej strony.',
      ],
      focus: 'css',
      starter: {
        html: `<div class="czat">\n  <p>Ola: Cześć! Kto idzie na trening?</p>\n  <p>Kuba: Ja będę!</p>\n  <p>Maja: Ja też, ale spóźnię się 10 minut.</p>\n  <p>Ola: Super, to do zobaczenia!</p>\n  <p>Kuba: Weźcie piłki.</p>\n  <p>Maja: Ok 👍</p>\n</div>\n<p>Tagi: <span class="tag">sport</span> <span class="tag">szkoła</span></p>\n`,
        css: `.czat {\n  height: 150px;\n  border: 1px solid #94a3b8;\n  padding: 0 12px;\n  font-family: sans-serif;\n}\n\n.tag {\n  background-color: #fde68a;\n  border-radius: 999px;\n}\n`,
      },
      checks: [
        { label: 'Okno czatu ma [[overflow-y]] auto lub scroll', test: (c) => ['auto', 'scroll'].includes(c.style('.czat', 'overflowY')) },
        { label: 'Wysokość czatu pozostała 150px', test: (c) => c.px('.czat', 'height') === 150 },
        { label: 'Tagi mają [[display: inline-block]]', test: (c) => c.style('.tag', 'display') === 'inline-block' },
        { label: 'Tagi mają [[padding]] ≥ 4px', test: (c) => allSides(c, '.tag', 'padding', 4) },
      ],
      hint: '[[.czat { overflow-y: auto; }]] i [[.tag { display: inline-block; padding: 4px 12px; }]]',
      solution: {
        html: `<div class="czat">\n  <p>Ola: Cześć! Kto idzie na trening?</p>\n  <p>Kuba: Ja będę!</p>\n  <p>Maja: Ja też, ale spóźnię się 10 minut.</p>\n  <p>Ola: Super, to do zobaczenia!</p>\n  <p>Kuba: Weźcie piłki.</p>\n  <p>Maja: Ok 👍</p>\n</div>\n<p>Tagi: <span class="tag">sport</span> <span class="tag">szkoła</span></p>\n`,
        css: `.czat {\n  height: 150px;\n  border: 1px solid #94a3b8;\n  padding: 0 12px;\n  font-family: sans-serif;\n  overflow-y: auto;\n}\n\n.tag {\n  background-color: #fde68a;\n  border-radius: 999px;\n  display: inline-block;\n  padding: 4px 12px;\n}\n`,
      },
    },
  ],
};

export const pozycjonowanie = {
  id: 'c-pozycjonowanie',
  track: 'css',
  title: 'Pozycjonowanie elementów',
  subtitle: 'position: relative, absolute, fixed, sticky, z-index i float',
  icon: 'Move',
  color: 'orange',
  duration: '45 min',
  goals: ['Rozumiesz normalny przepływ dokumentu', 'Stosujesz [[relative]] i [[absolute]]', 'Przyklejasz elementy: [[fixed]], [[sticky]]', 'Kontrolujesz warstwy [[z-index]]'],

  theory: [
    {
      title: 'Normalny przepływ dokumentu',
      body: `Domyślnie elementy układają się w **normalnym przepływie** (normal flow): bloki jeden pod drugim, elementy liniowe obok siebie jak tekst. Właściwość [[position]] pozwala z tego przepływu wyjść i umieścić element dokładnie tam, gdzie chcesz.

Po ustawieniu pozycji (innej niż [[static]]) element przesuwasz właściwościami [[top]], [[right]], [[bottom]], [[left]].`,
    },
    {
      title: 'static i relative',
      body: `- [[position: static]] – wartość domyślna; element jest w normalnym przepływie, a [[top]]/[[left]] **nie działają**
- [[position: relative]] – element zostaje w przepływie (jego miejsce jest zarezerwowane), ale możesz go **przesunąć względem jego normalnej pozycji**: [[top: 10px]] przesuwa w dół o 10px

Najważniejsze zastosowanie [[relative]]: staje się **punktem odniesienia** dla dzieci z [[position: absolute]].`,
    },
    {
      title: 'absolute',
      body: `[[position: absolute]] **wyjmuje** element z przepływu – inne elementy zachowują się, jakby go nie było. Pozycja jest liczona względem **najbliższego przodka z ustawionym position** (innym niż static). Jeśli takiego nie ma – względem całej strony.

Klasyczny wzorzec: rodzic [[relative]] + dziecko [[absolute]] – np. etykieta „-20%” w rogu karty produktu, przycisk zamknięcia w rogu okienka, podpis na zdjęciu.`,
      example: {
        lang: 'css',
        code: `.karta {
  position: relative;
}

.etykieta {
  position: absolute;
  top: 10px;
  right: 10px;
}`,
      },
    },
    {
      title: 'fixed i sticky',
      body: `- [[position: fixed]] – element jest przypięty do **okna przeglądarki** i nie przesuwa się podczas przewijania. Zastosowania: menu zawsze widoczne u góry, przycisk „do góry”, baner cookies. Uwaga: wychodzi z przepływu, więc może zasłonić treść – dodaj stronie odpowiedni [[padding-top]]
- [[position: sticky]] – hybryda: element zachowuje się normalnie, dopóki przy przewijaniu nie dotrze do progu (np. [[top: 0]]) – wtedy się **przykleja**. Działa w obrębie rodzica. Idealne do nagłówków sekcji i tabel

Do [[sticky]] **musisz** podać próg, np. [[top: 0]] – bez niego nie zadziała.`,
      example: { lang: 'css', code: `header {\n  position: sticky;\n  top: 0;\n  z-index: 10;\n}\n\n.do-gory {\n  position: fixed;\n  bottom: 20px;\n  right: 20px;\n}` },
    },
    {
      title: 'Warstwy: z-index',
      body: `Gdy pozycjonowane elementy na siebie nachodzą, który jest na wierzchu? Domyślnie ten, który jest **później w kodzie**. Możesz to zmienić właściwością [[z-index]]: większa liczba = wyżej.

- [[z-index]] działa tylko na elementy z [[position]] innym niż static (oraz na elementy flex/grid)
- można używać liczb ujemnych
- nie przesadzaj z wartościami typu 99999 – trzymaj prostą skalę (1, 10, 100)`,
    },
    {
      title: 'Opływanie: float',
      body: `[[float: left]] lub [[float: right]] „spycha” element do boku, a tekst **opływa** go z drugiej strony – jak zdjęcie w gazecie. Dawniej float służył do budowania całych układów stron, dziś do tego używamy Flexboxa i Grida, a float zostaje do opływania obrazków tekstem.

[[clear: both]] sprawia, że element nie opływa wcześniejszych floatów, tylko zaczyna się pod nimi.`,
      example: { lang: 'css', code: `.artykul img {\n  float: left;\n  margin: 0 16px 8px 0;\n}` },
    },
  ],

  cheatsheet: [
    { title: 'Etykieta w rogu', lang: 'css', code: `.rodzic { position: relative; }\n.etykieta {\n  position: absolute;\n  top: 8px;\n  right: 8px;\n}` },
    { title: 'Przyklejony nagłówek', lang: 'css', code: `header {\n  position: sticky;\n  top: 0;\n  z-index: 10;\n}` },
    { title: 'Przycisk przypięty do okna', lang: 'css', code: `.przycisk {\n  position: fixed;\n  bottom: 20px;\n  right: 20px;\n}` },
    { title: 'Opływanie', lang: 'css', code: `img { float: left; margin-right: 16px; }\n.stopka { clear: both; }` },
  ],

  exercises: [
    {
      id: 'c-pozycjonowanie-e1',
      title: 'Etykieta promocji',
      goal: 'Umieść etykietę w prawym górnym rogu karty.',
      instructions: [
        'Nadaj karcie [[.produkt]] [[position: relative]] – stanie się punktem odniesienia.',
        'Nadaj etykiecie [[.etykieta]] [[position: absolute]] oraz [[top]] i [[right]] (np. 10px).',
      ],
      focus: 'css',
      starter: {
        html: `<div class="produkt">\n  <span class="etykieta">-20%</span>\n  <h2>Słuchawki</h2>\n  <p>Bezprzewodowe, z redukcją szumów.</p>\n</div>\n`,
        css: `.produkt {\n  width: 280px;\n  margin: 30px;\n  padding: 20px;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n  font-family: sans-serif;\n}\n\n.etykieta {\n  background-color: #ef4444;\n  color: white;\n  padding: 4px 10px;\n  border-radius: 999px;\n  font-weight: bold;\n}\n`,
      },
      checks: [
        { label: 'Karta ma [[position: relative]]', test: (c) => c.style('.produkt', 'position') === 'relative' },
        { label: 'Etykieta ma [[position: absolute]]', test: (c) => c.style('.etykieta', 'position') === 'absolute' },
        {
          label: 'Etykieta jest w prawym górnym rogu karty',
          test: (c) => {
            const k = c.$('.produkt').getBoundingClientRect();
            const e = c.$('.etykieta').getBoundingClientRect();
            return e.top - k.top < 40 && k.right - e.right < 40 && e.top >= k.top - 20 && e.right <= k.right + 20;
          },
        },
      ],
      hint: '[[.produkt { position: relative; }]] i [[.etykieta { position: absolute; top: 10px; right: 10px; }]]',
      solution: {
        html: `<div class="produkt">\n  <span class="etykieta">-20%</span>\n  <h2>Słuchawki</h2>\n  <p>Bezprzewodowe, z redukcją szumów.</p>\n</div>\n`,
        css: `.produkt {\n  width: 280px;\n  margin: 30px;\n  padding: 20px;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n  font-family: sans-serif;\n  position: relative;\n}\n\n.etykieta {\n  background-color: #ef4444;\n  color: white;\n  padding: 4px 10px;\n  border-radius: 999px;\n  font-weight: bold;\n  position: absolute;\n  top: 10px;\n  right: 10px;\n}\n`,
      },
    },
    {
      id: 'c-pozycjonowanie-e2',
      title: 'Przyklejony nagłówek',
      goal: 'Spraw, by menu było zawsze widoczne.',
      instructions: [
        'Nadaj [[header]] [[position: sticky]] i [[top: 0]].',
        'Dodaj [[z-index]] (min. 1), aby nagłówek był nad treścią.',
        'Przewiń podgląd – nagłówek zostaje na górze!',
      ],
      focus: 'css',
      starter: {
        html: `<header>Moja strona · Start · Galeria · Kontakt</header>\n<main>\n  <p>Przewiń w dół...</p>\n  <p style="height: 800px">Długa treść</p>\n  <p>Koniec strony</p>\n</main>\n`,
        css: `body { margin: 0; font-family: sans-serif; }\n\nheader {\n  background-color: #1e293b;\n  color: white;\n  padding: 16px;\n}\n\nmain { padding: 16px; }\n`,
      },
      checks: [
        { label: 'Nagłówek ma [[position: sticky]] lub [[fixed]]', test: (c) => ['sticky', 'fixed'].includes(c.style('header', 'position')) },
        { label: 'Nagłówek ma [[top: 0]]', test: (c) => c.style('header', 'top') === '0px' },
        { label: 'Nagłówek ma [[z-index]] ≥ 1', test: (c) => Number(c.style('header', 'zIndex')) >= 1 },
      ],
      hint: '[[header { position: sticky; top: 0; z-index: 10; }]]',
      solution: {
        html: `<header>Moja strona · Start · Galeria · Kontakt</header>\n<main>\n  <p>Przewiń w dół...</p>\n  <p style="height: 800px">Długa treść</p>\n  <p>Koniec strony</p>\n</main>\n`,
        css: `body { margin: 0; font-family: sans-serif; }\n\nheader {\n  background-color: #1e293b;\n  color: white;\n  padding: 16px;\n  position: sticky;\n  top: 0;\n  z-index: 10;\n}\n\nmain { padding: 16px; }\n`,
      },
    },
    {
      id: 'c-pozycjonowanie-e3',
      title: 'Kto na wierzchu?',
      goal: 'Zmień kolejność warstw za pomocą z-index.',
      instructions: [
        'Dwa kwadraty nachodzą na siebie. Czerwony jest na wierzchu, bo jest później w kodzie.',
        'Nie zmieniając HTML, spraw, by **niebieski** był na wierzchu – użyj [[z-index]].',
      ],
      focus: 'css',
      starter: {
        html: `<div class="scena">\n  <div class="kwadrat niebieski">1</div>\n  <div class="kwadrat czerwony">2</div>\n</div>\n`,
        css: `.scena { position: relative; height: 220px; }\n\n.kwadrat {\n  position: absolute;\n  width: 140px;\n  height: 140px;\n  color: white;\n  font: bold 32px sans-serif;\n  padding: 10px;\n}\n\n.niebieski { background: #3b82f6; top: 20px; left: 20px; }\n.czerwony { background: #ef4444; top: 70px; left: 90px; }\n`,
      },
      checks: [
        { label: 'Niebieski ma większy [[z-index]] niż czerwony', test: (c) => { const n = parseInt(c.style('.niebieski', 'zIndex'), 10); const r = parseInt(c.style('.czerwony', 'zIndex'), 10) || 0; return !Number.isNaN(n) && n > r; } },
        { label: 'Kolejność w HTML się nie zmieniła', test: (c) => c.$('.kwadrat')?.classList.contains('niebieski') },
      ],
      hint: '[[.niebieski { z-index: 2; }]] – oba kwadraty mają już [[position: absolute]], więc z-index zadziała.',
      solution: {
        html: `<div class="scena">\n  <div class="kwadrat niebieski">1</div>\n  <div class="kwadrat czerwony">2</div>\n</div>\n`,
        css: `.scena { position: relative; height: 220px; }\n\n.kwadrat {\n  position: absolute;\n  width: 140px;\n  height: 140px;\n  color: white;\n  font: bold 32px sans-serif;\n  padding: 10px;\n}\n\n.niebieski { background: #3b82f6; top: 20px; left: 20px; z-index: 2; }\n.czerwony { background: #ef4444; top: 70px; left: 90px; z-index: 1; }\n`,
      },
    },
    {
      id: 'c-pozycjonowanie-e4',
      title: 'Opływanie zdjęcia',
      goal: 'Niech tekst opływa zdjęcie jak w gazecie.',
      instructions: ['Nadaj obrazkowi w artykule [[float: left]].', 'Dodaj prawy margines [[margin-right]] (min. 12px), aby tekst nie dotykał zdjęcia.'],
      focus: 'css',
      starter: {
        html: `<article>\n  <img src="https://picsum.photos/seed/kot/160/160" alt="Rudy kot śpiący na parapecie" width="160" height="160">\n  <p>Koty śpią średnio od 12 do 16 godzin na dobę. To sprawia, że są jednymi z najbardziej zaspanych zwierząt domowych. Najchętniej wybierają ciepłe miejsca – parapety nasłonecznionych okien, kaloryfery albo kolana swoich opiekunów. Mimo tak długiego snu potrafią w ułamku sekundy przejść w stan pełnej gotowości, gdy usłyszą szelest torebki z przysmakami.</p>\n</article>\n`,
        css: `article { font-family: Georgia, serif; line-height: 1.6; }\n`,
      },
      checks: [
        { label: 'Obrazek ma [[float: left]]', test: (c) => c.style('article img', 'cssFloat') === 'left' || c.style('article img', 'float') === 'left' },
        { label: 'Obrazek ma prawy margines ≥ 12px', test: (c) => c.px('article img', 'marginRight') >= 12 },
        { label: 'Tekst opływa obrazek', test: (c) => c.$('article p').getBoundingClientRect().top < c.$('article img').getBoundingClientRect().bottom - 20 },
      ],
      hint: '[[article img { float: left; margin-right: 16px; }]]',
      solution: {
        html: `<article>\n  <img src="https://picsum.photos/seed/kot/160/160" alt="Rudy kot śpiący na parapecie" width="160" height="160">\n  <p>Koty śpią średnio od 12 do 16 godzin na dobę. To sprawia, że są jednymi z najbardziej zaspanych zwierząt domowych. Najchętniej wybierają ciepłe miejsca – parapety nasłonecznionych okien, kaloryfery albo kolana swoich opiekunów. Mimo tak długiego snu potrafią w ułamku sekundy przejść w stan pełnej gotowości, gdy usłyszą szelest torebki z przysmakami.</p>\n</article>\n`,
        css: `article { font-family: Georgia, serif; line-height: 1.6; }\n\narticle img {\n  float: left;\n  margin-right: 16px;\n  margin-bottom: 8px;\n}\n`,
      },
    },
  ],
};

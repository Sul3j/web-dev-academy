// Ścieżka CSS, część 5: kaskada i specyficzność, stylowanie formularzy i tabel, nowoczesny CSS i organizacja kodu

const RED = 'rgb(255, 0, 0)';
const noImportant = (c) => !/!\s*important/i.test(c.rawCss);

export const kaskada = {
  id: 'c-kaskada',
  track: 'css',
  title: 'Kaskada, specyficzność i dziedziczenie',
  subtitle: 'Dlaczego wygrywa ta, a nie inna reguła – i jak to świadomie kontrolować',
  icon: 'Layers',
  color: 'violet',
  duration: '40 min',
  goals: ['Znasz trzy kroki kaskady', 'Liczysz specyficzność selektorów', 'Wiesz, kiedy (nie) używać !important', 'Kontrolujesz dziedziczenie: inherit, initial, unset'],

  theory: [
    {
      title: 'Kaskada w trzech krokach',
      body: `Gdy kilka reguł ustawia **tę samą właściwość** tego samego elementu, przeglądarka wybiera zwycięzcę w trzech krokach:

- **1. Pochodzenie i ważność** – Twoje style wygrywają ze stylami domyślnymi przeglądarki, a deklaracje z [[!important]] wygrywają ze zwykłymi
- **2. Specyficzność** – bardziej szczegółowy selektor wygrywa z ogólniejszym
- **3. Kolejność** – przy remisie wygrywa reguła zapisana **później**

Ważne: kaskada rozstrzyga spór **osobno dla każdej właściwości**. Jedna reguła może „wygrać” kolor, a inna rozmiar czcionki.`,
      example: { lang: 'css', code: `p { color: gray; font-size: 18px; }\n.wazne { color: red; }\n/* <p class="wazne">: kolor czerwony (.wazne jest bardziej\n   szczegółowe), rozmiar 18px (nikt go nie nadpisał) */` },
    },
    {
      title: 'Specyficzność – jak ją liczyć?',
      body: `Specyficzność zapisuje się jako trzy liczby **(A, B, C)** i porównuje od lewej:

- **A** – liczba **identyfikatorów** [[#id]]
- **B** – liczba **klas** [[.klasa]], **atrybutów** [[[type="text"]]] i **pseudoklas** [[:hover]]
- **C** – liczba **znaczników** [[p]] i **pseudoelementów** [[::before]]

Uniwersalny [[*]] i kombinatory ([[>]], [[+]], [[~]], spacja) nie dodają nic. Styl w atrybucie [[style="..."]] bije każdy selektor.

Jeden identyfikator (1,0,0) wygrywa z dowolną liczbą klas (0,15,0)! Dlatego w CSS lepiej stylować **klasami** – łatwiej potem coś nadpisać.`,
      example: {
        lang: 'css',
        code: `p                 /* (0,0,1) */
.menu a           /* (0,1,1) */
nav .menu a:hover /* (0,2,2) */
#stopka p         /* (1,0,1) */
#stopka .link     /* (1,1,0) – wygrywa z powyższymi */`,
      },
    },
    {
      title: 'Kolejność reguł i plików',
      body: `Przy tej samej specyficzności wygrywa reguła **późniejsza** – w obrębie pliku i między plikami. Liczy się kolejność, w jakiej przeglądarka je wczyta:

- arkusz z [[<link>]] umieszczonym niżej w [[<head>]] nadpisze wcześniejszy
- dlatego najpierw dołączaj **biblioteki** (np. Bootstrap), a **po nich** własne style
- w obrębie pliku: ogólne reguły na górze, szczegółowe niżej`,
      example: { lang: 'html', code: `<link rel="stylesheet" href="bootstrap.min.css">\n<link rel="stylesheet" href="style.css">  <!-- Twoje style wygrywają remisy -->` },
    },
    {
      title: '!important – ostateczność',
      body: `[[!important]] dopisany do wartości sprawia, że deklaracja wygrywa z każdą zwykłą – niezależnie od specyficzności.

Brzmi kusząco, ale szybko prowadzi do „wyścigu zbrojeń”: żeby nadpisać [[!important]], potrzebujesz kolejnego [[!important]] o wyższej specyficzności. Kod staje się nieprzewidywalny.

Kiedy to rozsądne?

- **klasy pomocnicze**, które zawsze mają działać, np. [[.ukryty { display: none !important; }]]
- nadpisanie stylów z **obcego kodu**, którego nie możesz zmienić

W pozostałych przypadkach zamiast [[!important]] **zwiększ specyficzność** albo zmień **kolejność** reguł.`,
    },
    {
      title: 'Dziedziczenie',
      body: `Niektóre właściwości są **dziedziczone** – element przejmuje je od rodzica, jeśli sam ich nie ma. Dzięki temu [[font-family]] ustawiony dla [[body]] działa na całej stronie.

- **dziedziczone**: [[color]], [[font-family]], [[font-size]], [[font-weight]], [[line-height]], [[text-align]], [[letter-spacing]], [[list-style]], [[cursor]], [[visibility]]
- **niedziedziczone**: [[margin]], [[padding]], [[border]], [[background]], [[width]], [[height]], [[display]], [[position]]

Pułapka: **pola formularzy i przyciski** domyślnie **nie** dziedziczą czcionki, a **linki** mają własny kolor z przeglądarki.`,
    },
    {
      title: 'inherit, initial, unset i revert',
      body: `Te specjalne wartości działają z **każdą** właściwością:

- [[inherit]] – weź wartość od rodzica (wymusza dziedziczenie), np. [[a { color: inherit; }]]
- [[initial]] – wartość początkowa ze specyfikacji CSS (np. dla [[display]] to [[inline]])
- [[unset]] – dla właściwości dziedziczonych działa jak [[inherit]], dla pozostałych jak [[initial]]
- [[revert]] – przywróć styl domyślny przeglądarki

Właściwość [[all]] zmienia **wszystkie** właściwości naraz: [[all: unset]] „czyści” element ze wszystkich stylów – przydatne, gdy chcesz zrobić z przycisku coś, co wygląda jak link.`,
      example: {
        lang: 'css',
        code: `.karta a {
  color: inherit;       /* link w kolorze tekstu karty */
}

button, input, select, textarea {
  font: inherit;        /* pola z czcionką strony */
}

.link-przycisk {
  all: unset;           /* przycisk bez stylów przeglądarki */
  cursor: pointer;
  text-decoration: underline;
}`,
      },
    },
    {
      title: 'Gdy styl „nie działa” – lista kontrolna',
      body: `- **Literówka** w nazwie właściwości lub wartości? Przeglądarka po cichu ignoruje błędną deklarację
- Brakuje **średnika** albo **klamry**? Zepsuta może być cała reszta reguły
- Czy selektor **pasuje** do elementu? Sprawdź nazwę klasy w HTML (wielkość liter ma znaczenie)
- Czy plik CSS się **wczytał**? Zajrzyj do zakładki Network
- W DevTools → Styles: reguła jest **przekreślona**? Wygrała inna – zobacz, która i dlaczego
- Właściwość działa tylko w określonym kontekście? Np. [[z-index]] wymaga pozycjonowania, a [[width]] nie działa na elementach [[inline]]`,
    },
  ],

  cheatsheet: [
    { title: 'Specyficzność (A,B,C)', lang: 'css', code: `#id        /* 1,0,0 */\n.klasa :hover [attr]  /* 0,1,0 każdy */\np ::before /* 0,0,1 */` },
    { title: 'Wartości globalne', lang: 'css', code: `color: inherit;\ndisplay: initial;\nmargin: unset;\nall: revert;` },
    { title: 'Formularze dziedziczą czcionkę', lang: 'css', code: `button, input, select, textarea {\n  font: inherit;\n}` },
  ],

  exercises: [
    {
      id: 'c-kaskada-e1',
      title: 'Pojedynek selektorów',
      goal: 'Wyróżnij aktywny link bez użycia !important.',
      instructions: [
        'Aktywny link (klasa [[aktywny]]) powinien być czerwony, ale reguła [[#menu a]] ma wyższą specyficzność (1,0,1) niż [[.aktywny]] (0,1,0).',
        'Zmień selektor [[.aktywny]] tak, by wygrywał, np. [[#menu .aktywny]] (1,1,0).',
        'Nie używaj [[!important]]. Pozostałe linki mają zostać szare.',
      ],
      focus: 'css',
      starter: {
        html: `<nav id="menu">\n  <a href="#">Start</a>\n  <a href="#" class="aktywny">Oferta</a>\n  <a href="#">Kontakt</a>\n</nav>\n`,
        css: `#menu a {\n  color: gray;\n  margin-right: 12px;\n}\n\n.aktywny {\n  color: red;\n  font-weight: bold;\n}\n`,
      },
      checks: [
        { label: 'Aktywny link jest czerwony', test: (c) => c.style('a.aktywny', 'color') === RED },
        { label: 'Pozostałe linki są szare', test: (c) => c.$$('#menu a:not(.aktywny)').every((a) => c.style(a, 'color') === 'rgb(128, 128, 128)') },
        { label: 'Nie użyto [[!important]]', test: noImportant },
      ],
      hint: 'Zmień [[.aktywny {]] na [[#menu .aktywny {]] – identyfikator i klasa to (1,1,0), czyli więcej niż (1,0,1).',
      solution: {
        html: `<nav id="menu">\n  <a href="#">Start</a>\n  <a href="#" class="aktywny">Oferta</a>\n  <a href="#">Kontakt</a>\n</nav>\n`,
        css: `#menu a {\n  color: gray;\n  margin-right: 12px;\n}\n\n#menu .aktywny {\n  color: red;\n  font-weight: bold;\n}\n`,
      },
    },
    {
      id: 'c-kaskada-e2',
      title: 'Pozbądź się !important',
      goal: 'Usuń !important i zachowaj zamierzony wygląd.',
      instructions: [
        'Ktoś dopisał [[!important]] do koloru akapitów – teraz ostrzeżenie [[.uwaga]] też jest zielone.',
        'Usuń [[!important]]. Zwykłe akapity mają zostać zielone ([[green]]), a [[.uwaga]] – pomarańczowa ([[orange]]).',
        'Zastanów się, dlaczego po usunięciu wszystko działa: która reguła ma wyższą specyficzność?',
      ],
      focus: 'css',
      starter: {
        html: `<p>Przesyłka została nadana.</p>\n<p class="uwaga">Uwaga: kurier przyjedzie po 18:00.</p>\n<p>Dziękujemy za zakupy!</p>\n`,
        css: `p {\n  color: green !important;\n}\n\n.uwaga {\n  color: orange;\n  font-weight: bold;\n}\n`,
      },
      checks: [
        { label: 'Nie ma [[!important]]', test: noImportant },
        { label: '[[.uwaga]] jest pomarańczowa', test: (c) => c.style('.uwaga', 'color') === 'rgb(255, 165, 0)' },
        { label: 'Zwykłe akapity są zielone', test: (c) => c.$$('p:not(.uwaga)').every((p) => c.style(p, 'color') === 'rgb(0, 128, 0)') },
      ],
      hint: 'Wystarczy usunąć słowo [[!important]] – klasa [[.uwaga]] (0,1,0) i tak wygrywa z [[p]] (0,0,1).',
      solution: {
        html: `<p>Przesyłka została nadana.</p>\n<p class="uwaga">Uwaga: kurier przyjedzie po 18:00.</p>\n<p>Dziękujemy za zakupy!</p>\n`,
        css: `p {\n  color: green;\n}\n\n.uwaga {\n  color: orange;\n  font-weight: bold;\n}\n`,
      },
    },
    {
      id: 'c-kaskada-e3',
      title: 'Wymuś dziedziczenie',
      goal: 'Spraw, by link i przycisk wyglądały jak reszta ciemnej karty.',
      instructions: [
        'Link w karcie jest niebieski (styl przeglądarki) i ledwo go widać. Ustaw mu [[color: inherit]].',
        'Przycisk ma czcionkę systemową, a nie Georgię karty. Ustaw mu [[font: inherit]].',
        'Sprawdź w podglądzie: oba elementy przejmują teraz styl od karty.',
      ],
      focus: 'css',
      starter: {
        html: `<div class="karta">\n  <h2>Klub książki</h2>\n  <p>Spotkania w każdy czwartek. <a href="#">Regulamin</a></p>\n  <button type="button">Zapisz się</button>\n</div>\n`,
        css: `.karta {\n  background: #1e293b;\n  color: #f1f5f9;\n  font-family: Georgia, serif;\n  font-size: 18px;\n  padding: 24px;\n  border-radius: 12px;\n}\n`,
      },
      checks: [
        { label: 'Link ma kolor tekstu karty', test: (c) => c.style('.karta a', 'color') === c.style('.karta', 'color') },
        { label: 'Przycisk ma czcionkę karty', test: (c) => c.style('.karta button', 'fontFamily') === c.style('.karta', 'fontFamily') && c.style('.karta button', 'fontSize') === c.style('.karta', 'fontSize') },
        { label: 'Użyto wartości [[inherit]]', test: (c) => (c.rawCss.match(/inherit/g) || []).length >= 2 },
      ],
      hint: '[[.karta a { color: inherit; }]] oraz [[.karta button { font: inherit; }]].',
      solution: {
        html: `<div class="karta">\n  <h2>Klub książki</h2>\n  <p>Spotkania w każdy czwartek. <a href="#">Regulamin</a></p>\n  <button type="button">Zapisz się</button>\n</div>\n`,
        css: `.karta {\n  background: #1e293b;\n  color: #f1f5f9;\n  font-family: Georgia, serif;\n  font-size: 18px;\n  padding: 24px;\n  border-radius: 12px;\n}\n\n.karta a {\n  color: inherit;\n}\n\n.karta button {\n  font: inherit;\n}\n`,
      },
    },
    {
      id: 'c-kaskada-e4',
      title: 'Przycisk w przebraniu linku',
      goal: 'Wyczyść style przeglądarki przycisku i nadaj mu wygląd linku.',
      instructions: [
        'Przycisk [[.link-przycisk]] ma wyglądać jak link w tekście.',
        'Zacznij od [[all: unset;]] – usunie tło, ramkę i padding.',
        'Dodaj [[cursor: pointer;]], [[text-decoration: underline;]] i kolor, np. [[royalblue]].',
        'Dla dostępności dodaj regułę [[.link-przycisk:focus-visible]] z [[outline]] – [[all: unset]] usuwa też obrys fokusu!',
      ],
      focus: 'css',
      starter: {
        html: `<p>Nie pamiętasz hasła? <button type="button" class="link-przycisk">Wyślij link resetujący</button></p>\n`,
        css: `body {\n  font-family: system-ui, sans-serif;\n}\n`,
      },
      checks: [
        { label: 'Użyto [[all: unset]]', test: (c) => c.rawDecl(/\.link-przycisk/, 'all').some((v) => /unset/.test(v)) },
        { label: 'Przycisk nie ma tła ani ramki', test: (c) => c.isTransparent(c.style('.link-przycisk', 'backgroundColor')) && c.px('.link-przycisk', 'borderTopWidth') === 0 },
        { label: 'Tekst jest podkreślony, a kursor to „rączka”', test: (c) => /underline/.test(c.style('.link-przycisk', 'textDecorationLine')) && c.style('.link-przycisk', 'cursor') === 'pointer' },
        { label: 'Jest reguła [[:focus-visible]] z [[outline]]', test: (c) => c.rulesMatching(/\.link-przycisk:focus(-visible)?/).some((r) => r.style.getPropertyValue('outline') || r.style.getPropertyValue('outline-style')) },
      ],
      hint: '[[.link-przycisk { all: unset; cursor: pointer; color: royalblue; text-decoration: underline; }]] i [[.link-przycisk:focus-visible { outline: 2px solid royalblue; }]].',
      solution: {
        html: `<p>Nie pamiętasz hasła? <button type="button" class="link-przycisk">Wyślij link resetujący</button></p>\n`,
        css: `body {\n  font-family: system-ui, sans-serif;\n}\n\n.link-przycisk {\n  all: unset;\n  cursor: pointer;\n  color: royalblue;\n  text-decoration: underline;\n}\n\n.link-przycisk:focus-visible {\n  outline: 2px solid royalblue;\n  outline-offset: 2px;\n}\n`,
      },
    },
  ],
};

const FORM_HTML = `<form class="formularz">\n  <label for="imie">Imię</label>\n  <input type="text" id="imie" name="imie" placeholder="np. Anna">\n  <label for="email">E-mail</label>\n  <input type="email" id="email" name="email" placeholder="anna@example.com">\n</form>\n`;
const FORM_CSS = `body {\n  font-family: system-ui, sans-serif;\n  padding: 16px;\n}\n\n.formularz {\n  max-width: 360px;\n  display: grid;\n  gap: 6px;\n}\n`;

const TABLE_HTML = `<table class="tabela">\n  <thead>\n    <tr><th>Produkt</th><th>Ilość</th><th>Cena</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Kawa ziarnista</td><td class="liczba">2</td><td class="liczba">59,98 zł</td></tr>\n    <tr><td>Herbata zielona</td><td class="liczba">1</td><td class="liczba">18,50 zł</td></tr>\n    <tr><td>Kubek termiczny</td><td class="liczba">1</td><td class="liczba">45,00 zł</td></tr>\n    <tr><td>Miód lipowy</td><td class="liczba">3</td><td class="liczba">72,00 zł</td></tr>\n  </tbody>\n</table>\n`;

export const formularzeCss = {
  id: 'c-formularze',
  track: 'css',
  title: 'Stylowanie formularzy i tabel',
  subtitle: 'Wygodne pola, wyraźny fokus, ładne przyciski i czytelne tabele',
  icon: 'ClipboardList',
  color: 'teal',
  duration: '45 min',
  goals: ['Ujednolicasz czcionkę i rozmiar pól', 'Stylujesz pola, stany fokusu i błędy', 'Projektujesz przyciski i pola wyboru', 'Tworzysz czytelne tabele z danymi'],

  theory: [
    {
      title: 'Przygotowanie: czcionka i rozmiar pól',
      body: `Pola formularzy mają w każdej przeglądarce **własne style**: inną czcionkę, rozmiar i ramkę. Zacznij od wyrównania ich z resztą strony:

- [[font: inherit]] – pola i przyciski przejmą czcionkę strony
- [[box-sizing: border-box]] – [[width: 100%]] nie „wyjedzie” poza kontener po dodaniu paddingu
- [[width: 100%]] – pole wypełnia szerokość formularza, a formularz ograniczasz [[max-width]]`,
      example: { lang: 'css', code: `input, select, textarea, button {\n  font: inherit;\n}\n\ninput, select, textarea {\n  width: 100%;\n  box-sizing: border-box;\n}` },
    },
    {
      title: 'Układ formularza',
      body: `Najprostszy czytelny układ to **etykieta nad polem**, pola jedno pod drugim. Dobrze sprawdza się Grid z [[gap]] albo bloki z marginesem.

Na szerokim ekranie możesz ustawić pola w dwóch kolumnach (np. imię i nazwisko obok siebie), ale na telefonie zawsze wracaj do jednej kolumny.`,
      example: {
        lang: 'css',
        code: `.formularz {
  max-width: 420px;
  display: grid;
  gap: 6px;
}

.formularz label {
  font-weight: 600;
  margin-top: 10px;
}`,
      },
    },
    {
      title: 'Pola tekstowe i stan fokusu',
      body: `- **wnętrze**: [[padding]] ok. 8–12 px – pole jest wygodne także na telefonie
- **ramka**: [[border: 1px solid #cbd5e1]] i lekkie zaokrąglenie [[border-radius]]
- **fokus**: [[:focus]] lub [[:focus-visible]] – wyraźna zmiana ramki albo [[outline]]/[[box-shadow]]. Nigdy nie usuwaj obrysu bez zamiennika!
- **podpowiedź**: [[::placeholder]] – jaśniejszy kolor, ale wciąż czytelny
- **błąd**: [[:user-invalid]] – pole z błędną wartością, ale dopiero po interakcji użytkownika (w odróżnieniu od [[:invalid]], który świeci na czerwono od razu)`,
      example: {
        lang: 'css',
        code: `input {
  padding: 10px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
}

input:focus {
  border-color: #6366f1;
  outline: 3px solid rgb(99 102 241 / 0.3);
}

input::placeholder { color: #94a3b8; }
input:user-invalid { border-color: crimson; }`,
      },
    },
    {
      title: 'Pola wyboru i przyciski opcji',
      body: `Checkboxy i radia są trudne do stylowania, ale jedna właściwość załatwia większość potrzeb:

- [[accent-color]] – kolor zaznaczenia checkboxów, radia, suwaka [[range]] i paska postępu
- [[width]] / [[height]] lub [[transform: scale()]] – większe pole, łatwiejsze do trafienia palcem
- **cała etykieta** powinna być klikalna: pole wewnątrz [[<label>]] albo [[for]] + [[id]]; dodaj [[cursor: pointer]]

Pełną kontrolę daje [[appearance: none]] – usuwa wygląd systemowy i pozwala narysować pole od zera (np. przełącznik).`,
      example: { lang: 'css', code: `input[type="checkbox"],\ninput[type="radio"] {\n  accent-color: #6366f1;\n  width: 18px;\n  height: 18px;\n}\n\nlabel { cursor: pointer; }` },
    },
    {
      title: 'Przyciski',
      body: `Dobry przycisk:

- ma **wyraźne tło** i kontrastowy tekst, bez domyślnej ramki ([[border: none]])
- ma wygodny [[padding]] i [[cursor: pointer]]
- reaguje na **najechanie** ([[:hover]]), **wciśnięcie** ([[:active]]) i **fokus** ([[:focus-visible]])
- wygląda na nieaktywny, gdy ma atrybut [[disabled]] ([[:disabled]] – mniejsza nieprzezroczystość, [[cursor: not-allowed]])`,
      example: {
        lang: 'css',
        code: `.btn {
  background: #4f46e5;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;
}
.btn:hover { background: #4338ca; }
.btn:active { transform: translateY(1px); }
.btn:disabled { opacity: 0.5; cursor: not-allowed; }`,
      },
    },
    {
      title: 'Lista rozwijana select',
      body: `[[<select>]] stylujesz podobnie jak pola tekstowe (padding, ramka, zaokrąglenie). Strzałka jest częścią systemowego wyglądu – jeśli chcesz własną, ustaw [[appearance: none]] i dodaj strzałkę jako obraz tła ([[background-image]]) z prawej strony, zostawiając na nią miejsce w [[padding-right]].

Samej rozwiniętej listy opcji nie da się w pełni ostylować w każdej przeglądarce – to celowe, bo na telefonie wyświetla się systemowe okno wyboru.`,
    },
    {
      title: 'Czytelne tabele',
      body: `- [[border-collapse: collapse]] – pojedyncze linie zamiast podwójnych ramek
- [[padding]] w komórkach – dane nie „sklejają się”
- **nagłówek** [[th]] wyróżniony tłem i pogrubieniem, wyrównany do lewej ([[text-align: left]])
- **pasy zebry**: [[tbody tr:nth-child(even)]] z delikatnym tłem – oko łatwiej śledzi wiersz
- **liczby wyrównane do prawej** – łatwo porównać ich wielkość; [[font-variant-numeric: tabular-nums]] daje cyfry o równej szerokości
- podświetlenie wiersza po najechaniu ([[tr:hover]])
- szeroką tabelę na telefonie umieść w kontenerze z [[overflow-x: auto]]`,
      example: {
        lang: 'css',
        code: `table { border-collapse: collapse; width: 100%; }
th, td { padding: 10px 12px; border-bottom: 1px solid #e2e8f0; }
th { background: #f1f5f9; text-align: left; }
tbody tr:nth-child(even) { background: #f8fafc; }
td.liczba { text-align: right; font-variant-numeric: tabular-nums; }

.tabela-wrap { overflow-x: auto; }`,
      },
    },
  ],

  cheatsheet: [
    { title: 'Reset pól', lang: 'css', code: `input, select, textarea, button { font: inherit; }\ninput { width: 100%; box-sizing: border-box; }` },
    { title: 'Fokus', lang: 'css', code: `input:focus-visible {\n  outline: 3px solid rgb(99 102 241 / .4);\n  border-color: #6366f1;\n}` },
    { title: 'Kolor checkboxa', lang: 'css', code: `input[type="checkbox"] { accent-color: #6366f1; }` },
    { title: 'Tabela', lang: 'css', code: `table { border-collapse: collapse; }\nth, td { padding: 8px 12px; }\ntbody tr:nth-child(even) { background: #f8fafc; }` },
  ],

  exercises: [
    {
      id: 'c-formularze-e1',
      title: 'Wygodne pola tekstowe',
      goal: 'Ostyluj pola tak, by były wygodne i wyraźnie pokazywały fokus.',
      instructions: [
        'Polom [[input]] ustaw [[font: inherit]], [[width: 100%]] i [[box-sizing: border-box]].',
        'Dodaj [[padding]] co najmniej 8 px, ramkę i [[border-radius]] co najmniej 4 px.',
        'Dodaj regułę [[input:focus]] (lub [[:focus-visible]]), która zmienia [[border-color]], [[outline]] lub [[box-shadow]].',
      ],
      focus: 'css',
      starter: { html: FORM_HTML, css: FORM_CSS },
      checks: [
        { label: 'Pola mają czcionkę strony', test: (c) => c.style('input', 'fontFamily') === c.style('body', 'fontFamily') },
        { label: 'Pola wypełniają szerokość formularza', test: (c) => Math.abs(c.$('input').getBoundingClientRect().width - c.$('.formularz').clientWidth) < 2 },
        { label: 'Padding ≥ 8 px i zaokrąglenie ≥ 4 px', test: (c) => c.px('input', 'paddingTop') >= 8 && c.px('input', 'paddingLeft') >= 8 && c.px('input', 'borderTopLeftRadius') >= 4 },
        { label: 'Jest styl fokusu', test: (c) => c.rulesMatching(/input[^,]*:focus/).some((r) => ['border-color', 'outline', 'outline-color', 'outline-style', 'box-shadow'].some((p) => r.style.getPropertyValue(p))) },
      ],
      hint: '[[input { font: inherit; width: 100%; box-sizing: border-box; padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 8px; }]] i [[input:focus { border-color: #6366f1; outline: 3px solid #c7d2fe; }]].',
      solution: {
        html: FORM_HTML,
        css: `${FORM_CSS}\ninput {\n  font: inherit;\n  width: 100%;\n  box-sizing: border-box;\n  padding: 10px 12px;\n  border: 1px solid #cbd5e1;\n  border-radius: 8px;\n}\n\ninput:focus {\n  border-color: #6366f1;\n  outline: 3px solid #c7d2fe;\n}\n`,
      },
    },
    {
      id: 'c-formularze-e2',
      title: 'Przycisk z charakterem',
      goal: 'Zaprojektuj przycisk ze stanami hover i disabled.',
      instructions: [
        'Klasie [[.btn]] nadaj kolorowe tło, biały tekst, [[border: none]], [[padding]] i [[cursor: pointer]].',
        'Dodaj regułę [[.btn:hover]], która zmienia tło.',
        'Dodaj regułę [[.btn:disabled]] – np. [[opacity: 0.5]] i [[cursor: not-allowed]]. Drugi przycisk ma atrybut [[disabled]].',
      ],
      focus: 'css',
      starter: {
        html: `<button type="button" class="btn">Kup teraz</button>\n<button type="button" class="btn" disabled>Wyprzedane</button>\n`,
        css: `body {\n  font-family: system-ui, sans-serif;\n  padding: 16px;\n}\n`,
      },
      checks: [
        { label: 'Przycisk ma własne, kolorowe tło', test: (c) => { const b = c.style('.btn', 'backgroundColor'); return !c.isTransparent(b) && b !== 'rgb(239, 239, 239)' && !c.isWhite(b); } },
        { label: 'Biały tekst i brak ramki', test: (c) => c.isWhite(c.style('.btn', 'color')) && c.px('.btn', 'borderTopWidth') === 0 },
        { label: 'Padding i kursor „rączka”', test: (c) => c.px('.btn', 'paddingLeft') >= 10 && c.style('.btn', 'cursor') === 'pointer' },
        { label: 'Jest reguła [[.btn:hover]] zmieniająca tło', test: (c) => c.rulesMatching(/\.btn:hover/).some((r) => r.style.getPropertyValue('background-color') || r.style.getPropertyValue('background')) },
        { label: 'Nieaktywny przycisk wygląda inaczej', test: (c) => { const d = c.$('.btn[disabled]'); return parseFloat(c.style(d, 'opacity')) < 1 || c.style(d, 'cursor') === 'not-allowed'; } },
      ],
      hint: '[[.btn { background: #16a34a; color: white; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer; }]], [[.btn:hover { background: #15803d; }]], [[.btn:disabled { opacity: .5; cursor: not-allowed; }]].',
      solution: {
        html: `<button type="button" class="btn">Kup teraz</button>\n<button type="button" class="btn" disabled>Wyprzedane</button>\n`,
        css: `body {\n  font-family: system-ui, sans-serif;\n  padding: 16px;\n}\n\n.btn {\n  font: inherit;\n  background: #16a34a;\n  color: white;\n  border: none;\n  padding: 10px 20px;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: background 0.2s;\n}\n\n.btn:hover {\n  background: #15803d;\n}\n\n.btn:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n`,
      },
    },
    {
      id: 'c-formularze-e3',
      title: 'Checkboxy i radia',
      goal: 'Pokoloruj pola wyboru i ostyluj grupę pól.',
      instructions: [
        'Checkboxom i radiom ustaw [[accent-color]] (np. [[#6366f1]]).',
        'Etykietom [[label]] dodaj [[cursor: pointer]].',
        'Ramce [[fieldset]] nadaj [[border-radius]] co najmniej 8 px, a jej tytułowi [[legend]] – pogrubienie ([[font-weight]] ≥ 600).',
      ],
      focus: 'css',
      starter: {
        html: `<fieldset>\n  <legend>Dodatki do pizzy</legend>\n  <label><input type="checkbox" name="dodatki" value="ser"> Podwójny ser</label>\n  <label><input type="checkbox" name="dodatki" value="oliwki"> Oliwki</label>\n</fieldset>\n<fieldset>\n  <legend>Rozmiar</legend>\n  <label><input type="radio" name="rozmiar" value="m" checked> Średnia</label>\n  <label><input type="radio" name="rozmiar" value="l"> Duża</label>\n</fieldset>\n`,
        css: `body {\n  font-family: system-ui, sans-serif;\n}\n\nfieldset {\n  display: grid;\n  gap: 8px;\n  margin-bottom: 16px;\n}\n`,
      },
      checks: [
        { label: 'Checkbox ma [[accent-color]]', test: (c) => c.style('input[type="checkbox"]', 'accentColor') !== 'auto' },
        { label: 'Radio ma [[accent-color]]', test: (c) => c.style('input[type="radio"]', 'accentColor') !== 'auto' },
        { label: 'Etykiety mają kursor „rączkę”', test: (c) => c.style('label', 'cursor') === 'pointer' },
        { label: '[[fieldset]] jest zaokrąglony (≥ 8 px)', test: (c) => c.px('fieldset', 'borderTopLeftRadius') >= 8 },
        { label: '[[legend]] jest pogrubiony', test: (c) => parseInt(c.style('legend', 'fontWeight'), 10) >= 600 },
      ],
      hint: '[[input[type="checkbox"], input[type="radio"] { accent-color: #6366f1; }]], [[label { cursor: pointer; }]], [[fieldset { border-radius: 10px; }]], [[legend { font-weight: 700; }]].',
      solution: {
        html: `<fieldset>\n  <legend>Dodatki do pizzy</legend>\n  <label><input type="checkbox" name="dodatki" value="ser"> Podwójny ser</label>\n  <label><input type="checkbox" name="dodatki" value="oliwki"> Oliwki</label>\n</fieldset>\n<fieldset>\n  <legend>Rozmiar</legend>\n  <label><input type="radio" name="rozmiar" value="m" checked> Średnia</label>\n  <label><input type="radio" name="rozmiar" value="l"> Duża</label>\n</fieldset>\n`,
        css: `body {\n  font-family: system-ui, sans-serif;\n}\n\nfieldset {\n  display: grid;\n  gap: 8px;\n  margin-bottom: 16px;\n  border: 1px solid #cbd5e1;\n  border-radius: 10px;\n}\n\nlegend {\n  font-weight: 700;\n  padding: 0 6px;\n}\n\nlabel {\n  cursor: pointer;\n}\n\ninput[type="checkbox"],\ninput[type="radio"] {\n  accent-color: #6366f1;\n  width: 18px;\n  height: 18px;\n}\n`,
      },
    },
    {
      id: 'c-formularze-e4',
      title: 'Czytelna tabela',
      goal: 'Zamień surową tabelę w czytelne zestawienie zamówienia.',
      instructions: [
        'Tabeli [[.tabela]] ustaw [[border-collapse: collapse]] i [[width: 100%]].',
        'Komórkom [[th]] i [[td]] dodaj [[padding]] co najmniej 8 px.',
        'Nagłówkom [[th]] nadaj tło i wyrównanie do lewej.',
        'Dodaj pasy zebry: [[tbody tr:nth-child(even)]] z innym tłem.',
        'Komórki [[.liczba]] wyrównaj do prawej.',
      ],
      focus: 'css',
      starter: { html: TABLE_HTML, css: `body {\n  font-family: system-ui, sans-serif;\n  padding: 16px;\n}\n` },
      checks: [
        { label: '[[border-collapse: collapse]] i pełna szerokość', test: (c) => c.style('.tabela', 'borderCollapse') === 'collapse' && Math.abs(c.$('.tabela').getBoundingClientRect().width - c.doc.body.clientWidth + 32) < 2 },
        { label: 'Komórki mają padding ≥ 8 px', test: (c) => c.px('td', 'paddingLeft') >= 8 && c.px('th', 'paddingLeft') >= 8 },
        { label: 'Nagłówki mają tło i są wyrównane do lewej', test: (c) => !c.isTransparent(c.style('th', 'backgroundColor')) && ['left', 'start'].includes(c.style('th', 'textAlign')) },
        { label: 'Wiersze tworzą pasy zebry', test: (c) => { const r = c.$$('tbody tr'); return c.style(r[0], 'backgroundColor') !== c.style(r[1], 'backgroundColor'); } },
        { label: 'Liczby są wyrównane do prawej', test: (c) => c.$$('td.liczba').every((t) => ['right', 'end'].includes(c.style(t, 'textAlign'))) },
      ],
      hint: '[[.tabela { border-collapse: collapse; width: 100%; }]], [[th, td { padding: 10px 12px; }]], [[th { background: #f1f5f9; text-align: left; }]], [[tbody tr:nth-child(even) { background: #f8fafc; }]], [[.liczba { text-align: right; }]].',
      solution: {
        html: TABLE_HTML,
        css: `body {\n  font-family: system-ui, sans-serif;\n  padding: 16px;\n}\n\n.tabela {\n  border-collapse: collapse;\n  width: 100%;\n}\n\n.tabela th,\n.tabela td {\n  padding: 10px 12px;\n  border-bottom: 1px solid #e2e8f0;\n}\n\n.tabela th {\n  background: #f1f5f9;\n  text-align: left;\n}\n\n.tabela tbody tr:nth-child(even) {\n  background: #f8fafc;\n}\n\n.tabela .liczba {\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n}\n`,
      },
    },
  ],
};

const BEM_CSS = `body {\n  font-family: system-ui, sans-serif;\n  display: flex;\n  gap: 16px;\n  padding: 16px;\n}\n\n.karta {\n  border: 2px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 16px;\n}\n\n.karta__tytul {\n  margin: 0 0 8px;\n}\n\n.karta__cena {\n  color: #475569;\n}\n\n.karta__przycisk {\n  background: #4f46e5;\n  color: white;\n  border: none;\n  padding: 8px 14px;\n  border-radius: 6px;\n}\n\n.karta--wyrozniona {\n  border-color: #4f46e5;\n}\n`;

export const nowoczesny = {
  id: 'c-nowoczesny',
  track: 'css',
  title: 'Nowoczesny CSS i organizacja kodu',
  subtitle: 'Reset, BEM, natywne zagnieżdżanie, @supports, container queries i warstwy @layer',
  icon: 'Blocks',
  color: 'fuchsia',
  duration: '50 min',
  goals: ['Zaczynasz projekt od stylów bazowych', 'Nazywasz klasy metodą BEM', 'Zagnieżdżasz reguły natywnie w CSS', 'Używasz @supports, container queries i @layer'],

  theory: [
    {
      title: 'Reset i style bazowe',
      body: `Przeglądarki dodają własne marginesy i style. Na początku arkusza warto je **ujednolicić** – wtedy masz pewność, że każdy odstęp pochodzi od Ciebie:

- [[box-sizing: border-box]] dla wszystkich elementów – szerokość obejmuje padding i ramkę
- [[margin: 0]] dla [[body]] (i często dla nagłówków oraz akapitów, by ustawić własne odstępy)
- obrazy nie wychodzą poza kontener: [[max-width: 100%]], [[display: block]]
- pola formularzy dziedziczą czcionkę: [[font: inherit]]`,
      example: {
        lang: 'css',
        code: `*, *::before, *::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  line-height: 1.5;
}

img, svg, video {
  max-width: 100%;
  display: block;
}

input, button, select, textarea {
  font: inherit;
}`,
      },
    },
    {
      title: 'Kolejność w arkuszu',
      body: `Uporządkowany plik CSS czyta się od ogółu do szczegółu:

- **1. Zmienne** – kolory, odstępy, czcionki w [[:root]]
- **2. Reset i style bazowe** – [[body]], nagłówki, linki
- **3. Układ** – kontener, nagłówek strony, siatka, stopka
- **4. Komponenty** – karty, przyciski, formularze
- **5. Klasy pomocnicze** – np. [[.ukryty]], [[.tekst-srodek]]
- **6. Media queries** – na końcu albo przy każdym komponencie

Oddzielaj sekcje komentarzami, np. [[/* ===== KOMPONENTY ===== */]].`,
    },
    {
      title: 'Nazewnictwo klas – BEM',
      body: `**BEM** (Blok, Element, Modyfikator) to popularna konwencja nazw:

- **blok** – samodzielny komponent: [[.karta]]
- **element** – część bloku, po **dwóch podkreślnikach**: [[.karta__tytul]], [[.karta__przycisk]]
- **modyfikator** – wariant, po **dwóch myślnikach**: [[.karta--wyrozniona]], [[.karta__przycisk--duzy]]

Zalety: nazwa od razu mówi, do czego należy element, wszystkie selektory mają **tę samą, niską specyficzność** (jedna klasa), a komponenty nie wpływają na siebie nawzajem.`,
      example: {
        lang: 'html',
        code: `<article class="karta karta--wyrozniona">
  <h2 class="karta__tytul">Pakiet Pro</h2>
  <p class="karta__cena">49 zł / mies.</p>
  <button class="karta__przycisk">Wybieram</button>
</article>`,
      },
    },
    {
      title: 'Natywne zagnieżdżanie',
      body: `Współczesne przeglądarki pozwalają **zagnieżdżać** reguły bezpośrednio w CSS – dawniej wymagało to preprocesora Sass:

- [[&]] oznacza selektor rodzica: [[&:hover]] w [[.btn]] to [[.btn:hover]]
- [[& a]] to potomek, [[&.aktywny]] to ten sam element z dodatkową klasą
- wewnątrz reguły możesz też zagnieździć [[@media]]

Nie zagnieżdżaj głębiej niż 2–3 poziomy – długie łańcuchy podnoszą specyficzność i utrudniają nadpisywanie.`,
      example: {
        lang: 'css',
        code: `.menu {
  display: flex;
  gap: 16px;

  & a {
    color: #334155;
    text-decoration: none;

    &:hover { color: #4f46e5; }
  }

  @media (max-width: 600px) {
    flex-direction: column;
  }
}`,
      },
    },
    {
      title: 'Sprawdzanie obsługi – @supports',
      body: `[[@supports]] (tzw. *feature query*) stosuje style tylko wtedy, gdy przeglądarka **obsługuje** daną właściwość lub wartość. Najpierw piszesz wersję, która działa wszędzie, a w [[@supports]] – ulepszenie.

- [[@supports (display: grid)]] – czy jest Grid
- [[@supports not (aspect-ratio: 1)]] – gdy **nie** ma danej funkcji
- [[@supports selector(:has(a))]] – czy przeglądarka zna selektor`,
      example: {
        lang: 'css',
        code: `.tlo {
  background: rgb(255 255 255 / 0.9);
}

@supports (backdrop-filter: blur(8px)) {
  .tlo {
    background: rgb(255 255 255 / 0.5);
    backdrop-filter: blur(8px);
  }
}`,
      },
    },
    {
      title: 'Container queries – responsywny komponent',
      body: `Media queries patrzą na szerokość **okna**. Tymczasem ta sama karta może stać w wąskiej kolumnie bocznej i w szerokiej części głównej. **Container queries** pozwalają komponentowi reagować na szerokość **swojego kontenera**:

- kontenerowi ustawiasz [[container-type: inline-size]]
- w [[@container (min-width: 400px) { ... }]] piszesz style dla dzieci kontenera, gdy jest on szerszy niż 400 px
- jednostki [[cqi]] to procent szerokości kontenera (jak [[vw]] dla okna)

Jedna karta, wstawiona w dowolne miejsce, sama dopasuje układ – bez znajomości całej strony.`,
      example: {
        lang: 'css',
        code: `.kontener {
  container-type: inline-size;
}

.produkt { display: block; }

@container (min-width: 450px) {
  .produkt {
    display: flex;
    gap: 16px;
  }
}`,
      },
    },
    {
      title: 'Warstwy kaskady – @layer',
      body: `[[@layer]] pozwala ułożyć style w **warstwy** o ustalonej ważności. Reguła z późniejszej warstwy wygrywa z regułą z wcześniejszej **niezależnie od specyficzności**.

Kolejność warstw deklarujesz raz, na początku: [[@layer reset, biblioteki, komponenty;]]. Dzięki temu Twoje komponenty zawsze nadpiszą bibliotekę – bez [[!important]] i wydłużania selektorów. Style poza jakąkolwiek warstwą wygrywają ze wszystkimi warstwami.`,
      example: {
        lang: 'css',
        code: `@layer reset, komponenty;

@layer komponenty {
  .btn { padding: 8px 16px; }
}

@layer reset {
  #app button { padding: 0; }  /* przegrywa mimo #id */
}`,
      },
    },
    {
      title: 'Pliki, narzędzia i wydajność',
      body: `- dla małej strony wystarczy **jeden plik** [[style.css]]; większą możesz podzielić (reset, układ, komponenty), ale dołączaj je przez [[<link>]], a nie [[@import]] – [[@import]] pobiera pliki po kolei i spowalnia stronę
- **Prettier** formatuje kod, **Stylelint** wyłapuje błędy i niespójności
- przed publikacją CSS warto **zminifikować** (usunąć spacje i komentarze) – robią to narzędzia budujące, np. Vite
- unikaj bardzo długich selektorów i animowania właściwości innych niż [[transform]] i [[opacity]]
- **PostCSS** i **Sass** to popularne narzędzia rozszerzające CSS; wiele ich funkcji (zmienne, zagnieżdżanie) jest już w samym CSS`,
    },
  ],

  cheatsheet: [
    { title: 'Mini reset', lang: 'css', code: `*, *::before, *::after { box-sizing: border-box; }\nbody { margin: 0; }\nimg { max-width: 100%; display: block; }` },
    { title: 'BEM', lang: 'css', code: `.blok {}\n.blok__element {}\n.blok--modyfikator {}` },
    { title: 'Zagnieżdżanie', lang: 'css', code: `.karta {\n  & h2 { margin: 0; }\n  &:hover { box-shadow: 0 4px 12px #0002; }\n}` },
    { title: 'Container query', lang: 'css', code: `.wrap { container-type: inline-size; }\n@container (min-width: 400px) {\n  .karta { display: flex; }\n}` },
    { title: '@supports i @layer', lang: 'css', code: `@supports (display: grid) { ... }\n@layer reset, komponenty;` },
  ],

  exercises: [
    {
      id: 'c-nowoczesny-e1',
      title: 'Style bazowe',
      goal: 'Dodaj na początku arkusza mini reset.',
      instructions: [
        'Dodaj regułę [[*, *::before, *::after { box-sizing: border-box; }]].',
        'Usuń domyślny margines [[body]] ([[margin: 0]]).',
        'Zdjęciu nie pozwól wyjść poza kontener: [[img { max-width: 100%; display: block; }]].',
      ],
      focus: 'css',
      starter: {
        html: `<div class="box">\n  <h1>Wycieczka rowerowa</h1>\n  <img src="https://picsum.photos/id/1043/1200/500" alt="Rowerzysta na leśnej ścieżce" width="1200" height="500">\n</div>\n`,
        css: `.box {\n  width: 320px;\n  padding: 20px;\n  border: 4px solid #6366f1;\n}\n`,
      },
      checks: [
        { label: 'Elementy mają [[box-sizing: border-box]]', test: (c) => c.style('.box', 'boxSizing') === 'border-box' && c.style('h1', 'boxSizing') === 'border-box' },
        { label: '[[body]] nie ma marginesu', test: (c) => c.px('body', 'marginTop') === 0 && c.px('body', 'marginLeft') === 0 },
        { label: 'Zdjęcie mieści się w ramce', test: (c) => c.$('img').getBoundingClientRect().right <= c.$('.box').getBoundingClientRect().right },
        { label: 'Zdjęcie ma [[display: block]]', test: (c) => c.style('img', 'display') === 'block' },
      ],
      hint: 'Reguła [[*, *::before, *::after]] obejmuje wszystkie elementy. Potem [[body { margin: 0; }]] i [[img { max-width: 100%; height: auto; display: block; }]].',
      solution: {
        html: `<div class="box">\n  <h1>Wycieczka rowerowa</h1>\n  <img src="https://picsum.photos/id/1043/1200/500" alt="Rowerzysta na leśnej ścieżce" width="1200" height="500">\n</div>\n`,
        css: `*, *::before, *::after {\n  box-sizing: border-box;\n}\n\nbody {\n  margin: 0;\n}\n\nimg {\n  max-width: 100%;\n  height: auto;\n  display: block;\n}\n\n.box {\n  width: 320px;\n  padding: 20px;\n  border: 4px solid #6366f1;\n}\n`,
      },
    },
    {
      id: 'c-nowoczesny-e2',
      title: 'Klasy w stylu BEM',
      goal: 'Dopasuj klasy w HTML do gotowego arkusza zapisanego metodą BEM.',
      instructions: [
        'CSS jest gotowy – zmieniasz tylko **HTML**.',
        'Obie karty mają klasę [[karta]], nagłówki [[karta__tytul]], ceny [[karta__cena]], a przyciski [[karta__przycisk]].',
        'Druga karta (Pro) jest wyróżniona: dodaj jej **dodatkowo** klasę [[karta--wyrozniona]].',
      ],
      focus: 'html',
      starter: {
        html: `<article class="card">\n  <h2 class="title">Start</h2>\n  <p class="price">0 zł</p>\n  <button class="btn">Wybieram</button>\n</article>\n<article class="card card-pro">\n  <h2 class="title">Pro</h2>\n  <p class="price">49 zł</p>\n  <button class="btn">Wybieram</button>\n</article>\n`,
        css: BEM_CSS,
      },
      checks: [
        { label: 'Dwie karty z klasą [[karta]]', test: (c) => c.$$('article.karta').length === 2 },
        { label: 'Każda karta ma [[karta__tytul]] i [[karta__cena]]', test: (c) => c.$$('.karta').every((k) => k.querySelector('.karta__tytul') && k.querySelector('.karta__cena')) },
        { label: 'Przyciski mają klasę [[karta__przycisk]]', test: (c) => c.$$('.karta button.karta__przycisk').length === 2 },
        { label: 'Karta Pro ma [[karta karta--wyrozniona]]', test: (c) => { const k = c.$('.karta.karta--wyrozniona'); return !!k && /pro/i.test(k.textContent) && c.$$('.karta--wyrozniona').length === 1; } },
      ],
      hint: '[[<article class="karta karta--wyrozniona">]], w środku [[<h2 class="karta__tytul">]], [[<p class="karta__cena">]], [[<button class="karta__przycisk">]].',
      solution: {
        html: `<article class="karta">\n  <h2 class="karta__tytul">Start</h2>\n  <p class="karta__cena">0 zł</p>\n  <button class="karta__przycisk">Wybieram</button>\n</article>\n<article class="karta karta--wyrozniona">\n  <h2 class="karta__tytul">Pro</h2>\n  <p class="karta__cena">49 zł</p>\n  <button class="karta__przycisk">Wybieram</button>\n</article>\n`,
        css: BEM_CSS,
      },
    },
    {
      id: 'c-nowoczesny-e3',
      title: 'Zagnieżdżanie reguł',
      goal: 'Zapisz trzy osobne reguły jako jedną zagnieżdżoną.',
      instructions: [
        'Przenieś reguły [[.menu a]] i [[.menu a:hover]] **do środka** reguły [[.menu]].',
        'Wewnątrz użyj [[& a { ... }]], a w nim [[&:hover { ... }]].',
        'Selektor [[.menu]] ma wystąpić w CSS tylko raz. Wygląd menu nie może się zmienić.',
      ],
      focus: 'css',
      starter: {
        html: `<nav class="menu">\n  <a href="#">Start</a>\n  <a href="#">Galeria</a>\n  <a href="#">Kontakt</a>\n</nav>\n`,
        css: `.menu {\n  display: flex;\n  gap: 16px;\n  font-family: system-ui, sans-serif;\n}\n\n.menu a {\n  color: #334155;\n  text-decoration: none;\n}\n\n.menu a:hover {\n  color: #4f46e5;\n}\n`,
      },
      checks: [
        { label: 'Selektor [[.menu]] występuje tylko raz', test: (c) => (c.rawCss.match(/\.menu\b/g) || []).length === 1 },
        { label: 'Użyto [[&:hover]]', test: (c) => /&:hover/.test(c.rawCss) },
        { label: 'Menu nadal jest w jednym rzędzie z odstępami', test: (c) => c.style('.menu', 'display') === 'flex' && c.px('.menu', 'columnGap') === 16 },
        { label: 'Linki nadal mają kolor i brak podkreślenia', test: (c) => c.style('.menu a', 'color') === 'rgb(51, 65, 85)' && c.style('.menu a', 'textDecorationLine') === 'none' },
      ],
      hint: '[[.menu { display: flex; gap: 16px; ... & a { color: #334155; text-decoration: none; &:hover { color: #4f46e5; } } }]].',
      solution: {
        html: `<nav class="menu">\n  <a href="#">Start</a>\n  <a href="#">Galeria</a>\n  <a href="#">Kontakt</a>\n</nav>\n`,
        css: `.menu {\n  display: flex;\n  gap: 16px;\n  font-family: system-ui, sans-serif;\n\n  & a {\n    color: #334155;\n    text-decoration: none;\n\n    &:hover {\n      color: #4f46e5;\n    }\n  }\n}\n`,
      },
    },
    {
      id: 'c-nowoczesny-e4',
      title: 'Karta z container query',
      goal: 'Spraw, by ta sama karta układała się inaczej w wąskim i szerokim kontenerze.',
      instructions: [
        'Elementom [[.kontener]] ustaw [[container-type: inline-size]].',
        'Dodaj [[@container (min-width: 450px)]], w którym [[.produkt]] dostaje [[display: flex]] i [[gap]].',
        'Wąska kolumna (300 px) ma zostać ułożona pionowo, szeroka (700 px) – poziomo. Szerokość okna nie ma tu znaczenia!',
      ],
      focus: 'css',
      starter: {
        html: `<div class="kontener waski">\n  <div class="produkt">\n    <img src="https://picsum.photos/id/225/160/120" alt="Filiżanka herbaty na stole" width="160" height="120">\n    <p>Herbata jaśminowa – 100 g</p>\n  </div>\n</div>\n<div class="kontener szeroki">\n  <div class="produkt">\n    <img src="https://picsum.photos/id/225/160/120" alt="Filiżanka herbaty na stole" width="160" height="120">\n    <p>Herbata jaśminowa – 100 g</p>\n  </div>\n</div>\n`,
        css: `body {\n  font-family: system-ui, sans-serif;\n}\n\n.waski { width: 300px; }\n.szeroki { width: 700px; }\n\n.kontener {\n  border: 1px dashed #94a3b8;\n  padding: 12px;\n  margin-bottom: 16px;\n}\n`,
      },
      checks: [
        { label: '[[.kontener]] ma [[container-type: inline-size]]', test: (c) => c.style('.kontener', 'containerType') === 'inline-size' },
        { label: 'Jest reguła [[@container]]', test: (c) => /@container\s*\(\s*min-width/.test(c.rawCss) },
        { label: 'W szerokim kontenerze produkt ma [[display: flex]]', test: (c) => c.style('.szeroki .produkt', 'display') === 'flex' },
        { label: 'W wąskim kontenerze produkt zostaje pionowy', test: (c) => c.style('.waski .produkt', 'display') !== 'flex' },
      ],
      hint: '[[.kontener { container-type: inline-size; }]] oraz [[@container (min-width: 450px) { .produkt { display: flex; gap: 16px; } }]].',
      solution: {
        html: `<div class="kontener waski">\n  <div class="produkt">\n    <img src="https://picsum.photos/id/225/160/120" alt="Filiżanka herbaty na stole" width="160" height="120">\n    <p>Herbata jaśminowa – 100 g</p>\n  </div>\n</div>\n<div class="kontener szeroki">\n  <div class="produkt">\n    <img src="https://picsum.photos/id/225/160/120" alt="Filiżanka herbaty na stole" width="160" height="120">\n    <p>Herbata jaśminowa – 100 g</p>\n  </div>\n</div>\n`,
        css: `body {\n  font-family: system-ui, sans-serif;\n}\n\n.waski { width: 300px; }\n.szeroki { width: 700px; }\n\n.kontener {\n  border: 1px dashed #94a3b8;\n  padding: 12px;\n  margin-bottom: 16px;\n  container-type: inline-size;\n}\n\n@container (min-width: 450px) {\n  .produkt {\n    display: flex;\n    gap: 16px;\n    align-items: center;\n  }\n}\n`,
      },
    },
  ],
};

// Ścieżka HTML, część 3: tabele, formularze, multimedia, elementy blokowe
import { goodAlt, hasLabel } from './helpers';

const TABLE_CSS = `/* Style pomocnicze – żeby było widać komórki */
table { border-collapse: collapse; font-family: sans-serif; }
th, td { border: 1px solid #94a3b8; padding: 6px 12px; }
th { background-color: #e0e7ff; }
caption { font-weight: bold; margin-bottom: 6px; }
`;

const FORM_CSS = `/* Style pomocnicze dla formularza */
body { font-family: sans-serif; }
label { display: block; margin-top: 10px; }
input, textarea, select, button { font: inherit; padding: 4px 8px; }
fieldset { margin-top: 12px; border-radius: 8px; }
`;

const VIDEO_URL = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';
const AUDIO_URL = 'https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3';

export const tabele = {
  id: 'h-tabele',
  track: 'html',
  title: 'Tabele',
  subtitle: 'Wiersze, komórki, nagłówki, sekcje tabeli i scalanie komórek',
  icon: 'Table',
  color: 'emerald',
  duration: '35 min',
  goals: ['Budujesz tabelę z [[tr]], [[th]], [[td]]', 'Dzielisz ją na [[thead]], [[tbody]], [[tfoot]]', 'Dodajesz podpis [[caption]]', 'Scalasz komórki [[colspan]] i [[rowspan]]'],

  theory: [
    {
      title: 'Kiedy używać tabel?',
      body: `Tabele służą do prezentowania **danych tabelarycznych** – takich, które naturalnie układają się w wiersze i kolumny: plan lekcji, cennik, wyniki meczów, porównanie produktów.

**Nie używaj** tabel do budowania układu strony (np. menu z boku, treść obok). Kiedyś tak robiono, ale to zły pomysł: czytniki ekranu czytają wtedy stronę jak arkusz kalkulacyjny, a układ nie dostosowuje się do telefonów. Do układu służy CSS – Flexbox i Grid.`,
    },
    {
      title: 'Budowa tabeli',
      body: `Tabela budowana jest **wierszami**:

- [[<table>]] – cała tabela
- [[<tr>]] (table row) – wiersz
- [[<td>]] (table data) – zwykła komórka z danymi
- [[<th>]] (table header) – komórka nagłówkowa (domyślnie pogrubiona i wyśrodkowana)

Każdy wiersz powinien mieć tyle samo komórek. Domyślnie tabela nie ma żadnych ramek – dodajemy je w CSS (w zadaniach CSS jest już przygotowany).`,
      example: {
        lang: 'html',
        code: `<table>
  <tr>
    <th>Dzień</th>
    <th>Zajęcia</th>
  </tr>
  <tr>
    <td>Poniedziałek</td>
    <td>Basen</td>
  </tr>
</table>`,
      },
    },
    {
      title: 'Sekcje tabeli i podpis',
      body: `Większe tabele dzielimy na logiczne części:

- [[<caption>]] – **tytuł tabeli**; musi być pierwszym elementem w [[<table>]]
- [[<thead>]] – wiersz(e) nagłówkowe
- [[<tbody>]] – właściwe dane
- [[<tfoot>]] – podsumowanie (np. suma)

Atrybut [[scope]] w [[<th>]] mówi, czego dotyczy nagłówek: [[scope="col"]] – kolumny, [[scope="row"]] – wiersza. Dzięki temu czytnik ekranu przy każdej komórce przeczyta odpowiedni nagłówek.`,
      example: {
        lang: 'html',
        code: `<table>
  <caption>Wydatki w marcu</caption>
  <thead>
    <tr><th scope="col">Kategoria</th><th scope="col">Kwota</th></tr>
  </thead>
  <tbody>
    <tr><td>Jedzenie</td><td>120 zł</td></tr>
    <tr><td>Kino</td><td>30 zł</td></tr>
  </tbody>
  <tfoot>
    <tr><th scope="row">Razem</th><td>150 zł</td></tr>
  </tfoot>
</table>`,
      },
    },
    {
      title: 'Scalanie komórek',
      body: `Czasem komórka powinna zajmować kilka kolumn lub wierszy:

- [[colspan="2"]] – komórka rozciąga się na **2 kolumny** (w poziomie)
- [[rowspan="2"]] – komórka rozciąga się na **2 wiersze** (w pionie)

Pamiętaj, by w kolejnych miejscach **usunąć** komórki, które zostały „zajęte” przez scaloną komórkę – inaczej tabela się rozjedzie. Dobrym nawykiem jest narysowanie tabeli na kartce przed pisaniem kodu.`,
      example: {
        lang: 'html',
        code: `<table>
  <tr><th colspan="2">Weekend</th></tr>
  <tr><td>Sobota</td><td>Niedziela</td></tr>
</table>

<table>
  <tr><td rowspan="2">Rano</td><td>Śniadanie</td></tr>
  <tr><td>Spacer</td></tr>
</table>`,
      },
    },
    {
      title: 'Grupowanie kolumn: <colgroup> i <col>',
      body: `Tabela budowana jest wierszami, więc trudno ostylować **całą kolumnę**. Pomaga w tym [[<colgroup>]] – zaraz po [[<caption>]], a przed [[<thead>]]:

- każdy [[<col>]] odpowiada jednej kolumnie; [[span="2"]] obejmuje kilka kolumn naraz
- na [[<col>]] działają tylko niektóre style: [[background]], [[width]], [[border]] (przy [[border-collapse: collapse]]) i [[visibility: collapse]]
- kolor tekstu czy wyrównanie ustawisz w komórkach, np. [[td:nth-child(3)]]`,
      example: {
        lang: 'html',
        code: `<table>
  <caption>Wyniki ligi</caption>
  <colgroup>
    <col>
    <col span="2" style="background: #f1f5f9">
    <col style="background: #fef9c3">
  </colgroup>
  <thead>
    <tr><th scope="col">Drużyna</th><th scope="col">Wygrane</th><th scope="col">Porażki</th><th scope="col">Punkty</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Orły</th><td>8</td><td>2</td><td>24</td></tr>
  </tbody>
</table>`,
      },
    },
  ],

  cheatsheet: [
    { title: 'Prosta tabela', lang: 'html', code: `<table>\n  <tr><th>A</th><th>B</th></tr>\n  <tr><td>1</td><td>2</td></tr>\n</table>` },
    { title: 'Pełna struktura', lang: 'html', code: `<table>\n  <caption>Tytuł</caption>\n  <thead>\n    <tr><th scope="col">...</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>...</td></tr>\n  </tbody>\n  <tfoot>\n    <tr><td>...</td></tr>\n  </tfoot>\n</table>` },
    { title: 'Scalanie', lang: 'html', code: `<td colspan="2">2 kolumny</td>\n<td rowspan="3">3 wiersze</td>` },
    { title: 'Ramki tabeli (CSS)', lang: 'css', code: `table { border-collapse: collapse; }\nth, td { border: 1px solid #ccc; padding: 8px; }` },
  ],

  exercises: [
    {
      id: 'h-tabele-e1',
      title: 'Pierwsza tabela',
      goal: 'Zbuduj tabelę z planem zajęć.',
      instructions: [
        'Utwórz tabelę [[<table>]] z wierszem nagłówkowym: 3 komórki [[<th>]] (np. Dzień, Godzina, Zajęcia).',
        'Dodaj **co najmniej 3** wiersze z danymi – każdy z 3 komórkami [[<td>]].',
      ],
      focus: 'html',
      starter: { html: `<h1>Plan zajęć dodatkowych</h1>\n\n<!-- Tabela -->\n`, css: TABLE_CSS },
      checks: [
        { label: 'Jest tabela [[<table>]]', test: (c) => !!c.$('table') },
        { label: 'Wiersz nagłówkowy ma 3 komórki [[<th>]]', test: (c) => c.$$('table tr').some((tr) => tr.querySelectorAll('th').length === 3) },
        { label: 'Są co najmniej 3 wiersze z danymi [[<td>]]', test: (c) => c.$$('table tr').filter((tr) => tr.querySelectorAll('td').length >= 3).length >= 3 },
        { label: 'Wszystkie wiersze mają po 3 komórki', test: (c) => c.$$('table tr').length >= 4 && c.$$('table tr').every((tr) => tr.children.length === 3) },
      ],
      hint: 'Każdy wiersz to [[<tr>]], a w nim komórki: [[<tr><td>Poniedziałek</td><td>15:00</td><td>Basen</td></tr>]].',
      solution: {
        html: `<h1>Plan zajęć dodatkowych</h1>\n\n<table>\n  <tr><th>Dzień</th><th>Godzina</th><th>Zajęcia</th></tr>\n  <tr><td>Poniedziałek</td><td>15:00</td><td>Basen</td></tr>\n  <tr><td>Środa</td><td>16:30</td><td>Gitara</td></tr>\n  <tr><td>Piątek</td><td>14:00</td><td>Szachy</td></tr>\n</table>\n`,
        css: TABLE_CSS,
      },
    },
    {
      id: 'h-tabele-e2',
      title: 'Struktura tabeli',
      goal: 'Podziel tabelę na sekcje i dodaj podpis.',
      instructions: [
        'Dodaj tabeli podpis [[<caption>]].',
        'Wiersz nagłówkowy umieść w [[<thead>]], a wiersze danych w [[<tbody>]].',
        'Komórkom nagłówkowym dodaj [[scope="col"]].',
        'Dodaj [[<tfoot>]] z wierszem podsumowania.',
      ],
      focus: 'html',
      starter: {
        html: `<table>\n  <tr><th>Produkt</th><th>Cena</th></tr>\n  <tr><td>Zeszyt</td><td>5 zł</td></tr>\n  <tr><td>Długopis</td><td>3 zł</td></tr>\n  <tr><td>Linijka</td><td>4 zł</td></tr>\n</table>\n`,
        css: TABLE_CSS,
      },
      checks: [
        { label: 'Tabela ma [[<caption>]] z tekstem', test: (c) => c.text('table caption').length >= 3 },
        { label: 'Nagłówki są w [[<thead>]] z [[scope="col"]]', test: (c) => c.$$('thead th').length >= 2 && c.$$('thead th').every((th) => th.getAttribute('scope') === 'col') },
        { label: 'Dane są w [[<tbody>]] (min. 3 wiersze)', test: (c) => c.$$('table > tbody > tr').filter((tr) => tr.querySelector('td')).length >= 3 && /<tbody/i.test(c.rawHtml) },
        { label: 'Jest [[<tfoot>]] z podsumowaniem', test: (c) => c.text('tfoot').length >= 3 },
      ],
      hint: 'Zajrzyj do ściągawki „Pełna struktura”. Pamiętaj: [[<caption>]] musi być pierwszy w [[<table>]].',
      solution: {
        html: `<table>\n  <caption>Wyprawka szkolna</caption>\n  <thead>\n    <tr><th scope="col">Produkt</th><th scope="col">Cena</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Zeszyt</td><td>5 zł</td></tr>\n    <tr><td>Długopis</td><td>3 zł</td></tr>\n    <tr><td>Linijka</td><td>4 zł</td></tr>\n  </tbody>\n  <tfoot>\n    <tr><th scope="row">Razem</th><td>12 zł</td></tr>\n  </tfoot>\n</table>\n`,
        css: TABLE_CSS,
      },
    },
    {
      id: 'h-tabele-e3',
      title: 'Scalanie komórek',
      goal: 'Zbuduj tabelę wyników turnieju ze scalonymi komórkami.',
      instructions: [
        'W pierwszym wierszu dodaj nagłówek „Wyniki turnieju” rozciągnięty na **3 kolumny** ([[colspan="3"]]).',
        'W kolumnie „Grupa” scal komórkę „A” na **2 wiersze** ([[rowspan="2"]]) – pamiętaj, by usunąć zbędną komórkę w kolejnym wierszu.',
      ],
      focus: 'html',
      starter: {
        html: `<table>\n  <tr><th>Wyniki turnieju</th><th></th><th></th></tr>\n  <tr><th>Grupa</th><th>Drużyna</th><th>Punkty</th></tr>\n  <tr><td>A</td><td>Orły</td><td>9</td></tr>\n  <tr><td>A</td><td>Sokoły</td><td>6</td></tr>\n  <tr><td>B</td><td>Wilki</td><td>7</td></tr>\n</table>\n`,
        css: TABLE_CSS,
      },
      checks: [
        { label: 'Jest komórka z [[colspan="3"]]', test: (c) => !!c.$('[colspan="3"]') },
        { label: 'Pierwszy wiersz ma tylko jedną komórkę', test: (c) => c.$('table tr')?.children.length === 1 },
        { label: 'Komórka „A” ma [[rowspan="2"]]', test: (c) => { const td = c.$('[rowspan="2"]'); return !!td && c.text(td) === 'A'; } },
        { label: 'Wiersz „Sokoły” ma 2 komórki (bez zbędnej)', test: (c) => { const tr = c.$$('tr').find((r) => /Sokoły/.test(r.textContent)); return tr?.children.length === 2; } },
      ],
      hint: '[[<tr><th colspan="3">Wyniki turnieju</th></tr>]] i [[<td rowspan="2">A</td>]]. W wierszu „Sokoły” usuń komórkę „A”.',
      solution: {
        html: `<table>\n  <tr><th colspan="3">Wyniki turnieju</th></tr>\n  <tr><th>Grupa</th><th>Drużyna</th><th>Punkty</th></tr>\n  <tr><td rowspan="2">A</td><td>Orły</td><td>9</td></tr>\n  <tr><td>Sokoły</td><td>6</td></tr>\n  <tr><td>B</td><td>Wilki</td><td>7</td></tr>\n</table>\n`,
        css: TABLE_CSS,
      },
    },
  ],
};

export const formularze = {
  id: 'h-formularze',
  track: 'html',
  title: 'Formularze',
  subtitle: 'Pola tekstowe, wybory, etykiety, przyciski i walidacja HTML5',
  icon: 'TextCursorInput',
  color: 'teal',
  duration: '45 min',
  goals: ['Budujesz formularz z [[<form>]]', 'Łączysz pola z etykietami [[<label>]]', 'Znasz typy pól [[<input>]]', 'Walidujesz dane bez JavaScriptu'],

  theory: [
    {
      title: 'Element <form>',
      body: `Formularze pozwalają **zbierać dane** od użytkownika: logowanie, rejestracja, wyszukiwarka, ankieta, zamówienie. Wszystkie pola umieszczamy w elemencie [[<form>]], który ma dwa ważne atrybuty:

- [[action]] – adres, pod który zostaną wysłane dane (np. skrypt na serwerze)
- [[method]] – sposób wysłania: [[get]] (dane trafiają do adresu URL – dobre dla wyszukiwarek) lub [[post]] (dane ukryte w treści żądania – dla haseł i danych osobowych)

Sam HTML nie przetworzy danych – zajmuje się tym serwer. W Live Studio wysłanie formularza jest **symulowane**: zobaczysz, jakie dane zostałyby wysłane.`,
    },
    {
      title: 'Pole <input> i jego typy',
      body: `[[<input>]] to element pusty, którego zachowanie zależy od atrybutu [[type]]:

- [[text]] – zwykły tekst (domyślny)
- [[email]] – adres e-mail (sprawdza obecność @, na telefonie pokazuje klawiaturę z @)
- [[password]] – hasło (znaki ukryte)
- [[number]] – liczba (ze strzałkami)
- [[tel]], [[url]] – telefon, adres www
- [[date]], [[time]] – data i godzina (z kalendarzem)
- [[checkbox]] – pole wyboru (zaznacz/odznacz)
- [[radio]] – jedna opcja z grupy
- [[range]] – suwak, [[color]] – wybór koloru, [[file]] – wysyłanie pliku

Atrybut [[name]] to **nazwa pola** – pod nią dane trafią na serwer. Pole bez [[name]] nie zostanie wysłane! [[placeholder]] to podpowiedź wyświetlana w pustym polu.`,
    },
    {
      title: 'Etykiety <label> – dlaczego są tak ważne',
      body: `Każde pole powinno mieć **etykietę** [[<label>]] opisującą, co wpisać. Etykietę łączymy z polem na dwa sposoby:

- atrybut [[for]] w etykiecie = [[id]] pola: [[<label for="imie">Imię</label> <input id="imie">]]
- pole umieszczone **wewnątrz** etykiety: [[<label>Imię <input></label>]]

Korzyści: kliknięcie w etykietę **zaznacza pole** (bardzo wygodne przy małych checkboxach), a czytnik ekranu przeczyta nazwę pola. [[placeholder]] **nie zastępuje** etykiety – znika po rozpoczęciu pisania.`,
      example: {
        lang: 'html',
        code: `<form action="/zapisz" method="post">
  <label for="imie">Imię</label>
  <input type="text" id="imie" name="imie" placeholder="np. Ola">

  <label for="email">E-mail</label>
  <input type="email" id="email" name="email">

  <button type="submit">Wyślij</button>
</form>`,
      },
    },
    {
      title: 'Wybór opcji: radio, checkbox, select',
      body: `- **Przyciski radio** – wybór **jednej** opcji. Wszystkie opcje grupy muszą mieć **tę samą** wartość [[name]] – wtedy zaznaczenie jednej odznacza pozostałe. Atrybut [[value]] określa, co zostanie wysłane
- **Checkbox** – niezależne „tak/nie”, można zaznaczyć wiele. Atrybut [[checked]] zaznacza domyślnie
- **Lista rozwijana** [[<select>]] z opcjami [[<option>]] – wygodna przy wielu opcjach. Opcje można grupować w [[<optgroup label="...">]]
- [[<textarea>]] – wieloliniowe pole tekstowe (np. wiadomość); rozmiar ustalają [[rows]] i [[cols]]

Powiązane pola grupujemy w [[<fieldset>]] z tytułem [[<legend>]] – szczególnie grupy radio.`,
      example: {
        lang: 'html',
        code: `<fieldset>
  <legend>Rozmiar pizzy</legend>
  <label><input type="radio" name="rozmiar" value="mala"> Mała</label>
  <label><input type="radio" name="rozmiar" value="duza" checked> Duża</label>
</fieldset>

<label><input type="checkbox" name="sos"> Dodatkowy sos</label>

<label for="miasto">Miasto</label>
<select id="miasto" name="miasto">
  <option value="waw">Warszawa</option>
  <option value="krk">Kraków</option>
</select>

<label for="uwagi">Uwagi</label>
<textarea id="uwagi" name="uwagi" rows="4"></textarea>`,
      },
    },
    {
      title: 'Przyciski',
      body: `[[<button>]] może mieć trzy typy:

- [[type="submit"]] – wysyła formularz (domyślny w formularzu)
- [[type="reset"]] – czyści wszystkie pola (używaj ostrożnie – łatwo przypadkiem skasować dane)
- [[type="button"]] – zwykły przycisk, nic nie robi bez JavaScriptu

Starszy zapis [[<input type="submit" value="Wyślij">]] działa tak samo, ale [[<button>]] może zawierać np. ikonę.`,
    },
    {
      title: 'Walidacja HTML5',
      body: `Przeglądarka potrafi sama sprawdzić dane **przed wysłaniem** – bez linijki JavaScriptu:

- [[required]] – pole wymagane
- [[minlength]] / [[maxlength]] – min./maks. liczba znaków
- [[min]] / [[max]] / [[step]] – zakres dla liczb i dat
- [[pattern]] – wzór (wyrażenie regularne), np. kod pocztowy [[pattern="[0-9]{2}-[0-9]{3}"]]
- typy [[email]], [[url]] – sprawdzają format automatycznie

Gdy dane są błędne, przeglądarka pokaże dymek z komunikatem i nie wyśle formularza. Uwaga: walidacja w HTML to wygoda dla użytkownika, ale **serwer i tak musi sprawdzić dane** – złośliwą osobę łatwo ją obejść.`,
      example: { lang: 'html', code: `<input type="text" name="login" required minlength="3">\n<input type="number" name="wiek" min="13" max="120">\n<input type="password" name="haslo" required minlength="8">` },
    },
    {
      title: 'GET czy POST?',
      body: `Wybór metody wpływa na to, **gdzie** trafią dane:

- [[method="get"]] – dane są dopisywane do adresu: [[/szukaj?fraza=buty&kolor=czarny]]. Taki adres można zapisać w zakładkach i komuś wysłać. Używaj do **wyszukiwania i filtrowania** – gdy formularz niczego nie zmienia na serwerze
- [[method="post"]] – dane są wysyłane w **treści żądania**, niewidoczne w adresie. Używaj, gdy formularz **coś zapisuje lub zmienia** (rejestracja, zamówienie, wiadomość) oraz zawsze dla **haseł** i danych osobowych

POST nie szyfruje danych – za bezpieczeństwo odpowiada **HTTPS**. Przy wysyłaniu plików ([[type="file"]]) dodaj [[enctype="multipart/form-data"]].`,
      example: { lang: 'html', code: `<form action="/szukaj" method="get">\n  <input type="search" name="fraza" aria-label="Szukaj">\n  <button>Szukaj</button>\n</form>\n\n<form action="/rejestracja" method="post">...</form>` },
    },
    {
      title: 'Inne przydatne atrybuty i <datalist>',
      body: `- [[autocomplete]] – podpowiada przeglądarce, co wpisać: [[autocomplete="email"]], [["name"]], [["tel"]], [["postal-code"]], a dla nowego hasła [["new-password"]]
- [[readonly]] – pola nie da się zmienić, ale **zostanie wysłane**; [[disabled]] – pole wyszarzone i **nie zostanie wysłane**
- [[autofocus]] – kursor w polu od razu po wejściu na stronę (używaj oszczędnie)
- [[multiple]] – kilka adresów e-mail lub plików naraz
- [[inputmode="numeric"]] – na telefonie klawiatura z cyframi, np. dla kodu PIN

[[<datalist>]] dodaje do zwykłego pola **listę podpowiedzi**, ale pozwala też wpisać własną wartość. Łączysz go z polem atrybutem [[list]] = [[id]] listy.`,
      example: {
        lang: 'html',
        code: `<label for="kraj">Kraj</label>
<input id="kraj" name="kraj" list="kraje" autocomplete="country-name">
<datalist id="kraje">
  <option value="Polska">
  <option value="Niemcy">
  <option value="Czechy">
</datalist>`,
      },
    },
  ],

  cheatsheet: [
    { title: 'Pole z etykietą', lang: 'html', code: `<label for="imie">Imię</label>\n<input type="text" id="imie" name="imie" required>` },
    { title: 'Typy pól', lang: 'html', code: `<input type="email">\n<input type="password">\n<input type="number" min="1" max="10">\n<input type="date">\n<input type="checkbox">\n<input type="range">\n<input type="color">` },
    { title: 'Grupa radio', lang: 'html', code: `<fieldset>\n  <legend>Wybierz</legend>\n  <label><input type="radio" name="opcja" value="a"> A</label>\n  <label><input type="radio" name="opcja" value="b"> B</label>\n</fieldset>` },
    { title: 'Lista rozwijana', lang: 'html', code: `<select name="klasa">\n  <option value="1">Klasa 1</option>\n  <option value="2">Klasa 2</option>\n</select>` },
    { title: 'Pole tekstowe i przycisk', lang: 'html', code: `<textarea name="wiadomosc" rows="4"></textarea>\n<button type="submit">Wyślij</button>` },
  ],

  exercises: [
    {
      id: 'h-formularze-e1',
      title: 'Formularz kontaktowy',
      goal: 'Zbuduj prosty formularz z etykietami.',
      instructions: [
        'Utwórz [[<form>]] z polem tekstowym na imię, polem [[type="email"]] i polem [[<textarea>]] na wiadomość.',
        'Każde pole połącz z etykietą [[<label>]] (atrybuty [[for]] i [[id]]).',
        'Każdemu polu nadaj atrybut [[name]].',
        'Dodaj przycisk wysyłający [[<button type="submit">]]. Wypełnij formularz w podglądzie i wyślij go!',
      ],
      focus: 'html',
      starter: { html: `<h1>Kontakt</h1>\n\n<!-- Formularz -->\n`, css: FORM_CSS },
      checks: [
        { label: 'Jest formularz [[<form>]]', test: (c) => !!c.$('form') },
        { label: 'Jest pole tekstowe i pole [[type="email"]]', test: (c) => !!c.$('form input[type="email"]') && !!c.$('form input:not([type]), form input[type="text"]') },
        { label: 'Jest [[<textarea>]]', test: (c) => !!c.$('form textarea') },
        { label: 'Każde pole ma etykietę [[<label>]]', test: (c) => { const f = c.$$('form input, form textarea'); return f.length >= 3 && f.every((i) => hasLabel(c, i)); } },
        { label: 'Każde pole ma atrybut [[name]]', test: (c) => { const f = c.$$('form input, form textarea'); return f.length >= 3 && f.every((i) => i.name); } },
        { label: 'Jest przycisk wysyłający', test: (c) => !!c.$('form button:not([type="button"]):not([type="reset"]), form input[type="submit"]') },
      ],
      hint: '[[<label for="imie">Imię</label> <input type="text" id="imie" name="imie">]] – tak samo dla e-maila. [[<textarea id="wiadomosc" name="wiadomosc"></textarea>]]',
      solution: {
        html: `<h1>Kontakt</h1>\n\n<form action="/kontakt" method="post">\n  <label for="imie">Imię</label>\n  <input type="text" id="imie" name="imie" placeholder="np. Ola">\n\n  <label for="email">E-mail</label>\n  <input type="email" id="email" name="email">\n\n  <label for="wiadomosc">Wiadomość</label>\n  <textarea id="wiadomosc" name="wiadomosc" rows="4"></textarea>\n\n  <button type="submit">Wyślij</button>\n</form>\n`,
        css: FORM_CSS,
      },
    },
    {
      id: 'h-formularze-e2',
      title: 'Zamówienie pizzy',
      goal: 'Użyj przycisków radio, checkboxów i listy rozwijanej.',
      instructions: [
        'Utwórz [[<fieldset>]] z [[<legend>]] „Rozmiar” i **co najmniej 2** przyciskami radio o **tej samej** wartości [[name]].',
        'Dodaj co najmniej jeden [[checkbox]] (np. dodatkowy ser).',
        'Dodaj listę [[<select>]] z min. 3 opcjami (np. rodzaj ciasta).',
        'Każde pole musi mieć etykietę.',
      ],
      focus: 'html',
      starter: { html: `<h1>Zamów pizzę</h1>\n<form>\n  <!-- Twoje pola -->\n  <button type="submit">Zamawiam</button>\n</form>\n`, css: FORM_CSS },
      checks: [
        { label: 'Jest [[<fieldset>]] z [[<legend>]]', test: (c) => c.text('fieldset legend').length >= 2 },
        { label: 'Min. 2 przyciski radio z tym samym [[name]]', test: (c) => { const r = c.$$('input[type="radio"]'); return r.length >= 2 && r[0].name && r.every((x) => x.name === r[0].name); } },
        { label: 'Przyciski radio mają różne [[value]]', test: (c) => { const r = c.$$('input[type="radio"]'); return r.length >= 2 && new Set(r.map((x) => x.getAttribute('value'))).size === r.length && r.every((x) => x.hasAttribute('value')); } },
        { label: 'Jest checkbox', test: (c) => !!c.$('input[type="checkbox"]') },
        { label: 'Jest [[<select>]] z min. 3 opcjami', test: (c) => c.$$('select option').length >= 3 },
        { label: 'Wszystkie pola mają etykiety', test: (c) => { const f = c.$$('form input, form select'); return f.length >= 4 && f.every((i) => hasLabel(c, i)); } },
      ],
      hint: 'Radio w etykiecie: [[<label><input type="radio" name="rozmiar" value="mala"> Mała</label>]]. Select: [[<label for="ciasto">Ciasto</label> <select id="ciasto" name="ciasto">...]]',
      solution: {
        html: `<h1>Zamów pizzę</h1>\n<form>\n  <fieldset>\n    <legend>Rozmiar</legend>\n    <label><input type="radio" name="rozmiar" value="mala"> Mała</label>\n    <label><input type="radio" name="rozmiar" value="duza" checked> Duża</label>\n  </fieldset>\n\n  <label><input type="checkbox" name="ser"> Dodatkowy ser</label>\n\n  <label for="ciasto">Ciasto</label>\n  <select id="ciasto" name="ciasto">\n    <option value="cienkie">Cienkie</option>\n    <option value="grube">Grube</option>\n    <option value="pelnoziarniste">Pełnoziarniste</option>\n  </select>\n\n  <button type="submit">Zamawiam</button>\n</form>\n`,
        css: FORM_CSS,
      },
    },
    {
      id: 'h-formularze-e3',
      title: 'Rejestracja z walidacją',
      goal: 'Dodaj walidację HTML5 do formularza rejestracji.',
      instructions: [
        'Pola „Login” i „E-mail” oznacz jako wymagane ([[required]]).',
        'Login musi mieć co najmniej 3 znaki ([[minlength]]).',
        'Zmień typ pola „Wiek” na [[number]] z zakresem [[min="13"]] i [[max="120"]].',
        'Pole „Hasło” ma mieć typ [[password]], być wymagane i mieć min. 8 znaków.',
        'Spróbuj wysłać pusty formularz w podglądzie – co się stanie?',
      ],
      focus: 'html',
      starter: {
        html: `<h1>Załóż konto</h1>\n<form>\n  <label for="login">Login</label>\n  <input type="text" id="login" name="login">\n\n  <label for="email">E-mail</label>\n  <input type="email" id="email" name="email">\n\n  <label for="wiek">Wiek</label>\n  <input type="text" id="wiek" name="wiek">\n\n  <label for="haslo">Hasło</label>\n  <input type="text" id="haslo" name="haslo">\n\n  <button type="submit">Zarejestruj</button>\n</form>\n`,
        css: FORM_CSS,
      },
      checks: [
        { label: 'Login i e-mail są wymagane', test: (c) => c.$('#login')?.required && c.$('#email')?.required },
        { label: 'Login ma [[minlength]] ≥ 3', test: (c) => Number(c.$('#login')?.getAttribute('minlength')) >= 3 },
        { label: 'Wiek: [[type="number"]], min 13, max 120', test: (c) => { const w = c.$('#wiek'); return w?.type === 'number' && w.min === '13' && w.max === '120'; } },
        { label: 'Hasło: [[type="password"]], wymagane, min. 8 znaków', test: (c) => { const h = c.$('#haslo'); return h?.type === 'password' && h.required && Number(h.getAttribute('minlength')) >= 8; } },
      ],
      hint: '[[<input type="text" id="login" name="login" required minlength="3">]], [[<input type="password" id="haslo" name="haslo" required minlength="8">]]',
      solution: {
        html: `<h1>Załóż konto</h1>\n<form>\n  <label for="login">Login</label>\n  <input type="text" id="login" name="login" required minlength="3">\n\n  <label for="email">E-mail</label>\n  <input type="email" id="email" name="email" required>\n\n  <label for="wiek">Wiek</label>\n  <input type="number" id="wiek" name="wiek" min="13" max="120">\n\n  <label for="haslo">Hasło</label>\n  <input type="password" id="haslo" name="haslo" required minlength="8">\n\n  <button type="submit">Zarejestruj</button>\n</form>\n`,
        css: FORM_CSS,
      },
    },
  ],
};

export const multimedia = {
  id: 'h-multimedia',
  track: 'html',
  title: 'Multimedia',
  subtitle: 'Obrazki z tekstem alternatywnym, wideo, dźwięk i osadzanie treści',
  icon: 'Film',
  color: 'lime',
  duration: '40 min',
  goals: ['Wstawiasz obrazki z dobrym [[alt]]', 'Używasz [[<figure>]] i [[<figcaption>]]', 'Osadzasz wideo i dźwięk', 'Osadzasz inne strony w [[<iframe>]]'],

  theory: [
    {
      title: 'Znacznik <img>',
      body: `Obrazki wstawiamy znacznikiem [[<img>]] – jest **pusty**, nie ma [[</img>]]. Dwa atrybuty są obowiązkowe:

- [[src]] (source) – adres pliku z obrazkiem: bezwzględny ([[https://...]]) lub względny ([[img/kot.jpg]])
- [[alt]] (alternative text) – opis obrazka słowami

Atrybuty [[width]] i [[height]] (w pikselach, bez „px”) podpowiadają przeglądarce rozmiar obrazka, zanim się załaduje – dzięki temu strona nie „skacze” podczas wczytywania. [[loading="lazy"]] sprawia, że obrazki poniżej ekranu wczytają się dopiero przy przewijaniu.

Popularne formaty: **JPG** (zdjęcia), **PNG** (grafiki z przezroczystością), **SVG** (ikony i logo – ostre w każdym rozmiarze), **WebP/AVIF** (nowoczesne, lżejsze pliki).`,
      example: { lang: 'html', code: `<img src="https://picsum.photos/seed/gory/600/400"\n     alt="Ośnieżone szczyty gór o zachodzie słońca"\n     width="600" height="400" loading="lazy">` },
    },
    {
      title: 'Dlaczego atrybut alt jest tak ważny?',
      body: `Tekst alternatywny jest potrzebny, gdy:

- **osoba niewidoma** korzysta z czytnika ekranu – usłyszy treść [[alt]]
- obrazek się **nie załaduje** – zamiast niego pojawi się opis
- **wyszukiwarka** chce zrozumieć, co jest na zdjęciu

Jak pisać dobry [[alt]]? Opisz **co widać i dlaczego to ważne** w kontekście strony, w jednym zdaniu. Nie zaczynaj od „Zdjęcie przedstawia…”. Zły alt: „obrazek”, „IMG_2034”. Dobry alt: „Uczniowie programują na laptopach w pracowni”.

Obrazki czysto **dekoracyjne** dostają pusty [[alt=""]] – wtedy czytnik ekranu je pominie.`,
    },
    {
      title: 'Obrazek z podpisem: <figure>',
      body: `Gdy obrazek ma podpis (jak w gazecie), użyj pary [[<figure>]] + [[<figcaption>]]. Taki zapis mówi, że podpis należy do tego konkretnego obrazka. [[<figure>]] może zawierać też wykres, fragment kodu czy cytat.

Obrazek może być także **linkiem** – wystarczy umieścić [[<img>]] wewnątrz [[<a>]]. Wtedy [[alt]] powinien mówić, dokąd prowadzi link.`,
      example: { lang: 'html', code: `<figure>\n  <img src="https://picsum.photos/seed/morze/500/300"\n       alt="Fale rozbijające się o kamienistą plażę">\n  <figcaption>Bałtyk w październiku</figcaption>\n</figure>` },
    },
    {
      title: 'Wideo: <video>',
      body: `Element [[<video>]] odtwarza filmy bez żadnych wtyczek. Ważne atrybuty:

- [[controls]] – pokazuje przyciski odtwarzania (bez tego użytkownik nie może sterować filmem!)
- [[width]] – szerokość
- [[poster]] – obrazek wyświetlany przed odtworzeniem
- [[autoplay]] – automatyczne odtwarzanie (przeglądarki pozwalają na to tylko z [[muted]])
- [[muted]] – wyciszenie, [[loop]] – zapętlenie

Zamiast atrybutu [[src]] możesz podać kilka źródeł w elementach [[<source>]] – przeglądarka wybierze pierwszy format, który obsługuje. Tekst wewnątrz [[<video>]] wyświetli się tylko w przeglądarkach, które nie obsługują wideo.`,
      example: {
        lang: 'html',
        code: `<video controls width="400" poster="okladka.jpg">
  <source src="film.webm" type="video/webm">
  <source src="film.mp4" type="video/mp4">
  Twoja przeglądarka nie obsługuje wideo.
</video>`,
      },
    },
    {
      title: 'Dźwięk: <audio>',
      body: `[[<audio>]] działa bardzo podobnie do wideo: atrybuty [[controls]], [[autoplay]], [[loop]], [[muted]] i elementy [[<source>]]. Popularne formaty: MP3, OGG, WAV.

Dobra praktyka: nie odtwarzaj dźwięku automatycznie – to irytujące i utrudnia korzystanie ze strony osobom z czytnikiem ekranu.

Do wideo i audio możesz dodać **napisy** elementem [[<track kind="subtitles" src="napisy.vtt" srclang="pl">]].`,
      example: { lang: 'html', code: `<audio controls>\n  <source src="piosenka.mp3" type="audio/mpeg">\n  Twoja przeglądarka nie obsługuje audio.\n</audio>` },
    },
    {
      title: 'Osadzanie treści: <iframe>',
      body: `[[<iframe>]] (inline frame) wstawia **inną stronę** w ramkę na Twojej stronie. Tak osadza się filmy z YouTube, mapy Google czy posty z mediów społecznościowych – serwisy te mają przycisk „Udostępnij → Umieść” z gotowym kodem.

- [[src]] – adres osadzanej strony
- [[title]] – **obowiązkowy** opis zawartości dla czytników ekranu
- [[width]], [[height]] – rozmiar
- [[loading="lazy"]] – opóźnione ładowanie
- [[allowfullscreen]] – pozwala na pełny ekran

Uwaga: wiele serwisów blokuje osadzanie w ramkach. W podglądzie Live Studio, który ze względów bezpieczeństwa działa w izolowanej ramce, część osadzonych treści może się nie wyświetlić – po pobraniu strony zadziała normalnie.`,
      example: { lang: 'html', code: `<iframe src="https://www.youtube.com/embed/ID_FILMU"\n        title="Film: jak działa internet"\n        width="560" height="315"\n        loading="lazy" allowfullscreen></iframe>` },
    },
  ],

  cheatsheet: [
    { title: 'Obrazek', lang: 'html', code: `<img src="https://picsum.photos/400/300" alt="Opis obrazka" width="400" height="300">` },
    { title: 'Obrazek z podpisem', lang: 'html', code: `<figure>\n  <img src="..." alt="...">\n  <figcaption>Podpis</figcaption>\n</figure>` },
    { title: 'Wideo', lang: 'html', code: `<video controls width="400">\n  <source src="${VIDEO_URL}" type="video/mp4">\n  Brak obsługi wideo.\n</video>` },
    { title: 'Audio', lang: 'html', code: `<audio controls>\n  <source src="${AUDIO_URL}" type="audio/mpeg">\n</audio>` },
    { title: 'Ramka iframe', lang: 'html', code: `<iframe src="https://example.com" title="Opis" width="400" height="300" loading="lazy"></iframe>` },
  ],

  exercises: [
    {
      id: 'h-multimedia-e1',
      title: 'Obrazek z tekstem alternatywnym',
      goal: 'Wstaw zdjęcie z poprawnym opisem.',
      instructions: [
        'Wstaw obrazek [[<img>]] z adresem [[https://picsum.photos/seed/gory/600/400]].',
        'Dodaj atrybut [[alt]] z **opisem** tego, co widać (min. 5 znaków – i nie „obrazek”!).',
        'Dodaj atrybuty [[width="600"]] i [[height="400"]].',
      ],
      focus: 'html',
      starter: { html: `<h1>Moja wycieczka w góry</h1>\n\n<!-- Wstaw tutaj obrazek <img> -->\n`, css: '' },
      checks: [
        { label: 'Jest obrazek z niepustym [[src]]', test: (c) => (c.$('img')?.getAttribute('src') || '').trim().length > 0 },
        { label: 'Tekst [[alt]] opisuje obraz (min. 5 znaków)', test: (c) => goodAlt(c.$('img')) },
        { label: 'Obrazek ma [[width]] i [[height]]', test: (c) => c.$('img')?.hasAttribute('width') && c.$('img')?.hasAttribute('height') },
      ],
      hint: '[[<img src="https://picsum.photos/seed/gory/600/400" alt="Górski szlak wśród łąk" width="600" height="400">]]',
      solution: { html: `<h1>Moja wycieczka w góry</h1>\n\n<img src="https://picsum.photos/seed/gory/600/400" alt="Górski szlak prowadzący przez zielone łąki" width="600" height="400">\n`, css: '' },
    },
    {
      id: 'h-multimedia-e2',
      title: 'Galeria z podpisami',
      goal: 'Zbuduj galerię dwóch zdjęć z podpisami.',
      instructions: [
        'Utwórz **dwa** elementy [[<figure>]].',
        'W każdym umieść [[<img>]] z dobrym, **innym** tekstem [[alt]] oraz [[<figcaption>]] z podpisem.',
        'Zdjęcia: [[https://picsum.photos/seed/las/300/200]] i [[https://picsum.photos/seed/jezioro/300/200]].',
      ],
      focus: 'html',
      starter: { html: `<h1>Galeria przyrody</h1>\n\n<!-- Dwa elementy <figure> -->\n`, css: '' },
      checks: [
        { label: 'Są co najmniej 2 elementy [[<figure>]]', test: (c) => c.$$('figure').length >= 2 },
        { label: 'Każdy [[<figure>]] ma obrazek z dobrym [[alt]]', test: (c) => c.$$('figure').length >= 2 && c.$$('figure').every((f) => goodAlt(f.querySelector('img'))) },
        { label: 'Teksty [[alt]] są różne', test: (c) => { const a = c.$$('figure img').map((i) => i.alt.trim().toLowerCase()); return a.length >= 2 && new Set(a).size === a.length; } },
        { label: 'Każdy [[<figure>]] ma [[<figcaption>]] z tekstem', test: (c) => c.$$('figure').length >= 2 && c.$$('figure').every((f) => (f.querySelector('figcaption')?.textContent || '').trim().length >= 3) },
      ],
      hint: '[[<figure><img src="..." alt="..."><figcaption>Podpis</figcaption></figure>]] – dwa razy.',
      solution: {
        html: `<h1>Galeria przyrody</h1>\n\n<figure>\n  <img src="https://picsum.photos/seed/las/300/200" alt="Promienie słońca przebijające się przez korony drzew">\n  <figcaption>Poranek w lesie</figcaption>\n</figure>\n\n<figure>\n  <img src="https://picsum.photos/seed/jezioro/300/200" alt="Spokojne jezioro otoczone górami">\n  <figcaption>Jezioro o świcie</figcaption>\n</figure>\n`,
        css: '',
      },
    },
    {
      id: 'h-multimedia-e3',
      title: 'Odtwarzacz wideo',
      goal: 'Osadź film z przyciskami sterowania.',
      instructions: [
        `Dodaj element [[<video>]] z atrybutami [[controls]] i [[width="400"]].`,
        `Wewnątrz umieść [[<source>]] z adresem: [[${VIDEO_URL}]] i [[type="video/mp4"]].`,
        'Dodaj tekst zastępczy wewnątrz [[<video>]] dla starych przeglądarek.',
      ],
      focus: 'html',
      starter: { html: `<h1>Film tygodnia</h1>\n\n<!-- Wideo -->\n`, css: '' },
      checks: [
        { label: 'Jest [[<video>]] z [[controls]]', test: (c) => !!c.$('video[controls]') },
        { label: 'Wideo ma [[<source>]] z adresem i typem', test: (c) => { const s = c.$('video source'); return !!s && /^https?:/.test(s.getAttribute('src') || '') && /video\//.test(s.type); } },
        { label: 'Wideo ma szerokość [[width]]', test: (c) => Number(c.$('video')?.getAttribute('width')) > 0 },
        { label: 'Jest tekst zastępczy (min. 5 znaków)', test: (c) => c.text('video').length >= 5 },
      ],
      hint: 'Zajrzyj do ściągawki „Wideo” – możesz ją wstawić przyciskiem „Wstaw”.',
      solution: { html: `<h1>Film tygodnia</h1>\n\n<video controls width="400">\n  <source src="${VIDEO_URL}" type="video/mp4">\n  Twoja przeglądarka nie obsługuje wideo.\n</video>\n`, css: '' },
    },
    {
      id: 'h-multimedia-e4',
      title: 'Dźwięk i ramka iframe',
      goal: 'Dodaj odtwarzacz audio i osadzoną stronę.',
      instructions: [
        `Dodaj [[<audio controls>]] ze źródłem [[<source>]]: [[${AUDIO_URL}]].`,
        'Dodaj [[<iframe>]] z dowolnym adresem [[https://...]], atrybutem [[title]] (opis zawartości) oraz [[width]] i [[height]].',
      ],
      focus: 'html',
      starter: { html: `<h1>Muzeum dinozaurów</h1>\n<p>Posłuchaj ryku T-Rexa:</p>\n\n<!-- audio -->\n\n<p>Nasza lokalizacja:</p>\n\n<!-- iframe -->\n`, css: '' },
      checks: [
        { label: 'Jest [[<audio>]] z [[controls]]', test: (c) => !!c.$('audio[controls]') },
        { label: 'Audio ma źródło', test: (c) => /^https?:/.test(c.$('audio source')?.getAttribute('src') || c.$('audio')?.getAttribute('src') || '') },
        { label: 'Jest [[<iframe>]] z adresem [[https://]]', test: (c) => /^https?:\/\//.test(c.$('iframe')?.getAttribute('src') || '') },
        { label: 'iframe ma opisowy [[title]]', test: (c) => (c.$('iframe')?.getAttribute('title') || '').trim().length >= 5 },
        { label: 'iframe ma [[width]] i [[height]]', test: (c) => c.$('iframe')?.hasAttribute('width') && c.$('iframe')?.hasAttribute('height') },
      ],
      hint: '[[<iframe src="https://www.openstreetmap.org/export/embed.html?bbox=21.0,52.2,21.03,52.24" title="Mapa okolicy muzeum" width="400" height="300"></iframe>]]',
      solution: {
        html: `<h1>Muzeum dinozaurów</h1>\n<p>Posłuchaj ryku T-Rexa:</p>\n\n<audio controls>\n  <source src="${AUDIO_URL}" type="audio/mpeg">\n  Twoja przeglądarka nie obsługuje audio.\n</audio>\n\n<p>Nasza lokalizacja:</p>\n\n<iframe src="https://www.openstreetmap.org/export/embed.html?bbox=21.0,52.2,21.03,52.24" title="Mapa okolicy muzeum" width="400" height="300" loading="lazy"></iframe>\n`,
        css: '',
      },
    },
  ],
};

const BLOCK_CSS = `/* Pomocnicze obramowania: niebieskie = blokowe, pomarańczowe = liniowe */
div, p, h1, h2, section { outline: 2px dashed #6366f1; outline-offset: 2px; }
span, a, strong, em { outline: 2px dashed #f97316; }
body { font-family: sans-serif; }
.kolor { color: #db2777; }
`;

export const blokowe = {
  id: 'h-blokowe',
  track: 'html',
  title: 'Elementy blokowe i liniowe',
  subtitle: 'Jak elementy układają się na stronie: bloki, linie, div i span',
  icon: 'Boxes',
  color: 'cyan',
  duration: '30 min',
  goals: ['Odróżniasz elementy blokowe od liniowych', 'Używasz [[<div>]] i [[<span>]]', 'Wiesz, kiedy wybrać znacznik semantyczny', 'Poprawnie zagnieżdżasz bloki i linie'],

  theory: [
    {
      title: 'Dwa rodzaje elementów',
      body: `Każdy element HTML ma domyślny sposób wyświetlania. Najważniejszy podział:

**Elementy blokowe** (block):
- zawsze zaczynają się od **nowej linii**
- zajmują **całą dostępną szerokość** rodzica
- można im ustawić szerokość, wysokość i marginesy z każdej strony
- przykłady: [[<div>]], [[<p>]], [[<h1>]]–[[<h6>]], [[<ul>]], [[<li>]], [[<section>]], [[<header>]], [[<table>]], [[<form>]]

**Elementy liniowe** (inline):
- płyną w tekście jak słowa – **nie** zaczynają nowej linii
- zajmują tylko tyle miejsca, ile ich treść
- ignorują [[width]], [[height]] i pionowe marginesy
- przykłady: [[<span>]], [[<a>]], [[<strong>]], [[<em>]], [[<img>]], [[<code>]], [[<label>]]

W zadaniach tego modułu elementy blokowe mają **niebieską**, a liniowe **pomarańczową** przerywaną ramkę – zobaczysz różnicę na własne oczy.`,
    },
    {
      title: '<div> – uniwersalny kontener blokowy',
      body: `[[<div>]] (division – podział) to blokowy pojemnik **bez żadnego znaczenia**. Grupuje elementy, aby można je było razem ostylować lub ułożyć (np. karta produktu, kolumna, siatka).

Zasada: najpierw sprawdź, czy pasuje znacznik semantyczny ([[<header>]], [[<nav>]], [[<section>]], [[<article>]]…). Jeśli żaden nie pasuje – użyj [[<div>]]. Strona zbudowana z samych [[<div>]] (tzw. „divitis”) działa, ale jest mniej dostępna i trudniejsza do czytania.`,
      example: { lang: 'html', code: `<div class="karta">\n  <h2>Laptop</h2>\n  <p>Cena: 2999 zł</p>\n</div>` },
    },
    {
      title: '<span> – uniwersalny kontener liniowy',
      body: `[[<span>]] to liniowy odpowiednik [[<div>]] – też nie ma znaczenia. Służy do oznaczenia **fragmentu tekstu**, np. by nadać mu kolor klasą CSS. Nie zmienia wyglądu, dopóki nie dodasz stylów.

Jeśli fragment ma znaczenie, wybierz odpowiedni znacznik: ważny tekst → [[<strong>]], akcent → [[<em>]]. [[<span>]] stosuj do czysto wizualnych zmian.`,
      example: { lang: 'html', code: `<p>Kolor <span class="czerwony">czerwony</span> oznacza stop.</p>` },
    },
    {
      title: 'Zasady zagnieżdżania',
      body: `- Element **blokowy** może zawierać elementy liniowe i (zwykle) inne blokowe
- Element **liniowy** powinien zawierać tylko tekst i inne elementy liniowe – **nie** wstawiaj [[<div>]] ani [[<p>]] do [[<span>]] czy [[<strong>]]
- Wyjątek: [[<a>]] może otaczać elementy blokowe (np. całą kartę-link)
- [[<p>]] **nie może** zawierać bloków, nawet [[<div>]] – przeglądarka automatycznie zamknie akapit przed nim

CSS pozwala zmienić sposób wyświetlania właściwością [[display]] ([[block]], [[inline]], [[inline-block]], [[none]], a także [[flex]] i [[grid]]) – poznasz ją w ścieżce CSS. Ale zasady zagnieżdżania w HTML dotyczą **znaczników**, nie wyglądu.`,
    },
    {
      title: 'inline-block – trzecia droga',
      body: `[[display: inline-block]] łączy oba światy: element płynie w linii jak tekst, ale można mu ustawić szerokość, wysokość i wszystkie marginesy. Tak domyślnie zachowują się np. przyciski [[<button>]] i pola [[<input>]].`,
    },
  ],

  cheatsheet: [
    { title: 'Kontener blokowy', lang: 'html', code: `<div class="karta">\n  <h2>Tytuł</h2>\n  <p>Treść</p>\n</div>` },
    { title: 'Kontener liniowy', lang: 'html', code: `<p>Tekst <span class="kolor">wyróżniony</span>.</p>` },
    { title: 'Zmiana wyświetlania (CSS)', lang: 'css', code: `span { display: block; }\ndiv { display: inline-block; }\n.ukryty { display: none; }` },
  ],

  exercises: [
    {
      id: 'h-blokowe-e1',
      title: 'Grupowanie w div',
      goal: 'Pogrupuj treść w karty za pomocą div.',
      instructions: [
        'Na stronie są dwie pary: nagłówek + akapit (dwa produkty).',
        'Otocz **każdą parę** elementem [[<div class="karta">]].',
        'Zobacz w podglądzie, jak niebieskie ramki pokazują zagnieżdżenie bloków.',
      ],
      focus: 'html',
      starter: { html: `<h1>Sklep</h1>\n\n<h2>Plecak</h2>\n<p>Pojemny plecak szkolny. Cena: 149 zł.</p>\n\n<h2>Piórnik</h2>\n<p>Piórnik z trzema przegródkami. Cena: 39 zł.</p>\n`, css: BLOCK_CSS },
      checks: [
        { label: 'Są 2 elementy [[<div class="karta">]]', test: (c) => c.$$('div.karta').length === 2 },
        { label: 'Każda karta zawiera [[<h2>]] i [[<p>]]', test: (c) => c.$$('div.karta').length === 2 && c.$$('div.karta').every((d) => d.querySelector('h2') && d.querySelector('p')) },
        { label: 'Wszystkie nagłówki [[<h2>]] są w kartach', test: (c) => c.$$('h2').every((h) => h.closest('.karta')) },
      ],
      hint: '[[<div class="karta">]] przed [[<h2>Plecak</h2>]] i [[</div>]] po akapicie. Tak samo dla piórnika.',
      solution: { html: `<h1>Sklep</h1>\n\n<div class="karta">\n  <h2>Plecak</h2>\n  <p>Pojemny plecak szkolny. Cena: 149 zł.</p>\n</div>\n\n<div class="karta">\n  <h2>Piórnik</h2>\n  <p>Piórnik z trzema przegródkami. Cena: 39 zł.</p>\n</div>\n`, css: BLOCK_CSS },
    },
    {
      id: 'h-blokowe-e2',
      title: 'Fragment tekstu w span',
      goal: 'Oznacz fragmenty tekstu bez łamania linii.',
      instructions: [
        'W akapicie otocz słowa [[różowy]] i [[malinowy]] elementem [[<span class="kolor">]] (style już są gotowe).',
        'Zauważ: [[<span>]] nie łamie linii – tekst płynie dalej. Zamień na chwilę [[<span>]] na [[<div>]] i porównaj!',
      ],
      focus: 'html',
      starter: { html: `<p>Mój ulubiony kolor to różowy, a ulubiony smak – malinowy.</p>\n`, css: BLOCK_CSS },
      checks: [
        { label: 'Są 2 elementy [[<span class="kolor">]] w akapicie', test: (c) => c.$$('p span.kolor').length === 2 },
        { label: 'Span-y obejmują właściwe słowa', test: (c) => { const t = c.$$('p span.kolor').map((s) => c.text(s).toLowerCase()); return t.includes('różowy') && t.includes('malinowy'); } },
        { label: 'Akapit nadal jest jednym akapitem (brak [[<div>]])', test: (c) => c.$$('p').length === 1 && !c.$('div') },
      ],
      hint: '[[<span class="kolor">różowy</span>]]',
      solution: { html: `<p>Mój ulubiony kolor to <span class="kolor">różowy</span>, a ulubiony smak – <span class="kolor">malinowy</span>.</p>\n`, css: BLOCK_CSS },
    },
    {
      id: 'h-blokowe-e3',
      title: 'Napraw zagnieżdżenie bloków',
      goal: 'Usuń bloki z elementów liniowych.',
      instructions: [
        'Element [[<span class="ramka">]] zawiera nagłówek i akapit – to błąd: liniowy element nie powinien zawierać bloków.',
        'Zamień [[<span class="ramka">]] na odpowiedni kontener blokowy (np. [[<div class="ramka">]] lub [[<section class="ramka">]]).',
        'W drugim akapicie [[<strong>]] zawiera [[<p>]] – zamień wewnętrzny [[<p>]] na [[<em>]].',
      ],
      focus: 'html',
      starter: {
        html: `<span class="ramka">\n  <h2>Ogłoszenie</h2>\n  <p>Jutro wycieczka do muzeum!</p>\n</span>\n\n<div>\n  Zbiórka o 8:00. <strong>Weź <p>legitymację</p></strong>.\n</div>\n`,
        css: BLOCK_CSS,
      },
      checks: [
        { label: '[[.ramka]] jest elementem blokowym ([[div]] lub [[section]])', test: (c) => ['DIV', 'SECTION', 'ARTICLE'].includes(c.$('.ramka')?.tagName) },
        { label: 'Żaden element liniowy nie zawiera bloków', test: (c) => !c.$('span :is(div,p,h1,h2,h3,section,ul), strong :is(div,p,h1,h2,h3,section,ul), em :is(div,p,h1,h2,h3,section,ul)') && !/<strong>[^<]*<p/i.test(c.rawHtml) },
        { label: 'Słowo „legitymację” jest w [[<em>]]', test: (c) => /legitymację/.test(c.text('strong em')) },
        { label: 'Znaczniki są poprawnie zamknięte', test: (c) => c.wellFormed() },
      ],
      hint: 'Zamień [[<span class="ramka">]] … [[</span>]] na [[<div class="ramka">]] … [[</div>]]. W drugim fragmencie: [[<strong>Weź <em>legitymację</em></strong>]].',
      solution: {
        html: `<div class="ramka">\n  <h2>Ogłoszenie</h2>\n  <p>Jutro wycieczka do muzeum!</p>\n</div>\n\n<div>\n  Zbiórka o 8:00. <strong>Weź <em>legitymację</em></strong>.\n</div>\n`,
        css: BLOCK_CSS,
      },
    },
  ],
};

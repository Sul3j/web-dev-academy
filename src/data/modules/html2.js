// Ścieżka HTML, część 2: znaczniki i atrybuty, tekst i odsyłacze, listy

export const atrybuty = {
  id: 'h-atrybuty',
  track: 'html',
  title: 'Znaczniki i ich atrybuty',
  subtitle: 'Budowa elementu, elementy puste, atrybuty globalne i encje HTML',
  icon: 'Tags',
  color: 'pink',
  duration: '30 min',
  goals: ['Znasz anatomię elementu', 'Rozpoznajesz elementy puste', 'Używasz atrybutów globalnych', 'Wyświetlasz znaki specjalne encjami'],

  theory: [
    {
      title: 'Anatomia elementu',
      body: `Element HTML składa się z trzech części:

- **znacznik otwierający** – [[<p>]]: nazwa w nawiasach ostrych
- **treść** – tekst lub inne elementy
- **znacznik zamykający** – [[</p>]]: ta sama nazwa poprzedzona ukośnikiem

Nazwy znaczników nie rozróżniają wielkości liter ([[<P>]] = [[<p>]]), ale zawsze pisz je **małymi literami** – taki jest standard.`,
      example: { lang: 'html', code: `<p class="wstep">Witaj na mojej stronie!</p>\n<!--↑ otwierający  ↑ atrybut   ↑ treść          ↑ zamykający -->` },
    },
    {
      title: 'Elementy puste (samozamykające)',
      body: `Niektóre elementy **nie mają treści**, więc nie mają też znacznika zamykającego. Wszystkie potrzebne informacje przekazują w atrybutach. Najważniejsze z nich:

- [[<br>]] – złamanie linii
- [[<hr>]] – linia pozioma (tematyczny podział treści)
- [[<img>]] – obrazek
- [[<input>]] – pole formularza
- [[<meta>]], [[<link>]] – metadane w [[<head>]]

Możesz spotkać zapis [[<br />]] z ukośnikiem – to pozostałość po starszym standardzie XHTML. W HTML5 obie formy są poprawne.`,
    },
    {
      title: 'Atrybuty',
      body: `**Atrybuty** to dodatkowe informacje o elemencie, zapisywane **w znaczniku otwierającym** w postaci [[nazwa="wartość"]].

- Element może mieć wiele atrybutów, oddzielonych spacjami: [[<img src="kot.jpg" alt="Rudy kot" width="300">]]
- Wartości zawsze otaczaj **cudzysłowami** – przeglądarka czasem wybaczy ich brak, ale wartość ze spacją się wtedy „rozsypie”
- **Atrybuty logiczne** (boolean) nie potrzebują wartości – sama ich obecność oznacza „tak”: [[<input required>]], [[<input disabled>]], [[<video controls>]]

Każdy znacznik ma swoje własne atrybuty (np. [[href]] dla linku, [[src]] dla obrazka), ale istnieją też **atrybuty globalne**, które działają na każdym elemencie.`,
    },
    {
      title: 'Atrybuty globalne',
      body: `Najczęściej używane atrybuty, które możesz dodać do dowolnego elementu:

- [[id]] – **unikalny** identyfikator (tylko jeden element na stronie może mieć dane id). Służy do linków-kotwic, stylowania i JavaScriptu
- [[class]] – jedna lub więcej **klas** (oddzielonych spacją), używanych głównie w CSS. Wiele elementów może mieć tę samą klasę
- [[title]] – dodatkowy opis wyświetlany jako dymek po najechaniu myszką
- [[lang]] – język fragmentu, np. cytat po angielsku: [[<q lang="en">]]
- [[hidden]] – ukrywa element
- [[style]] – style CSS wpisane bezpośrednio (lepiej unikać)
- [[data-*]] – **własne dane**, np. [[data-cena="29"]]. Nazwę po [[data-]] wymyślasz sam – przydaje się w JavaScripcie i CSS`,
      example: {
        lang: 'html',
        code: `<h1 id="tytul">Sklep</h1>
<p class="wstep wazne">Witamy!</p>
<abbr title="HyperText Markup Language">HTML</abbr>
<li data-cena="29">Koszulka</li>
<p hidden>Tego nie widać</p>`,
      },
    },
    {
      title: 'Encje – znaki specjalne',
      body: `Co zrobić, gdy chcesz napisać na stronie tekst [[<p>]]? Przeglądarka uzna go za znacznik! Rozwiązaniem są **encje** – specjalne kody zaczynające się od [[&]] i kończące średnikiem:

- [[&lt;]] → < (less than – mniejszy niż)
- [[&gt;]] → > (greater than)
- [[&amp;]] → & (sam znak ampersand)
- [[&quot;]] → "
- [[&nbsp;]] → twarda spacja – nie pozwala złamać linii, np. między „10” a „zł”
- [[&copy;]] → ©, [[&reg;]] → ®, [[&euro;]] → €, [[&rarr;]] → →`,
      example: { lang: 'html', code: `<p>Znacznik &lt;p&gt; tworzy akapit.</p>\n<p>Cena: 10&nbsp;zł</p>\n<p>&copy; 2026 Moja firma</p>` },
    },
  ],

  cheatsheet: [
    { title: 'Atrybuty globalne', lang: 'html', code: `<p id="unikalny" class="klasa1 klasa2" title="Dymek">...</p>` },
    { title: 'Elementy puste', lang: 'html', code: `<br>\n<hr>\n<img src="..." alt="...">\n<input type="text">` },
    { title: 'Atrybut data-*', lang: 'html', code: `<li data-cena="49" data-kategoria="buty">Trampki</li>` },
    { title: 'Encje', lang: 'html', code: `&lt;  &gt;  &amp;  &quot;  &nbsp;  &copy;  &rarr;` },
  ],

  exercises: [
    {
      id: 'h-atrybuty-e1',
      title: 'Atrybuty globalne',
      goal: 'Nadaj elementom identyfikator, klasę i opis.',
      instructions: [
        'Nadaj nagłówkowi [[<h1>]] atrybut [[id="tytul"]].',
        'Nadaj pierwszemu akapitowi klasę [[wstep]].',
        'Skrót „HTML” w drugim akapicie otocz znacznikiem [[<abbr>]] z atrybutem [[title]] zawierającym pełną nazwę. Najedź na niego myszką w podglądzie!',
      ],
      focus: 'html',
      starter: { html: `<h1>Słowniczek webmastera</h1>\n<p>Poznaj najważniejsze pojęcia.</p>\n<p>Strony internetowe tworzymy w języku HTML.</p>\n`, css: '' },
      checks: [
        { label: '[[<h1>]] ma [[id="tytul"]]', test: (c) => c.$('#tytul')?.tagName === 'H1' },
        { label: 'Akapit ma klasę [[wstep]]', test: (c) => !!c.$('p.wstep') },
        { label: 'Jest [[<abbr>]] z tekstem „HTML”', test: (c) => /html/i.test(c.text('abbr')) },
        { label: '[[<abbr>]] ma [[title]] z pełną nazwą (min. 10 znaków)', test: (c) => (c.$('abbr')?.getAttribute('title') || '').trim().length >= 10 },
      ],
      hint: '[[<h1 id="tytul">]], [[<p class="wstep">]], [[<abbr title="HyperText Markup Language">HTML</abbr>]].',
      solution: {
        html: `<h1 id="tytul">Słowniczek webmastera</h1>\n<p class="wstep">Poznaj najważniejsze pojęcia.</p>\n<p>Strony internetowe tworzymy w języku <abbr title="HyperText Markup Language">HTML</abbr>.</p>\n`,
        css: '',
      },
    },
    {
      id: 'h-atrybuty-e2',
      title: 'Znaki specjalne',
      goal: 'Wyświetl na stronie kod HTML jako zwykły tekst.',
      instructions: [
        'Akapit ma wyświetlić dosłownie tekst: [[Znacznik <p> tworzy akapit.]] – teraz przeglądarka „połyka” [[<p>]]. Użyj encji [[&lt;]] i [[&gt;]].',
        'W stopce dodaj znak © za pomocą encji [[&copy;]].',
        'Między liczbą a „zł” w cenie wstaw twardą spację [[&nbsp;]].',
      ],
      focus: 'html',
      starter: { html: `<h1>Lekcja HTML</h1>\n<p class="lekcja">Znacznik <p> tworzy akapit.</p>\n<p class="cena">Cena kursu: 0 zł</p>\n<footer>2026 Web Dev Academy</footer>\n`, css: '' },
      checks: [
        { label: 'Na stronie widać tekst „<p>”', test: (c) => c.text('.lekcja').includes('<p>') },
        { label: 'Użyto encji [[&lt;]] i [[&gt;]]', test: (c) => /&lt;/.test(c.rawHtml) && /&gt;/.test(c.rawHtml) },
        { label: 'W stopce jest znak ©', test: (c) => c.text('footer').includes('©') },
        { label: 'W cenie jest twarda spacja', test: (c) => /0(&nbsp;| )zł/.test(c.rawHtml) },
      ],
      hint: 'Zamiast [[<p>]] w tekście napisz [[&lt;p&gt;]]. W stopce: [[&copy; 2026 ...]]. Cena: [[0&nbsp;zł]].',
      solution: { html: `<h1>Lekcja HTML</h1>\n<p class="lekcja">Znacznik &lt;p&gt; tworzy akapit.</p>\n<p class="cena">Cena kursu: 0&nbsp;zł</p>\n<footer>&copy; 2026 Web Dev Academy</footer>\n`, css: '' },
    },
    {
      id: 'h-atrybuty-e3',
      title: 'Elementy puste i własne dane',
      goal: 'Użyj [[<hr>]], [[<br>]], [[hidden]] i [[data-*]].',
      instructions: [
        'Każdemu produktowi na liście dodaj atrybut [[data-cena]] z liczbą (np. [[data-cena="49"]]).',
        'Między listą a adresem wstaw linię poziomą [[<hr>]].',
        'W adresie złam linie znacznikiem [[<br>]] (co najmniej 2 razy).',
        'Ukryj akapit „Promocja wygasła” atrybutem [[hidden]].',
      ],
      focus: 'html',
      starter: {
        html: `<h1>Sklepik szkolny</h1>\n<ul>\n  <li>Drożdżówka</li>\n  <li>Sok jabłkowy</li>\n  <li>Kanapka</li>\n</ul>\n\n<p class="promo">Promocja wygasła</p>\n\n<p class="adres">ul. Szkolna 1 00-001 Warszawa tel. 123 456 789</p>\n`,
        css: '',
      },
      checks: [
        { label: 'Każdy produkt ma liczbowy [[data-cena]]', test: (c) => c.$$('li').length >= 3 && c.$$('li').every((li) => /^\d+([.,]\d+)?$/.test(li.dataset.cena || '')) },
        { label: 'Jest linia pozioma [[<hr>]]', test: (c) => !!c.$('hr') },
        { label: 'Adres ma co najmniej 2 złamania [[<br>]]', test: (c) => c.$$('.adres br').length >= 2 },
        { label: 'Promocja jest ukryta atrybutem [[hidden]]', test: (c) => c.$('.promo')?.hasAttribute('hidden') && c.style('.promo', 'display') === 'none' },
      ],
      hint: '[[<li data-cena="3">Drożdżówka</li>]], [[<p class="promo" hidden>]], [[ul. Szkolna 1<br>00-001 Warszawa<br>tel. ...]]',
      solution: {
        html: `<h1>Sklepik szkolny</h1>\n<ul>\n  <li data-cena="3">Drożdżówka</li>\n  <li data-cena="4">Sok jabłkowy</li>\n  <li data-cena="6">Kanapka</li>\n</ul>\n\n<p class="promo" hidden>Promocja wygasła</p>\n\n<hr>\n\n<p class="adres">ul. Szkolna 1<br>00-001 Warszawa<br>tel. 123 456 789</p>\n`,
        css: '',
      },
    },
  ],
};

export const tekst = {
  id: 'h-tekst',
  track: 'html',
  title: 'Tekst i odsyłacze',
  subtitle: 'Akapity, wyróżnienia, cytaty i linki – zewnętrzne, wewnętrzne i kotwice',
  icon: 'Type',
  color: 'violet',
  duration: '40 min',
  goals: ['Formatujesz tekst semantycznie', 'Zapisujesz cytaty, wzory i kod', 'Tworzysz linki każdego rodzaju', 'Rozumiesz ścieżki względne'],

  theory: [
    {
      title: 'Akapity i białe znaki',
      body: `Zwykły tekst umieszczamy w akapitach [[<p>]]. Każdy akapit zaczyna się od nowej linii i ma odstęp od sąsiednich.

Przeglądarka **ignoruje** dodatkowe spacje i entery w kodzie – kilka spacji zamienia w jedną. To pozwala swobodnie formatować kod, ale oznacza też, że enter w kodzie **nie** tworzy nowej linii na stronie.

- Nowy akapit → kolejny [[<p>]]
- Nowa linia w akapicie (adres, wiersz) → [[<br>]]
- Tekst z zachowaniem spacji i enterów (np. kod, ASCII-art) → [[<pre>]]`,
    },
    {
      title: 'Wyróżnianie tekstu',
      body: `Znaczniki **liniowe** obejmują fragment tekstu w akapicie, nie zaczynając nowej linii:

- [[<strong>]] – tekst **ważny** (pogrubienie)
- [[<em>]] – **akcent**, emfaza (kursywa)
- [[<mark>]] – zaznaczenie jak zakreślaczem
- [[<small>]] – drobny druk, przypisy, prawa autorskie
- [[<del>]] i [[<ins>]] – tekst usunięty i dodany (np. stara i nowa cena)
- [[<sub>]] i [[<sup>]] – indeks dolny (H₂O) i górny (m², E=mc²)

[[<b>]] i [[<i>]] tylko zmieniają wygląd, bez znaczenia. Wybieraj [[<strong>]] i [[<em>]] – czytnik ekranu przeczyta je z naciskiem.`,
      example: { lang: 'html', code: `<p>To jest <strong>bardzo ważne</strong>!</p>\n<p>Cena: <del>99 zł</del> <ins>59 zł</ins></p>\n<p>Woda to H<sub>2</sub>O, a pole to 5 m<sup>2</sup>.</p>` },
    },
    {
      title: 'Cytaty, kod i skróty',
      body: `- [[<blockquote>]] – dłuższy cytat w osobnym bloku. Atrybut [[cite]] może wskazywać adres źródła
- [[<q>]] – krótki cytat w zdaniu (przeglądarka sama doda cudzysłowy)
- [[<cite>]] – tytuł dzieła (książki, filmu)
- [[<code>]] – fragment kodu w tekście
- [[<kbd>]] – klawisz do naciśnięcia, np. [[<kbd>Ctrl</kbd> + <kbd>C</kbd>]]
- [[<abbr title="...">]] – skrót z rozwinięciem`,
      example: {
        lang: 'html',
        code: `<blockquote>
  <p>Wyobraźnia jest ważniejsza od wiedzy.</p>
  <footer>— Albert Einstein</footer>
</blockquote>

<p>Naciśnij <kbd>Ctrl</kbd> + <kbd>S</kbd>, aby zapisać plik <code>index.html</code>.</p>`,
      },
    },
    {
      title: 'Linki <a> i atrybut href',
      body: `Linki (hiperłącza) to serce internetu – to dzięki nim jest on „siecią”. Tworzy je znacznik [[<a>]] (anchor – kotwica), a adres docelowy podajesz w atrybucie [[href]] (hypertext reference).

Rodzaje adresów:

- **bezwzględny** – pełny adres z protokołem: [[https://pl.wikipedia.org]]
- **względny** – ścieżka do pliku w Twoim projekcie, liczona od bieżącego pliku
- **kotwica** – [[#id]]: przewija do elementu o danym id na tej samej stronie
- **e-mail** – [[mailto:ola@example.com]]: otwiera program pocztowy
- **telefon** – [[tel:+48123456789]]: na telefonie od razu dzwoni`,
    },
    {
      title: 'Ścieżki względne',
      body: `Załóżmy, że projekt ma taką strukturę: plik [[index.html]], folder [[strony]] z plikiem [[kontakt.html]] i folder [[img]].

- [[href="kontakt.html"]] – plik w **tym samym** folderze
- [[href="strony/kontakt.html"]] – plik w **podfolderze**
- [[href="../index.html"]] – plik **o jeden folder wyżej** ([[..]] oznacza folder nadrzędny)
- [[href="/index.html"]] – od **głównego folderu** witryny

Ścieżki względne działają po przeniesieniu całego projektu w inne miejsce, dlatego używamy ich do plików własnej strony.`,
    },
    {
      title: 'Atrybuty linków i dobre praktyki',
      body: `- [[target="_blank"]] – otwiera link w **nowej karcie**. Używaj z umiarem (np. dla zewnętrznych stron) i dodawaj [[rel="noopener"]] – to zabezpieczenie przed złośliwymi stronami
- [[download]] – zamiast otwierać plik, przeglądarka go pobierze
- [[title]] – dymek z opisem

Tekst linku powinien mówić, **dokąd prowadzi**. Zamiast „kliknij tutaj” napisz „pobierz plan lekcji (PDF)”. Osoby niewidome często przeglądają listę samych linków – dziesięć razy „kliknij tutaj” nic im nie powie.`,
      example: {
        lang: 'html',
        code: `<a href="https://developer.mozilla.org" target="_blank" rel="noopener">Dokumentacja MDN</a>
<a href="#kontakt">Przejdź do kontaktu</a>
<a href="mailto:ola@example.com">Napisz do mnie</a>
<a href="plan.pdf" download>Pobierz plan lekcji (PDF)</a>

<section id="kontakt">...</section>`,
      },
    },
  ],

  cheatsheet: [
    { title: 'Wyróżnienia', lang: 'html', code: `<strong>ważne</strong> <em>akcent</em> <mark>zaznaczenie</mark>\n<del>stare</del> <ins>nowe</ins> H<sub>2</sub>O m<sup>2</sup>` },
    { title: 'Cytat blokowy', lang: 'html', code: `<blockquote>\n  <p>Treść cytatu.</p>\n  <footer>— Autor</footer>\n</blockquote>` },
    { title: 'Link zewnętrzny', lang: 'html', code: `<a href="https://example.com" target="_blank" rel="noopener">Tekst linku</a>` },
    { title: 'Kotwica', lang: 'html', code: `<a href="#rozdzial-2">Rozdział 2</a>\n\n<h2 id="rozdzial-2">Rozdział 2</h2>` },
    { title: 'E-mail i telefon', lang: 'html', code: `<a href="mailto:ola@example.com">ola@example.com</a>\n<a href="tel:+48123456789">123 456 789</a>` },
  ],

  exercises: [
    {
      id: 'h-tekst-e1',
      title: 'Wyróżnianie tekstu',
      goal: 'Wyróżnij najważniejsze słowa w przepisie.',
      instructions: [
        'Otocz fragment [[mąki, mleka i jajek]] znacznikiem [[<strong>]].',
        'Otocz słowo [[rozgrzanej]] znacznikiem [[<em>]].',
        'Starą cenę „12 zł” otocz [[<del>]], a nową „9 zł” – [[<ins>]].',
      ],
      focus: 'html',
      starter: {
        html: `<h1>Przepis na naleśniki</h1>\n<p>Do przygotowania naleśników potrzebujesz mąki, mleka i jajek.</p>\n<p>Smaż je na rozgrzanej patelni z odrobiną oleju.</p>\n<p>Cena porcji w stołówce: 12 zł 9 zł</p>\n`,
        css: '',
      },
      checks: [
        { label: '[[<strong>]] obejmuje składniki', test: (c) => /mąk/i.test(c.text('p strong')) && /jaj/i.test(c.text('p strong')) },
        { label: '[[<em>]] obejmuje słowo „rozgrzanej”', test: (c) => /rozgrzanej/i.test(c.text('p em')) },
        { label: 'Stara cena jest w [[<del>]]', test: (c) => /12/.test(c.text('del')) },
        { label: 'Nowa cena jest w [[<ins>]]', test: (c) => /9/.test(c.text('ins')) && !/12/.test(c.text('ins')) },
      ],
      hint: 'Znacznik wstawiasz w środek zdania: [[potrzebujesz <strong>mąki, mleka i jajek</strong>.]] Cena: [[<del>12 zł</del> <ins>9 zł</ins>]]',
      solution: {
        html: `<h1>Przepis na naleśniki</h1>\n<p>Do przygotowania naleśników potrzebujesz <strong>mąki, mleka i jajek</strong>.</p>\n<p>Smaż je na <em>rozgrzanej</em> patelni z odrobiną oleju.</p>\n<p>Cena porcji w stołówce: <del>12 zł</del> <ins>9 zł</ins></p>\n`,
        css: '',
      },
    },
    {
      id: 'h-tekst-e2',
      title: 'Wzory, cytat i klawisze',
      goal: 'Użyj indeksów, cytatu blokowego i znacznika kbd.',
      instructions: [
        'Zapisz poprawnie wzór wody H₂O – cyfrę 2 umieść w [[<sub>]].',
        'Zapisz wzór Einsteina E=mc² – cyfrę 2 umieść w [[<sup>]].',
        'Dodaj cytat blokowy [[<blockquote>]] (min. 20 znaków) z autorem w [[<footer>]].',
        'W instrukcji otocz nazwy klawiszy znacznikiem [[<kbd>]].',
      ],
      focus: 'html',
      starter: { html: `<h1>Ściąga z fizyki i chemii</h1>\n<p class="woda">Wzór wody: H2O</p>\n<p class="einstein">Równoważność masy i energii: E=mc2</p>\n\n<!-- Dodaj cytat blokowy -->\n\n<p class="skrot">Zapisz plik skrótem Ctrl + S.</p>\n`, css: '' },
      checks: [
        { label: 'W H₂O cyfra 2 jest w [[<sub>]]', test: (c) => c.text('.woda sub') === '2' },
        { label: 'W E=mc² cyfra 2 jest w [[<sup>]]', test: (c) => c.text('.einstein sup') === '2' },
        { label: 'Jest [[<blockquote>]] z treścią (min. 20 znaków)', test: (c) => c.text('blockquote').length >= 20 },
        { label: 'Cytat ma autora w [[<footer>]]', test: (c) => c.text('blockquote footer').length >= 3 },
        { label: 'Klawisze są w [[<kbd>]] (min. 2)', test: (c) => c.$$('.skrot kbd').length >= 2 },
      ],
      hint: '[[H<sub>2</sub>O]], [[E=mc<sup>2</sup>]], [[<kbd>Ctrl</kbd> + <kbd>S</kbd>]]',
      solution: {
        html: `<h1>Ściąga z fizyki i chemii</h1>\n<p class="woda">Wzór wody: H<sub>2</sub>O</p>\n<p class="einstein">Równoważność masy i energii: E=mc<sup>2</sup></p>\n\n<blockquote>\n  <p>Wyobraźnia jest ważniejsza od wiedzy.</p>\n  <footer>— Albert Einstein</footer>\n</blockquote>\n\n<p class="skrot">Zapisz plik skrótem <kbd>Ctrl</kbd> + <kbd>S</kbd>.</p>\n`,
        css: '',
      },
    },
    {
      id: 'h-tekst-e3',
      title: 'Moje ulubione strony',
      goal: 'Stwórz listę linków do zewnętrznych stron.',
      instructions: [
        'Dodaj **co najmniej 2** linki [[<a>]] z pełnymi adresami w [[href]] (zaczynającymi się od [[https://]]).',
        'Każdy link musi mieć czytelny tekst, mówiący dokąd prowadzi (min. 3 znaki).',
        'Linki mają otwierać się w nowej karcie: [[target="_blank"]] i [[rel="noopener"]].',
      ],
      focus: 'html',
      starter: { html: `<h1>Moje ulubione strony</h1>\n<p>Oto strony, które polecam do nauki:</p>\n\n<!-- Dodaj linki -->\n`, css: '' },
      checks: [
        { label: 'Są co najmniej 2 linki [[<a>]]', test: (c) => c.$$('a').length >= 2 },
        { label: 'Każdy link ma [[href]] zaczynający się od [[https://]]', test: (c) => c.$$('a').length >= 2 && c.$$('a').every((a) => /^https?:\/\/.+\..+/i.test(a.getAttribute('href') || '')) },
        { label: 'Każdy link ma tekst (min. 3 znaki)', test: (c) => c.$$('a').length > 0 && c.$$('a').every((a) => c.text(a).length >= 3) },
        { label: 'Linki mają [[target="_blank"]] i [[rel="noopener"]]', test: (c) => c.$$('a').length > 0 && c.$$('a').every((a) => a.target === '_blank' && /noopener/.test(a.rel)) },
      ],
      hint: '[[<a href="https://developer.mozilla.org/pl/" target="_blank" rel="noopener">MDN</a>]]',
      solution: {
        html: `<h1>Moje ulubione strony</h1>\n<p>Oto strony, które polecam do nauki:</p>\n\n<p><a href="https://developer.mozilla.org/pl/" target="_blank" rel="noopener">MDN – dokumentacja HTML i CSS</a></p>\n<p><a href="https://pl.wikipedia.org" target="_blank" rel="noopener">Wikipedia</a></p>\n`,
        css: '',
      },
    },
    {
      id: 'h-tekst-e4',
      title: 'Spis treści z kotwicami',
      goal: 'Zbuduj nawigację po długiej stronie.',
      instructions: [
        'Nadaj trzem nagłówkom [[<h2>]] identyfikatory: [[rozdzial-1]], [[rozdzial-2]], [[rozdzial-3]].',
        'W [[<nav>]] na górze dodaj trzy linki prowadzące do tych nagłówków ([[href="#rozdzial-1"]] itd.).',
        'Na dole dodaj link e-mail [[mailto:]] do autora.',
        'Kliknij linki w podglądzie – strona przewinie się do rozdziału!',
      ],
      focus: 'html',
      starter: {
        html: `<h1>Poradnik pierwszoklasisty</h1>\n<nav>\n  <!-- Spis treści -->\n</nav>\n\n<h2>Plan lekcji</h2>\n<p>Lekcje zaczynają się o 8:00. Plan znajdziesz w dzienniku elektronicznym.</p>\n<p style="height:300px"></p>\n\n<h2>Biblioteka</h2>\n<p>Biblioteka jest otwarta codziennie do 15:00.</p>\n<p style="height:300px"></p>\n\n<h2>Stołówka</h2>\n<p>Obiady wydajemy od 11:30 do 14:00.</p>\n\n<!-- Kontakt e-mail -->\n`,
        css: '',
      },
      checks: [
        { label: 'Trzy nagłówki [[<h2>]] mają id rozdziałów', test: (c) => ['rozdzial-1', 'rozdzial-2', 'rozdzial-3'].every((id) => c.doc.getElementById(id)?.tagName === 'H2') },
        { label: 'W [[<nav>]] są 3 linki-kotwice', test: (c) => c.$$('nav a[href^="#"]').length >= 3 },
        { label: 'Każda kotwica prowadzi do istniejącego elementu', test: (c) => { const a = c.$$('nav a[href^="#"]'); return a.length >= 3 && a.every((x) => c.doc.getElementById(x.getAttribute('href').slice(1))); } },
        { label: 'Jest link [[mailto:]] z adresem e-mail', test: (c) => /^mailto:.+@.+\..+/.test(c.$('a[href^="mailto:"]')?.getAttribute('href') || '') },
      ],
      hint: 'Nagłówek: [[<h2 id="rozdzial-1">Plan lekcji</h2>]]. Link: [[<a href="#rozdzial-1">Plan lekcji</a>]]. E-mail: [[<a href="mailto:ola@example.com">Napisz</a>]].',
      solution: {
        html: `<h1>Poradnik pierwszoklasisty</h1>\n<nav>\n  <a href="#rozdzial-1">Plan lekcji</a> |\n  <a href="#rozdzial-2">Biblioteka</a> |\n  <a href="#rozdzial-3">Stołówka</a>\n</nav>\n\n<h2 id="rozdzial-1">Plan lekcji</h2>\n<p>Lekcje zaczynają się o 8:00. Plan znajdziesz w dzienniku elektronicznym.</p>\n<p style="height:300px"></p>\n\n<h2 id="rozdzial-2">Biblioteka</h2>\n<p>Biblioteka jest otwarta codziennie do 15:00.</p>\n<p style="height:300px"></p>\n\n<h2 id="rozdzial-3">Stołówka</h2>\n<p>Obiady wydajemy od 11:30 do 14:00.</p>\n\n<p>Pytania? <a href="mailto:samorzad@example.com">Napisz do samorządu</a></p>\n`,
        css: '',
      },
    },
  ],
};

export const listy = {
  id: 'h-listy',
  track: 'html',
  title: 'Listy',
  subtitle: 'Listy wypunktowane, numerowane, zagnieżdżone i listy definicji',
  icon: 'List',
  color: 'fuchsia',
  duration: '25 min',
  goals: ['Tworzysz listy [[<ul>]] i [[<ol>]]', 'Używasz atrybutów [[start]], [[reversed]], [[type]]', 'Zagnieżdżasz listy', 'Budujesz słowniczek [[<dl>]]'],

  theory: [
    {
      title: 'Lista wypunktowana <ul>',
      body: `[[<ul>]] (unordered list – lista nieuporządkowana) to lista, w której **kolejność nie ma znaczenia**: lista zakupów, cechy produktu, menu nawigacji. Przeglądarka oznacza punkty kropkami.

Każdy punkt to element [[<li>]] (list item). Ważna zasada: bezpośrednimi dziećmi [[<ul>]] mogą być **tylko** elementy [[<li>]] – tekst czy nagłówek wstawiony prosto w listę to błąd.`,
      example: { lang: 'html', code: `<ul>\n  <li>Mleko</li>\n  <li>Chleb</li>\n  <li>Masło</li>\n</ul>` },
    },
    {
      title: 'Lista numerowana <ol>',
      body: `[[<ol>]] (ordered list) stosujemy, gdy **kolejność jest ważna**: przepis, instrukcja, ranking. Przeglądarka sama numeruje punkty – nie wpisuj numerów ręcznie!

Przydatne atrybuty:

- [[type]] – rodzaj numeracji: [[1]] (domyślnie), [[a]], [[A]], [[i]], [[I]] (cyfry rzymskie)
- [[start="5"]] – numerowanie od podanej liczby
- [[reversed]] – odliczanie w dół (np. ranking od 5 do 1)
- [[value]] na elemencie [[<li>]] – ręcznie ustawiony numer tego punktu`,
      example: { lang: 'html', code: `<ol type="I">\n  <li>Wstęp</li>\n  <li>Rozwinięcie</li>\n</ol>\n\n<ol reversed>\n  <li>Brąz</li>\n  <li>Srebro</li>\n  <li>Złoto</li>\n</ol>` },
    },
    {
      title: 'Listy zagnieżdżone',
      body: `Wewnątrz punktu [[<li>]] możesz umieścić kolejną listę – tak powstaje struktura wielopoziomowa (np. spis treści, menu z podmenu).

Uwaga na częsty błąd: lista zagnieżdżona musi być **wewnątrz** [[<li>]], przed jego znacznikiem zamykającym – a nie obok niego.`,
      example: {
        lang: 'html',
        code: `<ul>
  <li>Owoce
    <ul>
      <li>Jabłka</li>
      <li>Banany</li>
    </ul>
  </li>
  <li>Warzywa</li>
</ul>`,
      },
    },
    {
      title: 'Lista definicji <dl>',
      body: `[[<dl>]] (description list) to lista par **termin – opis**: słowniczek, FAQ, dane techniczne produktu.

- [[<dt>]] – termin (description term)
- [[<dd>]] – jego opis (description details)

Jeden termin może mieć kilka opisów i odwrotnie.`,
      example: { lang: 'html', code: `<dl>\n  <dt>HTML</dt>\n  <dd>Język opisujący strukturę strony.</dd>\n  <dt>CSS</dt>\n  <dd>Język opisujący wygląd strony.</dd>\n</dl>` },
    },
  ],

  cheatsheet: [
    { title: 'Lista wypunktowana', lang: 'html', code: `<ul>\n  <li>Punkt</li>\n  <li>Punkt</li>\n</ul>` },
    { title: 'Lista numerowana', lang: 'html', code: `<ol start="1" type="1">\n  <li>Krok</li>\n  <li>Krok</li>\n</ol>` },
    { title: 'Ranking (odliczanie)', lang: 'html', code: `<ol reversed>\n  <li>Trzecie miejsce</li>\n  <li>Drugie miejsce</li>\n  <li>Pierwsze miejsce</li>\n</ol>` },
    { title: 'Lista definicji', lang: 'html', code: `<dl>\n  <dt>Termin</dt>\n  <dd>Opis terminu</dd>\n</dl>` },
  ],

  exercises: [
    {
      id: 'h-listy-e1',
      title: 'Lista zakupów',
      goal: 'Utwórz listę wypunktowaną.',
      instructions: ['Pod nagłówkiem dodaj listę wypunktowaną [[<ul>]].', 'Umieść w niej **co najmniej 4** produkty – każdy w osobnym [[<li>]].'],
      focus: 'html',
      starter: { html: `<h1>Lista zakupów</h1>\n\n<!-- Dodaj listę <ul> z produktami -->\n`, css: '' },
      checks: [
        { label: 'Na stronie jest lista [[<ul>]]', test: (c) => !!c.$('ul') },
        { label: 'Lista ma co najmniej 4 punkty [[<li>]]', test: (c) => !!c.$('ul') && c.$('ul').querySelectorAll(':scope > li').length >= 4 },
        { label: 'Każdy punkt zawiera tekst', test: (c) => c.$$('ul li').length > 0 && c.$$('ul li').every((li) => c.text(li).length > 0) },
      ],
      hint: '[[<ul>]] na zewnątrz, w środku kilka [[<li>Mleko</li>]], na końcu [[</ul>]].',
      solution: { html: `<h1>Lista zakupów</h1>\n\n<ul>\n  <li>Mleko</li>\n  <li>Chleb</li>\n  <li>Jabłka</li>\n  <li>Ser</li>\n</ul>\n`, css: '' },
    },
    {
      id: 'h-listy-e2',
      title: 'Ranking odliczany',
      goal: 'Utwórz listę numerowaną odliczającą od 5 do 1.',
      instructions: [
        'Utwórz listę [[<ol>]] z **5** ulubionymi filmami, grami lub piosenkami.',
        'Dodaj atrybut [[reversed]], aby numeracja szła od 5 do 1.',
        'Pod spodem dodaj drugą listę [[<ol>]] z planem prezentacji, numerowaną cyframi rzymskimi ([[type="I"]]), z min. 3 punktami.',
      ],
      focus: 'html',
      starter: { html: `<h1>Top 5 gier</h1>\n\n<!-- Ranking -->\n\n<h2>Plan prezentacji</h2>\n\n<!-- Lista z cyframi rzymskimi -->\n`, css: '' },
      checks: [
        { label: 'Jest lista [[<ol reversed>]]', test: (c) => !!c.$('ol[reversed]') },
        { label: 'Ranking ma dokładnie 5 pozycji', test: (c) => c.$('ol[reversed]')?.querySelectorAll(':scope > li').length === 5 },
        { label: 'Jest lista z [[type="I"]]', test: (c) => !!c.$('ol[type="I"]') },
        { label: 'Lista rzymska ma min. 3 punkty', test: (c) => (c.$('ol[type="I"]')?.querySelectorAll(':scope > li').length || 0) >= 3 },
      ],
      hint: '[[<ol reversed>]] … [[</ol>]] oraz [[<ol type="I">]] … [[</ol>]].',
      solution: {
        html: `<h1>Top 5 gier</h1>\n\n<ol reversed>\n  <li>Tetris</li>\n  <li>Minecraft</li>\n  <li>Portal 2</li>\n  <li>Stardew Valley</li>\n  <li>Wiedźmin 3</li>\n</ol>\n\n<h2>Plan prezentacji</h2>\n\n<ol type="I">\n  <li>Wstęp</li>\n  <li>Omówienie gier</li>\n  <li>Podsumowanie</li>\n</ol>\n`,
        css: '',
      },
    },
    {
      id: 'h-listy-e3',
      title: 'Lista zagnieżdżona',
      goal: 'Zbuduj wielopoziomowy plan tygodnia.',
      instructions: [
        'Utwórz listę [[<ul>]] z co najmniej 2 dniami tygodnia.',
        'Wewnątrz punktu każdego dnia dodaj zagnieżdżoną listę [[<ul>]] z min. 2 zajęciami.',
        'Pamiętaj: lista zagnieżdżona musi być **wewnątrz** [[<li>]].',
      ],
      focus: 'html',
      starter: { html: `<h1>Mój plan tygodnia</h1>\n\n<!-- Lista dni z zajęciami -->\n`, css: '' },
      checks: [
        { label: 'Jest główna lista [[<ul>]]', test: (c) => !!c.$('body > ul') },
        { label: 'Co najmniej 2 dni mają zagnieżdżoną listę', test: (c) => c.$$('body > ul > li > ul').length >= 2 },
        { label: 'Każda zagnieżdżona lista ma min. 2 punkty', test: (c) => { const l = c.$$('body > ul > li > ul'); return l.length >= 2 && l.every((u) => u.querySelectorAll(':scope > li').length >= 2); } },
        { label: 'Wszystkie [[<li>]] są bezpośrednio w listach', test: (c) => c.$$('li').every((li) => /^(UL|OL)$/.test(li.parentElement?.tagName)) },
      ],
      hint: '[[<li>Poniedziałek <ul><li>Basen</li><li>Angielski</li></ul></li>]]',
      solution: {
        html: `<h1>Mój plan tygodnia</h1>\n\n<ul>\n  <li>Poniedziałek\n    <ul>\n      <li>Basen</li>\n      <li>Angielski</li>\n    </ul>\n  </li>\n  <li>Środa\n    <ul>\n      <li>Gitara</li>\n      <li>Kółko informatyczne</li>\n    </ul>\n  </li>\n</ul>\n`,
        css: '',
      },
    },
    {
      id: 'h-listy-e4',
      title: 'Słowniczek pojęć',
      goal: 'Zbuduj listę definicji.',
      instructions: ['Utwórz listę [[<dl>]] z **co najmniej 3** pojęciami informatycznymi.', 'Każde pojęcie to [[<dt>]], a zaraz po nim jego wyjaśnienie w [[<dd>]].'],
      focus: 'html',
      starter: { html: `<h1>Słowniczek internetu</h1>\n\n<!-- Lista definicji <dl> -->\n`, css: '' },
      checks: [
        { label: 'Jest lista definicji [[<dl>]]', test: (c) => !!c.$('dl') },
        { label: 'Są co najmniej 3 terminy [[<dt>]]', test: (c) => c.$$('dl dt').length >= 3 },
        { label: 'Każdy termin ma opis [[<dd>]] zaraz po nim', test: (c) => c.$$('dl dt').length >= 3 && c.$$('dl dt').every((dt) => dt.nextElementSibling?.tagName === 'DD' && c.text(dt.nextElementSibling).length > 5) },
      ],
      hint: '[[<dl><dt>Przeglądarka</dt><dd>Program do oglądania stron.</dd> ... </dl>]]',
      solution: {
        html: `<h1>Słowniczek internetu</h1>\n\n<dl>\n  <dt>Przeglądarka</dt>\n  <dd>Program do wyświetlania stron internetowych.</dd>\n  <dt>Serwer</dt>\n  <dd>Komputer, który przechowuje i udostępnia strony.</dd>\n  <dt>Domena</dt>\n  <dd>Adres strony, np. example.com.</dd>\n</dl>\n`,
        css: '',
      },
    },
  ],
};

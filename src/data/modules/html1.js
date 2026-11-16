// Ścieżka HTML, część 1: szkielet dokumentu, sekcja head, sekcja body
import { before } from './helpers';

const fullDoc = (head, body = '  <h1>Moja strona</h1>\n  <p>Witaj na mojej stronie!</p>') => `<!DOCTYPE html>
<html lang="pl">
<head>
${head}
</head>
<body>
${body}
</body>
</html>
`;

export const szkielet = {
  id: 'h-szkielet',
  track: 'html',
  title: 'Szkielet dokumentu HTML',
  subtitle: 'Czym jest strona, jak czyta ją przeglądarka i jak wygląda poprawny dokument',
  icon: 'FileCode2',
  color: 'orange',
  duration: '30 min',
  goals: ['Rozumiesz, czym jest HTML i DOM', 'Znasz rolę [[<!DOCTYPE html>]]', 'Piszesz pełny szkielet od pamięci', 'Poprawnie zagnieżdżasz znaczniki'],

  theory: [
    {
      title: 'Czym jest strona internetowa?',
      body: `Każda strona, którą oglądasz w przeglądarce, to zwykły **plik tekstowy** z rozszerzeniem [[.html]]. Możesz go napisać nawet w Notatniku. Język, w którym go piszesz, to **HTML** (HyperText Markup Language – hipertekstowy język znaczników).

HTML **nie jest językiem programowania** – nie ma w nim pętli ani warunków. To język **opisu struktury**: mówi przeglądarce, który fragment tekstu jest nagłówkiem, który akapitem, gdzie jest obrazek, a gdzie link.

Nowoczesną stronę tworzą trzy technologie, każda z inną rolą:

- **HTML** – szkielet i treść (CO jest na stronie)
- **CSS** – wygląd: kolory, czcionki, układ (JAK to wygląda) – poznasz go w drugiej ścieżce kursu
- **JavaScript** – zachowanie i interakcje (CO SIĘ DZIEJE po kliknięciu) – poza zakresem tego kursu`,
    },
    {
      title: 'Jak przeglądarka czyta plik HTML?',
      body: `Gdy otwierasz stronę, przeglądarka pobiera plik HTML i czyta go **od góry do dołu**. Na tej podstawie buduje w pamięci **drzewo DOM** (Document Object Model) – hierarchię elementów, w której każdy element może mieć **rodzica** i **dzieci**.

Na przykład [[<body>]] jest rodzicem nagłówka [[<h1>]], a [[<h1>]] jest dzieckiem [[<body>]]. Elementy mające tego samego rodzica to **rodzeństwo**.

Główny plik strony zwykle nazywa się [[index.html]] – serwery automatycznie wyświetlają go, gdy ktoś wpisze sam adres witryny. Plik HTML z dysku otworzysz w przeglądarce podwójnym kliknięciem, a jego kod zobaczysz skrótem [[Ctrl + U]]. Narzędzia deweloperskie ([[F12]]) pokazują drzewo DOM na żywo.`,
    },
    {
      title: 'Deklaracja <!DOCTYPE html>',
      body: `Pierwsza linia każdego dokumentu to [[<!DOCTYPE html>]]. To **nie jest znacznik HTML**, tylko informacja dla przeglądarki: „ten dokument jest napisany w nowoczesnym HTML5”.

Bez niej przeglądarka przełącza się w tzw. **tryb dziwactw** (quirks mode) – udaje stare przeglądarki z lat 90. i niektóre elementy wyglądają inaczej, niż się spodziewasz. Dlatego deklarację piszemy **zawsze**, w pierwszej linii, przed czymkolwiek innym. Wielkość liter nie ma znaczenia, ale przyjęło się pisać [[DOCTYPE]] wielkimi literami.`,
    },
    {
      title: 'Element <html> i atrybut lang',
      body: `Element [[<html>]] to **korzeń** (root) dokumentu – wszystkie inne elementy znajdują się w jego wnętrzu. Zamykamy go na samym końcu pliku znacznikiem [[</html>]].

Atrybut [[lang="pl"]] określa **język treści**. Wydaje się drobiazgiem, ale ma realne skutki:

- **czytniki ekranu** (programy czytające stronę osobom niewidomym) wybierają poprawną wymowę – bez tego polski tekst może zostać przeczytany z angielskim akcentem
- przeglądarka może zaproponować **tłumaczenie** strony
- **wyszukiwarki** wiedzą, komu pokazać stronę w wynikach
- poprawnie działa **dzielenie wyrazów** w CSS`,
    },
    {
      title: 'Dwie części dokumentu: head i body',
      body: `Wewnątrz [[<html>]] są dokładnie dwa elementy:

- [[<head>]] – **głowa**: informacje O stronie (metadane): kodowanie znaków, tytuł karty, opis dla Google, podpięte style. Zawartości nie widać na stronie
- [[<body>]] – **ciało**: wszystko, co użytkownik widzi – tekst, obrazki, linki, formularze

Każdej z tych sekcji poświęcony jest osobny moduł kursu.`,
      example: {
        lang: 'html',
        code: `<!DOCTYPE html>
<html lang="pl">
  <head>
    <meta charset="UTF-8">
    <title>Moja pierwsza strona</title>
  </head>
  <body>
    <h1>Cześć!</h1>
    <p>To moja pierwsza strona.</p>
  </body>
</html>`,
      },
    },
    {
      title: 'Zagnieżdżanie i wcięcia',
      body: `Elementy można umieszczać jeden w drugim – to **zagnieżdżanie**. Obowiązuje żelazna zasada: **element otwarty jako ostatni zamykasz jako pierwszy** (jak pudełka włożone jedno w drugie).

- Dobrze: [[<p>To jest <strong>ważne</strong></p>]]
- Źle: [[<p>To jest <strong>ważne</p></strong>]] – znaczniki się „krzyżują”

Przeglądarka często próbuje naprawić błędy sama, ale robi to po swojemu – a efekt bywa zaskakujący. Dlatego pisz kod poprawnie.

**Wcięcia** (spacje lub tabulatory na początku linii) nie zmieniają wyglądu strony, ale bardzo ułatwiają czytanie kodu: od razu widać, co jest w czym. Przyjęło się wcinać każde dziecko o 2 spacje względem rodzica.`,
      example: {
        lang: 'html',
        code: `<body>
  <section>
    <h2>Nagłówek sekcji</h2>
    <p>Akapit z <em>wyróżnieniem</em>.</p>
  </section>
</body>`,
      },
    },
  ],

  cheatsheet: [
    {
      title: 'Szkielet strony HTML5',
      lang: 'html',
      code: `<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tytuł strony</title>
</head>
<body>

</body>
</html>`,
    },
    { title: 'Poprawne zagnieżdżanie', lang: 'html', code: `<p>Tekst <strong>pogrubiony <em>i kursywa</em></strong>.</p>` },
    { title: 'Komentarz', lang: 'html', code: `<!-- Notatka dla siebie – niewidoczna na stronie -->` },
  ],

  exercises: [
    {
      id: 'h-szkielet-e1',
      title: 'Twój pierwszy nagłówek',
      goal: 'Dodaj główny tytuł strony.',
      instructions: [
        'W edytorze HTML dodaj nagłówek najwyższego stopnia [[<h1>]].',
        'Wpisz w nim dowolny tytuł, np. [[Witaj w Web Dev Academy!]]',
        'Pamiętaj o znaczniku zamykającym [[</h1>]].',
        'Obserwuj podgląd – zmienia się na żywo podczas pisania.',
      ],
      focus: 'html',
      starter: { html: `<!-- Napisz poniżej swój pierwszy nagłówek h1 -->\n\n`, css: '' },
      checks: [
        { label: 'Na stronie jest nagłówek [[<h1>]]', test: (c) => !!c.$('h1') },
        { label: 'Nagłówek zawiera tekst (min. 3 znaki)', test: (c) => c.text('h1').length >= 3 },
        { label: 'Nagłówek jest poprawnie zamknięty [[</h1>]]', test: (c) => /<\/h1\s*>/i.test(c.rawHtml) },
      ],
      hint: 'Nagłówek zapisujesz tak: [[<h1>Tutaj Twój tekst</h1>]]. Znacznik zamykający ma ukośnik przed nazwą.',
      solution: { html: `<h1>Witaj w Web Dev Academy!</h1>\n`, css: '' },
    },
    {
      id: 'h-szkielet-e2',
      title: 'Pełny szkielet dokumentu',
      goal: 'Napisz od zera kompletny, poprawny dokument HTML5.',
      instructions: [
        'Zacznij od deklaracji [[<!DOCTYPE html>]].',
        'Dodaj [[<html lang="pl">]], a w nim sekcje [[<head>]] i [[<body>]].',
        'W [[<head>]] umieść [[<meta charset="UTF-8">]] oraz [[<title>]] z tytułem strony.',
        'W [[<body>]] dodaj nagłówek [[<h1>]] i akapit [[<p>]].',
        'Spróbuj napisać szkielet z pamięci – dopiero potem zajrzyj do ściągawki.',
      ],
      focus: 'html',
      starter: { html: `<!-- Napisz cały szkielet strony od zera -->\n`, css: '' },
      checks: [
        { label: 'Dokument zaczyna się od [[<!DOCTYPE html>]]', test: (c) => /^\s*<!doctype\s+html\s*>/i.test(c.rawHtml) },
        { label: 'Element [[<html>]] ma atrybut [[lang="pl"]]', test: (c) => /<html[^>]*\blang\s*=\s*["']?pl["'\s>]/i.test(c.rawHtml) },
        { label: 'Jest sekcja [[<head>]] z [[<meta charset="UTF-8">]]', test: (c) => /<head[\s>]/i.test(c.rawHtml) && /<meta[^>]*charset\s*=\s*["']?utf-8/i.test(c.rawHtml) },
        { label: 'Strona ma niepusty [[<title>]]', test: (c) => /<title>\s*[^<\s][^<]*<\/title>/i.test(c.rawHtml) },
        { label: 'W [[<body>]] są [[<h1>]] i [[<p>]]', test: (c) => /<body[\s>]/i.test(c.rawHtml) && !!c.$('body h1') && !!c.$('body p') },
        { label: 'Wszystkie znaczniki są poprawnie zamknięte', test: (c) => c.wellFormed() },
      ],
      hint: 'Kolejność: [[<!DOCTYPE html>]] → [[<html lang="pl">]] → [[<head>]] (meta + title) [[</head>]] → [[<body>]] (treść) [[</body>]] → [[</html>]].',
      solution: { html: fullDoc('  <meta charset="UTF-8">\n  <title>Moja pierwsza strona</title>', '  <h1>Cześć, świecie!</h1>\n  <p>To moja pierwsza kompletna strona internetowa.</p>'), css: '' },
    },
    {
      id: 'h-szkielet-e3',
      title: 'Napraw zagnieżdżenie',
      goal: 'Znajdź i popraw trzy błędy w kodzie.',
      instructions: [
        'W kodzie są **trzy błędy** w znacznikach. Przeglądarka próbuje je naprawić, ale wynik jest dziwny – drugi akapit „wpada” w nagłówek.',
        'Błąd 1: znaczniki [[<strong>]] i [[<p>]] się krzyżują.',
        'Błąd 2: jeden akapit nie jest zamknięty.',
        'Błąd 3: nagłówek [[<h2>]] zamknięto znacznikiem otwierającym zamiast [[</h2>]].',
      ],
      focus: 'html',
      starter: {
        html: `<h1>Moja lista lektur</h1>\n<p>W tym roku przeczytam <strong>trzy książki</p></strong>\n<p>Pierwsza to <em>„Hobbit”</em>\n<h2>Dlaczego warto czytać?<h2>\n<p>Czytanie rozwija wyobraźnię.</p>\n`,
        css: '',
      },
      checks: [
        { label: 'Wszystkie znaczniki są poprawnie zagnieżdżone i zamknięte', test: (c) => c.wellFormed() },
        { label: 'Na stronie jest dokładnie jeden [[<h2>]]', test: (c) => c.$$('h2').length === 1 },
        { label: '[[<strong>]] znajduje się wewnątrz akapitu', test: (c) => !!c.$('p strong') },
        { label: 'Są 3 akapity z treścią', test: (c) => c.$$('p').filter((p) => c.text(p).length > 5).length === 3 },
      ],
      hint: 'Zamieniaj kolejność zamknięć: najpierw [[</strong>]], potem [[</p>]]. Dopisz [[</p>]] po „Hobbit”. W nagłówku zamiast drugiego [[<h2>]] wpisz [[</h2>]].',
      solution: {
        html: `<h1>Moja lista lektur</h1>\n<p>W tym roku przeczytam <strong>trzy książki</strong></p>\n<p>Pierwsza to <em>„Hobbit”</em></p>\n<h2>Dlaczego warto czytać?</h2>\n<p>Czytanie rozwija wyobraźnię.</p>\n`,
        css: '',
      },
    },
  ],
};

export const head = {
  id: 'h-head',
  track: 'html',
  title: 'Sekcja head',
  subtitle: 'Metadane: kodowanie, tytuł, opis dla wyszukiwarek, viewport i favicon',
  icon: 'PanelTop',
  color: 'amber',
  duration: '30 min',
  goals: ['Wiesz, co trafia do [[<head>]]', 'Ustawiasz kodowanie i tytuł', 'Piszesz metadane dla Google i telefonów', 'Dodajesz favicon i Open Graph'],

  theory: [
    {
      title: 'Do czego służy <head>?',
      body: `Sekcja [[<head>]] zawiera **metadane** – informacje o dokumencie, a nie jego treść. Użytkownik nie widzi ich na stronie, ale korzystają z nich: przeglądarka, wyszukiwarki, media społecznościowe i czytniki ekranu.

W [[<head>]] umieszczamy m.in.:

- [[<meta>]] – różne metadane (kodowanie, opis, viewport)
- [[<title>]] – tytuł dokumentu
- [[<link>]] – połączenia z plikami zewnętrznymi (style CSS, ikona strony)
- [[<style>]] – style CSS wpisane bezpośrednio w dokument
- [[<script>]] – skrypty JavaScript

W [[<head>]] **nie umieszczamy** treści widocznej, takiej jak nagłówki czy akapity.`,
    },
    {
      title: 'Kodowanie znaków: meta charset',
      body: `Komputer przechowuje tekst jako liczby. **Kodowanie** mówi, która liczba oznacza którą literę. Jeśli przeglądarka zgadnie źle, zamiast „żółć” zobaczysz „Ĺźół„ – tzw. **krzaczki**.

[[<meta charset="UTF-8">]] ustawia kodowanie **UTF-8**, które obsługuje wszystkie języki świata, a nawet emoji. To powinien być **pierwszy element** w [[<head>]] – przeglądarka musi poznać kodowanie, zanim przeczyta resztę tekstu (np. tytuł z polskimi znakami).

Pamiętaj też, by sam plik zapisać w edytorze jako UTF-8 (w VS Code to ustawienie domyślne).`,
    },
    {
      title: 'Tytuł strony: <title>',
      body: `[[<title>]] to jeden z najważniejszych elementów. Jego treść pojawia się:

- na **karcie przeglądarki**
- jako nazwa **zakładki** (ulubionych)
- jako niebieski, klikalny tytuł w **wynikach Google**
- w historii przeglądania

Dobry tytuł jest **krótki** (do ok. 60 znaków – dłuższy Google utnie), **opisowy** i **unikalny** dla każdej podstrony. Częsty wzór: [[Nazwa podstrony – Nazwa witryny]], np. „Kontakt – Pizzeria Roma”.`,
    },
    {
      title: 'Viewport i opis strony',
      body: `[[<meta name="viewport" content="width=device-width, initial-scale=1.0">]] jest niezbędny na **telefonach**. Bez niego telefon udaje ekran komputera (ok. 980px szerokości) i pomniejsza całą stronę – tekst staje się mikroskopijny. Ta linijka mówi: „szerokość strony = szerokość ekranu urządzenia, bez pomniejszania”.

[[<meta name="description" content="...">]] to **opis strony** – często pokazywany przez Google pod tytułem w wynikach wyszukiwania. Powinien mieć ok. 50–160 znaków i zachęcać do kliknięcia.

[[<meta name="author" content="Imię Nazwisko">]] wskazuje autora strony.`,
      example: {
        lang: 'html',
        code: `<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Domowa pizza z pieca opalanego drewnem. Zamów online z dostawą w 30 minut!">
  <meta name="author" content="Pizzeria Roma">
  <title>Menu – Pizzeria Roma</title>
</head>`,
      },
    },
    {
      title: 'Element <link>: style i favicon',
      body: `[[<link>]] łączy dokument z innym plikiem. Atrybut [[rel]] mówi, **jaki to związek**, a [[href]] – **gdzie jest plik**:

- [[<link rel="stylesheet" href="style.css">]] – podpina arkusz stylów CSS
- [[<link rel="icon" href="favicon.png">]] – **favicon**, czyli mała ikonka widoczna na karcie przeglądarki obok tytułu

Favicon może być plikiem PNG, ICO lub SVG. Popularny trik: emoji jako favicon zapisane w formacie SVG.`,
    },
    {
      title: 'Open Graph – podgląd w mediach społecznościowych',
      body: `Gdy wklejasz link na Messengerze, Discordzie czy Facebooku, pojawia się ładny podgląd z obrazkiem, tytułem i opisem. Te dane pochodzą z metadanych **Open Graph** (protokół stworzony przez Facebooka):

- [[og:title]] – tytuł w podglądzie
- [[og:description]] – opis
- [[og:image]] – adres obrazka (najlepiej 1200×630 px)
- [[og:url]] – adres strony

Uwaga: w Open Graph używamy atrybutu [[property]], a nie [[name]].`,
      example: {
        lang: 'html',
        code: `<meta property="og:title" content="Pizzeria Roma">
<meta property="og:description" content="Najlepsza pizza w mieście!">
<meta property="og:image" content="https://example.com/pizza.jpg">`,
      },
    },
  ],

  cheatsheet: [
    {
      title: 'Kompletny head',
      lang: 'html',
      code: `<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Opis strony (50–160 znaków)">
  <meta name="author" content="Imię Nazwisko">
  <title>Podstrona – Nazwa witryny</title>
  <link rel="icon" href="favicon.png">
  <link rel="stylesheet" href="style.css">
</head>`,
    },
    { title: 'Open Graph', lang: 'html', code: `<meta property="og:title" content="Tytuł">\n<meta property="og:description" content="Opis">\n<meta property="og:image" content="https://example.com/obraz.jpg">` },
    { title: 'Favicon z emoji', lang: 'html', code: `<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🚀</text></svg>">` },
  ],

  exercises: [
    {
      id: 'h-head-e1',
      title: 'Kodowanie i tytuł',
      goal: 'Napraw polskie znaki i nadaj stronie tytuł.',
      instructions: [
        'Dokument nie ma kodowania ani tytułu.',
        'Jako **pierwszy** element w [[<head>]] dodaj [[<meta charset="UTF-8">]].',
        'Dodaj [[<title>]] o długości 10–60 znaków, np. [[Pizzeria Roma – najlepsza pizza w mieście]].',
      ],
      focus: 'html',
      starter: { html: fullDoc('  <!-- Dodaj kodowanie i tytuł -->', '  <h1>Pizzeria Roma</h1>\n  <p>Zażółć gęślą jaźń – sprawdzamy polskie znaki!</p>'), css: '' },
      checks: [
        { label: 'Jest [[<meta charset="UTF-8">]]', test: (c) => /<meta[^>]*charset\s*=\s*["']?utf-8/i.test(c.rawHtml) },
        { label: 'meta charset jest przed [[<title>]]', test: (c) => { const h = c.rawHtml; const i = h.search(/<meta[^>]*charset/i); const t = h.search(/<title/i); return i > -1 && t > -1 && i < t; } },
        { label: 'Tytuł ma 10–60 znaków', test: (c) => c.doc.title.trim().length >= 10 && c.doc.title.trim().length <= 60 },
        { label: '[[<title>]] jest wewnątrz [[<head>]]', test: (c) => !!c.$('head title') },
      ],
      hint: 'W [[<head>]] wpisz dwie linie: [[<meta charset="UTF-8">]] i pod nią [[<title>Pizzeria Roma – najlepsza pizza</title>]].',
      solution: { html: fullDoc('  <meta charset="UTF-8">\n  <title>Pizzeria Roma – najlepsza pizza w mieście</title>', '  <h1>Pizzeria Roma</h1>\n  <p>Zażółć gęślą jaźń – sprawdzamy polskie znaki!</p>'), css: '' },
    },
    {
      id: 'h-head-e2',
      title: 'Metadane dla telefonów i Google',
      goal: 'Przygotuj stronę dla urządzeń mobilnych i wyszukiwarek.',
      instructions: [
        'Dodaj meta viewport: [[<meta name="viewport" content="width=device-width, initial-scale=1.0">]]',
        'Dodaj opis strony [[<meta name="description">]] o długości 50–160 znaków.',
        'Dodaj autora: [[<meta name="author" content="...">]]',
      ],
      focus: 'html',
      starter: { html: fullDoc('  <meta charset="UTF-8">\n  <title>Pizzeria Roma</title>\n  <!-- Dodaj viewport, description i author -->', '  <h1>Pizzeria Roma</h1>\n  <p>Pizza z pieca opalanego drewnem.</p>'), css: '' },
      checks: [
        { label: 'Jest meta viewport z [[width=device-width]]', test: (c) => /width\s*=\s*device-width/i.test(c.$('head meta[name="viewport"]')?.getAttribute('content') || '') },
        { label: 'Opis description ma 50–160 znaków', test: (c) => { const d = (c.$('head meta[name="description"]')?.getAttribute('content') || '').trim(); return d.length >= 50 && d.length <= 160; } },
        { label: 'Jest meta author z treścią', test: (c) => (c.$('head meta[name="author"]')?.getAttribute('content') || '').trim().length >= 3 },
      ],
      hint: 'Każdy z tych elementów to [[<meta name="..." content="...">]] – zmienia się tylko nazwa i treść.',
      solution: {
        html: fullDoc(
          '  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <meta name="description" content="Pizza z pieca opalanego drewnem w centrum miasta. Zamów online z dostawą w 30 minut!">\n  <meta name="author" content="Pizzeria Roma">\n  <title>Pizzeria Roma</title>',
          '  <h1>Pizzeria Roma</h1>\n  <p>Pizza z pieca opalanego drewnem.</p>',
        ),
        css: '',
      },
    },
    {
      id: 'h-head-e3',
      title: 'Favicon i Open Graph',
      goal: 'Dodaj ikonę karty i podgląd do mediów społecznościowych.',
      instructions: [
        'Dodaj favicon: [[<link rel="icon" href="...">]] – możesz użyć gotowego kodu z emoji ze ściągawki.',
        'Dodaj metadane Open Graph: [[og:title]], [[og:description]] i [[og:image]] (atrybut [[property]]!).',
      ],
      focus: 'html',
      starter: { html: fullDoc('  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Pizzeria Roma</title>\n  <!-- Dodaj favicon i Open Graph -->', '  <h1>Pizzeria Roma</h1>'), css: '' },
      checks: [
        { label: 'Jest [[<link rel="icon">]] z adresem [[href]]', test: (c) => !!c.$$('head link').find((l) => /icon/i.test(l.getAttribute('rel') || '') && (l.getAttribute('href') || '').length > 3) },
        { label: 'Jest [[og:title]] z treścią', test: (c) => (c.$('head meta[property="og:title"]')?.getAttribute('content') || '').trim().length > 2 },
        { label: 'Jest [[og:description]] z treścią', test: (c) => (c.$('head meta[property="og:description"]')?.getAttribute('content') || '').trim().length > 5 },
        { label: 'Jest [[og:image]] z adresem obrazka', test: (c) => /^https?:\/\//i.test(c.$('head meta[property="og:image"]')?.getAttribute('content') || '') },
      ],
      hint: 'Open Graph: [[<meta property="og:title" content="Pizzeria Roma">]] – analogicznie og:description i og:image (pełny adres zaczynający się od https://).',
      solution: {
        html: fullDoc(
          `  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Pizzeria Roma</title>\n  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🍕</text></svg>">\n  <meta property="og:title" content="Pizzeria Roma">\n  <meta property="og:description" content="Najlepsza pizza w mieście!">\n  <meta property="og:image" content="https://picsum.photos/seed/pizza/1200/630">`,
          '  <h1>Pizzeria Roma</h1>',
        ),
        css: '',
      },
    },
  ],
};

export const body = {
  id: 'h-body',
  track: 'html',
  title: 'Sekcja body',
  subtitle: 'Widoczna treść, nagłówki i semantyczna struktura strony',
  icon: 'LayoutTemplate',
  color: 'rose',
  duration: '35 min',
  goals: ['Budujesz hierarchię nagłówków', 'Znasz znaczniki semantyczne', 'Dzielisz stronę na logiczne obszary', 'Rozumiesz znaczenie dostępności'],

  theory: [
    {
      title: 'Co trafia do <body>?',
      body: `[[<body>]] zawiera **całą widoczną treść** strony: tekst, nagłówki, obrazki, linki, tabele, formularze. Na stronie może być tylko jeden [[<body>]].

Kolejność elementów w kodzie to (bez CSS) kolejność, w jakiej pojawiają się na ekranie – od góry do dołu. Ta sama kolejność jest odczytywana przez **czytniki ekranu**, dlatego warto, by była logiczna nawet bez stylów.`,
    },
    {
      title: 'Nagłówki <h1> – <h6>',
      body: `HTML ma sześć poziomów nagłówków: od [[<h1>]] (najważniejszy) do [[<h6>]] (najmniej ważny). Działają jak **spis treści** w książce – tytuł, rozdziały, podrozdziały.

- Na stronie powinien być **jeden** [[<h1>]] – główny tytuł
- **Nie przeskakuj poziomów** (po [[<h1>]] użyj [[<h2>]], a nie od razu [[<h4>]])
- Nie wybieraj nagłówka ze względu na **rozmiar** – rozmiar zmienisz w CSS. Wybieraj go ze względu na **znaczenie**

Osoby niewidome często „skaczą” po nagłówkach, aby szybko zorientować się w treści – jak my, gdy przeglądamy wzrokiem. Google również używa nagłówków, by zrozumieć temat strony.`,
      example: {
        lang: 'html',
        code: `<h1>Książka kucharska</h1>
  <h2>Śniadania</h2>
    <h3>Owsianka</h3>
    <h3>Jajecznica</h3>
  <h2>Obiady</h2>`,
      },
    },
    {
      title: 'Znaczniki semantyczne',
      body: `**Semantyka** to znaczenie. Znaczniki semantyczne opisują, **czym jest** dany fragment strony, a nie jak wygląda. Dzięki nim kod jest czytelniejszy, a strona lepiej rozumiana przez czytniki ekranu i wyszukiwarki.

- [[<header>]] – nagłówek strony (logo, tytuł, menu) lub nagłówek sekcji/artykułu
- [[<nav>]] – główna nawigacja (menu z linkami)
- [[<main>]] – **główna treść** strony; tylko jeden na stronę
- [[<section>]] – tematyczna część strony, zwykle z własnym nagłówkiem
- [[<article>]] – samodzielna treść, którą można by opublikować osobno: wpis na blogu, artykuł, komentarz, karta produktu
- [[<aside>]] – treść poboczna: pasek boczny, polecane linki, ciekawostki
- [[<footer>]] – stopka strony lub artykułu (autor, prawa autorskie, kontakt)`,
    },
    {
      title: 'Typowy układ strony',
      body: `Większość stron ma podobny szkielet. Zwróć uwagę, że [[<header>]] i [[<footer>]] są **poza** [[<main>]] – nie są główną treścią, powtarzają się na każdej podstronie.

Gdy żaden znacznik semantyczny nie pasuje (np. potrzebujesz pojemnika tylko do stylowania), użyj neutralnego [[<div>]] – o nim więcej w module „Elementy blokowe”.`,
      example: {
        lang: 'html',
        code: `<body>
  <header>
    <h1>Mój blog</h1>
    <nav>...</nav>
  </header>

  <main>
    <article>
      <h2>Tytuł wpisu</h2>
      <p>Treść wpisu...</p>
    </article>
    <aside>
      <h3>Popularne wpisy</h3>
    </aside>
  </main>

  <footer>
    <p>&copy; 2026 Mój blog</p>
  </footer>
</body>`,
      },
    },
    {
      title: 'Komentarze w kodzie',
      body: `Komentarz [[<!-- ... -->]] to notatka dla programisty – przeglądarka go nie wyświetla. Przydaje się, by opisać sekcje kodu lub tymczasowo „wyłączyć” fragment strony.

Uwaga: komentarze **widać w kodzie źródłowym** (Ctrl+U), więc nigdy nie zapisuj w nich haseł ani prywatnych informacji.`,
    },
  ],

  cheatsheet: [
    { title: 'Nagłówki', lang: 'html', code: `<h1>Tytuł strony</h1>\n<h2>Rozdział</h2>\n<h3>Podrozdział</h3>` },
    { title: 'Układ semantyczny', lang: 'html', code: `<header>...</header>\n<nav>...</nav>\n<main>\n  <section>...</section>\n  <article>...</article>\n  <aside>...</aside>\n</main>\n<footer>...</footer>` },
    { title: 'Artykuł', lang: 'html', code: `<article>\n  <header>\n    <h2>Tytuł</h2>\n    <p>Autor: Ola, 12.03.2026</p>\n  </header>\n  <p>Treść...</p>\n</article>` },
  ],

  exercises: [
    {
      id: 'h-body-e1',
      title: 'Hierarchia nagłówków',
      goal: 'Zbuduj stronę z logicznym spisem treści.',
      instructions: [
        'Strona ma już tytuł [[<h1>]]. Dodaj **dwa** rozdziały [[<h2>]], np. „Sport” i „Muzyka”.',
        'Pod jednym z rozdziałów dodaj podrozdział [[<h3>]].',
        'Pod każdym nagłówkiem dodaj krótki akapit [[<p>]].',
        'Na stronie może być tylko **jeden** [[<h1>]] i nie wolno przeskakiwać poziomów.',
      ],
      focus: 'html',
      starter: { html: `<h1>Moje hobby</h1>\n<p>Oto rzeczy, które lubię robić po szkole.</p>\n\n<!-- Dodaj rozdziały h2 i podrozdział h3 -->\n`, css: '' },
      checks: [
        { label: 'Na stronie jest dokładnie jeden [[<h1>]]', test: (c) => c.$$('h1').length === 1 },
        { label: 'Są co najmniej dwa nagłówki [[<h2>]]', test: (c) => c.$$('h2').length >= 2 },
        { label: 'Jest co najmniej jeden nagłówek [[<h3>]]', test: (c) => c.$$('h3').length >= 1 },
        {
          label: 'Nagłówki nie przeskakują poziomów',
          test: (c) => {
            const lv = c.$$('h1,h2,h3,h4,h5,h6').map((h) => Number(h.tagName[1]));
            return lv[0] === 1 && lv.every((l, i) => i === 0 || l - lv[i - 1] <= 1);
          },
        },
        { label: 'Są co najmniej 4 akapity z treścią', test: (c) => c.$$('p').filter((p) => c.text(p).length > 3).length >= 4 },
      ],
      hint: 'Kolejność: [[<h1>]] → [[<h2>Sport</h2>]] → [[<p>]] → [[<h3>Piłka nożna</h3>]] → [[<p>]] → [[<h2>Muzyka</h2>]] → [[<p>]].',
      solution: {
        html: `<h1>Moje hobby</h1>\n<p>Oto rzeczy, które lubię robić po szkole.</p>\n\n<h2>Sport</h2>\n<p>Trzy razy w tygodniu chodzę na trening.</p>\n<h3>Piłka nożna</h3>\n<p>Gram na pozycji bramkarza.</p>\n\n<h2>Muzyka</h2>\n<p>Uczę się grać na gitarze.</p>\n`,
        css: '',
      },
    },
    {
      id: 'h-body-e2',
      title: 'Szkielet semantyczny strony',
      goal: 'Podziel stronę na główne obszary.',
      instructions: [
        'Utwórz [[<header>]] z nagłówkiem [[<h1>]] (nazwa strony).',
        'W nagłówku dodaj [[<nav>]] z co najmniej dwoma linkami [[<a href="#">]].',
        'Pod spodem dodaj [[<main>]] z akapitem powitalnym.',
        'Na końcu dodaj [[<footer>]] z informacją o prawach autorskich.',
      ],
      focus: 'html',
      starter: { html: `<!-- header (h1 + nav) → main → footer -->\n`, css: '' },
      checks: [
        { label: 'Jest [[<header>]] z [[<h1>]]', test: (c) => c.text('header h1').length > 1 },
        { label: 'W nagłówku jest [[<nav>]] z min. 2 linkami', test: (c) => c.$$('header nav a').length >= 2 },
        { label: 'Jest [[<main>]] z akapitem', test: (c) => !!c.$('main p') },
        { label: 'Jest [[<footer>]] z tekstem', test: (c) => c.text('footer').length >= 3 },
        { label: 'Kolejność: header → main → footer', test: (c) => before(c.$('header'), c.$('main')) && before(c.$('main'), c.$('footer')) },
      ],
      hint: 'Zajrzyj do ściągawki „Układ semantyczny”. Link w menu: [[<a href="#">Start</a>]].',
      solution: {
        html: `<header>\n  <h1>Klub Szachowy</h1>\n  <nav>\n    <a href="#">Start</a>\n    <a href="#">Turnieje</a>\n    <a href="#">Kontakt</a>\n  </nav>\n</header>\n\n<main>\n  <p>Witamy w szkolnym klubie szachowym! Spotykamy się w każdy wtorek.</p>\n</main>\n\n<footer>\n  <p>&copy; 2026 Klub Szachowy</p>\n</footer>\n`,
        css: '',
      },
    },
    {
      id: 'h-body-e3',
      title: 'Wpis na blogu',
      goal: 'Zbuduj artykuł z panelem bocznym.',
      instructions: [
        'Wewnątrz [[<main>]] utwórz [[<article>]] z nagłówkiem [[<h2>]] i co najmniej dwoma akapitami.',
        'Obok artykułu (również w [[<main>]], ale **poza** [[<article>]]) dodaj [[<aside>]] z nagłówkiem [[<h3>]] „Polecane” i krótkim tekstem.',
        'W artykule dodaj [[<footer>]] z autorem wpisu.',
      ],
      focus: 'html',
      starter: { html: `<header>\n  <h1>Blog podróżniczy</h1>\n</header>\n\n<main>\n  <!-- article + aside -->\n</main>\n`, css: '' },
      checks: [
        { label: 'W [[<main>]] jest [[<article>]] z [[<h2>]]', test: (c) => !!c.$('main article h2') },
        { label: 'Artykuł ma co najmniej 2 akapity', test: (c) => c.$$('main article > p').length >= 2 },
        { label: 'W [[<main>]] jest [[<aside>]] z [[<h3>]]', test: (c) => !!c.$('main aside h3') },
        { label: '[[<aside>]] nie jest w środku artykułu', test: (c) => !!c.$('main aside') && !c.$('main aside').closest('article') },
        { label: 'Artykuł ma własną stopkę [[<footer>]]', test: (c) => c.text('article footer').length > 2 },
      ],
      hint: 'Struktura: [[<main>]] → [[<article>]] (h2, p, p, footer) [[</article>]] → [[<aside>]] (h3, p) [[</aside>]] → [[</main>]].',
      solution: {
        html: `<header>\n  <h1>Blog podróżniczy</h1>\n</header>\n\n<main>\n  <article>\n    <h2>Weekend w Tatrach</h2>\n    <p>W sobotę wyruszyliśmy na szlak do Morskiego Oka.</p>\n    <p>Widoki wynagrodziły nam wczesną pobudkę!</p>\n    <footer>Autor: Ola, 12.03.2026</footer>\n  </article>\n\n  <aside>\n    <h3>Polecane</h3>\n    <p>Przeczytaj też o wyprawie na Hel.</p>\n  </aside>\n</main>\n`,
        css: '',
      },
    },
  ],
};

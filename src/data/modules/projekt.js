// Projekt finałowy – responsywna strona-wizytówka (portfolio)
import { hasLabel, parseTime } from './helpers';

// Zadania mają flagę carryOver: każde kolejne startuje z kodu poprzedniego etapu.

const START_HTML = `<!-- ETAP 1: zbuduj szkielet strony z elementów semantycznych -->
<!-- header (z h1 i nav) → main → footer -->

`;

const START_CSS = `/* Style dodasz w etapach 3 i 4 – na razie skup się na HTML */
`;

const navTargetsExist = (c) => {
  const links = c.$$('nav a[href^="#"]').filter((a) => a.getAttribute('href').length > 1);
  return links.length >= 3 && links.every((a) => c.doc.getElementById(decodeURIComponent(a.getAttribute('href').slice(1))));
};

const SOL_HTML_1 = `<header>
  <h1>Ola Kowalska</h1>
  <nav>
    <ul>
      <li><a href="#o-mnie">O mnie</a></li>
      <li><a href="#projekty">Projekty</a></li>
      <li><a href="#kontakt">Kontakt</a></li>
    </ul>
  </nav>
</header>

<main>

</main>

<footer>
  <p>&copy; 2026 Ola Kowalska</p>
</footer>
`;

const SOL_HTML_2 = `<header>
  <h1>Ola Kowalska</h1>
  <nav>
    <ul>
      <li><a href="#o-mnie">O mnie</a></li>
      <li><a href="#projekty">Projekty</a></li>
      <li><a href="#kontakt">Kontakt</a></li>
    </ul>
  </nav>
</header>

<main>
  <section id="o-mnie">
    <h2>O mnie</h2>
    <img src="https://picsum.photos/seed/portret/300/300" alt="Ola Kowalska uśmiechnięta przy biurku z laptopem" width="200">
    <p>Jestem uczennicą klasy informatycznej. Uczę się tworzyć strony internetowe i marzę o pracy jako front-end developerka.</p>
  </section>

  <section id="projekty">
    <h2>Moje projekty</h2>
  </section>

  <section id="kontakt">
    <h2>Kontakt</h2>
    <p>Napisz do mnie: <a href="mailto:ola@example.com">ola@example.com</a></p>
  </section>
</main>

<footer>
  <p>&copy; 2026 Ola Kowalska</p>
</footer>
`;

const PROJECTS_HTML = `  <section id="projekty">
    <h2>Moje projekty</h2>
    <div class="projekty">
      <article class="projekt">
        <h3>Strona klubu szachowego</h3>
        <p>Wizytówka szkolnego klubu z planem spotkań.</p>
      </article>
      <article class="projekt">
        <h3>Blog kulinarny</h3>
        <p>Przepisy z listami składników i zdjęciami.</p>
      </article>
      <article class="projekt">
        <h3>Galeria zdjęć</h3>
        <p>Responsywna galeria z podpisami.</p>
      </article>
    </div>
  </section>`;

const SOL_HTML_3 = SOL_HTML_2.replace(/  <section id="projekty">[\s\S]*?<\/section>/, PROJECTS_HTML);

const SOL_CSS_3 = `.projekty {
  display: flex;
  gap: 20px;
}

.projekt {
  flex: 1;
  background-color: #eef2ff;
  padding: 20px;
  border-radius: 12px;
}
`;

const SOL_CSS_4 = `* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
  line-height: 1.6;
  color: #1f2937;
}

header {
  background-color: #312e81;
  color: white;
  padding: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

header h1 {
  margin: 0;
}

nav ul {
  display: flex;
  gap: 20px;
  list-style: none;
  margin: 0;
  padding: 0;
}

nav a {
  color: #c7d2fe;
  text-decoration: none;
}

main {
  max-width: 960px;
  margin: 0 auto;
  padding: 24px;
}

img {
  max-width: 100%;
  height: auto;
  border-radius: 50%;
}

.projekty {
  display: flex;
  gap: 20px;
}

.projekt {
  flex: 1;
  background-color: #eef2ff;
  padding: 20px;
  border-radius: 12px;
}

footer {
  text-align: center;
  padding: 16px;
  background-color: #f3f4f6;
}

@media (max-width: 600px) {
  header {
    flex-direction: column;
    gap: 12px;
  }

  .projekty {
    flex-direction: column;
  }
}
`;

const SOL_HTML_5 = SOL_HTML_3.replace(
  /  <section id="kontakt">[\s\S]*?<\/section>/,
  `  <section id="kontakt">
    <h2>Kontakt</h2>
    <form>
      <label for="email">Twój e-mail</label>
      <input type="email" id="email" name="email" required>

      <label for="wiadomosc">Wiadomość</label>
      <textarea id="wiadomosc" name="wiadomosc" rows="4" required></textarea>

      <button type="submit">Wyślij</button>
    </form>
  </section>`,
);

const SOL_CSS_5 = `:root {
  --kolor-glowny: #4f46e5;
  --kolor-ciemny: #312e81;
}

${SOL_CSS_4.replace('background-color: #312e81;', 'background-color: var(--kolor-ciemny);')}
form label {
  display: block;
  margin-top: 12px;
}

form input,
form textarea {
  width: 100%;
  padding: 8px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font: inherit;
}

form button {
  margin-top: 12px;
  padding: 10px 24px;
  background-color: var(--kolor-glowny);
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.3s;
}

form button:hover {
  background-color: var(--kolor-ciemny);
}
`;

export const portfolio = {
  id: 'p-portfolio',
  track: 'projekt',
  title: 'Projekt finałowy: Twoje portfolio',
  subtitle: 'Złóż wszystko w całość i zbuduj kompletną, responsywną stronę',
  icon: 'Rocket',
  color: 'indigo',
  duration: '120 min',
  final: true,
  goals: ['Planujesz układ strony', 'Używasz znaczników semantycznych', 'Łączysz Flexbox i Box Model', 'Tworzysz stronę responsywną z [[@media]]'],

  theory: [
    {
      title: 'Plan projektu',
      body: `Zanim napiszesz pierwszą linijkę kodu, zaplanuj stronę. Profesjonaliści zaczynają od **makiety** (wireframe) – prostego szkicu pokazującego, co gdzie będzie.

Twoje portfolio będzie miało następujące części:

- **Nagłówek** ([[<header>]]) – Twoje imię i menu nawigacji
- **O mnie** – zdjęcie i kilka zdań o sobie
- **Projekty** – karty z Twoimi pracami ułożone w rzędzie
- **Kontakt** – adres e-mail lub linki do profili
- **Stopka** ([[<footer>]]) – prawa autorskie

Projekt podzielono na **5 etapów**. Każdy etap zaczyna się od kodu, który napisano w poprzednim – budujesz jedną stronę od początku do końca.`,
    },
    {
      title: 'Znaczniki semantyczne',
      body: `Zamiast budować wszystko z anonimowych [[<div>]], używaj znaczników, które **opisują znaczenie** treści. Wygląd jest ten sam, ale kod jest czytelniejszy, a strona dostępniejsza i lepiej oceniana przez Google.

- [[<header>]] – nagłówek strony lub sekcji
- [[<nav>]] – główna nawigacja
- [[<main>]] – główna treść (jeden na stronę)
- [[<section>]] – tematyczna sekcja z nagłówkiem
- [[<article>]] – samodzielna treść (wpis, karta projektu)
- [[<footer>]] – stopka`,
      example: {
        lang: 'html',
        code: `<header>
  <h1>Imię Nazwisko</h1>
  <nav>...</nav>
</header>
<main>
  <section id="o-mnie">...</section>
  <section id="projekty">...</section>
</main>
<footer>...</footer>`,
      },
    },
    {
      title: 'Strona responsywna',
      body: `**Responsywna** strona dobrze wygląda na każdym ekranie – od telefonu po monitor. Ponad połowa ruchu w internecie pochodzi z telefonów!

Podstawowe zasady:

- W [[<head>]] zawsze umieszczaj [[<meta name="viewport" content="width=device-width, initial-scale=1.0">]] (w Live Studio jest dodawany automatycznie)
- Obrazki: [[img { max-width: 100%; height: auto; }]] – nigdy nie wyjdą poza ekran
- Zamiast sztywnego [[width]] używaj [[max-width]]
- **Media queries** ([[@media]]) – style, które działają tylko przy określonej szerokości ekranu

W podglądzie Live Studio przełącz widok na **telefon**, aby sprawdzić, jak strona wygląda na wąskim ekranie.`,
      example: {
        lang: 'css',
        code: `/* Style domyślne – duży ekran */
.projekty {
  display: flex;
  gap: 20px;
}

/* Gdy ekran ma najwyżej 600px szerokości */
@media (max-width: 600px) {
  .projekty {
    flex-direction: column;
  }
}`,
      },
    },
    {
      title: 'Publikacja strony',
      body: `Gdy skończysz, kliknij **Pobierz stronę** w pasku Live Studio – dostaniesz gotowy plik [[index.html]] z wbudowanymi stylami. Możesz go otworzyć w dowolnej przeglądarce.

Aby opublikować stronę w internecie za darmo:

- **Netlify Drop** (app.netlify.com/drop) – przeciągnij folder z plikiem [[index.html]], a dostaniesz publiczny adres
- **GitHub Pages** – wgraj plik do repozytorium na GitHubie i włącz Pages w ustawieniach

Checklista przed publikacją: każdy obrazek ma [[alt]], strona ma [[<title>]], linki działają, tekst jest czytelny na telefonie.`,
    },
  ],

  cheatsheet: [
    { title: 'Układ semantyczny', lang: 'html', code: `<header>\n  <h1>Imię Nazwisko</h1>\n  <nav>\n    <ul>\n      <li><a href="#o-mnie">O mnie</a></li>\n    </ul>\n  </nav>\n</header>\n<main>\n  <section id="o-mnie">\n    <h2>O mnie</h2>\n  </section>\n</main>\n<footer>\n  <p>&copy; 2026</p>\n</footer>` },
    { title: 'Karty projektów', lang: 'html', code: `<div class="projekty">\n  <article class="projekt">\n    <h3>Nazwa projektu</h3>\n    <p>Krótki opis.</p>\n  </article>\n</div>` },
    { title: 'Responsywne obrazki', lang: 'css', code: `img {\n  max-width: 100%;\n  height: auto;\n}` },
    { title: 'Media query', lang: 'css', code: `@media (max-width: 600px) {\n  .projekty {\n    flex-direction: column;\n  }\n}` },
    { title: 'Wyśrodkowana treść', lang: 'css', code: `main {\n  max-width: 960px;\n  margin: 0 auto;\n  padding: 24px;\n}` },
  ],

  exercises: [
    {
      id: 'p-portfolio-e1',
      title: 'Etap 1: Szkielet semantyczny',
      goal: 'Zbuduj główną strukturę strony.',
      instructions: [
        'Utwórz [[<header>]], a w nim [[<h1>]] z Twoim imieniem (lub pseudonimem).',
        'W nagłówku dodaj [[<nav>]] z listą **3 linków** prowadzących do sekcji: [[#o-mnie]], [[#projekty]], [[#kontakt]].',
        'Pod nagłówkiem dodaj pusty na razie [[<main>]].',
        'Na końcu dodaj [[<footer>]] z tekstem, np. [[&copy; 2026 Imię]].',
      ],
      focus: 'html',
      carryOver: true,
      starter: { html: START_HTML, css: START_CSS },
      checks: [
        { label: 'Jest [[<header>]] z nagłówkiem [[<h1>]]', test: (c) => c.text('header h1').length >= 2 },
        { label: 'Jest [[<nav>]] z co najmniej 3 linkami', test: (c) => c.$$('nav a').length >= 3 },
        { label: 'Linki menu prowadzą do sekcji ([[href="#..."]])', test: (c) => c.$$('nav a').length >= 3 && c.$$('nav a').every((a) => /^#.+/.test(a.getAttribute('href') || '')) },
        { label: 'Jest element [[<main>]]', test: (c) => !!c.$('main') },
        { label: 'Jest [[<footer>]] z tekstem', test: (c) => c.text('footer').length >= 3 },
        {
          label: 'Kolejność: header → main → footer',
          test: (c) => {
            const [h, m, f] = [c.$('header'), c.$('main'), c.$('footer')];
            return h && m && f && h.compareDocumentPosition(m) & Node.DOCUMENT_POSITION_FOLLOWING && m.compareDocumentPosition(f) & Node.DOCUMENT_POSITION_FOLLOWING;
          },
        },
      ],
      hint: 'Skorzystaj ze ściągawki „Układ semantyczny”. Menu to [[<nav>]] → [[<ul>]] → [[<li>]] → [[<a href="#o-mnie">O mnie</a>]].',
      solution: { html: SOL_HTML_1, css: START_CSS },
    },
    {
      id: 'p-portfolio-e2',
      title: 'Etap 2: Sekcje treści',
      goal: 'Wypełnij stronę treścią w sekcjach.',
      instructions: [
        'Wewnątrz [[<main>]] utwórz **trzy** sekcje [[<section>]] z atrybutami [[id]]: [[o-mnie]], [[projekty]], [[kontakt]].',
        'Każda sekcja zaczyna się nagłówkiem [[<h2>]].',
        'W sekcji „O mnie” dodaj zdjęcie [[<img>]] z opisowym [[alt]] oraz akapit o sobie.',
        'W sekcji „Kontakt” dodaj link [[mailto:]] lub link do profilu.',
        'Sprawdź w podglądzie: kliknięcie w menu przewija do sekcji!',
      ],
      focus: 'html',
      carryOver: true,
      starter: { html: SOL_HTML_1, css: START_CSS },
      checks: [
        { label: 'W [[<main>]] są co najmniej 3 sekcje [[<section>]]', test: (c) => c.$$('main section').length >= 3 },
        { label: 'Każda sekcja ma [[id]] i nagłówek [[<h2>]]', test: (c) => c.$$('main section').length >= 3 && c.$$('main section').every((s) => s.id && s.querySelector('h2')) },
        { label: 'Linki w menu prowadzą do istniejących sekcji', test: navTargetsExist },
        { label: 'Sekcja [[#o-mnie]] ma zdjęcie z opisowym [[alt]]', test: (c) => ((c.$('#o-mnie img')?.getAttribute('alt') || '').trim().length >= 5) },
        { label: 'Sekcja [[#o-mnie]] ma akapit (min. 40 znaków)', test: (c) => c.$$('#o-mnie p').some((p) => c.text(p).length >= 40) },
        { label: 'Sekcja [[#kontakt]] zawiera link', test: (c) => !!c.$('#kontakt a[href]') },
      ],
      hint: 'Sekcja wygląda tak: [[<section id="o-mnie"><h2>O mnie</h2><img src="..." alt="..."><p>...</p></section>]]. Pamiętaj, że [[id]] musi być identyczny jak w [[href]] menu (bez #).',
      solution: { html: SOL_HTML_2, css: START_CSS },
    },
    {
      id: 'p-portfolio-e3',
      title: 'Etap 3: Karty projektów',
      goal: 'Pokaż swoje projekty w estetycznym rzędzie kart.',
      instructions: [
        'W sekcji [[#projekty]] dodaj kontener [[<div class="projekty">]].',
        'W nim umieść **co najmniej 3** karty [[<article class="projekt">]] – każda z [[<h3>]] i [[<p>]].',
        'W CSS ustaw [[.projekty]] jako kontener flex z [[gap]].',
        'Ostyluj [[.projekt]]: tło, [[padding]] (min. 12px) i zaokrąglone rogi.',
      ],
      focus: 'html',
      carryOver: true,
      starter: { html: SOL_HTML_2, css: START_CSS },
      checks: [
        { label: 'W [[#projekty]] jest kontener [[.projekty]]', test: (c) => !!c.$('#projekty .projekty') },
        { label: 'Są co najmniej 3 karty [[.projekt]] z [[<h3>]] i [[<p>]]', test: (c) => c.$$('.projekty .projekt').length >= 3 && c.$$('.projekt').every((p) => p.querySelector('h3') && p.querySelector('p')) },
        { label: '[[.projekty]] używa Flexboxa (lub Grida)', test: (c) => ['flex', 'grid'].includes(c.style('.projekty', 'display')) },
        { label: 'Karty są w jednym rzędzie na dużym ekranie', test: (c) => { const els = c.$$('.projekt'); return els.length >= 3 && Math.abs(els[0].getBoundingClientRect().top - els[1].getBoundingClientRect().top) < 2; } },
        { label: 'Karty mają tło, [[padding]] ≥ 12px i [[border-radius]]', test: (c) => !c.isTransparent(c.style('.projekt', 'backgroundColor')) && c.px('.projekt', 'paddingLeft') >= 12 && c.px('.projekt', 'borderTopLeftRadius') > 0 },
      ],
      hint: 'HTML: skorzystaj ze ściągawki „Karty projektów”. CSS: [[.projekty { display: flex; gap: 20px; }]] i [[.projekt { flex: 1; background-color: #eef2ff; padding: 20px; border-radius: 12px; }]]',
      solution: { html: SOL_HTML_3, css: SOL_CSS_3 },
    },
    {
      id: 'p-portfolio-e4',
      title: 'Etap 4: Styl i responsywność',
      goal: 'Dopracuj wygląd i dostosuj stronę do telefonu.',
      instructions: [
        'Ustaw dla [[body]] czcionkę ([[font-family]]) i [[margin: 0]].',
        'Nadaj [[header]] kolor tła. Możesz ułożyć imię i menu obok siebie Flexboxem.',
        'Dodaj [[img { max-width: 100%; }]], aby zdjęcia nie wychodziły poza ekran.',
        'Dodaj media query [[@media (max-width: 600px)]], w którym karty projektów ustawiają się **jedna pod drugą**.',
        'Przełącz podgląd na **widok telefonu** i sprawdź efekt. Na końcu pobierz gotową stronę!',
      ],
      focus: 'css',
      carryOver: true,
      starter: { html: SOL_HTML_3, css: SOL_CSS_3 },
      checks: [
        { label: '[[body]] ma czcionkę i [[margin: 0]]', test: (c) => c.hasDecl(/(^|[\s,])body($|[\s,])/i, 'font-family') && c.px('body', 'marginTop') === 0 && c.px('body', 'marginLeft') === 0 },
        { label: '[[header]] ma kolor tła', test: (c) => !c.isTransparent(c.style('header', 'backgroundColor')) },
        { label: 'Obrazki mają [[max-width: 100%]]', test: (c) => c.$$('img').length > 0 && c.$$('img').every((i) => c.style(i, 'maxWidth') === '100%') },
        { label: 'W CSS jest media query [[@media]] z regułami', test: (c) => c.mediaRules().some((m) => /width/i.test(m.media.mediaText) && m.cssRules.length > 0) },
        {
          label: 'Na telefonie (375px) karty projektów są jedna pod drugą',
          test: (c) =>
            c.atWidth(375, (m) => {
              const els = m.$$('.projekt').map((e) => e.getBoundingClientRect());
              return els.length >= 3 && els.every((r, i) => i === 0 || r.top >= els[i - 1].bottom - 1);
            }),
        },
        { label: 'Na telefonie nic nie wychodzi poza ekran (brak poziomego przewijania)', test: (c) => c.atWidth(375, (m) => m.doc.documentElement.scrollWidth <= 376) },
      ],
      hint: 'Media query zapisujesz na końcu CSS: [[@media (max-width: 600px) { .projekty { flex-direction: column; } }]]. Zajrzyj też do ściągawki „Responsywne obrazki”.',
      solution: { html: SOL_HTML_3, css: SOL_CSS_4 },
    },
    {
      id: 'p-portfolio-e5',
      title: 'Etap 5: Formularz i szlif',
      goal: 'Dodaj formularz kontaktowy i dopracuj detale.',
      instructions: [
        'W sekcji [[#kontakt]] dodaj [[<form>]] z polem [[type="email"]], polem [[<textarea>]] i przyciskiem wysyłania. Każde pole połącz z etykietą [[<label>]] i oznacz jako [[required]].',
        'Na początku CSS zdefiniuj w [[:root]] co najmniej jedną zmienną (np. [[--kolor-glowny]]) i użyj jej min. 2 razy przez [[var()]].',
        'Przyciskowi formularza dodaj [[transition]] i regułę [[:hover]].',
        'Gotowe? Pobierz stronę przyciskiem **Pobierz** i opublikuj ją w internecie!',
      ],
      focus: 'html',
      carryOver: true,
      starter: { html: SOL_HTML_3, css: SOL_CSS_4 },
      checks: [
        { label: 'W [[#kontakt]] jest [[<form>]] z polem e-mail i [[<textarea>]]', test: (c) => !!c.$('#kontakt form input[type="email"]') && !!c.$('#kontakt form textarea') },
        { label: 'Pola formularza mają etykiety i [[required]]', test: (c) => { const f = c.$$('#kontakt form input, #kontakt form textarea'); return f.length >= 2 && f.every((i) => i.required && hasLabel(c, i)); } },
        { label: 'Formularz ma przycisk wysyłania', test: (c) => !!c.$('#kontakt form button:not([type="button"]), #kontakt form input[type="submit"]') },
        { label: 'Zmienna z [[:root]] jest użyta min. 2 razy', test: (c) => /:root\s*\{[^}]*--[\w-]+\s*:/.test(c.rawCss) && (c.rawCss.match(/var\(--/g) || []).length >= 2 },
        { label: 'Przycisk ma [[transition]] i [[:hover]]', test: (c) => c.rules().some((r) => /button:hover|\.[\w-]+:hover/.test(r.selectorText) && /button|btn|przycisk/.test(r.selectorText)) && parseTime(c.style('#kontakt form button, #kontakt form input[type="submit"]', 'transitionDuration')) > 0 },
        { label: 'Wszystkie obrazki mają opisowy [[alt]]', test: (c) => c.$$('img').every((i) => (i.getAttribute('alt') || '').trim().length >= 5) },
      ],
      hint: 'Formularz – zajrzyj do modułu „Formularze”. CSS: [[:root { --kolor-glowny: #4f46e5; }]], [[button { background: var(--kolor-glowny); transition: background-color 0.3s; }]], [[button:hover { ... }]]',
      solution: { html: SOL_HTML_5, css: SOL_CSS_5 },
    },
  ],
};

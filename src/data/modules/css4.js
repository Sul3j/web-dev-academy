// Ścieżka CSS, część 4: animacje i przejścia, pseudoklasy i pseudoelementy, zaawansowane techniki
import { parseTime } from './helpers';

export const animacje = {
  id: 'c-animacje',
  track: 'css',
  title: 'Animacje i przejścia',
  subtitle: 'Płynne zmiany stylów, transformacje i animacje @keyframes',
  icon: 'Sparkles',
  color: 'fuchsia',
  duration: '45 min',
  goals: ['Tworzysz płynne przejścia [[transition]]', 'Przesuwasz, skalujesz i obracasz: [[transform]]', 'Definiujesz animacje [[@keyframes]]', 'Szanujesz [[prefers-reduced-motion]]'],

  theory: [
    {
      title: 'Przejścia: transition',
      body: `Zwykle zmiana stylu (np. po najechaniu myszką) następuje **natychmiast**. [[transition]] sprawia, że przeglądarka **płynnie** przechodzi między starą a nową wartością.

[[transition: właściwość czas funkcja opóźnienie;]]

- **właściwość** – co animować: [[background-color]], [[transform]] lub [[all]]
- **czas** – [[0.3s]] lub [[300ms]]. Dla interfejsu najlepiej 150–400 ms – dłużej wydaje się ociężałe
- **funkcja czasu** – [[ease]] (domyślna), [[linear]], [[ease-in]], [[ease-out]], [[ease-in-out]]
- **opóźnienie** – ile poczekać przed startem

Ważne: [[transition]] umieszczasz w regule **bazowej** elementu (nie w [[:hover]]) – wtedy animacja działa w obie strony.`,
      example: { lang: 'css', code: `.przycisk {\n  background-color: #4f46e5;\n  transition: background-color 0.3s ease;\n}\n\n.przycisk:hover {\n  background-color: #7c3aed;\n}` },
    },
    {
      title: 'Transformacje: transform',
      body: `[[transform]] zmienia wygląd elementu **bez wpływu na układ** strony – sąsiedzi się nie przesuwają:

- [[translate(10px, -5px)]] / [[translateY(-5px)]] – przesunięcie
- [[scale(1.1)]] – powiększenie o 10%
- [[rotate(45deg)]] – obrót
- [[skew(10deg)]] – pochylenie
- kilka naraz: [[transform: translateY(-4px) scale(1.02);]]

[[transform-origin]] ustala punkt, wokół którego zachodzi transformacja (domyślnie środek).

Animowanie [[transform]] i [[opacity]] jest **najwydajniejsze** – przeglądarka robi to na karcie graficznej. Animowanie [[width]], [[top]] czy [[margin]] potrafi „zacinać się” na słabszych urządzeniach.`,
      example: { lang: 'css', code: `.karta {\n  transition: transform 0.2s, box-shadow 0.2s;\n}\n\n.karta:hover {\n  transform: translateY(-6px);\n  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);\n}` },
    },
    {
      title: 'Animacje: @keyframes',
      body: `Przejście potrzebuje „wyzwalacza” (np. [[:hover]]) i ma tylko początek i koniec. **Animacja** działa sama, może mieć wiele etapów i się powtarzać.

Najpierw definiujesz **klatki kluczowe** regułą [[@keyframes nazwa]] – stany w procentach czasu trwania ([[from]] = 0%, [[to]] = 100%). Potem przypisujesz animację elementowi:

- [[animation-name]] – nazwa z [[@keyframes]]
- [[animation-duration]] – czas trwania jednego cyklu
- [[animation-iteration-count]] – liczba powtórzeń lub [[infinite]]
- [[animation-direction: alternate]] – co drugi cykl w odwrotną stronę
- [[animation-timing-function]], [[animation-delay]]
- [[animation-fill-mode: forwards]] – element zostaje w stanie końcowym

Skrót: [[animation: nazwa 1s ease-in-out infinite;]]`,
      example: {
        lang: 'css',
        code: `@keyframes puls {
  0%   { transform: scale(1); }
  50%  { transform: scale(1.2); }
  100% { transform: scale(1); }
}

.serce {
  animation: puls 1s ease-in-out infinite;
}`,
      },
    },
    {
      title: 'Animacja wejścia',
      body: `Popularny efekt: element płynnie pojawia się przy ładowaniu strony – zanika przezroczystość i lekko wjeżdża z dołu. [[animation-fill-mode: both]] sprawia, że element jest niewidoczny także przed startem (np. przy opóźnieniu).`,
      example: { lang: 'css', code: `@keyframes wjazd {\n  from { opacity: 0; transform: translateY(20px); }\n  to   { opacity: 1; transform: translateY(0); }\n}\n\n.karta {\n  animation: wjazd 0.6s ease-out both;\n}` },
    },
    {
      title: 'Dostępność: ogranicz ruch',
      body: `Dla części osób (choroba lokomocyjna, zaburzenia przedsionkowe, migreny) intensywne animacje powodują **dyskomfort fizyczny**. Systemy operacyjne mają opcję „ogranicz ruch”, którą odczytasz media query:

[[@media (prefers-reduced-motion: reduce) { ... }]]

Wewnątrz wyłącz lub mocno uprość animacje. To prosty gest, który robi dużą różnicę.`,
      example: { lang: 'css', code: `@media (prefers-reduced-motion: reduce) {\n  * {\n    animation: none !important;\n    transition: none !important;\n  }\n}` },
    },
  ],

  cheatsheet: [
    { title: 'Przejście', lang: 'css', code: `transition: background-color 0.3s ease;\ntransition: all 0.2s;` },
    { title: 'Transformacje', lang: 'css', code: `transform: translateY(-5px);\ntransform: scale(1.1);\ntransform: rotate(45deg);` },
    { title: 'Animacja', lang: 'css', code: `@keyframes nazwa {\n  from { opacity: 0; }\n  to   { opacity: 1; }\n}\n\n.el { animation: nazwa 1s ease infinite; }` },
    { title: 'Ograniczenie ruchu', lang: 'css', code: `@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; }\n}` },
  ],

  exercises: [
    {
      id: 'c-animacje-e1',
      title: 'Płynny przycisk',
      goal: 'Dodaj płynną zmianę koloru po najechaniu.',
      instructions: [
        'Dodaj regułę [[.przycisk:hover]], która zmienia [[background-color]].',
        'W regule bazowej [[.przycisk]] dodaj [[transition]] dla koloru tła (czas 0.2–1s).',
        'Najedź na przycisk w podglądzie!',
      ],
      focus: 'css',
      starter: { html: `<button class="przycisk">Zapisz się</button>\n`, css: `.przycisk {\n  background-color: #4f46e5;\n  color: white;\n  border: none;\n  padding: 12px 24px;\n  border-radius: 8px;\n  font-size: 18px;\n  cursor: pointer;\n}\n` },
      checks: [
        { label: 'Jest reguła [[.przycisk:hover]] zmieniająca tło', test: (c) => c.rulesMatching(/\.przycisk:hover/).some((r) => r.style.backgroundColor) },
        { label: 'Przycisk ma [[transition]] 0.2–1s', test: (c) => { const t = parseTime(c.style('.przycisk', 'transitionDuration')); return t >= 0.2 && t <= 1; } },
        { label: 'Przejście obejmuje kolor tła', test: (c) => /background|all/.test(c.style('.przycisk', 'transitionProperty')) },
      ],
      hint: '[[transition: background-color 0.3s ease;]] w [[.przycisk]] oraz [[.przycisk:hover { background-color: #7c3aed; }]]',
      solution: { html: `<button class="przycisk">Zapisz się</button>\n`, css: `.przycisk {\n  background-color: #4f46e5;\n  color: white;\n  border: none;\n  padding: 12px 24px;\n  border-radius: 8px;\n  font-size: 18px;\n  cursor: pointer;\n  transition: background-color 0.3s ease;\n}\n\n.przycisk:hover {\n  background-color: #7c3aed;\n}\n` },
    },
    {
      id: 'c-animacje-e2',
      title: 'Unosząca się karta',
      goal: 'Użyj transform w efekcie najechania.',
      instructions: [
        'Po najechaniu karta ma się unieść: [[.karta:hover]] z [[transform: translateY(-8px)]] (lub [[scale]]).',
        'Dodaj płynne przejście [[transition]] dla [[transform]].',
      ],
      focus: 'css',
      starter: { html: `<div class="karta">\n  <h2>Kurs Grid</h2>\n  <p>Najedź na mnie!</p>\n</div>\n`, css: `body { padding: 30px; font-family: sans-serif; background: #f1f5f9; }\n\n.karta {\n  width: 240px;\n  padding: 20px;\n  background: white;\n  border-radius: 12px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);\n}\n` },
      checks: [
        { label: 'Jest reguła [[:hover]] z [[transform]]', test: (c) => c.rulesMatching(/\.karta:hover/).some((r) => r.style.transform && r.style.transform !== 'none') },
        { label: 'Karta ma [[transition]] obejmujące [[transform]]', test: (c) => /transform|all/.test(c.style('.karta', 'transitionProperty')) && parseTime(c.style('.karta', 'transitionDuration')) > 0 },
      ],
      hint: '[[.karta { transition: transform 0.2s; }]] oraz [[.karta:hover { transform: translateY(-8px); }]]',
      solution: { html: `<div class="karta">\n  <h2>Kurs Grid</h2>\n  <p>Najedź na mnie!</p>\n</div>\n`, css: `body { padding: 30px; font-family: sans-serif; background: #f1f5f9; }\n\n.karta {\n  width: 240px;\n  padding: 20px;\n  background: white;\n  border-radius: 12px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);\n  transition: transform 0.2s, box-shadow 0.2s;\n}\n\n.karta:hover {\n  transform: translateY(-8px);\n  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);\n}\n` },
    },
    {
      id: 'c-animacje-e3',
      title: 'Bijące serce',
      goal: 'Stwórz zapętloną animację @keyframes.',
      instructions: [
        'Zdefiniuj animację [[@keyframes puls]], która powiększa element ([[transform: scale(1.2)]]) w połowie cyklu.',
        'Przypisz ją do [[.serce]]: czas ok. 1s, powtarzanie w nieskończoność ([[infinite]]).',
      ],
      focus: 'css',
      starter: { html: `<div class="serce">❤️</div>\n`, css: `.serce {\n  font-size: 80px;\n  width: 100px;\n  text-align: center;\n  margin: 40px;\n}\n\n/* @keyframes puls */\n` },
      checks: [
        { label: 'Zdefiniowano [[@keyframes]]', test: (c) => c.keyframes().length > 0 },
        { label: 'Serce używa zdefiniowanej animacji', test: (c) => c.keyframes().includes(c.style('.serce', 'animationName')) },
        { label: 'Animacja powtarza się w nieskończoność', test: (c) => c.style('.serce', 'animationIterationCount') === 'infinite' },
        { label: 'Czas trwania 0.3–3s', test: (c) => { const t = parseTime(c.style('.serce', 'animationDuration')); return t >= 0.3 && t <= 3; } },
      ],
      hint: 'Wstaw przykład z teorii „Animacje: @keyframes” – zawiera dokładnie to, czego potrzebujesz.',
      solution: { html: `<div class="serce">❤️</div>\n`, css: `.serce {\n  font-size: 80px;\n  width: 100px;\n  text-align: center;\n  margin: 40px;\n  animation: puls 1s ease-in-out infinite;\n}\n\n@keyframes puls {\n  0%   { transform: scale(1); }\n  50%  { transform: scale(1.2); }\n  100% { transform: scale(1); }\n}\n` },
    },
    {
      id: 'c-animacje-e4',
      title: 'Wjazd z szacunkiem',
      goal: 'Animacja wejścia z obsługą ograniczenia ruchu.',
      instructions: [
        'Zdefiniuj [[@keyframes wjazd]] z [[opacity]] od 0 do 1 (i np. przesunięciem w pionie).',
        'Przypisz ją do [[.powiadomienie]] (czas ok. 0.5–1s).',
        'Dodaj [[@media (prefers-reduced-motion: reduce)]], w którym wyłączasz animację ([[animation: none]]).',
      ],
      focus: 'css',
      starter: { html: `<div class="powiadomienie">✅ Zapisano zmiany!</div>\n`, css: `.powiadomienie {\n  background: #dcfce7;\n  color: #166534;\n  padding: 16px;\n  border-radius: 8px;\n  font-family: sans-serif;\n}\n` },
      checks: [
        { label: 'Jest [[@keyframes]] i element jej używa', test: (c) => c.keyframes().includes(c.style('.powiadomienie', 'animationName')) },
        { label: 'Animacja zmienia [[opacity]]', test: (c) => /@keyframes[^{]*\{[\s\S]*opacity\s*:\s*0/.test(c.rawCss) },
        { label: 'Jest media query [[prefers-reduced-motion]]', test: (c) => c.mediaRules().some((m) => /prefers-reduced-motion/.test(m.media.mediaText) && /animation/.test(m.cssText)) },
      ],
      hint: 'Wstaw przykład „Animacja wejścia” z teorii, zamień [[.karta]] na [[.powiadomienie]], a potem dodaj media query z ściągawki.',
      solution: {
        html: `<div class="powiadomienie">✅ Zapisano zmiany!</div>\n`,
        css: `.powiadomienie {\n  background: #dcfce7;\n  color: #166534;\n  padding: 16px;\n  border-radius: 8px;\n  font-family: sans-serif;\n  animation: wjazd 0.6s ease-out both;\n}\n\n@keyframes wjazd {\n  from { opacity: 0; transform: translateY(20px); }\n  to   { opacity: 1; transform: translateY(0); }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .powiadomienie {\n    animation: none;\n  }\n}\n`,
      },
    },
  ],
};

export const pseudo = {
  id: 'c-pseudo',
  track: 'css',
  title: 'Pseudoklasy i pseudoelementy',
  subtitle: 'Stany elementów, selektory strukturalne oraz ::before, ::after i inne',
  icon: 'MousePointerClick',
  color: 'rose',
  duration: '45 min',
  goals: ['Stylujesz stany: [[:hover]], [[:focus]], [[:active]]', 'Używasz [[:nth-child()]] i [[:not()]]', 'Stylujesz pola formularzy według stanu', 'Dodajesz treść przez [[::before]] i [[::after]]'],

  theory: [
    {
      title: 'Czym są pseudoklasy?',
      body: `**Pseudoklasa** (zapisywana z jednym dwukropkiem [[:]]) wybiera element w określonym **stanie** lub **położeniu** – czymś, czego nie da się opisać zwykłą klasą w HTML. Na przykład [[a:hover]] to link, nad którym jest właśnie kursor.

Pseudoklasa liczy się do specyficzności tak jak klasa.`,
    },
    {
      title: 'Stany interakcji',
      body: `- [[:hover]] – kursor jest nad elementem
- [[:active]] – element jest właśnie klikany (wciśnięty)
- [[:focus]] – element ma **fokus** (np. kliknięte pole tekstowe lub link wybrany klawiszem Tab)
- [[:focus-visible]] – fokus z **klawiatury** – idealne do wyraźnej obwódki tylko dla osób nawigujących klawiaturą
- [[:visited]] – odwiedzony link

**Nigdy nie usuwaj obwódki fokusu** ([[outline: none]]) bez zastąpienia jej czymś widocznym – osoby korzystające z klawiatury nie będą wiedziały, gdzie są.

Na telefonach nie ma „najeżdżania”, więc ważne informacje nie mogą być dostępne tylko po [[:hover]].`,
      example: { lang: 'css', code: `a:hover { color: #7c3aed; }\nbutton:active { transform: scale(0.97); }\na:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 2px;\n}` },
    },
    {
      title: 'Pseudoklasy strukturalne',
      body: `Wybierają elementy według **pozycji wśród rodzeństwa**:

- [[:first-child]], [[:last-child]] – pierwsze / ostatnie dziecko rodzica
- [[:nth-child(2)]] – drugie dziecko
- [[:nth-child(odd)]] / [[:nth-child(even)]] – nieparzyste / parzyste (paski w tabeli!)
- [[:nth-child(3n)]] – co trzecie
- [[:first-of-type]], [[:nth-of-type()]] – liczone tylko wśród elementów tego samego typu
- [[:not(.klasa)]] – wszystko **oprócz**…
- [[:empty]] – element bez zawartości

Klasyczny trik: [[li:not(:last-child)]] – ramka pod każdym elementem listy oprócz ostatniego.`,
      example: { lang: 'css', code: `tbody tr:nth-child(even) { background-color: #f1f5f9; }\nli:not(:last-child) { border-bottom: 1px solid #e2e8f0; }` },
    },
    {
      title: 'Pseudoklasy formularzy',
      body: `- [[:checked]] – zaznaczony checkbox lub radio
- [[:disabled]] / [[:enabled]] – pole wyłączone / aktywne
- [[:required]] / [[:optional]] – pole wymagane / opcjonalne
- [[:valid]] / [[:invalid]] – dane poprawne / niepoprawne według walidacji HTML5
- [[:placeholder-shown]] – pole jest puste (widać placeholder)

Dzięki nim możesz pokazywać kolorami, czy dane są poprawne – bez JavaScriptu.`,
      example: { lang: 'css', code: `input:focus { border-color: #4f46e5; }\ninput:invalid { border-color: #ef4444; }\ninput:valid { border-color: #22c55e; }` },
    },
    {
      title: 'Pseudoelementy ::before i ::after',
      body: `**Pseudoelement** (zapisywany z dwoma dwukropkami [[::]]) to „wirtualny” fragment elementu, którego nie ma w HTML.

[[::before]] i [[::after]] tworzą dodatkowe pudełko **na początku** lub **na końcu** treści elementu. Wymagają właściwości [[content]] – nawet pustej: [[content: ""]]. Zastosowania:

- ikonki i ozdobniki: [[content: "→ "]]
- etykiety: [[content: "NOWOŚĆ"]]
- dekoracyjne kształty (z [[content: ""]], wymiarami i tłem)
- cudzysłowy przy cytatach

Treść z [[content]] jest dekoracją – nie umieszczaj tam ważnych informacji, bo nie wszystkie czytniki ekranu ją odczytają i nie da się jej zaznaczyć.`,
      example: { lang: 'css', code: `.nowe::after {\n  content: "NOWOŚĆ";\n  margin-left: 8px;\n  padding: 2px 6px;\n  background: #ef4444;\n  color: white;\n  font-size: 0.7em;\n  border-radius: 4px;\n}\n\nblockquote::before {\n  content: "„";\n  font-size: 3em;\n}` },
    },
    {
      title: 'Inne pseudoelementy',
      body: `- [[::first-letter]] – pierwsza litera (inicjał jak w książkach)
- [[::first-line]] – pierwsza linia tekstu
- [[::placeholder]] – tekst podpowiedzi w polu formularza
- [[::selection]] – tekst zaznaczony myszką
- [[::marker]] – punktor lub numer elementu listy`,
      example: { lang: 'css', code: `p::first-letter {\n  font-size: 3em;\n  float: left;\n  line-height: 1;\n  margin-right: 6px;\n}\n\n::selection { background: #fde68a; }\nli::marker { color: #6366f1; }` },
    },
  ],

  cheatsheet: [
    { title: 'Stany', lang: 'css', code: `a:hover { }\nbutton:active { }\ninput:focus { }\na:focus-visible { outline: 3px solid orange; }` },
    { title: 'Strukturalne', lang: 'css', code: `li:first-child { }\nli:last-child { }\ntr:nth-child(even) { }\nli:not(:last-child) { }` },
    { title: 'Formularze', lang: 'css', code: `input:invalid { border-color: red; }\ninput:valid { border-color: green; }\ninput:checked + label { font-weight: bold; }` },
    { title: '::before / ::after', lang: 'css', code: `.el::before {\n  content: "★ ";\n}` },
    { title: 'Inicjał', lang: 'css', code: `p::first-letter {\n  font-size: 3em;\n  float: left;\n}` },
  ],

  exercises: [
    {
      id: 'c-pseudo-e1',
      title: 'Tabela w paski',
      goal: 'Użyj :nth-child do kolorowania co drugiego wiersza.',
      instructions: [
        'Nadaj **parzystym** wierszom w [[tbody]] kolor tła: [[tbody tr:nth-child(even)]].',
        'Nadaj wierszom [[tbody tr:hover]] inny, wyraźny kolor tła.',
      ],
      focus: 'css',
      starter: {
        html: `<table>\n  <thead><tr><th>Uczeń</th><th>Punkty</th></tr></thead>\n  <tbody>\n    <tr><td>Ola</td><td>95</td></tr>\n    <tr><td>Kuba</td><td>88</td></tr>\n    <tr><td>Maja</td><td>91</td></tr>\n    <tr><td>Tomek</td><td>79</td></tr>\n  </tbody>\n</table>\n`,
        css: `table { border-collapse: collapse; font-family: sans-serif; }\nth, td { padding: 8px 16px; text-align: left; }\nth { border-bottom: 2px solid #334155; }\n`,
      },
      checks: [
        { label: 'Parzyste wiersze mają tło', test: (c) => !c.isTransparent(c.style(c.$$('tbody tr')[1], 'backgroundColor')) },
        { label: 'Nieparzyste wiersze mają inne tło', test: (c) => c.style(c.$$('tbody tr')[0], 'backgroundColor') !== c.style(c.$$('tbody tr')[1], 'backgroundColor') },
        { label: 'Użyto [[:nth-child]]', test: (c) => c.rules().some((r) => /:nth-(child|of-type)/.test(r.selectorText)) },
        { label: 'Jest reguła [[tr:hover]] z tłem', test: (c) => c.rulesMatching(/tr:hover/).some((r) => r.style.backgroundColor || r.style.background) },
      ],
      hint: '[[tbody tr:nth-child(even) { background-color: #f1f5f9; }]] i [[tbody tr:hover { background-color: #fef3c7; }]]',
      solution: {
        html: `<table>\n  <thead><tr><th>Uczeń</th><th>Punkty</th></tr></thead>\n  <tbody>\n    <tr><td>Ola</td><td>95</td></tr>\n    <tr><td>Kuba</td><td>88</td></tr>\n    <tr><td>Maja</td><td>91</td></tr>\n    <tr><td>Tomek</td><td>79</td></tr>\n  </tbody>\n</table>\n`,
        css: `table { border-collapse: collapse; font-family: sans-serif; }\nth, td { padding: 8px 16px; text-align: left; }\nth { border-bottom: 2px solid #334155; }\n\ntbody tr:nth-child(even) {\n  background-color: #f1f5f9;\n}\n\ntbody tr:hover {\n  background-color: #fef3c7;\n}\n`,
      },
    },
    {
      id: 'c-pseudo-e2',
      title: 'Stany linków i fokus',
      goal: 'Zadbaj o czytelne stany interakcji.',
      instructions: [
        'Dodaj [[nav a:hover]] zmieniające kolor linku.',
        'Dodaj [[nav a:focus-visible]] (lub [[:focus]]) z wyraźną obwódką [[outline]] – sprawdź ją, naciskając Tab w podglądzie.',
        'Ostatniemu linkowi usuń prawy margines: [[nav a:last-child]] (lub użyj [[:not(:last-child)]]).',
      ],
      focus: 'css',
      starter: {
        html: `<nav>\n  <a href="#">Start</a>\n  <a href="#">Oferta</a>\n  <a href="#">Kontakt</a>\n</nav>\n`,
        css: `nav { font-family: sans-serif; padding: 16px; }\n\nnav a {\n  color: #1e293b;\n  text-decoration: none;\n  margin-right: 24px;\n}\n`,
      },
      checks: [
        { label: 'Jest [[a:hover]] zmieniające kolor', test: (c) => c.rulesMatching(/a:hover/).some((r) => r.style.color) },
        { label: 'Jest [[a:focus]] / [[:focus-visible]] z obwódką', test: (c) => c.rulesMatching(/a:focus/).some((r) => r.style.outline || r.style.outlineStyle || r.style.boxShadow) },
        { label: 'Ostatni link nie ma prawego marginesu', test: (c) => c.px(c.$$('nav a').at(-1), 'marginRight') === 0 && c.px('nav a', 'marginRight') > 0 },
      ],
      hint: '[[nav a:hover { color: #7c3aed; }]], [[nav a:focus-visible { outline: 3px solid #f59e0b; }]], [[nav a:last-child { margin-right: 0; }]]',
      solution: {
        html: `<nav>\n  <a href="#">Start</a>\n  <a href="#">Oferta</a>\n  <a href="#">Kontakt</a>\n</nav>\n`,
        css: `nav { font-family: sans-serif; padding: 16px; }\n\nnav a {\n  color: #1e293b;\n  text-decoration: none;\n  margin-right: 24px;\n}\n\nnav a:hover {\n  color: #7c3aed;\n}\n\nnav a:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 4px;\n}\n\nnav a:last-child {\n  margin-right: 0;\n}\n`,
      },
    },
    {
      id: 'c-pseudo-e3',
      title: 'Etykiety i inicjały',
      goal: 'Dodaj treść za pomocą pseudoelementów.',
      instructions: [
        'Dodaj [[.nowe::after]] z [[content: "NOWOŚĆ"]] i kolorowym tłem – etykieta pojawi się przy produktach z klasą [[nowe]].',
        'Ostyluj pierwszą literę akapitu [[.opis::first-letter]] – powiększ ją (min. 2× większa).',
      ],
      focus: 'css',
      starter: {
        html: `<ul>\n  <li class="nowe">Klawiatura mechaniczna</li>\n  <li>Mysz bezprzewodowa</li>\n  <li class="nowe">Podkładka RGB</li>\n</ul>\n<p class="opis">Dawno, dawno temu w odległej pracowni komputerowej...</p>\n`,
        css: `body { font-family: sans-serif; }\n`,
      },
      checks: [
        { label: '[[.nowe::after]] ma treść', test: (c) => /NOWO/i.test(c.pseudo('.nowe', '::after', 'content')) },
        { label: 'Etykieta ma kolorowe tło', test: (c) => !c.isTransparent(c.pseudo('.nowe', '::after', 'backgroundColor')) },
        { label: 'Produkty bez klasy nie mają etykiety', test: (c) => { const v = c.pseudo(c.$$('li')[1], '::after', 'content'); return v === 'none' || v === 'normal'; } },
        { label: 'Jest reguła [[::first-letter]] powiększająca literę', test: (c) => c.rulesMatching(/::?first-letter/).some((r) => /em|rem|px|%/.test(r.style.fontSize)) },
      ],
      hint: 'Zajrzyj do przykładów w teorii: [[.nowe::after { content: "NOWOŚĆ"; background: #ef4444; color: white; }]] i [[.opis::first-letter { font-size: 3em; }]]',
      solution: {
        html: `<ul>\n  <li class="nowe">Klawiatura mechaniczna</li>\n  <li>Mysz bezprzewodowa</li>\n  <li class="nowe">Podkładka RGB</li>\n</ul>\n<p class="opis">Dawno, dawno temu w odległej pracowni komputerowej...</p>\n`,
        css: `body { font-family: sans-serif; }\n\n.nowe::after {\n  content: "NOWOŚĆ";\n  margin-left: 8px;\n  padding: 2px 6px;\n  background: #ef4444;\n  color: white;\n  font-size: 0.7em;\n  border-radius: 4px;\n}\n\n.opis::first-letter {\n  font-size: 3em;\n  font-weight: bold;\n  color: #7c3aed;\n}\n`,
      },
    },
    {
      id: 'c-pseudo-e4',
      title: 'Formularz z podpowiedziami kolorów',
      goal: 'Pokaż poprawność danych kolorem ramki.',
      instructions: [
        'Pola mają walidację HTML5. Nadaj polom [[input:invalid]] czerwoną ramkę, a [[input:valid]] – zieloną.',
        'Dodaj [[input:focus]] z wyraźnym wyróżnieniem (np. [[outline]] lub [[box-shadow]]).',
        'Wpisz w podglądzie niepoprawny e-mail i zobacz efekt.',
      ],
      focus: 'css',
      starter: {
        html: `<form>\n  <label for="email">E-mail</label>\n  <input type="email" id="email" name="email" required>\n\n  <label for="kod">Kod pocztowy</label>\n  <input type="text" id="kod" name="kod" pattern="[0-9]{2}-[0-9]{3}" placeholder="00-000" required>\n</form>\n`,
        css: `body { font-family: sans-serif; }\nlabel { display: block; margin-top: 12px; }\ninput { padding: 8px; border: 2px solid #94a3b8; border-radius: 6px; }\n`,
      },
      checks: [
        { label: 'Jest reguła [[:invalid]] z ramką', test: (c) => c.rulesMatching(/:invalid/).some((r) => r.style.borderColor || r.style.border) },
        { label: 'Jest reguła [[:valid]] z ramką', test: (c) => c.rulesMatching(/:valid/).some((r) => (r.style.borderColor || r.style.border) && !/:invalid/.test(r.selectorText)) },
        { label: 'Puste pole wymagane ma ramkę z reguły [[:invalid]]', test: (c) => c.style('#email', 'borderTopColor') !== 'rgb(148, 163, 184)' },
        { label: 'Jest reguła [[:focus]]', test: (c) => c.rulesMatching(/input:focus/).some((r) => r.style.outline || r.style.outlineStyle || r.style.boxShadow || r.style.borderColor) },
      ],
      hint: '[[input:invalid { border-color: #ef4444; }]], [[input:valid { border-color: #22c55e; }]], [[input:focus { outline: 3px solid #c7d2fe; }]]',
      solution: {
        html: `<form>\n  <label for="email">E-mail</label>\n  <input type="email" id="email" name="email" required>\n\n  <label for="kod">Kod pocztowy</label>\n  <input type="text" id="kod" name="kod" pattern="[0-9]{2}-[0-9]{3}" placeholder="00-000" required>\n</form>\n`,
        css: `body { font-family: sans-serif; }\nlabel { display: block; margin-top: 12px; }\ninput { padding: 8px; border: 2px solid #94a3b8; border-radius: 6px; }\n\ninput:invalid {\n  border-color: #ef4444;\n}\n\ninput:valid {\n  border-color: #22c55e;\n}\n\ninput:focus {\n  outline: 3px solid #c7d2fe;\n}\n`,
      },
    },
  ],
};

export const zaawansowane = {
  id: 'c-zaawansowane',
  track: 'css',
  title: 'Zaawansowane techniki',
  subtitle: 'Zmienne CSS, calc(), clamp(), filtry, object-fit, aspect-ratio i motywy',
  icon: 'Wand2',
  color: 'indigo',
  duration: '50 min',
  goals: ['Używasz zmiennych CSS', 'Liczysz z [[calc()]] i [[clamp()]]', 'Kadrujesz obrazy [[object-fit]]', 'Budujesz motyw jasny/ciemny'],

  theory: [
    {
      title: 'Zmienne CSS (custom properties)',
      body: `Zmienne pozwalają zapisać wartość **raz** i używać jej wielokrotnie. Zmiana w jednym miejscu zmienia całą stronę – idealne do kolorów marki, odstępów, czcionek.

- definicja: nazwa zaczyna się od dwóch myślników: [[--kolor-glowny: #4f46e5;]]
- zwykle definiujemy je w [[:root]] (czyli w elemencie [[html]]) – są wtedy dostępne wszędzie
- użycie: [[var(--kolor-glowny)]]
- wartość zapasowa: [[var(--akcent, orange)]] – gdy zmienna nie istnieje

Zmienne **dziedziczą się** i można je nadpisać w dowolnym elemencie lub media query – na tym opiera się większość motywów kolorystycznych.`,
      example: { lang: 'css', code: `:root {\n  --kolor-glowny: #4f46e5;\n  --odstep: 16px;\n  --zaokraglenie: 12px;\n}\n\n.przycisk {\n  background: var(--kolor-glowny);\n  padding: var(--odstep);\n  border-radius: var(--zaokraglenie);\n}` },
    },
    {
      title: 'Obliczenia: calc(), min(), max(), clamp()',
      body: `- [[calc()]] – działania matematyczne, także na **różnych jednostkach**: [[width: calc(100% - 250px)]] (szerokość rodzica minus panel boczny). Wokół [[+]] i [[-]] muszą być spacje!
- [[min(a, b)]] – mniejsza z wartości: [[width: min(90%, 800px)]] – 90%, ale nie więcej niż 800px
- [[max(a, b)]] – większa z wartości
- [[clamp(min, idealna, max)]] – wartość „idealna” ograniczona z dołu i z góry. Hit: **płynna typografia** [[font-size: clamp(1.5rem, 5vw, 3rem)]] – nagłówek rośnie z szerokością ekranu, ale nigdy nie jest mniejszy niż 1.5rem ani większy niż 3rem. Zero media queries!`,
      example: { lang: 'css', code: `h1 {\n  font-size: clamp(1.5rem, 5vw, 3rem);\n}\n\n.tresc {\n  width: calc(100% - 250px);\n}\n\n.kontener {\n  width: min(90%, 1100px);\n  margin-inline: auto;\n}` },
    },
    {
      title: 'Obrazy: object-fit i aspect-ratio',
      body: `- [[aspect-ratio: 16 / 9]] – element zachowuje proporcje (szerokość:wysokość) – idealne dla miniatur, kart, osadzonych filmów
- [[object-fit]] mówi, jak obraz [[<img>]] ma wypełnić swoje pudełko o innych proporcjach:
  - [[cover]] – wypełnia całe pudełko, nadmiar jest przycinany (jak [[background-size: cover]])
  - [[contain]] – mieści się w całości
  - [[fill]] (domyślnie) – rozciąga i **zniekształca**
- [[object-position]] – który fragment obrazu ma być widoczny

Razem pozwalają zrobić równą galerię z zdjęć o dowolnych proporcjach.`,
      example: { lang: 'css', code: `.galeria img {\n  width: 100%;\n  aspect-ratio: 1 / 1;\n  object-fit: cover;\n}` },
    },
    {
      title: 'Filtry i efekty',
      body: `- [[filter]] – efekty graficzne jak w programie do zdjęć: [[grayscale(100%)]] (czarno-białe), [[blur(4px)]] (rozmycie), [[brightness(1.2)]], [[contrast()]], [[sepia()]], [[saturate()]], [[drop-shadow()]] (cień zgodny z kształtem PNG)
- [[backdrop-filter: blur(10px)]] – rozmywa to, co jest **pod** elementem – efekt „matowego szkła” (glassmorphism)
- [[mix-blend-mode]] – mieszanie kolorów jak warstwy w programie graficznym

Filtry świetnie łączą się z przejściami: zdjęcie czarno-białe, które po najechaniu nabiera kolorów.`,
      example: { lang: 'css', code: `img {\n  filter: grayscale(100%);\n  transition: filter 0.3s;\n}\nimg:hover {\n  filter: none;\n}\n\n.szklo {\n  background: rgba(255, 255, 255, 0.3);\n  backdrop-filter: blur(10px);\n}` },
    },
    {
      title: 'Nowoczesne selektory: :is(), :where(), :has()',
      body: `- [[:is(h1, h2, h3) a]] – skrót zamiast [[h1 a, h2 a, h3 a]]
- [[:where()]] – działa jak [[:is()]], ale ma **zerową specyficzność** – łatwo go nadpisać
- [[:has()]] – „selektor rodzica”: [[.karta:has(img)]] wybiera karty, które **zawierają** obrazek. Długo wyczekiwana funkcja, dostępna we wszystkich nowoczesnych przeglądarkach`,
      example: { lang: 'css', code: `.karta:has(img) {\n  padding-top: 0;\n}\n\nform:has(input:invalid) button {\n  opacity: 0.5;\n}` },
    },
    {
      title: 'Organizacja kodu i dobre praktyki',
      body: `Gdy arkusz rośnie do setek linii, porządek staje się kluczowy:

- **Reset / normalizacja** na początku: [[box-sizing: border-box]], zerowanie marginesu [[body]], [[img { max-width: 100%; display: block; }]]
- **Zmienne** w [[:root]] – kolory, odstępy, czcionki w jednym miejscu
- **Kolejność**: reset → zmienne → style ogólne (body, nagłówki, linki) → układ → komponenty → media queries
- **Nazewnictwo klas** – np. metodologia **BEM**: [[.karta]], [[.karta__tytul]] (element), [[.karta--wyrozniona]] (wariant). Nazwy opisują **rolę**, nie wygląd ([[.ostrzezenie]], a nie [[.czerwony-tekst]])
- **Nie powtarzaj się** – wspólne style wydziel do jednej klasy`,
    },
  ],

  cheatsheet: [
    { title: 'Zmienne', lang: 'css', code: `:root {\n  --kolor: #4f46e5;\n}\n\n.el { color: var(--kolor); }` },
    { title: 'Płynna typografia', lang: 'css', code: `h1 { font-size: clamp(1.5rem, 5vw, 3rem); }` },
    { title: 'calc i min', lang: 'css', code: `width: calc(100% - 2rem);\nwidth: min(90%, 1100px);` },
    { title: 'Równe miniatury', lang: 'css', code: `img {\n  width: 100%;\n  aspect-ratio: 4 / 3;\n  object-fit: cover;\n}` },
    { title: 'Filtry', lang: 'css', code: `filter: grayscale(100%);\nfilter: blur(4px);\nbackdrop-filter: blur(10px);` },
    { title: 'Nowoczesny reset', lang: 'css', code: `*, *::before, *::after { box-sizing: border-box; }\nbody { margin: 0; }\nimg { max-width: 100%; display: block; }` },
  ],

  exercises: [
    {
      id: 'c-zaawansowane-e1',
      title: 'Zmienne CSS',
      goal: 'Zdefiniuj paletę kolorów w zmiennych.',
      instructions: [
        'W [[:root]] zdefiniuj zmienne [[--kolor-glowny]] i [[--odstep]].',
        'Użyj [[var(--kolor-glowny)]] jako koloru [[h1]] **i** tła [[.przycisk]].',
        'Użyj [[var(--odstep)]] jako [[padding]] przycisku.',
        'Zmień wartość zmiennej – oba elementy zmienią się naraz!',
      ],
      focus: 'css',
      starter: { html: `<h1>Moja marka</h1>\n<button class="przycisk">Kup teraz</button>\n`, css: `:root {\n  /* zmienne */\n}\n\n.przycisk {\n  color: white;\n  border: none;\n  border-radius: 8px;\n}\n` },
      checks: [
        { label: 'Zdefiniowano [[--kolor-glowny]] i [[--odstep]]', test: (c) => { const s = c.win.getComputedStyle(c.doc.documentElement); return s.getPropertyValue('--kolor-glowny').trim() !== '' && s.getPropertyValue('--odstep').trim() !== ''; } },
        { label: '[[h1]] używa [[var(--kolor-glowny)]]', test: (c) => c.rawDecl(/h1/, 'color').some((v) => /var\(--kolor-glowny/.test(v)) },
        { label: 'Tło przycisku używa [[var(--kolor-glowny)]]', test: (c) => [...c.rawDecl(/\.przycisk/, 'background-color'), ...c.rawDecl(/\.przycisk/, 'background')].some((v) => /var\(--kolor-glowny/.test(v)) },
        { label: 'Padding przycisku używa [[var(--odstep)]]', test: (c) => c.rawDecl(/\.przycisk/, 'padding').some((v) => /var\(--odstep/.test(v)) && c.px('.przycisk', 'paddingTop') > 0 },
        { label: 'Kolor nagłówka = kolor tła przycisku', test: (c) => c.style('h1', 'color') === c.style('.przycisk', 'backgroundColor') },
      ],
      hint: '[[:root { --kolor-glowny: #db2777; --odstep: 12px 24px; }]], [[h1 { color: var(--kolor-glowny); }]], [[.przycisk { background-color: var(--kolor-glowny); padding: var(--odstep); }]]',
      solution: { html: `<h1>Moja marka</h1>\n<button class="przycisk">Kup teraz</button>\n`, css: `:root {\n  --kolor-glowny: #db2777;\n  --odstep: 12px 24px;\n}\n\nh1 {\n  color: var(--kolor-glowny);\n}\n\n.przycisk {\n  background-color: var(--kolor-glowny);\n  padding: var(--odstep);\n  color: white;\n  border: none;\n  border-radius: 8px;\n}\n` },
    },
    {
      id: 'c-zaawansowane-e2',
      title: 'Płynna typografia i calc()',
      goal: 'Nagłówek rośnie razem z ekranem.',
      instructions: [
        'Nadaj [[h1]] rozmiar [[clamp(1.5rem, 5vw, 3rem)]].',
        'Nadaj [[.tresc]] szerokość [[calc(100% - 200px)]] – miejsce na panel boczny o szerokości 200px.',
        'Przełączaj widok komputer/telefon i obserwuj nagłówek.',
      ],
      focus: 'css',
      starter: {
        html: `<h1>Płynna typografia</h1>\n<div class="uklad">\n  <aside class="panel">Panel</aside>\n  <main class="tresc">Treść</main>\n</div>\n`,
        css: `body { font-family: sans-serif; margin: 0; }\n\n.uklad { display: flex; }\n.panel { width: 200px; background: #fde68a; }\n.tresc { background: #bbf7d0; }\n`,
      },
      checks: [
        { label: '[[h1]] używa [[clamp()]]', test: (c) => c.rawDecl(/h1/, 'font-size').some((v) => /clamp\(/.test(v)) },
        { label: 'Na telefonie nagłówek jest mniejszy niż na komputerze', test: (c) => c.atWidth(375, (m) => m.px('h1', 'fontSize')) < c.px('h1', 'fontSize') },
        { label: '[[.tresc]] używa [[calc()]]', test: (c) => c.rawDecl(/\.tresc/, 'width').some((v) => /calc\(/.test(v)) },
        { label: 'Treść ma szerokość okna minus 200px', test: (c) => Math.abs(c.$('.tresc').offsetWidth - (c.doc.body.clientWidth - 200)) < 2 },
      ],
      hint: '[[h1 { font-size: clamp(1.5rem, 5vw, 3rem); }]] i [[.tresc { width: calc(100% - 200px); }]] – pamiętaj o spacjach wokół minusa!',
      solution: {
        html: `<h1>Płynna typografia</h1>\n<div class="uklad">\n  <aside class="panel">Panel</aside>\n  <main class="tresc">Treść</main>\n</div>\n`,
        css: `body { font-family: sans-serif; margin: 0; }\n\nh1 {\n  font-size: clamp(1.5rem, 5vw, 3rem);\n}\n\n.uklad { display: flex; }\n.panel { width: 200px; background: #fde68a; }\n.tresc { background: #bbf7d0; width: calc(100% - 200px); }\n`,
      },
    },
    {
      id: 'c-zaawansowane-e3',
      title: 'Galeria z efektem',
      goal: 'Równe miniatury i filtr po najechaniu.',
      instructions: [
        'Zdjęcia mają różne proporcje. Nadaj [[.galeria img]]: [[aspect-ratio: 1 / 1]] i [[object-fit: cover]].',
        'Domyślnie zdjęcia mają być czarno-białe: [[filter: grayscale(100%)]].',
        'Po najechaniu ([[:hover]]) przywróć kolory ([[filter: none]]) z płynnym przejściem.',
      ],
      focus: 'css',
      starter: {
        html: `<div class="galeria">\n  <img src="https://picsum.photos/seed/a1/400/250" alt="Pejzaż górski">\n  <img src="https://picsum.photos/seed/a2/250/400" alt="Wysoka latarnia morska">\n  <img src="https://picsum.photos/seed/a3/400/400" alt="Kwiaty na łące">\n</div>\n`,
        css: `.galeria {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 8px;\n}\n\n.galeria img {\n  width: 100%;\n}\n`,
      },
      checks: [
        { label: 'Miniatury są kwadratowe ([[aspect-ratio]])', test: (c) => c.$$('.galeria img').every((i) => Math.abs(i.offsetWidth - i.offsetHeight) < 2) },
        { label: '[[object-fit: cover]]', test: (c) => c.style('.galeria img', 'objectFit') === 'cover' },
        { label: 'Zdjęcia są czarno-białe', test: (c) => /grayscale/.test(c.style('.galeria img', 'filter')) },
        { label: 'Po najechaniu filtr znika, z przejściem', test: (c) => c.rulesMatching(/img:hover/).some((r) => r.style.filter) && parseTime(c.style('.galeria img', 'transitionDuration')) > 0 },
      ],
      hint: '[[aspect-ratio: 1 / 1; object-fit: cover; filter: grayscale(100%); transition: filter 0.3s;]] i [[.galeria img:hover { filter: none; }]]',
      solution: {
        html: `<div class="galeria">\n  <img src="https://picsum.photos/seed/a1/400/250" alt="Pejzaż górski">\n  <img src="https://picsum.photos/seed/a2/250/400" alt="Wysoka latarnia morska">\n  <img src="https://picsum.photos/seed/a3/400/400" alt="Kwiaty na łące">\n</div>\n`,
        css: `.galeria {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 8px;\n}\n\n.galeria img {\n  width: 100%;\n  aspect-ratio: 1 / 1;\n  object-fit: cover;\n  filter: grayscale(100%);\n  transition: filter 0.3s;\n}\n\n.galeria img:hover {\n  filter: none;\n}\n`,
      },
    },
    {
      id: 'c-zaawansowane-e4',
      title: 'Motyw ciemny na zmiennych',
      goal: 'Przełączaj motyw, zmieniając tylko zmienne.',
      instructions: [
        'W [[:root]] zdefiniuj [[--tlo]] (jasne) i [[--tekst]] (ciemny). Użyj ich w [[body]].',
        'Dodaj regułę [[.ciemny]], która **nadpisuje** obie zmienne ciemnymi/jasnymi wartościami.',
        'W HTML dodaj elementowi [[<main>]] klasę [[ciemny]] – motyw zmieni się tylko w tej części strony.',
      ],
      focus: 'css',
      starter: {
        html: `<section class="jasny-blok">\n  <h2>Sekcja jasna</h2>\n  <p>Ta sekcja używa domyślnego motywu.</p>\n</section>\n<main>\n  <h2>Sekcja ciemna</h2>\n  <p>Ta sekcja ma mieć ciemny motyw.</p>\n</main>\n`,
        css: `section, main {\n  padding: 16px;\n  font-family: sans-serif;\n  /* użyj zmiennych --tlo i --tekst */\n}\n`,
      },
      checks: [
        { label: 'Zmienne [[--tlo]] i [[--tekst]] są w [[:root]]', test: (c) => { const s = c.win.getComputedStyle(c.doc.documentElement); return s.getPropertyValue('--tlo').trim() && s.getPropertyValue('--tekst').trim(); } },
        { label: 'Sekcje używają [[var(--tlo)]] i [[var(--tekst)]]', test: (c) => /var\(--tlo/.test(c.rawCss) && /var\(--tekst/.test(c.rawCss) },
        { label: '[[<main>]] ma klasę [[ciemny]]', test: (c) => c.$('main')?.classList.contains('ciemny') },
        { label: 'Sekcja jasna ma jasne tło, ciemna – ciemne', test: (c) => c.luminance(c.style('.jasny-blok', 'backgroundColor')) > 0.6 && c.luminance(c.style('main', 'backgroundColor')) < 0.35 },
        { label: 'W sekcji ciemnej tekst jest jasny', test: (c) => c.luminance(c.style('main', 'color')) > 0.6 },
      ],
      hint: '[[:root { --tlo: #ffffff; --tekst: #1f2937; }]], [[.ciemny { --tlo: #0f172a; --tekst: #e2e8f0; }]], [[section, main { background-color: var(--tlo); color: var(--tekst); }]]',
      solution: {
        html: `<section class="jasny-blok">\n  <h2>Sekcja jasna</h2>\n  <p>Ta sekcja używa domyślnego motywu.</p>\n</section>\n<main class="ciemny">\n  <h2>Sekcja ciemna</h2>\n  <p>Ta sekcja ma mieć ciemny motyw.</p>\n</main>\n`,
        css: `:root {\n  --tlo: #ffffff;\n  --tekst: #1f2937;\n}\n\n.ciemny {\n  --tlo: #0f172a;\n  --tekst: #e2e8f0;\n}\n\nsection, main {\n  padding: 16px;\n  font-family: sans-serif;\n  background-color: var(--tlo);\n  color: var(--tekst);\n}\n`,
      },
    },
  ],
};

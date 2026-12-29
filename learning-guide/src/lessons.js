// Only the English texts here are shown. The Icelandic ones are in text/chapter-N.is.md.
// Chapter 8. Only things that really happened in this project.
import reflections from "./reflections.js";

const story = (id, title, problem, solution, lesson, code) => ({
  id, title,
  blocks: [
    { text: [problem, solution] },
    ...(code ? [{ code }] : []),
    { text: [lesson] },
  ],
});

export default [
  story("l-sass", ["Bootstrap and the newest Sass", "Bootstrap og nýjasta Sass"],
    ["Problem: the newest Sass is version 2, but Bootstrap 5.3.9 uses the functions `red()`, `green()` and `blue()`, which Sass 2 removed.", "Vandamál: Nýjasta Sass er útgáfa 2, en Bootstrap 5.3.9 notar föllin `red()`, `green()` og `blue()` sem Sass 2 fjarlægði."],
    ["Solution: we use Sass 1.78.0, the same version Bootstrap itself is developed with.", "Lausn: Við notum Sass 1.78.0, sömu útgáfu og Bootstrap er sjálft þróað með."],
    ["Lesson: the newest version is not always the right one. The packages must fit together.", "Lærdómur: Nýjasta útgáfan er ekki alltaf sú rétta. Pakkarnir þurfa að passa saman."],
    [["emir-bootstrap/package.json", '"devDependencies"', "}"]]),
  story("l-breakpoints", ["The breakpoints were different", "Breakpoints voru ólík"],
    ["Problem: `lg` starts at 992 pixels in Bootstrap and 1024 in Tailwind. The pages would have looked different in between.", "Vandamál: `lg` byrjar við 992 pixla í Bootstrap en 1024 í Tailwind. Síðurnar hefðu litið ólíkt út þar á milli."],
    ["Solution: Bootstrap got the same numbers as Tailwind, in one Sass list.", "Lausn: Bootstrap fékk sömu tölur og Tailwind, í einum Sass-lista."],
    ["Lesson: decide the shared rules before you compare. Otherwise you are measuring default settings.", "Lærdómur: Ákveddu sameiginlegar reglur áður en þú berð saman. Annars ertu bara að mæla sjálfgefnar stillingar."],
    [["emir-bootstrap/scss/_tokens.scss", "$grid-breakpoints: (", ");"]]),
  story("l-focus", ["Two focus rings in Bootstrap", "Tveir focus-hringir í Bootstrap"],
    ["Problem: Bootstrap drew its own focus ring as well as ours, and gave focused buttons the hover colours.", "Vandamál: Bootstrap teiknaði sinn eigin focus-hring til viðbótar við okkar og gaf hnöppum í focus hover-litina."],
    ["Solution: we listed those components by name and turned off the extra ring.", "Lausn: Við nefndum þessar einingar með nafni og slökktum á aukahringnum."],
    ["Lesson: this was not visible in ordinary screenshots. It was found by comparing each state: hover, focus, error and open.", "Lærdómur: Þetta sást ekki á venjulegum skjámyndum. Það fannst með því að bera saman hverja stöðu: hover, focus, villu og opið."],
    [["emir-bootstrap/scss/_custom.scss", "// One visible keyboard focus style", /^}/]]),
  story("l-font", ["The questions had the wrong font", "Spurningarnar voru með rangt letur"],
    ["Problem: in Bootstrap the question button sits inside a heading, so it inherited the heading font.", "Vandamál: Í Bootstrap er spurningahnappurinn inni í fyrirsögn, svo hann erfði fyrirsagnaletrið."],
    ["Solution: the button got the body font back.", "Lausn: Hnappurinn fékk meginmálsletrið aftur."],
    ["Lesson: many CSS properties are inherited from the element around. Look upwards when a style comes as a surprise.", "Lærdómur: Mörg CSS-eigindi erfast frá elementinu utan um. Leitaðu upp á við þegar stíll kemur á óvart."],
    [["emir-bootstrap/scss/_custom.scss", ".accordion-button {", "line-height"]]),
  story("l-status", ["A role in the wrong place", "Hlutverk á röngum stað"],
    ["Problem: the text under the close-up changes, so it had `role=\"status\"` directly on `<figcaption>`. That element may not have that role.", "Vandamál: Textinn undir nærmyndinni breytist, svo `role=\"status\"` var sett beint á `<figcaption>`. Það element má ekki hafa það hlutverk."],
    ["Solution: the role moved to a `<span>` inside `<figcaption>`.", "Lausn: Hlutverkið fór á `<span>` inni í `<figcaption>`."],
    ["Lesson: the page looked and worked the same before and after. Only the automatic accessibility test showed the mistake.", "Lærdómur: Síðan leit eins út og virkaði eins fyrir og eftir. Aðeins sjálfvirka aðgengisprófið sýndi villuna."],
    [["emir-tailwind/index.html", "<figcaption"]]),
  story("l-jump", ["This guide jumped while loading", "Námsvefurinn hoppaði við hleðslu"],
    ["Problem: on a phone the chapter list was drawn open, and JavaScript closed it a moment later. All the text jumped upwards.", "Vandamál: Í síma birtist kaflalistinn opinn og JavaScript lokaði honum augnabliki síðar. Allur textinn hoppaði upp."],
    ["Solution: a small script right after the list closes it before the page is drawn.", "Lausn: Lítil skrifta beint á eftir listanum lokar honum áður en síðan er teiknuð."],
    ["Lesson: the page looked right in every screenshot, because they were taken after loading. Lighthouse found it, because it also watches the loading.", "Lærdómur: Síðan leit rétt út á öllum skjámyndum, því þær voru teknar eftir hleðslu. Lighthouse fann þetta, því það fylgist líka með hleðslunni."]),
  {
    id: "l-decisions", title: ["Decisions", "Ákvarðanir"],
    blocks: [{ list: 1, items: [
      ["The background, ink and fonts come from the poster. The other colours come from the painting.", "Bakgrunnur, dökki liturinn og letrið koma af veggspjaldinu. Hinir litirnir koma úr málverkinu."],
      ["The fonts are stored in the project, so the page does not depend on another website.", "Letrið er geymt í verkefninu, svo síðan er ekki háð öðrum vef."],
      ["Bootstrap's menu opens without animation, so both versions behave the same.", "Valmyndin í Bootstrap opnast án hreyfingar, svo báðar útgáfur hegði sér eins."],
      ["Code examples in this guide are copied from the source files by a script, so they cannot be wrong without a test failing.", "Skrifta sækir kóðadæmin hér úr frumskránum, svo þau geta ekki verið röng án þess að próf láti vita."],
    ] }],
  },
  {
    id: "l-improvements", title: ["What could be better", "Hvað mætti bæta"],
    blocks: [{ list: 1, items: [
      ["Load only Bootstrap's Collapse instead of the whole JavaScript file.", "Hlaða aðeins Collapse úr Bootstrap í stað allrar JavaScript-skrárinnar."],
      ["Remove Bootstrap utilities the pages do not use.", "Fjarlægja utility-klasa úr Bootstrap sem síðurnar nota ekki."],
      ["The close-up loads a picture that is 3000 pixels wide on all devices. Phones could get a smaller one.", "Nærmyndin hleður 3000 pixla breiðri mynd í öllum tækjum. Símar gætu fengið minni mynd."],
      ["The header and footer are repeated on both pages. A template tool could keep them in one place.", "Haus og fótur eru endurteknir á báðum síðum. Sniðmátatól gæti geymt þá á einum stað."],
      ["Test with real people and a screen reader.", "Prófa með raunverulegu fólki og skjálesara."],
    ] }],
  },
  {
    id: "l-reflections", title: ["My reflections", "Mínar hugleiðingar"],
    blocks: [
      { text: [["This part is written by the student.", "Þennan hluta skrifar nemandinn."]] },
      ...reflections.map((r) => ({ question: r })),
    ],
  },
];

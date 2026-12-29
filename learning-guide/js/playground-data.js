// The experiments in chapter 6. tools/check-guide.js tests every line here
// against the real CSS from Tailwind and Bootstrap.
// A choice is [Tailwind class, Bootstrap class or null, CSS, class added in this project].
const boxes = '<div data-target style="display:flex"><span class="item">1</span><span class="item">2</span><span class="item">3</span></div>';

const spacing = (letter, property) => [
  [`${letter}-0`, `${letter}-0`, { [property]: "0rem" }],
  [`${letter}-1`, `${letter}-1`, { [property]: "0.25rem" }],
  [`${letter}-2`, `${letter}-2`, { [property]: "0.5rem" }],
  [`${letter}-4`, `${letter}-3`, { [property]: "1rem" }],
  [`${letter}-6`, `${letter}-4`, { [property]: "1.5rem" }],
  [`${letter}-8`, null, { [property]: "2rem" }, `${letter}-32`],
  [`${letter}-12`, `${letter}-5`, { [property]: "3rem" }],
];
const spacingNote = [
  "The numbers differ: step 4 is 16 pixels in Tailwind but 24 in Bootstrap. Bootstrap has no 2rem step. In this project we added it as step 32.",
  "Tölurnar eru ólíkar: þrep 4 er 16 pixlar í Tailwind en 24 í Bootstrap. Bootstrap á ekkert 2rem-þrep. Í þessu verkefni bættum við því við sem þrepi 32.",
];

const experiments = {
  margin: {
    stage: '<div style="display:flex;background:#fff"><span class="item" data-target>Emir</span></div>',
    controls: [{ label: ["Margin", "Margin"], start: 3, choices: spacing("m", "margin") }],
    note: spacingNote,
  },
  padding: {
    stage: '<div style="display:flex"><span class="item" data-target style="padding:0"><span class="content">Emir</span></span></div>',
    controls: [{ label: ["Padding", "Padding"], start: 3, choices: spacing("p", "padding") }],
    note: spacingNote,
  },
  gap: {
    stage: boxes,
    base: ["flex", "d-flex", { display: "flex" }],
    controls: [{ label: ["Gap", "Gap"], start: 2, choices: spacing("gap", "gap") }],
    note: spacingNote,
  },
  flexbox: {
    stage: boxes.replace("display:flex", "display:flex;gap:.25rem").replace("3</span>", '3</span><span class="item">4</span><span class="item">5</span><span class="item" style="min-width:13rem">6</span><span class="item" style="min-width:13rem">7</span>'),
    base: ["flex", "d-flex", { display: "flex" }],
    controls: [
      { label: ["Direction", "Stefna"], start: 0, choices: [
        ["flex-row", "flex-row", { "flex-direction": "row" }],
        ["flex-row-reverse", "flex-row-reverse", { "flex-direction": "row-reverse" }],
        ["flex-col", "flex-column", { "flex-direction": "column" }],
      ] },
      { label: ["Wrap onto more lines", "Skipta í fleiri línur"], start: 0, choices: [
        ["flex-nowrap", "flex-nowrap", { "flex-wrap": "nowrap" }],
        ["flex-wrap", "flex-wrap", { "flex-wrap": "wrap" }],
      ] },
    ],
  },
  grid: {
    stage: '<div data-target style="display:grid;gap:.5rem"><span class="item">1</span><span class="item">2</span><span class="item">3</span><span class="item">4</span><span class="item">5</span><span class="item">6</span></div>',
    base: ["grid", null, { display: "grid" }],
    similar: (choice) => `row row-cols-${choice}`,
    controls: [
      { label: ["Columns", "Dálkar"], start: 2, choices: [1, 2, 3, 4].map((n) => [`grid-cols-${n}`, null, { "grid-template-columns": `repeat(${n}, minmax(0, 1fr))` }]) },
    ],
    note: [
      "No direct equivalent. Bootstrap's row looks similar but is made with Flexbox. Bootstrap also has a real CSS Grid, but it is turned off unless you enable it in Sass.",
      "Klasinn row í Bootstrap getur litið svipað út en hann notar Flexbox. Það er önnur leið að sömu útkomu. Bootstrap á líka klasa fyrir CSS Grid, en þeir eru óvirkir nema kveikt sé á þeim í Sass.",
    ],
  },
  alignment: {
    stage: boxes.replace("display:flex", "display:flex;height:9rem;gap:.5rem"),
    base: ["flex", "d-flex", { display: "flex" }],
    controls: [
      { label: ["Along the row", "Eftir röðinni"], start: 1, choices: [
        ["justify-start", "justify-content-start", { "justify-content": "flex-start" }],
        ["justify-center", "justify-content-center", { "justify-content": "center" }],
        ["justify-end", "justify-content-end", { "justify-content": "flex-end" }],
        ["justify-between", "justify-content-between", { "justify-content": "space-between" }],
      ] },
      { label: ["Across the row", "Þvert á röðina"], start: 1, choices: [
        ["items-start", "align-items-start", { "align-items": "flex-start" }],
        ["items-center", "align-items-center", { "align-items": "center" }],
        ["items-end", "align-items-end", { "align-items": "flex-end" }],
        ["items-stretch", "align-items-stretch", { "align-items": "stretch" }],
      ] },
    ],
  },
  size: {
    stage: '<div style="height:9rem;background:#fff"><div class="item" data-target>Emir</div></div>',
    controls: [
      { label: ["Width", "Breidd"], start: 1, choices: [
        ["w-1/4", "w-25", { width: "25%" }],
        ["w-1/2", "w-50", { width: "50%" }],
        ["w-3/4", "w-75", { width: "75%" }],
        ["w-full", "w-100", { width: "100%" }],
        ["w-32", null, { width: "8rem" }],
      ] },
      { label: ["Height", "Hæð"], start: 0, choices: [
        ["h-auto", "h-auto", { height: "auto" }],
        ["h-1/2", "h-50", { height: "50%" }],
        ["h-full", "h-100", { height: "100%" }],
        ["h-20", null, { height: "5rem" }],
      ] },
    ],
    note: ["Bootstrap only has percentages. Fixed sizes need custom CSS or the utility API.", "Tilbúnu stærðarklasarnir í Bootstrap eru í prósentum. Fastar stærðir þurfa eigið CSS eða viðbót í Sass."],
  },
  radius: {
    stage: '<div class="item" data-target style="width:12rem;height:6rem"></div>',
    controls: [{ label: ["Corners", "Horn"], start: 3, choices: [
      ["rounded-none", "rounded-0", { "border-radius": "0" }],
      ["rounded-sm", "rounded-1", { "border-radius": "0.25rem" }],
      ["rounded-md", "rounded-2", { "border-radius": "0.375rem" }],
      ["rounded-lg", "rounded-3", { "border-radius": "0.5rem" }],
      ["rounded-2xl", "rounded-4", { "border-radius": "1rem" }],
      ["rounded-4xl", "rounded-5", { "border-radius": "2rem" }],
      ["rounded-full", "rounded-pill", { "border-radius": "50rem" }],
    ] }],
    note: ["These are the frameworks' own sizes. The exhibition has square corners, so its pages use none of them.", "Þetta eru stærðir rammanna sjálfra. Sýningin er með hvöss horn, svo síðurnar nota engan þessara klasa."],
  },
  typography: {
    stage: '<p data-target style="margin:0;padding:1rem;background:#fff;line-height:1.5">Ungur maður gleymir sér í bók.</p>',
    controls: [
      { label: ["Size", "Stærð"], start: 2, choices: [
        ["text-base", "fs-6", { "font-size": "1rem" }],
        ["text-xl", "fs-5", { "font-size": "1.25rem" }],
        ["text-2xl", "fs-4", { "font-size": "1.5rem" }],
        ["text-[2rem]", "fs-2", { "font-size": "2rem" }],
        ["text-4xl", null, { "font-size": "2.25rem" }],
      ] },
      { label: ["Weight", "Þykkt"], start: 1, choices: [
        ["font-light", "fw-light", { "font-weight": "300" }],
        ["font-normal", "fw-normal", { "font-weight": "400" }],
        ["font-semibold", "fw-semibold", { "font-weight": "600" }],
        ["font-bold", "fw-bold", { "font-weight": "700" }],
      ] },
      { label: ["Style", "Stíll"], start: 0, choices: [
        ["not-italic", "fst-normal", { "font-style": "normal" }],
        ["italic", "fst-italic", { "font-style": "italic" }],
      ] },
    ],
    note: ["Bootstrap makes its larger sizes a little smaller on screens under 1200 pixels. Tailwind's named sizes also set the line height.", "Bootstrap minnkar stærri leturstærðir aðeins á skjám undir 1200 pixlum. Nafngreindar stærðir Tailwind stilla líka línuhæðina."],
  },
  colours: {
    project: true, // These classes come from the exhibition's own colours.
    stage: '<p data-target style="margin:0;padding:1.5rem;font-size:1.25rem">The Young Emir Studying</p>',
    controls: [
      { label: ["Background", "Bakgrunnur"], start: 1, choices: [
        ["bg-ink", "bg-ink", { "background-color": "#1e1a16" }],
        ["bg-tile", "bg-tile", { "background-color": "#0d4c63" }],
        ["bg-brick", "bg-brick", { "background-color": "#9f3420" }],
        ["bg-sash", "bg-sash", { "background-color": "#2f6b52" }],
        ["bg-robe", "bg-robe", { "background-color": "#b5dd7f" }],
        ["bg-plaster", "bg-plaster", { "background-color": "#e4d6b5" }],
        ["bg-sand", "bg-sand", { "background-color": "#efe6d4" }],
      ] },
      { label: ["Text", "Texti"], start: 0, choices: [
        ["text-sand", "text-sand", { color: "#efe6d4" }],
        ["text-ink", "text-ink", { color: "#1e1a16" }],
        ["text-brick", "text-brick", { color: "#9f3420" }],
        ["text-candle", "text-candle", { color: "#e8cf7a" }],
      ] },
    ],
    note: ["These class names exist only in this project. Tailwind makes them from @theme, and in Bootstrap we made them with the utility API.", "Þessi klasanöfn eru viðbót verkefnisins og eru ekki til í römmunum sjálfum. Tailwind býr þau til úr @theme. Í Bootstrap urðu þau til með Utilities API."],
  },
};

const breakpoints = {
  Tailwind: { sm: 640, md: 768, lg: 1024, xl: 1280, "2xl": 1536 },
  Bootstrap: { sm: 576, md: 768, lg: 992, xl: 1200, xxl: 1400 },
};

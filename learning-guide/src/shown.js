// What each concept in chapters 1-4 is about: the box at the top of the
// concept, what it shows, and the words that are marked in the code.
//   about: one plain sentence
//   show:  images: [file, alt, caption], or flow: steps, or tree, or swatches
//   mark:  words marked yellow in the code example
const button = ["show-button.jpg", "Beige button with a frame around it"];
const card = ["show-card.jpg", "Three cards with a frame around the first one"];
const buttons = ["show-buttons.jpg", "A red button and a text button with frames around them"];
const phone = ["show-phone.jpg", "On a phone the text and the painting are below each other", ["Phone, 375 pixels: one column", "Sími, 375 pixlar: einn dálkur"]];
const wide = ["show-wide.jpg", "On a wide screen the text and the painting are side by side", ["Wide screen, 1280 pixels: two columns", "Breiður skjár, 1280 pixlar: tveir dálkar"]];

export default {
  // ---------- Chapter 1 ----------
  "css-framework": {
    about: ["What a CSS framework does for you. Look at the framed button: we did not write its colour and shape for this one place. Two class names bring them.", "Hvað CSS framework gerir fyrir þig. Horfðu á hnappinn í rammanum: litur hans og lögun voru ekki skrifuð sérstaklega fyrir þennan stað. Tvö klasanöfn sjá um það."],
    show: { images: [[...button, ["The button that both code examples below create", "Hnappurinn sem bæði kóðadæmin hér fyrir neðan búa til"]]] },
    mark: ["btn", "btn-secondary"],
  },
  "html-css-relationship": {
    about: ["How a class name in the HTML turns into a look on the screen.", "Hvernig klasanafn í HTML verður að útliti á skjánum."],
    show: { flow: [["HTML: `class=\"btn-primary\"`", "HTML: `class=\"btn-primary\"`"], ["CSS: the rule `.btn-primary`", "CSS: reglan `.btn-primary`"], ["Screen: a red button", "Skjárinn: rauður hnappur"]] },
    mark: ["css/styles.css", ".btn-primary"],
  },
  "utility-first": {
    about: ["The method of building one card from many small classes. Each marked class changes one thing you can see on the framed card.", "Aðferðin að byggja eitt spjald úr mörgum litlum klösum. Hver merktur klasi breytir einu atriði sem þú sérð á spjaldinu í rammanum."],
    show: { images: [[...card, ["A dark frame, beige background and space inside, all from small classes", "Dökkur rammi, drapplitaður bakgrunnur og bil að innan, allt úr litlum klösum"]]] },
    mark: ["border-2", "border-ink", "bg-plaster", "p-6", "lg:p-8"],
  },
  "component-based": {
    about: ["The opposite method: one class, `card`, creates most of the same card.", "Hin aðferðin: einn klasi, `card`, býr til mest af sama spjaldinu."],
    show: { images: [[...card, ["The same card as before, now made with Bootstrap's `card`", "Sama spjald og áðan, nú gert með `card` úr Bootstrap"]]] },
    mark: ["card"],
  },
  // ---------- Chapter 2 ----------
  "project-structure": {
    about: ["How the project's folders are arranged, and how a page finds a picture in another folder.", "Hvernig möppum verkefnisins er raðað og hvernig síða finnur mynd í annarri möppu."],
    show: { tree: ["young-emir-exhibition/\n├── index.html            Project overview\n├── assets/               Images, icons and fonts\n├── emir-tailwind/        The Tailwind version\n├── emir-bootstrap/       The Bootstrap version\n├── learning-guide/       This guide\n└── tools/                Tests", "young-emir-exhibition/\n├── index.html            Forsíða verkefnisins\n├── assets/               Myndir, tákn og letur\n├── emir-tailwind/        Tailwind-útgáfan\n├── emir-bootstrap/       Bootstrap-útgáfan\n├── learning-guide/       Þessi námsvefur\n└── tools/                Próf"] },
    mark: ["../assets/images/young-emir-studying-1600.jpg"],
  },
  nodejs: {
    about: ["The program on your computer that runs the tools. Visitors never meet it.", "Forritið á tölvunni þinni sem keyrir tólin. Gestir vefsins verða aldrei varir við það."],
    show: { flow: [["You type a command", "Þú skrifar skipun"], ["Node.js runs the tool", "Node.js keyrir tólið"], ["The tool writes a file", "Tólið skrifar skrá"]] },
    mark: ["node-version"],
  },
  npm: {
    about: ["How code made by others gets into your project, and where it is stored.", "Hvernig kóði frá öðrum kemst inn í verkefnið þitt og hvar hann er geymdur."],
    show: { flow: [["`package.json`: the list of what is needed", "`package.json`: listinn yfir það sem þarf"], ["npm downloads it", "npm sækir það"], ["`node_modules`: the packages", "`node_modules`: pakkarnir"]] },
    mark: ["node_modules/"],
  },
  "package-json": {
    about: ["The project's information sheet. Here we look at the part with the commands.", "Upplýsingablað verkefnisins. Hér skoðum við hlutann með skipununum."],
    show: { flow: [["You type `npm run build`", "Þú skrifar `npm run build`"], ["npm looks up `build` in `package.json`", "npm flettir upp `build` í `package.json`"], ["The long command behind the name runs", "Langa skipunin á bak við nafnið keyrir"]] },
    mark: ["build"],
  },
  dependencies: {
    about: ["The difference between what the website needs and what only you need while building it.", "Munurinn á því sem vefurinn þarf og því sem bara þú þarft á meðan þú byggir hann."],
    show: { flow: [["`dependencies`: Bootstrap reaches the visitor", "`dependencies`: Bootstrap berst til gestsins"], ["`devDependencies`: Sass and Tailwind stay on your computer", "`devDependencies`: Sass og Tailwind verða eftir á tölvunni þinni"]], arrows: false },
    mark: ["dependencies", "devDependencies"],
  },
  "install-commands": {
    about: ["The commands you type to get the packages. The marked part locks the exact version.", "Skipanirnar sem þú skrifar til að sækja pakkana. Merkti hlutinn festir nákvæma útgáfu."],
    show: { flow: [["`npm install`: add a new package", "`npm install`: bæta við nýjum pakka"], ["`npm ci`: get a finished project ready", "`npm ci`: gera tilbúið verkefni keyrsluhæft"]], arrows: false },
    mark: ["--save-exact"],
  },
  "build-process": {
    about: ["The step between what you write and what the browser reads.", "Skrefið á milli þess sem þú skrifar og þess sem vafrinn les."],
    show: { flow: [["You write `src/input.css`", "Þú skrifar `src/input.css`"], ["`npm run build`", "`npm run build`"], ["The browser gets `css/styles.css`", "Vafrinn fær `css/styles.css`"]] },
    mark: ["npm run build"],
  },
  "source-generated": {
    about: ["Which files you may change, and which ones a tool overwrites.", "Hvaða skrám þú mátt breyta og hvaða skrár tól skrifar yfir."],
    show: { flow: [["Change these: `src/input.css` and `scss/`", "Breyttu þessum: `src/input.css` og `scss/`"], ["Do not change this: `css/styles.css`", "Ekki breyta þessari: `css/styles.css`"]], arrows: false },
    mark: ["css/styles.css"],
  },
  "dev-server": {
    about: ["How you look at the website on your own computer before it is published.", "Hvernig þú skoðar vefinn á þinni eigin tölvu áður en hann er birtur."],
    show: { flow: [["The browser asks for `localhost:8000`", "Vafrinn biður um `localhost:8000`"], ["The server on your computer finds the file", "Vefþjónninn á tölvunni þinni finnur skrána"], ["The page appears", "Síðan birtist"]] },
    mark: ["8000"],
  },
  // ---------- Chapter 3 ----------
  "tw-installation": {
    about: ["How Tailwind is connected to the project and told where to look for class names.", "Hvernig Tailwind er tengt við verkefnið og fær að vita hvar það á að leita að klasanöfnum."],
    show: { flow: [["`@import`: bring in Tailwind", "`@import`: ná í Tailwind"], ["`@source`: search these files", "`@source`: leita í þessum skrám"], ["CSS for the classes it finds", "CSS fyrir klasana sem finnast"]] },
    mark: ["@import", "@source"],
  },
  "tw-theme": {
    about: ["Where the exhibition's colours are defined. These nine colours are the only ones the page can use.", "Hvar litir sýningarinnar eru skilgreindir. Þessir níu litir eru þeir einu sem síðan getur notað."],
    show: { swatches: true },
    mark: ["--color-plaster"],
  },
  "utility-class": {
    about: ["What a single class name means and how to read it. The marked classes shape the framed section.", "Hvað eitt klasanafn þýðir og hvernig þú lest það. Merktu klasarnir móta hlutann í rammanum."],
    show: { images: [["show-section.jpg", "The blue section with a frame around it", ["`bg-tile` gives the blue colour and `py-16` the space above and below", "`bg-tile` gefur bláa litinn og `py-16` bilið fyrir ofan og neðan"]]] },
    mark: ["overflow-hidden", "bg-tile", "py-16", "text-sand"],
  },
  "tw-layout": {
    about: ["How three cards end up side by side with equal space between them.", "Hvernig þrjú spjöld raðast hlið við hlið með jöfnu bili á milli."],
    show: { images: [["show-cards.jpg", "Three cards, each with its own frame", ["Three columns made with `grid`. The space between the cards is `gap-6`", "Þrír dálkar gerðir með `grid`. Bilið á milli spjaldanna er `gap-6`"]]] },
    mark: ["grid", "gap-6", "md:grid-cols-3"],
  },
  "tw-typography": {
    about: ["How a heading gets its font, size and weight.", "Hvernig fyrirsögn fær leturgerð, stærð og þykkt."],
    show: { images: [["show-heading.jpg", "The heading Svona skoðar þú málverkið with a frame around it", ["The heading that the code example below creates", "Fyrirsögnin sem kóðadæmið hér fyrir neðan býr til"]]] },
    mark: ["font-display", "text-title", "font-black", "lg:text-title-lg"],
  },
  "tw-colours": {
    about: ["How one element gets a background colour and a text colour.", "Hvernig eitt element fær bakgrunnslit og textalit."],
    show: { images: [["show-colour.jpg", "List of the painter's jobs with a frame around the green square", ["The green square: `bg-sash` is the square, `text-sand` is the icon", "Græni ferningurinn: `bg-sash` er ferningurinn, `text-sand` er táknið"]]] },
    mark: ["bg-sash", "text-sand"],
  },
  "tw-spacing": {
    about: ["The empty space around content. Here it is coloured so you can see it.", "Auða bilið í kringum efni. Hér er það litað svo þú sjáir það."],
    show: { images: [["show-spacing.jpg", "The navigation bar with coloured areas at both ends", ["The pink areas are the padding: `lg:px-20` is 80 pixels on each side", "Bleiku svæðin eru padding: `lg:px-20` er 80 pixlar á hvorri hlið"]]] },
    mark: ["px-6", "md:px-10", "lg:px-20"],
  },
  "tw-responsive": {
    about: ["How the same HTML looks different on a phone and on a wide screen. Compare the frames in the two pictures.", "Hvernig sama HTML lítur ólíkt út í síma og á breiðum skjá. Berðu saman rammana á myndunum tveimur."],
    show: { images: [phone, wide] },
    mark: ["lg:grid", "lg:grid-cols-2", "lg:items-center"],
  },
  "tw-states": {
    about: ["How an element changes when it is chosen or when the keyboard reaches it.", "Hvernig element breytist þegar það er valið eða þegar lyklaborðið kemur að því."],
    show: { images: [["show-states.jpg", "Four visit choices, the chosen one is red with a ring around it", ["Red means chosen. The ring shows that the keyboard is here", "Rauður þýðir valið. Hringurinn sýnir að lyklaborðið er statt hér"]]] },
    mark: ["hover:bg-robe", "has-checked:bg-brick", ":focus-visible"],
  },
  "tw-custom": {
    about: ["How to make your own class when the same look repeats. All buttons share `.btn`.", "Hvernig þú býrð til eigin klasa þegar sama útlit endurtekur sig. Allir hnappar deila `.btn`."],
    show: { images: [[...buttons, ["The same height and shape from `.btn`, different colours from the second class", "Sama hæð og lögun úr `.btn`, ólíkir litir úr seinni klasanum"]]] },
    mark: [".btn", "@apply"],
  },
  "tw-production": {
    about: ["How the final CSS file becomes small: only the classes you use are included.", "Hvernig endanlega CSS-skráin verður lítil: aðeins klasarnir sem þú notar fylgja með."],
    show: { flow: [["Tailwind finds the classes in the HTML", "Tailwind finnur klasana í HTML-inu"], ["It writes CSS only for those", "Það skrifar bara CSS fyrir þá"], ["`--minify` removes spaces", "`--minify` fjarlægir bil"]] },
    mark: ["--minify"],
  },
  // ---------- Chapter 4 ----------
  "bs-installation": {
    about: ["How Bootstrap is brought in, and why the order of the lines matters.", "Hvernig Bootstrap er flutt inn og af hverju röð línanna skiptir máli."],
    show: { flow: [["Our values: `tokens`", "Okkar gildi: `tokens`"], ["Bootstrap fills in the rest", "Bootstrap fyllir í eyðurnar"], ["Our own CSS last", "Okkar eigið CSS síðast"]] },
    mark: ["tokens"],
  },
  "bs-containers": {
    about: ["The box that keeps the content away from the edges of the screen. Its side space is coloured here.", "Kassinn sem heldur efninu frá brúnum skjásins. Bilið á hliðunum er litað hér."],
    show: { images: [["show-container.jpg", "The section with the cards, with coloured areas at both sides", ["The pink areas are the container's padding. The content stays between them", "Bleiku svæðin eru padding á container. Efnið helst á milli þeirra"]]] },
    mark: ["container-fluid", "px-4", "px-md-40", "px-lg-80"],
  },
  "bs-grid": {
    about: ["How a row is divided into columns. Each frame is one column.", "Hvernig röð er skipt í dálka. Hver rammi er einn dálkur."],
    show: { images: [["show-columns.jpg", "The top of the page with a frame around each of the two columns", ["Two columns with `col-lg-6`: 6 + 6 = 12 parts", "Tveir dálkar með `col-lg-6`: 6 + 6 = 12 hlutar"]]] },
    mark: ["row", "col-lg-6", "row-cols-md-3"],
  },
  "bs-components": {
    about: ["A finished part from Bootstrap that both looks right and works. The frame is one `accordion-item`.", "Tilbúin eining frá Bootstrap sem bæði lítur rétt út og virkar. Ramminn er eitt `accordion-item`."],
    show: { images: [["show-accordion.jpg", "Three questions with a frame around the first one, which is open", ["A question that opens when you press it", "Spurning sem opnast þegar þú ýtir á hana"]]] },
    mark: ["accordion-item", "accordion-button", "accordion-body"],
  },
  "bs-utilities": {
    about: ["Bootstrap's small classes, and how we added more of them. `bg-plaster` on the framed card is one that we made.", "Litlu klasarnir í Bootstrap og hvernig við bættum fleirum við. `bg-plaster` á spjaldinu í rammanum er einn þeirra sem við bjuggum til."],
    show: { images: [[...card, ["`p-4` comes from Bootstrap. `bg-plaster` and `p-lg-32` are ours", "`p-4` kemur frá Bootstrap. `bg-plaster` og `p-lg-32` eru okkar"]]] },
    mark: ["32", "bg"],
  },
  "bs-breakpoints": {
    about: ["The screen width where one column becomes two.", "Skjábreiddin þar sem einn dálkur verður að tveimur."],
    show: { images: [phone, wide] },
    mark: ["lg"],
  },
  "bs-customisation": {
    about: ["How Bootstrap's buttons were changed to look like the poster.", "Hvernig hnöppum Bootstrap var breytt svo þeir passi við veggspjaldið."],
    show: { images: [[...buttons, ["The variables give the size and square corners, the mixin gives the red colour", "Breyturnar gefa stærð og hvöss horn, mixin gefur rauða litinn"]]] },
    mark: ["$btn-border-radius", "button-variant"],
  },
  "bs-css-variables": {
    about: ["How one button gets its own colours by changing only a few values.", "Hvernig einn hnappur fær eigin liti með því að breyta bara nokkrum gildum."],
    show: { images: [["show-text-button.jpg", "The text button with a beige background while the pointer is over it", ["The pointer is over the button. The beige colour comes from `--bs-btn-hover-bg`", "Bendillinn er yfir hnappinum. Drapplitaði liturinn kemur úr `--bs-btn-hover-bg`"]]] },
    mark: ["--bs-btn-hover-bg"],
  },
  "bs-javascript": {
    about: ["What happens when you press the menu button on a phone.", "Hvað gerist þegar þú ýtir á valmyndarhnappinn í síma."],
    show: { images: [["show-menu.jpg", "The open menu on a phone with a frame around the button", ["Bootstrap opens the menu. Our code changes the icon to a cross", "Bootstrap opnar valmyndina. Kóðinn okkar breytir tákninu í kross"]]] },
    mark: ["Collapse", "show.bs.collapse"],
  },
};

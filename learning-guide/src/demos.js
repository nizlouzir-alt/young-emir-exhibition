// The small pictures in the Markdown texts. Write <<demo: name>> to show one.
// Every caption is [English, Icelandic].
const TITLE = "Stattu langt frá";
const TEXT = "Sjáðu hvernig græna skikkjan liggur eins og lína þvert yfir myndina.";
const words = `<p><strong>${TITLE}</strong></p><p>${TEXT}</p>`;
const card = (space = 24) => `<div class="demo-card" style="padding:${space}px">${words}</div>`;

export default {
  plain: { demo: words, caption: ["The content without any CSS of our own.", "Efnið án þess að við höfum skrifað neitt CSS."] },
  files: { tree: ["young-emir-exhibition/          the main folder\n├── assets/\n│   └── images/\n│       └── osman-hamdi-bey.jpg   the picture\n└── emir-tailwind/\n    └── index.html              we start here", "young-emir-exhibition/          aðalmappan\n├── assets/\n│   └── images/\n│       └── osman-hamdi-bey.jpg   myndin\n└── emir-tailwind/\n    └── index.html              hér byrjum við"] },
  outline: { demo: `<div class="demo-outline"><span class="demo-label">div</span><div class="demo-outline"><span class="demo-label">h3</span>${TITLE}</div><div class="demo-outline"><span class="demo-label">p</span>${TEXT}</div></div>`, caption: ["The three elements. The dashed lines are only drawn here to show the limits.", "Einingarnar þrjár. Strikalínurnar eru bara teiknaðar hér til að sýna mörkin."] },
  link: { demo: `<p><span class="demo-link">Meira um listamanninn</span></p>`, caption: ["This is how the link looks. It is only a picture here, so you cannot press it.", "Svona lítur tengillinn út. Hér er hann bara sýndur, svo það er ekki hægt að ýta á hann."] },
  "heading-colour": { demo: `<div class="demo-pair"><div>${words}</div><div>${words.replace("<strong>", '<strong style="color:#9f3420">')}</div></div>`, caption: ["First without the rule, then with it.", "Fyrst án reglunnar, svo með henni."] },
  card: { demo: card(), caption: ["The card with a background, a frame and inner space.", "Spjaldið með bakgrunni, ramma og innra bili."] },
  rem: { demo: `<div class="demo-bars"><span style="width:.5rem"></span>0.5rem = 8 px<span style="width:1rem"></span>1rem = 16 px<span style="width:1.5rem"></span>1.5rem = 24 px</div>`, caption: ["The bars show the lengths when the root text size is 16 pixels.", "Strikin sýna lengdirnar þegar grunnleturstærðin er 16 pixlar."] },
  class: { demo: `<div class="demo-pair"><div style="background:#e4d6b5">${TITLE}</div><div>Opnunartímar</div></div>`, caption: ["Only the first group has the class `spjald`.", "Aðeins fyrri hópurinn er með klasann `spjald`."] },
  menu: { flow: [["The button is on the page", "Hnappurinn er á síðunni"], ["You press it", "Þú ýtir á hann"], ["The links appear", "Tenglarnir birtast"]] },
  "a-and-b": { demo: `<div class="demo-pair"><div><p><strong>A</strong></p>${card(8)}</div><div><p><strong>B</strong></p>${card(24)}</div></div>`, caption: ["The two cards, drawn with rules A and B.", "Spjöldin tvö, teiknuð með reglum A og B."] },
};

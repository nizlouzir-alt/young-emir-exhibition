// The interactive examples in chapter 0. Write <<live: name>> in the Markdown.
// This file holds the HTML, and js/chapter-0.js makes it work.
// An example with "hidden" appears when its script has started. Until then the
// reader sees the reading version. The others are readable without JavaScript.
const TITLE = "Stattu langt frá";
const TEXT = "Sjáðu hvernig græna skikkjan liggur eins og lína þvert yfir myndina.";

const box = (label, code) => `<div class="code"><div class="code-bar"><span class="file">${label}</span></div><pre role="group" tabindex="0" aria-label="${label}"><code>${code}</code></pre></div>`;
const step = (number, title) => `<h3><span class="step">${number}</span> <span>${title}</span></h3>`;
const radios = (legend, name, choices) => `<fieldset class="choices"><legend>${legend}</legend>${choices.map(([value, label], i) => `<label><input type="radio" name="${name}" value="${value}"${i ? "" : " checked"}> ${label}</label>`).join("")}</fieldset>`;

// The heading, the paragraph or the whole card, marked in the code and on the card
const parts = (name, withDiv) => {
  const label = (text) => `<span class="label" hidden>${text}</span>`;
  const line = (part, code, text) => `<span data-part="${part}">${code} ${label(text)}</span>`;
  const indent = withDiv ? "  " : "";
  const inner = `${indent}${line("heading", `&lt;h3&gt;${TITLE}&lt;/h3&gt;`, "Fyrirsögn")}\n${indent}${line("paragraph", `&lt;p&gt;${TEXT}&lt;/p&gt;`, "Málsgrein")}`;
  const code = withDiv ? `&lt;div&gt; ${label("Allt spjaldið")}\n${inner}\n&lt;/div&gt;` : `${inner} ${label("Allt spjaldið")}`;
  return `<div class="live" data-live="${name}" hidden>
<p>Veldu hluta. Hann fær ramma og merkingu bæði í kóðanum og á spjaldinu.</p>
<div class="choices" role="group" aria-label="Veldu hluta"><button type="button" data-choose="heading">Fyrirsögn</button><button type="button" data-choose="paragraph">Málsgrein</button><button type="button" data-choose="card">Allt spjaldið</button></div>
${box("Einfaldað dæmi · HTML", `<span data-part="card">${code}</span>`)}
<div class="live-card" data-part="card">${label("Allt spjaldið")}<div data-part="heading">${label("Fyrirsögn")}<strong>${TITLE}</strong></div><div data-part="paragraph">${label("Málsgrein")}${TEXT}</div></div>
</div>`;
};

const spacingCard = (name) => `<div><p><strong>Spjald ${name}</strong></p><div class="space-card" data-card="${name}"><span class="space-mark" aria-hidden="true"></span><strong>${TITLE}</strong><span>${TEXT}</span></div><p class="under">Innra bil: <span data-size="${name}"></span></p></div>`;

export default ({ paddings }) => ({
  browser: `<div class="live" data-steps>
<ol class="flow">
<li><span class="mini mini-address" aria-hidden="true">https://…</span>Gestur opnar slóð.</li>
<li><span class="mini mini-files" aria-hidden="true"><span>.html</span><span>.css</span><span>.jpg</span></span>Vafrinn sækir skrár.</li>
<li><span class="mini mini-page" aria-hidden="true"><span></span><span></span></span>Síðan birtist.</li>
</ol>
<p class="step-controls" hidden><button type="button" data-next>Næsta skref</button> <span role="status" data-status></span></p>
</div>`,

  files: `<div class="live" data-steps>
<p>Svona liggur leiðin um möppurnar.</p>
<ul class="folders">
<li data-place="1"><span>young-emir-exhibition</span>
<ul>
<li data-place="0"><span>emir-tailwind</span><ul><li><span>index.html</span></li></ul></li>
<li data-place="2"><span>assets</span><ul><li data-place="3"><span>images</span><ul><li data-place="4"><span>osman-hamdi-bey.jpg</span></li></ul></li></ul></li>
</ul></li>
</ul>
<ol class="path">
<li>Þú byrjar í möppunni <code>emir-tailwind</code>.</li>
<li><code>../</code> fer upp í aðalmöppuna.</li>
<li><code>assets/</code> fer inn í möppuna <code>assets</code>.</li>
<li><code>images/</code> fer inn í möppuna <code>images</code>.</li>
<li><code>osman-hamdi-bey.jpg</code> er myndskráin sem við leitum að.</li>
</ol>
<p class="step-controls" hidden><button type="button" data-next>Næsta skref</button> <span role="status" data-status></span></p>
</div>`,

  "parts-html": parts("parts-html", false),
  "parts-element": parts("parts-element", true),

  link: `<div class="live" data-live="link" hidden>
${radios("Veldu orðin á tenglinum", "link-text", [["Meira um listamanninn", "Meira um listamanninn"], ["Um málarann", "Um málarann"]])}
<dl class="pair"><div><dt>Það sem gesturinn sér</dt><dd><span class="demo-link" data-text>Meira um listamanninn</span></dd></div><div><dt>Áfangastaður</dt><dd><code>listamadurinn.html</code></dd></div></dl>
${box("Einfaldað dæmi · HTML", `&lt;a href="listamadurinn.html"&gt;<mark data-text>Meira um listamanninn</mark>&lt;/a&gt;`)}
<p>Orðin breytast en áfangastaðurinn er alltaf sá sami. Tengillinn er bara sýndur hér, svo það er ekki hægt að ýta á hann.</p>
</div>`,

  colour: `<div class="live" data-live="colour" hidden>
<p>Skiptu um lit á fyrirsögninni „Stattu langt frá“. Orðin breytast ekki og málsgreinin fyrir neðan heldur sínum lit.</p>
${radios("Litur fyrirsagnar", "heading-colour", [["#1e1a16", "Dökkbrúnn"], ["#9f3420", "Múrsteinsrauður"]])}
<div class="demo-area"><p><strong data-heading>${TITLE}</strong></p><p>${TEXT}</p></div>
<p>Línan sem ræður litnum er núna <code>color: <span data-value>#1e1a16</span>;</code></p>
</div>`,

  callouts: `<figure class="callouts">
<div class="demo-card"><p><strong>${TITLE}</strong></p><p>${TEXT}</p></div>
<ul><li>Rammi (<code>border</code>)</li><li>Innra bil (<code>padding</code>)</li><li>Bakgrunnur (<code>background-color</code>)</li></ul>
<figcaption>Hver lína bendir á þann hluta spjaldsins sem hún nefnir. Bakgrunnurinn nær líka undir innra bilið.</figcaption>
</figure>`,

  rem: `<div class="live" data-live="rem" hidden>
<p>Veldu grunnleturstærð og berðu saman bilin tvö.</p>
${radios("Grunnleturstærð", "root-size", [["16", "16 pixlar"], ["20", "20 pixlar"]])}
<div data-frame></div>
<div class="table small"><table><thead><tr><th scope="col">Í CSS</th><th scope="col">Útreikningur</th><th scope="col">Innra bil</th></tr></thead><tbody>
<tr><th scope="row"><code>24px</code></th><td>Fer ekki eftir grunnletrinu</td><td data-px></td></tr>
<tr><th scope="row"><code>1.5rem</code></th><td>1,5 × <span data-root></span></td><td data-rem></td></tr></tbody></table></div>
</div>`,

  class: `<div class="live" data-live="class" hidden>
<p>Ýttu á hnappinn til að setja klasann líka á seinni hópinn. Ýttu aftur til að taka hann af.</p>
<div class="choices"><button type="button" aria-pressed="false" data-both>Nota klasann á báða hópa</button></div>
<div class="demo-pair"><div><p><strong>Fyrir</strong></p><div class="group-box plaster">${TITLE}</div><div class="group-box">Opnunartímar</div></div>
<div><p><strong>Núna</strong></p><div class="group-box plaster">${TITLE}</div><div class="group-box" data-second>Opnunartímar</div></div></div>
${box("Einfaldað dæmi · HTML", `&lt;div class="spjald"&gt;${TITLE}&lt;/div&gt;\n&lt;div<mark data-class hidden> class="spjald"</mark>&gt;Opnunartímar&lt;/div&gt;`)}
<p role="status" data-status></p>
</div>`,

  menu: `<div class="live" data-live="menu" hidden>
<p>Prófaðu hnappinn hér. Ýttu einu sinni til að opna valmyndina og aftur til að loka henni.</p>
<div class="demo-area"><button type="button" aria-expanded="false" aria-controls="example-menu">Valmynd</button>
<ul id="example-menu" hidden><li><a href="../emir-tailwind/#skodun">Svona skoðar þú</a></li><li><a href="../emir-tailwind/#naermynd">Í nærmynd</a></li><li><a href="../emir-tailwind/#heimsokn">Heimsókn</a></li></ul></div>
<p>Kóðalínan í næsta lið sýnir aðeins tenginguna sem opnar valmyndina. Til að geta líka lokað henni þarf fleiri fyrirmæli.</p>
</div>`,

  command: `<figure class="command"><dl><div><dt><code>npm</code></dt><dd>Forritið</dd></div><div><dt><code>run build</code></dt><dd>Verkið sem á að vinna</dd></div><div><dt><code>--prefix emir-tailwind</code></dt><dd>Mappan sem á að nota</dd></div></dl>
<figcaption>Skipunin í þremur hlutum. Hún er bara sýnd hér og ekkert keyrir.</figcaption></figure>`,

  spacing: `<div data-live="spacing" data-paddings='${JSON.stringify(paddings)}' hidden>
${step(1, "Hvað lærirðu í þessari æfingu?")}
<p>Þú lærir að færa textann nær rammanum eða fjær honum án þess að breyta þykkt rammans.</p>
${step(2, "Hvernig er æfingin sett upp?")}
<p>Á spjaldi A eru 8 pixlar frá innri brún rammans að textanum vinstra megin. Á spjaldi B eru þeir 24. Rennistikan „Innra bil á spjaldi B“ stýrir aðeins spjaldi B. Undir henni sérðu hvaða lína í CSS breytist.</p>
${box("HTML fyrir bæði spjöldin", `&lt;div class="spjald"&gt;\n  &lt;h3&gt;${TITLE}&lt;/h3&gt;\n  &lt;p&gt;${TEXT}&lt;/p&gt;\n&lt;/div&gt;`)}
${step(3, "Æfingin skref fyrir skref")}
<ol class="steps"><li>Finndu fyrsta stafinn í „Stattu“ á báðum spjöldum. Á hvoru spjaldinu er hann lengra frá rammanum?</li><li>Stilltu rennistikuna á 8 pixla. Þú getur líka valið töluna með örvatökkunum.</li><li>Berðu nú saman bilið vinstra megin á spjöldunum tveimur.</li><li>Hvað heldurðu að gerist ef þú minnkar bilið í 0 pixla? Prófaðu það.</li><li>Veldu „Byrja aftur“ til að færa spjald B aftur í 24 pixla.</li></ol>
<div class="live">
<div class="demo-pair">${spacingCard("A")}${spacingCard("B")}</div>
<div class="slider"><label for="space-b">Innra bil á spjaldi B</label><span data-size="B"></span><input id="space-b" type="range" min="0" max="64" step="1" value="24"></div>
<div class="choices"><button type="button" data-reset>Byrja aftur</button><span role="status" data-status></span></div>
${box("Regla B · CSS", `.spjald {\n  background-color: #e4d6b5;\n  border: 2px solid #1e1a16;\n  <mark>padding: <span data-css></span>;</mark>\n}`)}
<div class="table small"><table><caption>Samanburður núna</caption><thead><tr><th scope="col">Það sem þú skoðar</th><th scope="col">Niðurstaða</th></tr></thead><tbody>
<tr><th scope="row">Innra bil á A</th><td data-size="A"></td></tr>
<tr><th scope="row">Innra bil á B</th><td data-size="B"></td></tr>
<tr><th scope="row">Munur</th><td data-difference></td></tr>
<tr><th scope="row">B í rem</th><td><code data-rem></code></td></tr>
<tr><th scope="row">Tailwind-klasi fyrir B</th><td data-tailwind></td></tr>
<tr><th scope="row">Bootstrap-klasi fyrir B</th><td data-bootstrap></td></tr></tbody></table></div>
<p>Taflan miðar við 16 pixla grunnletur. Þá jafngilda 24 pixlar <code>1.5rem</code>.</p>
</div>
${step(4, "Hverju áttu að taka eftir?")}
<p>Þegar gildið er 8 pixlar er bilið jafnt á báðum spjöldum. Þegar það er 0 hverfur innra bilið af spjaldi B. Ramminn sést áfram.</p>
${step(5, "Hvað skýrir muninn?")}
<p>Rennistikan breytir gildinu á eftir <code>padding</code>. Eitt gildi stillir allar fjórar hliðar í einu. Ramminn helst tveggja pixla þykkur því stillingin <code>border</code> breytist ekki.</p>
</div>`,

  "spacing-test": `<div data-live="spacing" hidden>
${step(6, "Prófaðu þig")}
<p>Hvað á að standa í CSS ef innra bilið á B á að vera tvöfalt meira en á A?</p>
<details class="answer"><summary><span class="when-closed">Sýna svar</span><span class="when-open">Fela svar</span></summary><div class="fold"><p><code>padding: 16px;</code> gefur tvöfalt stærra bil en 8 pixlar. Stilltu rennistikuna á 16 til að athuga svarið.</p></div></details>
</div>`,
});

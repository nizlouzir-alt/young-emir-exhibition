// The interactive examples in chapters 1-5, 7 and 8. Write <<live: name>> in the
// Markdown. This file holds the HTML, and js/examples.js makes it work.
// They are hidden until their script has started. The text can be read without them.
const radios = (legend, name, choices, chosen = 0) => `<fieldset class="choices"><legend>${legend}</legend>${choices.map(([value, label], i) => `<label><input type="radio" name="${name}" value="${value}"${i === chosen ? " checked" : ""}> ${label}</label>`).join("")}</fieldset>`;
const box = (label, code) => `<div class="code"><div class="code-bar"><span class="file">${label}</span></div><pre role="group" tabindex="0" aria-label="${label}"><code>${code}</code></pre></div>`;
const live = (name, body, data = "") => `<div class="live" data-live="${name}"${data} hidden>\n${body}\n</div>`;
const table = (caption, head, rows) => `<div class="table small"><table><caption>${caption}</caption><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(([first, ...rest]) => `<tr><th scope="row">${first}</th>${rest.join("")}</tr>`).join("")}</tbody></table></div>`;
const stepButton = `<p class="step-controls"><button type="button" data-next>Næsta skref</button> <span role="status" data-status></span></p>`;
// A slider, a number field and buttons for the exact widths worth trying
const width = (id, label, min, max, start, tries) => `<div class="slider"><label for="${id}">${label}</label><span class="exact"><input type="number" min="${min}" max="${max}" step="1" value="${start}" aria-label="${label} í pixlum" data-number> px</span><input id="${id}" type="range" min="${min}" max="${max}" step="1" value="${start}" data-width></div>
<div class="choices" role="group" aria-label="Veldu nákvæma breidd">${tries.map((n) => `<button type="button" data-try="${n}">${n} px</button>`).join("")}</div>`;
const folders = [["emir-tailwind", "emir-tailwind"], ["emir-bootstrap", "emir-bootstrap"]];

export default ({ facts, snippet, escape, inline, sizes, pictures, chapters }) => {
  const TW = "emir-tailwind/src/input.css";
  const rule = (name) => escape(snippet([TW, `  .btn-${name} {`, "  }"])).replace(`.btn-${name}`, `<mark>.btn-${name}</mark>`);
  const script = (site) => JSON.parse(snippet([`${site}/package.json`, "{", /^}/])).scripts;
  const kb = (bytes) => (bytes / 1024).toFixed(1).replace(".", ",");
  const sections = (number) => chapters[number].sections;
  const partsUnder = (section, title) => {
    const from = section.parts.findIndex((b) => b.kind === "heading" && b.text === title);
    const to = section.parts.findIndex((b, i) => i > from && b.kind === "heading");
    return section.parts.slice(from + 1, to < 0 ? undefined : to);
  };
  const plainWords = (parts) => parts.filter((b) => b.kind === "text").map((b) => `<p>${inline(b.text)}</p>`).join("");

  return {
    // ---------- Chapter 1 ----------
    button: () => live("button", `<p>Prófaðu að skipta um klasa. Sami tengill getur verið aðalhnappur eða aukahnappur. Auðkennda heitið í HTML velur regluna með sama heiti.</p>
${radios("Gerð hnapps", "button-kind", [["primary", "Aðalhnappur"], ["secondary", "Aukahnappur"]])}
${box("Einfaldað dæmi · HTML", `&lt;a class="btn <mark data-name>btn-primary</mark>" href="#heimsokn"&gt;Skipuleggja heimsókn&lt;/a&gt;`)}
${["primary", "secondary"].map((name) => `<div data-rule="${name}">${box(`${TW} · reglan sem gildir núna`, rule(name))}</div>`).join("\n")}
<div class="demo-area"><a class="sample-button" data-button href="../emir-tailwind/#heimsokn">Skipuleggja heimsókn</a></div>
<p role="status" data-status></p>`),

    // ---------- Chapter 2 ----------
    path: () => live("path", `<p>Veldu möppu og fylgdu leiðinni að sameiginlegu myndinni, eitt skref í einu.</p>
${radios("Upphafsmappa", "path-folder", folders)}
<ul class="folders"><li data-place="1"><span>young-emir-exhibition</span><ul>
<li data-place="0" data-folder-place="emir-tailwind"><span>emir-tailwind</span></li>
<li data-place="0" data-folder-place="emir-bootstrap"><span>emir-bootstrap</span></li>
<li data-place="2"><span>assets</span><ul><li data-place="3"><span>images</span><ul><li data-place="4"><span>young-emir-studying-1600.jpg</span></li></ul></li></ul></li></ul></li></ul>
<ol class="path">
<li>Þú byrjar í möppunni <code data-folder>emir-tailwind</code>.</li>
<li><code>../</code> fer upp um eina möppu, í aðalmöppuna.</li>
<li><code>assets/</code> fer inn í möppuna <code>assets</code>.</li>
<li><code>images/</code> fer inn í möppuna <code>images</code>.</li>
<li><code>young-emir-studying-1600.jpg</code> er myndin. Leiðin er sú sama úr báðum möppum.</li>
</ol>
${stepButton}`),
    build: () => live("build", `<p>Veldu möppu og skoðaðu hvert skref vinnslunnar. Hér er ekkert keyrt á tölvunni þinni.</p>
${radios("Mappa sem á að vinna í", "build-folder", folders)}
<ol class="path">
<li><strong>Mappan.</strong> <code>--prefix</code> beinir npm að möppunni <code data-folder>emir-tailwind</code>.</li>
<li><strong>package.json.</strong> npm flettir upp <code>build</code> í þeirri möppu og finnur:${folders.map(([site]) => `<div data-only="${site}">${box(`${site}/package.json`, escape(`"build": ${JSON.stringify(script(site).build)}`))}</div>`).join("")}</li>
<li><strong>Vinnslan.</strong> <span data-only="emir-tailwind">Tailwind les <code>src/input.css</code> og leitar að klösum í HTML- og JavaScript-skránum.</span><span data-only="emir-bootstrap">Fyrri skipunin lætur Sass lesa <code>scss/styles.scss</code>. Sú seinni afritar JavaScript-skrá Bootstrap.</span></li>
<li><strong>Tilbúna skráin.</strong> Vafrinn getur nú lesið <code><span data-folder>emir-tailwind</span>/css/styles.css</code>.</li>
</ol>
${stepButton}`),

    // ---------- Chapter 3 ----------
    cards: () => live("cards", `<p>Hér er smækkuð mynd af glugga með spjöldunum þremur. Veldu klasa til að skoða og breyttu svo breiddinni. Bleiki liturinn sýnir hvar klasinn sem þú valdir hefur áhrif.</p>
${radios("Klasi til að skoða", "cards-class", [["columns", "<code>md:grid-cols-3</code>"], ["sides", "<code>px-6 md:px-10 lg:px-20</code>"]])}
${width("cards-width", "Breidd glugga", 320, 1280, 767, [767, 768, 1023, 1024])}
<div class="window" data-window role="img" aria-label="Spjöldin þrjú í glugganum"><div class="window-page" data-page><div class="window-cards" data-cards><span>1</span><span>2</span><span>3</span></div></div></div>
${table("Hvað gildir við þessa breidd?", ["Klasi", "Gildir frá", "Staða núna"], [
    ["<code>grid</code>", "<td>Öllum breiddum</td>", "<td>Gildir: einn dálkur ef ekkert annað er valið</td>"],
    ["<code>md:grid-cols-3</code>", "<td>768 px</td>", "<td data-columns></td>"],
    ["<code>px-6</code>", "<td>Öllum breiddum</td>", "<td data-px6></td>"],
    ["<code>md:px-10</code>", "<td>768 px</td>", "<td data-px10></td>"],
    ["<code>lg:px-20</code>", "<td>1024 px</td>", "<td data-px20></td>"]])}
<p role="status" data-status></p>`),

    // ---------- Chapter 4 ----------
    question: () => live("question", `<p>Opnaðu svarið hér. Fylgstu með auðkennda gildinu í kóðanum um leið og svarið birtist eða hverfur.</p>
<div class="demo-area"><button type="button" aria-expanded="false" aria-controls="sample-answer">Hvar er málverkið í raun og veru?</button>
<p id="sample-answer" hidden>Í safninu Louvre Abu Dhabi. Það er olía á striga, 45,5 × 90 sentimetrar, málað árið 1878.</p></div>
${box("Einfaldað dæmi · HTML", `&lt;button data-bs-target="#svar-1" <mark>aria-expanded="<span data-expanded>false</span>"</mark>&gt;Hvar er málverkið í raun og veru?&lt;/button&gt;`)}
<p role="status" data-status></p>`),
    marks: () => live("marks", `<p>Hvenær tekur <code>lg</code> gildi? Myndin sýnir tvo dálka þegar <code>lg</code> er virkt, annars einn. Veldu hvor mörkin myndin á að nota.</p>
${radios("Mörk sem myndin fylgir", "marks-list", [["992", "Sjálfgefin mörk Bootstrap"], ["1024", "Mörk sýningarinnar"]])}
${width("marks-width", "Breidd glugga", 900, 1100, 1000, [991, 992, 1000, 1023, 1024])}
<div class="window" role="img" aria-label="Dálkarnir í glugganum"><div class="window-page" data-page><div class="window-cards" data-cards><span>Texti</span><span>Málverk</span></div></div></div>
${table("Er lg virkt við þessa breidd?", ["Mörk", "lg byrjar", "Staða núna"], [
    ["Sjálfgefin mörk Bootstrap", "<td>992 px</td>", '<td data-state="992"></td>'],
    ["Mörk sýningarinnar", "<td>1024 px</td>", '<td data-state="1024"></td>']])}
<p role="status" data-status></p>`),

    // ---------- Chapter 5 ----------
    "ten-parts": () => {
      const ten = sections(5).filter((s) => s.old);
      const first = (s, kind) => s.parts.find((b) => b.kind === kind);
      return live("ten-parts", `<p>Veldu einn af hlutunum tíu. Þú sérð myndina af honum og verkefnið sem fylgir. Ýttu svo á tengilinn til að lesa meira.</p>
<div class="choices" role="group" aria-label="Veldu hluta síðunnar">${ten.map((s, i) => `<button type="button" data-choose="${s.id}" aria-pressed="${!i}">${escape(s.title[1])}</button>`).join("")}</div>
${ten.map((s, i) => {
        const { file } = first(s, "images").images[0];
        return `<div data-panel="${s.id}"${i ? " hidden" : ""}><img class="preview" src="assets/${file}" alt="${escape(pictures[file])}" width="${sizes[file].width}" height="${sizes[file].height}" loading="lazy"><p>${inline(first(s, "text").text)}</p><p><a href="#${s.id}">Lesa um hlutann „${escape(s.title[1])}“</a></p></div>`;
      }).join("\n")}`);
    },
    motion: () => live("motion", `<p><strong>Úr verkefninu.</strong> Sama hreyfing og á veggspjaldinu í báðum útgáfum. Kyrru myndirnar sýna upphaf og lok. Ýttu á hnappinn til að sjá leiðina þar á milli.</p>
<div class="motion-stills">${[["Upphaf", -5, "Myndin hallar um fimm gráður."], ["Lok", 0, "Myndin er bein."]].map(([name, angle, text]) => `<figure><div class="motion-area"><img src="../assets/images/young-emir-studying-1000.jpg" alt="${name}: ${text}" width="1000" height="498" loading="lazy" style="transform:rotate(${angle}deg)"></div><figcaption><strong>${name}: ${angle < 0 ? "−5" : 0}°.</strong> ${text}</figcaption></figure>`).join("")}</div>
<div class="motion-area"><img data-moving src="../assets/images/young-emir-studying-1000.jpg" alt="Málverkið sem hreyfist" width="1000" height="498" style="transform:rotate(-5deg)"></div>
<div class="choices"><button type="button" data-play>Prófa hreyfingu</button><span>Tími: 0,5 sekúndur. Horn: úr −5° í 0°.</span></div>
<p role="status" data-status></p>`),
    theme: () => live("theme", `<p><strong>Tilraun með litaþema.</strong> Hér geturðu víxlað litunum <code>ink</code> og <code>sand</code>. Aðeins þetta sýni breytist, ekki sýningarvefurinn.</p>
${radios("Litaþema", "footer-theme", [["dark", "Dökkur flötur"], ["light", "Ljós flötur"]])}
<div class="theme-sample" data-sample><p><strong>The Young Emir</strong><br>15. janúar til 30. mars 2027</p><p><a href="../emir-tailwind/listamadurinn.html">Listamaðurinn</a> <span class="theme-ring">Svona lítur fókus út</span></p></div>
<p>Notaðu Tab til að fara á tengilinn „Listamaðurinn“ og sjá útlínuna á honum.</p>
${table("Leiðin frá nafni að lit", ["Hlutverk", "Nafn í verkefninu", "CSS og litur"], ["background", "text", "ring"].map((key) => [{ background: "Bakgrunnur", text: "Texti", ring: "Útlína við fókus" }[key], `<td data-names="${key}"></td>`, `<td data-css="${key}"></td>`]))}
<p role="status" data-status></p>`, ` data-colours='${JSON.stringify(Object.fromEntries([...snippet([TW, "--color-ink", "--color-tile"]).matchAll(/--color-(\w+): (#\w+);/g)].map((m) => m.slice(1))))}'`),

    // ---------- Chapter 7 ----------
    sizes: () => {
      const rows = [["HTML", "html"], ["CSS", "css"], ["JavaScript", "js"]];
      const both = [["Tailwind", facts.tailwind], ["Bootstrap", facts.bootstrap]];
      const chart = (zip) => {
        const size = (f, key) => f[zip ? `${key}Zip` : key];
        const max = Math.max(...both.flatMap(([, f]) => rows.map(([, key]) => size(f, key))));
        return `<div data-sizes="${zip ? "zip" : "full"}"${zip ? "" : " hidden"}>
<p>Lengsta súlan er ${kb(max)} KB. Allar súlurnar hér eru á sama kvarða.</p>
${rows.map(([name, key]) => `<p class="bars-name"><strong>${name}</strong></p><dl class="bars">${both.map(([framework, f]) => `<div><dt>${framework}</dt><dd><span class="bar ${framework.toLowerCase()}" style="width:${((size(f, key) / max) * 100).toFixed(2)}%"></span><span>${kb(size(f, key))} KB</span></dd></div>`).join("")}</dl>`).join("\n")}</div>`;
      };
      return live("sizes", `<p>Myndin sýnir stærðirnar í töflunni hér fyrir ofan. Veldu hvort þú skoðar stærðina sem er send til vafrans eða stærðina áður en skránum er þjappað.</p>
${radios("Stærð skráa", "sizes-kind", [["zip", "Þjappaðar"], ["full", "Óþjappaðar"]])}
${chart(true)}
${chart(false)}
<p role="status" data-status></p>`);
    },

    // ---------- Chapter 8 ----------
    problems: () => {
      const six = sections(8).filter((s) => s.parts?.some((b) => b.text === "Hvað kom upp?"));
      const start = (s) => plainWords(s.parts.slice(0, s.parts.findIndex((b) => b.kind === "heading")));
      return live("problems", `<p>Veldu vandamál og skoðaðu það í fjórum skrefum. Reyndu að giska á lausnina áður en þú ýtir á „Næsta skref“.</p>
<div class="choices" role="group" aria-label="Veldu vandamál">${six.map((s, i) => `<button type="button" data-choose="${s.id}" aria-pressed="${!i}">${escape(s.title[1])}</button>`).join("")}</div>
${six.map((s, i) => `<div data-panel="${s.id}"${i ? " hidden" : ""}><ol class="path">
<li><strong>Aðstæður.</strong>${start(s)}</li>
<li><strong>Skýring.</strong>${plainWords(partsUnder(s, "Hvað kom upp?"))}</li>
<li><strong>Úrbót.</strong>${plainWords(partsUnder(s, "Hvernig var það leyst?"))}</li>
<li><strong>Prófun.</strong>${plainWords(partsUnder(s, "Prófaðu sjálf eða sjálfur"))}</li></ol>
<p><a href="#${s.id}">Lesa allt um þetta vandamál</a></p></div>`).join("\n")}
${stepButton}`);
    },
  };
};

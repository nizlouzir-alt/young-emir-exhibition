// Draws the experiments in chapter 6 from playground-data.js.
// Each language has its own copy. The Icelandic one follows the text in
// text/chapter-6.is.md and also shows what the browser measures.
let icelandic = false;
const say = (text) => text[icelandic ? 1 : 0];
const words = {
  preview: ["Preview", "Sýnishorn"],
  reset: ["Reset", "Endurstilla"],
  none: ["No direct class", "Enginn samsvarandi klasi í þessum kvarða"],
  similar: ["Similar result", "Önnur leið með Flexbox"],
  contrast: ["Contrast", "Litaskil"],
  enough: ["enough for normal text", "nóg fyrir venjulegan texta"],
  tooLow: ["too low for normal text (needs 4.5:1)", "of lítil fyrir venjulegan texta (þarf 4,5:1)"],
  width: ["Screen width", "Skjábreidd"],
  active: ["Active breakpoints", "Virk þrep"],
  noneActive: ["none yet", "ekkert enn"],
  css: ["Native CSS", "Venjulegt CSS"],
};

// Creates an element. Example: make("p", { className: "note" }, "Text")
function make(name, properties = {}, ...children) {
  const element = Object.assign(document.createElement(name), properties);
  element.append(...children);
  return element;
}

// "1.5rem" is shown as "1.5rem (24 px)", so the size is easy to picture.
const withPixels = (value) => (/^[\d.]+rem$/.test(value) ? `${value} (${parseFloat(value) * 16} px)` : value);

// Contrast between two colours, following the WCAG formula.
function contrast(first, second) {
  const light = (hex) => {
    const [r, g, b] = [1, 3, 5].map((i) => {
      const value = parseInt(hex.slice(i, i + 2), 16) / 255;
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [a, b] = [light(first), light(second)].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05);
}

function answers() {
  const cells = { Tailwind: make("code"), Bootstrap: make("code"), css: make("code") };
  const cssTitle = make("dt");
  const list = make("dl", { className: "answers" },
    make("dt", {}, "Tailwind"), make("dd", {}, cells.Tailwind),
    make("dt", {}, "Bootstrap"), make("dd", {}, cells.Bootstrap),
    cssTitle, make("dd", {}, cells.css));
  list.setAttribute("aria-live", "polite");
  return { list, cells, cssTitle };
}

// What the browser measures in the preview right now, in Icelandic.
const px = (n) => `${String(Math.round(n * 10) / 10).replace(".", ",")} px`;
const side = (element, name) => parseFloat(getComputedStyle(element)[name]);
const readouts = {
  margin: (e) => `Bil frá vinstri brún hvíta svæðisins að spjaldinu: ${px(e.getBoundingClientRect().left - e.parentElement.getBoundingClientRect().left)}.`,
  padding: (e) => `Innra bil á hverri hlið: ${px(side(e, "paddingLeft"))}. Ljósi reiturinn er áfram ${px(e.firstElementChild.offsetWidth)} á breidd.`,
  gap: (e) => {
    const [a, b] = [...e.children].map((c) => c.getBoundingClientRect());
    return `Þrír reitir hafa tvö bil á milli sín: 2 × ${px(b.left - a.right)} = ${px(2 * (b.left - a.right))}.`;
  },
  flexbox: (e) => {
    const lines = new Set([...e.children].map((c) => c.offsetTop)).size;
    return getComputedStyle(e).flexDirection === "column" ? "Reitirnir raðast ofan frá og niður." : `Reitirnir eru í ${lines} ${lines === 1 ? "línu" : "línum"}.`;
  },
  grid: (e) => `Breidd fyrsta reitsins: ${px(e.firstElementChild.offsetWidth)}.`,
  size: (e) => `Litaði reiturinn er ${px(e.offsetWidth)} á breidd og ${px(e.offsetHeight)} á hæð. Hvíta svæðið er ${px(e.parentElement.offsetHeight)} á hæð.`,
  radius: (e) => `Rétthyrningurinn er áfram ${px(e.offsetWidth)} á breidd og ${px(e.offsetHeight)} á hæð. Sveigjan getur mest orðið ${px(Math.min(e.offsetWidth, e.offsetHeight) / 2)}.`,
  typography: (e) => {
    const { fontWeight, fontSize, fontFamily } = getComputedStyle(e);
    const missing = !hasWeight(fontWeight, fontFamily);
    return `Leturstærð ${px(parseFloat(fontSize))} og þykkt ${fontWeight}.${missing ? ` Letrið í þessu tæki á ekki þykktina ${fontWeight} og sýnir þá næstu í staðinn.` : ""}`;
  },
  colours: () => "Textinn í sýninu er: The Young Emir Studying.",
};

// Draws a word in two weights. The same picture means that a weight is missing.
function hasWeight(weight, family) {
  const draw = (w) => {
    const canvas = make("canvas", { width: 200, height: 60 });
    const pen = canvas.getContext("2d");
    pen.font = `${w} 40px ${family}`;
    pen.fillText("Emir", 5, 45);
    return canvas.toDataURL();
  };
  const next = { 300: 400, 600: 700, 700: 400 }[weight];
  return !next || draw(weight) !== draw(next);
}

function drawExperiment(place, experiment) {
  const chosen = experiment.controls.map((c) => c.start);
  const controls = make("div", { className: "controls" });
  const stage = make("div", { className: "stage", innerHTML: experiment.stage });
  stage.tabIndex = 0; // The preview can scroll, so the keyboard must reach it.
  stage.setAttribute("role", "group");
  const target = stage.querySelector("[data-target]");
  const { list, cells, cssTitle } = answers();
  const note = make("p", { className: "note" });
  const reset = make("button", { type: "button" });

  const selects = experiment.controls.map((control, i) => {
    const select = make("select", {}, ...control.choices.map((choice, n) =>
      make("option", { value: n }, experiment.project ? choice[0].replace(/^(bg|text)-/, "") : withPixels(Object.values(choice[2])[0]))));
    select.value = chosen[i];
    const name = make("span");
    controls.append(make("label", {}, name, select));
    select.addEventListener("change", () => {
      chosen[i] = Number(select.value);
      update();
    });
    return { select, name };
  });
  const isIcelandic = icelandic;
  const readout = readouts[place.dataset.experiment];
  const measured = make("p", { className: "measured-now" });
  // A narrow preview, so that "wrap" can be seen on every screen
  const narrow = make("input", { type: "checkbox" });
  if (isIcelandic && place.dataset.experiment === "flexbox") {
    controls.append(make("label", { className: "check" }, narrow, "Mjótt sýni"));
    narrow.addEventListener("change", () => update());
  }
  controls.append(reset);
  reset.addEventListener("click", () => {
    narrow.checked = false;
    experiment.controls.forEach((control, i) => {
      chosen[i] = control.start;
      selects[i].select.value = control.start;
    });
    update();
  });

  function update() {
    icelandic = isIcelandic;
    stage.classList.toggle("narrow-stage", narrow.checked);
    const choices = experiment.controls.map((control, i) => control.choices[chosen[i]]);
    const all = experiment.base ? [experiment.base, ...choices] : choices;
    const css = Object.assign({}, ...all.map((c) => c[2]));
    Object.entries(css).forEach(([property, value]) => target.style.setProperty(property, value));

    cells.Tailwind.textContent = all.map((c) => c[0]).join(" ");
    const missing = all.filter((c) => c[1] === null);
    const names = all.map((c) => c[1]).filter(Boolean).join(" ");
    cells.Bootstrap.textContent = [
      names,
      ...missing.map((c) => `${say(words.none)}: ${Object.entries(c[2]).map((x) => x.join(": ")).join("; ")}`),
      ...(icelandic ? missing.filter((c) => c[3]).map((c) => `Viðbót verkefnisins: ${c[3]}`) : []),
      experiment.similar ? `${say(words.similar)}: ${experiment.similar(chosen[0] + 1)}` : "",
    ].filter(Boolean).join("\n");
    if (icelandic && experiment.project) Object.values(cells).slice(0, 2).forEach((cell) => { cell.textContent = `Viðbót verkefnisins: ${cell.textContent}`; });
    if (icelandic && all.some((c) => c[0].includes("["))) cells.Tailwind.textContent += "\nHornklofarnir merkja sérsniðið gildi.";
    cells.css.textContent = Object.entries(css).map(([p, v]) => `${p}: ${v};`).join("\n");

    // Text that depends on the chosen language
    cssTitle.textContent = say(words.css);
    reset.textContent = say(words.reset);
    stage.setAttribute("aria-label", say(words.preview));
    selects.forEach(({ name }, i) => (name.textContent = say(experiment.controls[i].label)));
    let message = experiment.note ? say(experiment.note) : "";
    if (experiment.project) {
      const ratio = contrast(css["background-color"], css.color);
      // Round down, so 4.49 is never shown as 4.5.
      const shown = (Math.floor(ratio * 10) / 10).toFixed(1).replace(".", icelandic ? "," : ".");
      message = `${say(words.contrast)} ${shown}:1, ${say(ratio >= 4.5 ? words.enough : words.tooLow)}. ${message}`;
    }
    note.textContent = message;
    note.hidden = !message;
    // 0 means that this language is hidden now, so there is nothing to measure.
    if (isIcelandic && target.offsetWidth) {
      const root = parseFloat(getComputedStyle(document.documentElement).fontSize);
      measured.textContent = readout ? readout(target) + (root === 16 ? "" : ` Grunnletrið í vafranum þínum er ${px(root)}, svo mælingin víkur frá tölum sem miða við 16 px.`) : "";
    }
    measured.hidden = !measured.textContent;
  }

  place.replaceChildren(controls, stage, ...(isIcelandic ? [measured] : []), list, note);
  document.addEventListener("languagechange", update);
  window.addEventListener("resize", update);
  update();
}

function drawBreakpoints(place) {
  const start = 700;
  const name = make("span");
  const slider = make("input", { type: "range", min: 320, max: 1600, step: 1, value: start });
  const reset = make("button", { type: "button" });
  const isIcelandic = icelandic;
  const number = make("input", { type: "number", min: 320, max: 1600, step: 1, value: start });
  const exact = isIcelandic ? [make("label", {}, "Nákvæm breidd í pixlum", number)] : [];
  const controls = make("div", { className: "controls" }, make("label", {}, name, slider), ...exact, reset);
  const grid = make("div", {}, ...[1, 2, 3, 4, 5, 6].map((n) => make("span", { className: "item" }, String(n))));
  grid.style.cssText = "display:grid;gap:.5rem;padding:.5rem;background:#fff;margin:auto";
  const stage = make("div", { className: "stage" }, grid);
  const { list, cells, cssTitle } = answers();
  const note = make("p", { className: "note" });

  function update() {
    icelandic = isIcelandic;
    if (document.activeElement !== number) number.value = slider.value;
    const width = Number(slider.value);
    const columns = width >= 1024 ? 3 : width >= 768 ? 2 : 1;
    grid.style.width = `${(width / 1600) * 100}%`;
    grid.style.gridTemplateColumns = `repeat(${columns}, minmax(0, 1fr))`;
    const active = (framework) =>
      Object.entries(breakpoints[framework]).filter(([, min]) => width >= min).map(([key, min]) => `${key} (${min}px)`).join(", ") || say(words.noneActive);
    cells.Tailwind.textContent = `grid md:grid-cols-2 lg:grid-cols-3\n${say(words.active)}: ${active("Tailwind")}`;
    cells.Bootstrap.textContent = `row row-cols-1 row-cols-md-2 row-cols-lg-3\n${say(words.active)}: ${active("Bootstrap")}`;
    cells.css.textContent = "@media (min-width: 768px) { … 2 }\n@media (min-width: 1024px) { … 3 }";
    cssTitle.textContent = say(words.css);
    name.textContent = `${say(words.width)}: ${width}px`;
    slider.setAttribute("aria-valuetext", `${width}px`);
    reset.textContent = say(words.reset);
    note.textContent = say([
      "The lists show each framework's normal breakpoints. Between 992 and 1024 pixels only Bootstrap has reached lg. In this project we gave Bootstrap the same numbers as Tailwind, and the picture follows those.",
      "Listarnir sýna sjálfgefin mörk hvors ramma. Frá 992 og upp í 1023 pixla er lg aðeins virkt í lista Bootstrap. Í þessu verkefni fékk Bootstrap sömu mörk og Tailwind og sýnið fylgir þeim.",
    ]);
  }

  slider.addEventListener("input", update);
  number.addEventListener("change", () => {
    slider.value = number.value || slider.value;
    number.value = slider.value;
    update();
  });
  reset.addEventListener("click", () => {
    slider.value = start;
    number.value = start;
    update();
  });
  place.replaceChildren(controls, stage, list, note);
  document.addEventListener("languagechange", update);
  update();
}

document.querySelectorAll("[data-experiment]").forEach((place) => {
  const name = place.dataset.experiment;
  icelandic = place.closest(".is") !== null;
  if (name === "breakpoints") drawBreakpoints(place);
  else drawExperiment(place, experiments[name]);
});

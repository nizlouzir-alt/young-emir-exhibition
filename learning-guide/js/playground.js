// Draws the experiments in chapter 6 from playground-data.js.
const say = (text) => text[document.documentElement.dataset.lang === "is" ? 1 : 0];
const words = {
  preview: ["Preview", "Sýnishorn"],
  reset: ["Reset", "Endurstilla"],
  none: ["No direct class", "Enginn beinn klasi"],
  similar: ["Similar result", "Svipuð útkoma"],
  contrast: ["Contrast", "Litaskil"],
  enough: ["enough for normal text", "nóg fyrir venjulegan texta"],
  tooLow: ["too low for normal text (needs 4.5:1)", "of lítil fyrir venjulegan texta (þarf 4,5:1)"],
  width: ["Screen width", "Skjábreidd"],
  active: ["Active breakpoints", "Virk breakpoints"],
  noneActive: ["none yet", "engin enn"],
  css: ["Native CSS", "Venjulegt CSS"],
};

// Creates an element. Example: make("p", { className: "note" }, "Text")
function make(name, properties = {}, ...children) {
  const element = Object.assign(document.createElement(name), properties);
  element.append(...children);
  return element;
}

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
      make("option", { value: n }, experiment.project ? choice[0].replace(/^(bg|text)-/, "") : Object.values(choice[2])[0])));
    select.value = chosen[i];
    const name = make("span");
    controls.append(make("label", {}, name, select));
    select.addEventListener("change", () => {
      chosen[i] = Number(select.value);
      update();
    });
    return { select, name };
  });
  controls.append(reset);
  reset.addEventListener("click", () => {
    experiment.controls.forEach((control, i) => {
      chosen[i] = control.start;
      selects[i].select.value = control.start;
    });
    update();
  });

  function update() {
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
      experiment.similar ? `${say(words.similar)}: ${experiment.similar(chosen[0] + 1)}` : "",
    ].filter(Boolean).join("\n");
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
      const shown = (Math.floor(ratio * 10) / 10).toFixed(1);
      message = `${say(words.contrast)} ${shown}:1, ${say(ratio >= 4.5 ? words.enough : words.tooLow)}. ${message}`;
    }
    note.textContent = message;
    note.hidden = !message;
  }

  place.replaceChildren(controls, stage, list, note);
  document.addEventListener("languagechange", update);
  update();
}

function drawBreakpoints(place) {
  const start = 700;
  const name = make("span");
  const slider = make("input", { type: "range", min: 320, max: 1600, step: 1, value: start });
  const reset = make("button", { type: "button" });
  const controls = make("div", { className: "controls" }, make("label", {}, name, slider), reset);
  const grid = make("div", {}, ...[1, 2, 3, 4, 5, 6].map((n) => make("span", { className: "item" }, String(n))));
  grid.style.cssText = "display:grid;gap:.5rem;padding:.5rem;background:#fff;margin:auto";
  const stage = make("div", { className: "stage" }, grid);
  const { list, cells, cssTitle } = answers();
  const note = make("p", { className: "note" });

  function update() {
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
      "Listarnir sýna venjuleg breakpoints hvors framework. Á milli 992 og 1024 pixla er aðeins Bootstrap komið í lg. Í þessu verkefni fékk Bootstrap sömu tölur og Tailwind og myndin fylgir þeim.",
    ]);
  }

  slider.addEventListener("input", update);
  reset.addEventListener("click", () => {
    slider.value = start;
    update();
  });
  place.replaceChildren(controls, stage, list, note);
  document.addEventListener("languagechange", update);
  update();
}

document.querySelectorAll("[data-experiment]").forEach((place) => {
  const name = place.dataset.experiment;
  if (name === "breakpoints") drawBreakpoints(place);
  else drawExperiment(place, experiments[name]);
});

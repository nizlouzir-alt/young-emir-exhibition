// The interactive examples in chapters 1-5, 7 and 8. The HTML is in src/live-chapters.js.

// Shows an example when its setup works. If it fails, the text is still complete.
function start(name, setup) {
  const place = document.querySelector(`[data-live="${name}"]`);
  if (!place) return;
  try {
    setup(place);
    place.hidden = false;
  } catch (error) {
    console.error(`Example "${name}" could not start`, error);
  }
}

// Runs now and every time another radio button is chosen.
function onChoice(place, use) {
  place.addEventListener("change", (event) => event.target.type === "radio" && use(event.target.value));
  use(place.querySelector("input:checked").value); // The browser may remember an old choice.
}

// Writes only when the text changes, so screen readers do not repeat it.
const write = (element, text) => { if (element.textContent !== text) element.textContent = text; };

// Buttons where one is chosen and shows its panel
function panels(place, changed = () => {}) {
  const buttons = place.querySelectorAll("[data-choose]");
  buttons.forEach((button) => button.addEventListener("click", () => {
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    place.querySelectorAll("[data-panel]").forEach((p) => { p.hidden = p.dataset.panel !== button.dataset.choose; });
    changed();
  }));
}

// One step at a time. list() returns the list that is shown now.
function stepper(place, list) {
  const button = place.querySelector("[data-next]");
  const status = place.querySelector(".step-controls [data-status]");
  let current = 0;
  const show = () => {
    const steps = [...list().children];
    steps.forEach((step, i) => { step.hidden = i > current; });
    steps.forEach((step, i) => step.classList.toggle("current", i === current));
    place.querySelectorAll("[data-place]").forEach((folder) => {
      folder.firstElementChild.classList.toggle("here", Number(folder.dataset.place) === current && !folder.dataset.off);
    });
    write(button, current === steps.length - 1 ? "Byrja aftur" : "Næsta skref");
    write(status, `Skref ${current + 1} af ${steps.length}`);
  };
  button.addEventListener("click", () => {
    current = (current + 1) % list().children.length;
    show();
  });
  show();
  return () => { current = 0; show(); };
}

// A slider, a number field and buttons that all set the same width
function widthControl(place, use) {
  const slider = place.querySelector("[data-width]");
  const number = place.querySelector("[data-number]");
  const set = (value) => {
    slider.value = value;
    number.value = slider.value;
    slider.setAttribute("aria-valuetext", `${slider.value} pixlar`);
    place.querySelectorAll("[data-try]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.try === slider.value)));
    use(Number(slider.value));
  };
  slider.addEventListener("input", () => set(slider.value));
  number.addEventListener("change", () => set(number.value || slider.value));
  place.querySelectorAll("[data-try]").forEach((b) => b.addEventListener("click", () => set(b.dataset.try)));
  set(slider.defaultValue);
}

// ---------- Chapter 1: main button or second button ----------
start("button", (place) => onChoice(place, (kind) => {
  write(place.querySelector("[data-name]"), `btn-${kind}`);
  place.querySelectorAll("[data-rule]").forEach((rule) => { rule.hidden = rule.dataset.rule !== kind; });
  place.querySelector("[data-button]").className = `sample-button ${kind}`;
  write(place.querySelector("[data-status]"), kind === "primary"
    ? "Aðalhnappur: rauður bakgrunnur og ljós texti. Tengillinn vísar á #heimsokn."
    : "Aukahnappur: drapplitaður bakgrunnur og dökkur texti. Tengillinn vísar áfram á #heimsokn.");
}));

// ---------- Chapter 2: the way to a file, and the build ----------
["path", "build"].forEach((name) => start(name, (place) => {
  const list = place.querySelector(".path");
  let again = () => {};
  onChoice(place, (folder) => {
    place.querySelectorAll("[data-folder]").forEach((e) => write(e, folder));
    place.querySelectorAll("[data-only]").forEach((e) => { e.hidden = e.dataset.only !== folder; });
    place.querySelectorAll("[data-folder-place]").forEach((e) => { e.dataset.off = e.dataset.folderPlace === folder ? "" : "off"; });
    again();
  });
  again = stepper(place, () => list);
}));

// ---------- Chapters 3 and 4: a small picture of a window ----------
function drawWindow(place, width, full, columns, sides) {
  const page = place.querySelector("[data-page]");
  page.style.width = `${(width / full) * 100}%`;
  page.style.setProperty("--sides", `${(sides / width) * 100}%`);
  place.querySelector("[data-cards]").style.gridTemplateColumns = `repeat(${columns}, minmax(0, 1fr))`;
}

start("cards", (place) => {
  let width = 0;
  const cell = (name, on, text) => write(place.querySelector(`[data-${name}]`), on ? `Gildir: ${text}` : "Gildir ekki við þessa breidd");
  const show = () => {
    if (!width) return;
    const columns = width >= 768 ? 3 : 1;
    const sides = width >= 1024 ? 80 : width >= 768 ? 40 : 24;
    drawWindow(place, width, 1280, columns, sides);
    cell("columns", columns === 3, "þrír dálkar");
    cell("px6", sides === 24, "24 px hvorum megin");
    cell("px10", sides === 40, "40 px hvorum megin");
    cell("px20", sides === 80, "80 px hvorum megin");
    write(place.querySelector("[data-status]"), `Við ${width} pixla: ${columns === 3 ? "þrjú spjöld í röð" : "eitt spjald í röð"} og ${sides} pixla bil hvorum megin.`);
  };
  widthControl(place, (value) => { width = value; show(); });
  onChoice(place, (chosen) => { place.querySelector("[data-page]").dataset.mark = chosen; });
});

start("marks", (place) => {
  let width = 0;
  let limit = 992;
  const show = () => {
    if (!width) return;
    drawWindow(place, width, 1100, width >= limit ? 2 : 1, 24);
    [992, 1024].forEach((min) => write(place.querySelector(`[data-state="${min}"]`), width >= min ? "Virkt" : "Óvirkt"));
    write(place.querySelector("[data-status]"), `Við ${width} pixla sýnir myndin ${width >= limit ? "tvo dálka" : "einn dálk"}.`);
  };
  widthControl(place, (value) => { width = value; show(); });
  onChoice(place, (value) => { limit = Number(value); show(); });
});

start("question", (place) => {
  const button = place.querySelector("[aria-controls]");
  const answer = place.querySelector("#sample-answer");
  button.addEventListener("click", () => {
    const open = answer.hidden;
    answer.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    write(place.querySelector("[data-expanded]"), String(open));
    write(place.querySelector("[data-status]"), open ? "Svarið sést og aria-expanded er true." : "Svarið er falið og aria-expanded er false.");
  });
});

// ---------- Chapter 5 ----------
start("ten-parts", (place) => panels(place));

// Buttons that choose which version of the code is shown. Without JavaScript both are.
document.querySelectorAll("[data-versions]").forEach((place) => {
  const group = document.createElement("div");
  group.className = "choices version-choices";
  group.setAttribute("role", "group");
  group.setAttribute("aria-label", "Veldu kóða til að skoða");
  const versions = [...place.querySelectorAll("[data-version]")];
  const buttons = [...versions.map((v) => v.dataset.version), "Báðar útgáfur"].map((name) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = name;
    button.addEventListener("click", () => show(name));
    return button;
  });
  function show(name) {
    const both = name === "Báðar útgáfur";
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.textContent === name)));
    versions.forEach((v) => { v.hidden = !both && v.dataset.version !== name; });
    place.classList.toggle("both", both);
  }
  group.append(...buttons);
  place.prepend(group);
  show("Tailwind");
});

start("motion", (place) => {
  const image = place.querySelector("[data-moving]");
  const button = place.querySelector("[data-play]");
  const status = place.querySelector("[data-status]");
  button.addEventListener("click", () => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    image.getAnimations().forEach((a) => a.cancel());
    image.style.transform = "rotate(0deg)";
    if (!calm) image.animate([{ transform: "rotate(-5deg)" }, { transform: "rotate(0deg)" }], { duration: 500, easing: "cubic-bezier(0.4, 0, 0.2, 1)" });
    status.textContent = calm
      ? "Myndin er bein. Milliskrefunum er sleppt því tækið þitt biður um minni hreyfingu."
      : "Myndin réttist af á hálfri sekúndu og er nú bein.";
    write(button, "Spila aftur");
  });
});

start("theme", (place) => {
  const colours = JSON.parse(place.dataset.colours);
  const light = (hex) => {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contrast = (a, b) => {
    const [x, y] = [light(a), light(b)].sort((m, n) => n - m);
    return (Math.floor(((x + 0.05) / (y + 0.05)) * 10) / 10).toFixed(1).replace(".", ",");
  };
  onChoice(place, (theme) => {
    const names = theme === "dark" ? { background: "ink", text: "sand", ring: "candle" } : { background: "sand", text: "ink", ring: "brick" };
    const css = { background: "background-color", text: "color", ring: "outline-color" };
    const sample = place.querySelector("[data-sample]");
    for (const [key, name] of Object.entries(names)) {
      sample.style.setProperty(`--${key}`, colours[name]);
      place.querySelector(`[data-names="${key}"]`).innerHTML = `<code>--color-${name}</code> í @theme<br><code>$${name}</code> í Sass`;
      place.querySelector(`[data-css="${key}"]`).innerHTML = `<code>${css[key]}: ${colours[name]}</code> <span class="chip" style="background:${colours[name]}"></span>`;
    }
    write(place.querySelector("[data-status]"), `Litaskil texta og bakgrunns eru ${contrast(colours.ink, colours.sand)}:1. Litaskil útlínu og bakgrunns eru ${contrast(colours[names.ring], colours[names.background])}:1.`);
  });
});

// ---------- Chapter 7: the sizes as bars ----------
start("sizes", (place) => onChoice(place, (kind) => {
  place.querySelectorAll("[data-sizes]").forEach((chart) => { chart.hidden = chart.dataset.sizes !== kind; });
  write(place.querySelector("[data-status]"), kind === "zip" ? "Þjappaðar stærðir eru sýndar." : "Óþjappaðar stærðir eru sýndar.");
}));

// ---------- Chapter 8 ----------
start("problems", (place) => {
  let again = () => {};
  panels(place, () => again());
  again = stepper(place, () => place.querySelector("[data-panel]:not([hidden]) .path"));
});

// The examples change the height of the page. If the address points to a
// section, go there again when everything is in place.
window.addEventListener("load", () => {
  const [visit] = performance.getEntriesByType("navigation");
  if (location.hash && visit?.type === "navigate") document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
});

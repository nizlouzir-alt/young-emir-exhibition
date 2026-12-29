// The interactive examples in chapter 0. The HTML is in src/live.js.

// Runs the setup of one example. If it works, the example replaces the reading
// version. If it fails, the reading version stays.
function start(name, setup) {
  const examples = document.querySelectorAll(`[data-live="${name}"]`);
  try {
    setup(examples[0]);
  } catch (error) {
    console.error(`Example "${name}" could not start`, error);
    return;
  }
  examples.forEach((e) => { e.hidden = false; });
  document.querySelectorAll(`[data-reading="${name}"]`).forEach((e) => { e.hidden = true; });
}

// 1 pixill, 2 pixlar, 21 pixill
const pixels = (n) => `${String(n).replace(".", ",")} ${n % 10 === 1 && n % 100 !== 11 ? "pixill" : "pixlar"}`;

// Calls the function now and every time another radio button is chosen.
function onChoice(place, use) {
  place.addEventListener("change", (event) => use(event.target.value));
  const chosen = place.querySelector("input:checked"); // The browser may remember an old choice.
  use(chosen.value);
}

// ---------- One step at a time ----------
document.querySelectorAll("[data-steps]").forEach((place) => {
  const steps = [...place.querySelectorAll("ol > li")];
  const button = place.querySelector("[data-next]");
  const status = place.querySelector("[data-status]");
  let current = 0;
  const show = () => {
    steps.forEach((step, i) => {
      step.hidden = i > current;
      step.classList.toggle("current", i === current);
    });
    place.querySelectorAll("[data-place]").forEach((folder) => {
      const here = Number(folder.dataset.place) === current;
      folder.firstElementChild.classList.toggle("here", here);
    });
    button.textContent = current === steps.length - 1 ? "Byrja aftur" : "Næsta skref";
  };
  button.addEventListener("click", () => {
    current = (current + 1) % steps.length;
    show();
    status.textContent = `Skref ${current + 1} af ${steps.length}: ${steps[current].innerText.trim()}`;
  });
  show();
  place.querySelector(".step-controls").hidden = false;
});

// ---------- Mark the heading, the paragraph or the whole card ----------
["parts-html", "parts-element"].forEach((name) => start(name, (place) => {
  const buttons = place.querySelectorAll("[data-choose]");
  const choose = (part) => {
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.choose === part)));
    place.querySelectorAll("[data-part]").forEach((e) => {
      const chosen = e.dataset.part === part;
      e.classList.toggle("chosen", chosen);
      e.querySelector(":scope > .label").hidden = !chosen;
    });
  };
  buttons.forEach((b) => b.addEventListener("click", () => choose(b.dataset.choose)));
  choose("heading");
}));

// ---------- The words on a link ----------
start("link", (place) => onChoice(place, (text) => {
  place.querySelectorAll("[data-text]").forEach((e) => { e.textContent = text; });
}));

// ---------- The colour of a heading ----------
start("colour", (place) => onChoice(place, (colour) => {
  place.querySelector("[data-heading]").style.color = colour;
  place.querySelector("[data-value]").textContent = colour;
}));

// ---------- px and rem ----------
// rem follows the <html> element, so the example needs a page of its own.
start("rem", (place) => {
  const frame = document.createElement("iframe");
  frame.title = "Tveir kassar, annar með 24px og hinn með 1.5rem í innra bil";
  frame.srcdoc = `<!DOCTYPE html><html lang="is"><head><meta charset="utf-8"><title>px og rem</title><style>
    body { margin: 0; display: grid; gap: 12px; font: 16px/1.5 system-ui, sans-serif; color: #1e1a16; }
    div { box-sizing: border-box; border: 2px solid #1e1a16; background: linear-gradient(#e4d6b5, #e4d6b5) content-box, #d99a8c; }
    #px { padding: 24px; } #rem { padding: 1.5rem; }
  </style></head><body><div id="px">padding: 24px</div><div id="rem">padding: 1.5rem</div></body></html>`;
  const show = (size) => {
    const page = frame.contentDocument;
    const boxes = ["px", "rem"].map((id) => page?.getElementById(id));
    if (!boxes[0]) return; // Not loaded yet
    page.documentElement.style.fontSize = `${size}px`;
    boxes.forEach((box) => { place.querySelector(`[data-${box.id}]`).textContent = pixels(parseFloat(frame.contentWindow.getComputedStyle(box).paddingLeft)); });
    place.querySelector("[data-root]").textContent = size;
    frame.style.height = `${page.body.offsetHeight}px`;
  };
  const chosen = () => place.querySelector("input:checked").value;
  frame.addEventListener("load", () => show(chosen()));
  window.addEventListener("resize", () => show(chosen()));
  document.addEventListener("languagechange", () => show(chosen()));
  place.querySelector("[data-frame]").append(frame);
  onChoice(place, show);
});

// ---------- The same class on both groups ----------
start("class", (place) => {
  const button = place.querySelector("[data-both]");
  button.addEventListener("click", () => {
    const both = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(both));
    place.querySelector("[data-second]").classList.toggle("plaster", both);
    place.querySelector("[data-class]").hidden = !both;
    place.querySelector("[data-status]").textContent = both
      ? "Báðir hóparnir eru með klasann og fá sama bakgrunn."
      : "Aðeins fyrri hópurinn er með klasann.";
  });
});

// ---------- A menu that opens and closes ----------
start("menu", (place) => {
  const button = place.querySelector("[aria-controls]");
  const menu = place.querySelector("#example-menu");
  const setOpen = (open) => {
    button.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;
  };
  button.addEventListener("click", () => setOpen(menu.hidden));
  place.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || menu.hidden) return;
    setOpen(false);
    button.focus();
  });
});

// ---------- Exercise: the space inside card B ----------
start("spacing", (place) => {
  const A = 8, START = 24;
  const slider = place.querySelector("#space-b");
  const paddings = JSON.parse(place.dataset.paddings);
  const write = (name, text) => place.querySelectorAll(`[data-${name}]`).forEach((e) => { e.textContent = text; });
  const none = "Enginn samsvarandi klasi í bilakvarðanum";

  const show = () => {
    const b = Number(slider.value);
    for (const [name, size] of [["A", A], ["B", b]]) {
      place.querySelector(`[data-card="${name}"]`).style.setProperty("--space", `${size}px`);
      write(`size="${name}"`, pixels(size));
    }
    slider.setAttribute("aria-valuetext", pixels(b));
    write("css", `${b}px`);
    write("rem", b ? `${b / 16}rem` : "0");
    write("difference", b === A ? "Enginn. Bilið er jafnt á báðum spjöldum."
      : `${pixels(Math.abs(b - A))}. ${b === 2 * A ? "Bilið á B er tvöfalt meira en á A." : `Bilið er meira á ${b > A ? "B" : "A"}.`}`);
    // One step in Tailwind is 4 pixels, and quarter steps are allowed.
    write("tailwind", `p-${b / 4}`);
    write("bootstrap", Object.keys(paddings).length ? paddings[b] ?? none : "Ekki staðfest");
  };

  slider.addEventListener("input", () => {
    place.querySelector("[data-status]").textContent = "";
    show();
  });
  place.querySelector("[data-reset]").addEventListener("click", () => {
    slider.value = START;
    show();
    place.querySelector("[data-status]").textContent = `Innra bil á spjaldi B er aftur ${pixels(START)}.`;
  });
  slider.value = START; // Some browsers remember the last value.
  show();
});

// The examples change the height of the page. If the address points to a
// section, such as #s-card, go there again when everything is in place.
window.addEventListener("load", () => {
  const [visit] = performance.getEntriesByType("navigation");
  if (location.hash && visit?.type === "navigate") document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
});

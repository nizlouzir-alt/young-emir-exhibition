// Vanilla JavaScript for the Bootstrap version. Used by both pages.
// Bootstrap opens and closes the menu and the questions by itself, using the
// data-bs-* attributes in the HTML. Here we only add what it does not do.

// ---------- Mobile menu ----------
const menuButton = document.querySelector(".navbar-toggler");
const menu = document.querySelector("#valmynd");
const collapse = new bootstrap.Collapse(menu, { toggle: false });

function setIcon(name) {
  menuButton.querySelector("use").setAttribute("href", `../assets/icons/ui.svg#${name}`);
}

// Bootstrap sends these events when the menu opens and closes.
menu.addEventListener("show.bs.collapse", () => setIcon("close"));
menu.addEventListener("hide.bs.collapse", () => setIcon("menu"));

// Close the menu after choosing a link.
menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) collapse.hide();
});

// Close with Escape and move focus back to the button.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("show")) {
    collapse.hide();
    menuButton.focus();
  }
});

// ---------- Close-up of the painting ----------
// scale: how much larger. x and y: the point that stays still, in percent.
const details = {
  heild: { scale: 1, x: 50, y: 50, text: "Olía á striga, 45,5 × 90 sentimetrar. Frummyndin er í Louvre Abu Dhabi." },
  bokin: { scale: 2.8, x: 27, y: 75, text: "Hann styður hönd undir kinn og fylgir línunum með fingrinum." },
  flisarnar: { scale: 2.6, x: 61, y: 40, text: "Sexhyrndar, blágrænar flísar. Rýmið er ímyndað: málarinn setti það saman úr ólíkum hlutum." },
  skotid: { scale: 2.2, x: 100, y: 12, text: "Tvær bækur halla sér upp að hliðinni í útskornu skoti." },
  kertid: { scale: 1.9, x: 0, y: 33, text: "Stórt kerti í dökkum stjaka, með skrautlegu mynstri neðst." },
  teppid: { scale: 2.4, x: 33, y: 100, text: "Mynstrað teppi og rauður púði með svörtum skúfum." },
  undirskriftin: { scale: 4, x: 0, y: 53, text: "Nafn málarans og ártalið 1878 standa á veggnum við hliðina á kertinu." },
};

const detailChoices = document.querySelector("[data-details]");

// The close-up is only on the landing page, so check that it exists first.
if (detailChoices) {
  const image = document.querySelector("[data-detail-image]");
  const text = document.querySelector("[data-detail-text]");

  detailChoices.addEventListener("change", (event) => {
    const detail = details[event.target.value];
    image.style.transformOrigin = `${detail.x}% ${detail.y}%`;
    image.style.transform = `scale(${detail.scale})`;
    text.textContent = detail.text;
  });
}

// ---------- Ticket ----------
// weekday: 0 is Sunday and 6 is Saturday. No weekday means every day.
const visits = {
  leidsogn: { weekday: 6, time: "14", text: "Leiðsögn um málverkið." },
  teiknistund: { weekday: 3, time: "17", text: "Teiknistund fyrir framan málverkið." },
  fjolskyldustund: { weekday: 0, time: "11", text: "Fjölskyldustund með ratleik." },
  "eigin-vegum": { time: "10 til 17", text: "Skoðaðu sýninguna á þínum hraða." },
};

const dayNames = [
  "Sunnudagur", "Mánudagur", "Þriðjudagur", "Miðvikudagur",
  "Fimmtudagur", "Föstudagur", "Laugardagur",
];
const monthNames = [
  "janúar", "febrúar", "mars", "apríl", "maí", "júní",
  "júlí", "ágúst", "september", "október", "nóvember", "desember",
];

// Months are counted from 0, so 0 is January and 2 is March.
const firstDay = new Date(2027, 0, 15);
const lastDay = new Date(2027, 2, 30);

// Returns the first possible day after today, or null when the exhibition is over.
function nextVisit(visit, today = new Date()) {
  const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
  const day = tomorrow > firstDay ? tomorrow : new Date(firstDay);
  if (visit.weekday !== undefined) {
    while (day.getDay() !== visit.weekday) day.setDate(day.getDate() + 1);
  }
  return day <= lastDay ? day : null;
}

const form = document.querySelector("[data-ticket-form]");

// The form is only on the landing page, so check that it exists first.
if (form) {
  const nameInput = form.elements.nafn;
  const nameError = form.querySelector("[data-name-error]");

  form.addEventListener("submit", (event) => {
    event.preventDefault(); // Stay on the page: nothing is sent anywhere.

    const name = nameInput.value.trim();
    if (!name) {
      // is-invalid is Bootstrap's class. It shows the error text below the field.
      nameInput.classList.add("is-invalid");
      nameInput.setAttribute("aria-invalid", "true");
      nameError.textContent = "Skrifaðu nafn til að fá miða.";
      nameInput.focus();
      return;
    }
    nameInput.classList.remove("is-invalid");
    nameInput.removeAttribute("aria-invalid");
    nameError.textContent = "";

    const visit = visits[form.elements.heimsokn.value];
    const date = nextVisit(visit);

    // textContent shows the name as plain text, never as HTML.
    document.querySelector("[data-ticket-name]").textContent = name;
    document.querySelector("[data-ticket-date]").textContent = date
      ? `${dayNames[date.getDay()]} ${date.getDate()}. ${monthNames[date.getMonth()]} kl. ${visit.time}`
      : "Sýningunni er lokið";
    document.querySelector("[data-ticket-text]").textContent = date
      ? `${visit.text} Ókeypis aðgangur.`
      : "Síðasti sýningardagur var 30. mars 2027.";
  });
}

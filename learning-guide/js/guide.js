// Language buttons, search, copy buttons and the table of contents.
const isIcelandic = () => document.documentElement.dataset.lang === "is";

// ---------- Language ----------
const languageButtons = document.querySelectorAll("[data-set-lang]");

function markLanguage() {
  const current = document.documentElement.dataset.lang;
  languageButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.setLang === current)));
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showLanguage(button.dataset.setLang);
    try {
      localStorage.setItem("guide-language", button.dataset.setLang);
    } catch {
      // Saving is blocked: the choice still works on this page.
    }
    markLanguage();
    document.dispatchEvent(new Event("languagechange"));
  });
});
markLanguage();

// ---------- Search ----------
const searchForm = document.querySelector("[data-search]");
const searchInput = searchForm.querySelector("input");
const results = searchForm.querySelector("[data-results]");
const searchStatus = searchForm.querySelector("[data-search-status]");

function findSections(query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return searchIndex
    .filter((section) => isIcelandic() || !section.onlyIcelandic)
    .map((section) => {
      const title = `${section.en} ${section.is} ${section.also}`.toLowerCase();
      const found = words.every((w) => title.includes(w) || section.text.includes(w));
      // A word in the title counts more than a word in the text.
      const score = words.filter((w) => title.includes(w)).length;
      return { section, found, score };
    })
    .filter((r) => r.found)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12)
    .map((r) => r.section);
}

function showResults() {
  const query = searchInput.value.trim();
  const found = findSections(query);
  results.replaceChildren(
    ...found.map((section) => {
      const link = document.createElement("a");
      link.href = section.url;
      link.textContent = isIcelandic() ? section.is : section.en;
      const chapter = document.createElement("small");
      chapter.textContent = `${isIcelandic() ? "Kafli" : "Chapter"} ${section.chapter}`;
      link.append(chapter);
      return link;
    }),
  );
  const message = found.length
    ? `${found.length} ${isIcelandic() ? "niðurstöður" : "results"}`
    : isIcelandic() ? "Ekkert fannst. Prófaðu annað orð." : "Nothing found. Try another word.";
  if (query && !found.length) {
    const empty = document.createElement("p");
    empty.textContent = message;
    results.append(empty);
  }
  searchStatus.textContent = query ? message : "";
  results.hidden = !query;
}

searchInput.addEventListener("input", showResults);
searchInput.addEventListener("focus", showResults);
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  results.querySelector("a")?.click(); // Enter opens the first result.
});
searchForm.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    results.hidden = true;
    searchInput.focus();
    results.hidden = true;
  }
});
document.addEventListener("click", (event) => {
  if (!searchForm.contains(event.target) || event.target.closest("[data-results] a")) results.hidden = true;
});
searchForm.addEventListener("focusout", (event) => {
  if (event.relatedTarget && !searchForm.contains(event.relatedTarget)) results.hidden = true;
});

// ---------- Copy buttons ----------
document.querySelectorAll("[data-copy]").forEach((button) => {
  const label = button.innerHTML;
  button.addEventListener("click", async () => {
    const code = button.closest(".code").querySelector("code").textContent;
    try {
      await navigator.clipboard.writeText(code);
      button.textContent = isIcelandic() ? "Afritað" : "Copied";
    } catch {
      button.textContent = isIcelandic() ? "Tókst ekki" : "Could not copy";
    }
    setTimeout(() => (button.innerHTML = label), 2000);
  });
});

// ---------- Chapter list: closed at first on small screens ----------
const chapterList = document.querySelector("[data-chapters]");
const wide = window.matchMedia("(min-width: 64rem)");
const setChapterList = () => (chapterList.open = wide.matches);
wide.addEventListener("change", setChapterList);
setChapterList();

// ---------- Table of contents: mark the section being read ----------
const tocLinks = [...document.querySelectorAll(".toc a")];
if (tocLinks.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.find((e) => e.isIntersecting);
      if (!visible) return;
      tocLinks.forEach((a) => a.classList.toggle("now", a.hash === `#${visible.target.id}`));
    },
    { rootMargin: "-80px 0px -70% 0px" },
  );
  document.querySelectorAll("main section").forEach((s) => observer.observe(s));
}

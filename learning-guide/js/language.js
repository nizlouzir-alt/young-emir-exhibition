// Runs before the page is drawn, so the right language shows at once.
// localStorage can be blocked by the browser. Then Icelandic is used.
function savedLanguage() {
  try {
    return localStorage.getItem("guide-language") === "en" ? "en" : "is";
  } catch {
    return "is";
  }
}

function showLanguage(language) {
  document.documentElement.lang = language;
  document.documentElement.dataset.lang = language;
}

showLanguage(savedLanguage());

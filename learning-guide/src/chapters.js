// The order of the chapters and the three groups in the menu.
import { readFileSync } from "node:fs";
import { readChapter } from "../../tools/markdown.js";
import * as frameworks from "./frameworks.js";
import { environment } from "./fundamentals.js";
import tailwind from "./tailwind.js";
import bootstrap from "./bootstrap.js";
import components from "./components.js";
import practice from "./practice.js";
import comparison from "./comparison.js";
import lessons from "./lessons.js";

const start = ["Start here", "Byrjaðu hér"];
const explanations = ["Technical explanations", "Tæknilegar útskýringar"];
const compare = ["Comparison", "Samanburður á útfærslum"];
const exercises = ["Interactive exercises", "Gagnvirkar æfingar"];
const summary = ["Summary", "Samantekt"];

// Chapters in the new template are written as Markdown, one file per language.
const text = (name) => {
  const read = (language) => readFileSync(new URL(`./text/${name}.${language}.md`, import.meta.url), "utf8");
  return readChapter(name, read("en"), read("is"));
};

// Chapters 1-8: the Icelandic text is text/chapter-N.is.md. The English text is in
// the .js files, and the Icelandic text there is no longer shown.
const icelandic = (i) => readFileSync(new URL(`./text/chapter-${i}.is.md`, import.meta.url), "utf8");
const examples = '<script src="js/examples.js" defer></script>\n';

export default (facts) => [
  { group: start, intro: ["Read this first if you have never written code.", "Lestu þetta fyrst ef þú hefur aldrei skrifað kóða."], ...text("chapter-0"), scripts: '<script src="js/chapter-0.js" defer></script>\n' },
  { group: explanations, title: "CSS frameworks", intro: ["What a CSS framework is, why it exists, and the two main ways of working with one.", "Hvað CSS-rammi er og tvær leiðir til að gefa sama spjaldi útlit."], sections: frameworks.default, about: frameworks.about, words: frameworks.words, recap: frameworks.recap },
  { group: explanations, title: ["Development environment", "Þróunarumhverfi"], intro: ["The tools on your computer that turn source code into a website.", "Hvernig skrárnar sem þú breytir verða að síðunni sem gesturinn sér."], sections: environment },
  { group: explanations, title: "Tailwind CSS", intro: ["How the first version of the exhibition site was made, from installation to the finished CSS file.", "Hvernig fyrri útgáfan af sýningarvefnum varð til, frá uppsetningu að tilbúinni CSS-skrá."], sections: tailwind },
  { group: explanations, title: "Bootstrap", intro: ["How the second version was made, and which parts come from Bootstrap.", "Hvernig seinni útgáfan var gerð og hvaða hlutar koma frá Bootstrap."], sections: bootstrap },
  { group: compare, title: ["Component by component", "Eining fyrir einingu"], intro: ["The same ten parts in both versions. The picture is the same for both, but the code is not.", "Sömu tíu hlutarnir í báðum útgáfum. Myndin er sú sama fyrir báðar, en kóðinn ekki."], sections: components },
  { group: exercises, title: ["Playground", "Æfingar"], intro: ["Change a value and see the result, the Tailwind class, the Bootstrap class and the CSS at the same time. The preview itself uses only native CSS.", "Ellefu æfingar. Þú breytir einu gildi og sérð strax hvað breytist á skjánum og í kóðanum."], sections: practice, scripts: '<script src="js/playground-data.js" defer></script>\n<script src="js/playground.js" defer></script>\n' },
  { group: compare, title: ["Framework comparison", "Tailwind og Bootstrap borin saman"], intro: ["Numbers, facts and opinions about the two frameworks, kept apart.", "Mælingar, staðreyndir og mat á römmunum tveimur, aðgreint hvert frá öðru."], sections: comparison(facts) },
  { group: summary, title: ["Lessons learned", "Lærdómur"], intro: ["Problems that came up in this project, and in the Sila project whose structure it is built on, and how they were solved.", "Vandamál sem komu upp í þessu verkefni og í Sila-verkefninu sem grunnurinn kemur úr, og hvernig þau voru leyst."], sections: lessons },
].map((chapter, i) => ({ ...(i ? { icelandic: icelandic(i), scripts: examples } : {}), ...chapter, number: i, file: `chapter-${i}.html` }));

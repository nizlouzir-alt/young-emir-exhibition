// Only the English texts here are shown. The Icelandic ones are in text/chapter-N.is.md.
// Chapter 7. "facts" are measured from the finished files by build-guide.js.
const measured = { kind: "measured", label: ["Measured", "Mælt"] };
const documented = { kind: "documented", label: ["Documented", "Skjalfest"] };
const opinion = { kind: "opinion", label: ["Assessment", "Mat"] };

export default (facts) => {
  const { tailwind: t, bootstrap: b, lighthouse: l } = facts;
  const kb = (n) => (n / 1024).toFixed(1);
  const size = (full, zip) => [`${kb(full)} KB (${kb(zip)} KB compressed)`, `${kb(full).replace(".", ",")} KB (${kb(zip).replace(".", ",")} KB þjappað)`];
  const seconds = (n) => [`${(n / 1000).toFixed(1)} s`, `${(n / 1000).toFixed(1).replace(".", ",")} sek.`];
  const both = (device, key, show) => ["emir-tailwind", "emir-bootstrap"].map((site) => show(l.landing[device][site][key]));
  return [
    {
      id: "comparison-kinds", title: ["How to read the tables", "Hvernig á að lesa töflurnar"],
      blocks: [{ list: 1, items: [
        ["Measured: a number counted in this project's own files.", "Mælt: tala sem er talin í skrám þessa verkefnis."],
        ["Documented: stated in the framework's official documentation.", "Skjalfest: kemur fram í opinberum skjölum framework-sins."],
        ["Assessment: an opinion based on building these two pages. Other people may judge it differently.", "Mat: skoðun sem byggir á gerð þessara tveggja síðna. Aðrir gætu metið það öðruvísi."],
      ] }],
    },
    {
      id: "comparison-measured", title: ["Measured in this project", "Mælt í þessu verkefni"],
      blocks: [
        { table: 1, caption: ["The landing page in both versions. The numbers are read from the files when the guide is built.", "Lendingarsíðan í báðum útgáfum. Tölurnar eru lesnar úr skránum þegar námsvefurinn er byggður."],
          head: [["What", "Hvað"], "Tailwind", "Bootstrap"],
          rows: [
            ["HTML", size(t.html, t.htmlZip), size(b.html, b.htmlZip)],
            ["CSS", size(t.css, t.cssZip), size(b.css, b.cssZip)],
            ["JavaScript", size(t.js, t.jsZip), size(b.js, b.jsZip)],
            [["Class names in the HTML", "Klasanöfn í HTML"], String(t.classes), String(b.classes)],
            [["HTML elements", "HTML-element"], String(t.elements), String(b.elements)],
            [["Lines of our own CSS and Sass", "Línur af eigin CSS og Sass"], String(t.ownLines), String(b.ownLines)],
            [["Required npm packages", "Nauðsynlegir npm-pakkar"], String(t.packages), String(b.packages)],
          ] },
        { text: [
          ["These numbers belong to this project, not to the frameworks in general. We load Bootstrap's whole JavaScript file although we use one part of it, and our Bootstrap CSS still contains utilities the page does not use. Both could be made smaller.", "Þessar tölur eiga við þetta verkefni, ekki framework-in almennt. Við hlöðum allri JavaScript-skrá Bootstrap þótt við notum einn hluta hennar, og Bootstrap-CSS-ið inniheldur enn utility-klasa sem síðan notar ekki. Hvort tveggja mætti minnka."],
          ["Compressed is what the visitor downloads from a server that uses gzip, as GitHub Pages does.", "Þjappað er það sem gesturinn sækir frá vefþjóni sem notar gzip, eins og GitHub Pages gerir."],
        ] },
      ],
    },
    {
      id: "comparison-lighthouse", title: ["Measured with Lighthouse", "Mælt með Lighthouse"],
      blocks: [
        { text: [["Lighthouse is Google's tool for testing web pages. It gives scores from 0 to 100.", "Lighthouse er tól frá Google sem prófar vefsíður. Það gefur einkunnir frá 0 upp í 100."]] },
        ...[["mobile", ["Landing page on a phone with a slow connection", "Lendingarsíðan í síma með hæga tengingu"]], ["desktop", ["Landing page on a desktop computer", "Lendingarsíðan í borðtölvu"]]].map(([device, caption]) => ({
          table: 1, caption, head: [["What", "Hvað"], "Tailwind", "Bootstrap"],
          rows: [
            [["Performance", "Afköst"], ...both(device, "performance", String)],
            [["Accessibility", "Aðgengi"], ...both(device, "accessibility", String)],
            [["Best practices", "Góðar venjur"], ...both(device, "bestPractices", String)],
            ["SEO", ...both(device, "seo", String)],
            [["Largest content visible (LCP)", "Stærsta efnið birtist (LCP)"], ...both(device, "lcp", seconds)],
            [["Time blocked by JavaScript (TBT)", "Tími sem JavaScript tefur (TBT)"], ...both(device, "tbt", (n) => `${Math.round(n)} ms`)],
          ],
        })),
        { text: [
          [`Measured on ${l.date} with Lighthouse ${l.lighthouse} and Chrome ${l.chrome}, on one computer and a local server. Each number is the middle one of ${l.runs} runs, and the versions took turns. Expect other numbers on another computer or after publishing.`, `Mælt ${l.date} með Lighthouse ${l.lighthouse} og Chrome ${l.chrome}, á einni tölvu og með vefþjón á sömu tölvu. Hver tala er miðgildi úr ${l.runs} mælingum og útgáfurnar voru mældar til skiptis. Búast má við öðrum tölum á annarri tölvu eða eftir birtingu.`],
          ["A difference of one or two points says little. The pictures and fonts weigh more than both frameworks, and they are the same in both versions. An accessibility score of 100 only means that the automatic tests found nothing.", "Munur upp á eitt eða tvö stig segir lítið. Myndirnar og letrið vega meira en bæði framework-in og eru eins í báðum útgáfum. Einkunnin 100 í aðgengi þýðir aðeins að sjálfvirku prófin fundu ekkert."],
        ] },
      ],
    },
    {
      id: "comparison-table", title: ["Framework comparison", "Samanburðartafla"],
      blocks: [{ table: 1, caption: ["Tailwind CSS 4.3.5 and Bootstrap 5.3.9", "Tailwind CSS 4.3.5 og Bootstrap 5.3.9"],
        head: [["Topic", "Atriði"], "Tailwind", "Bootstrap", ["Basis", "Byggt á"]],
        rows: [
          [["Development approach", "Aðferð"], ["Small utility classes in the HTML", "Litlir utility-klasar í HTML"], ["Ready components, adjusted with variables and utilities", "Tilbúnar einingar, lagaðar með breytum og utility-klösum"], documented],
          [["Learning curve", "Hversu fljótt lærist það"], ["Many class names at first, but they follow CSS closely", "Mörg klasanöfn í byrjun, en þau fylgja CSS náið"], ["Quick first result. Harder when you leave the default look", "Fljótleg fyrsta útkoma. Erfiðara þegar þú ferð frá sjálfgefna útlitinu"], opinion],
          [["Installation", "Uppsetning"], ["Two npm packages and one line of CSS", "Tveir npm-pakkar og ein lína af CSS"], ["Works from a ready CSS file. Customising needs Sass", "Virkar með tilbúinni CSS-skrá. Aðlögun þarf Sass"], documented],
          [["Configuration", "Stillingar"], ["In CSS, with `@theme`", "Í CSS, með `@theme`"], ["Sass variables and CSS variables", "Sass-breytur og CSS-breytur"], documented],
          [["Design flexibility", "Sveigjanleiki í hönnun"], ["No default look to remove", "Ekkert sjálfgefið útlit til að taka af"], ["Flexible, but several defaults had to be turned off for this design", "Sveigjanlegt, en slökkva þurfti á nokkrum sjálfgefnum stílum fyrir þessa hönnun"], opinion],
          [["Customisation", "Aðlögun"], ["A token creates its classes by itself", "Token býr klasana til af sjálfu sér"], ["Variables change components. New utilities need the utility API", "Breytur breyta einingum. Nýir utility-klasar þurfa utility API"], documented],
          [["Responsive design", "Responsive design"], ["A prefix works on every utility: `lg:p-8`", "Forskeyti virkar á alla utility-klasa: `lg:p-8`"], ["Built into some classes: `p-lg-5`. Not all have it, such as width", "Innbyggt í suma klasa: `p-lg-5`. Ekki alla, til dæmis ekki breidd"], documented],
          [["Code readability", "Læsileiki kóða"], ["Long class lists, but everything is in one place", "Langir klasalistar, en allt er á einum stað"], ["Shorter names, but you must look up what they do", "Styttri nöfn, en þú þarft að fletta upp hvað þau gera"], opinion],
          [["HTML complexity", "Flækjustig HTML"], [`${t.classes} class names on ${t.elements} elements`, `${t.classes} klasanöfn á ${t.elements} elementum`], [`${b.classes} class names on ${b.elements} elements`, `${b.classes} klasanöfn á ${b.elements} elementum`], measured],
          [["Custom CSS requirements", "Þörf fyrir eigið CSS"], [`${t.ownLines} lines, mostly tokens and buttons`, `${t.ownLines} línur, mest tokens og hnappar`], [`${b.ownLines} lines of variables and custom CSS`, `${b.ownLines} línur af breytum og eigin CSS`], measured],
          [["Component availability", "Tilbúnar einingar"], ["None in the free framework", "Engar í ókeypis framework-inu"], ["Many, with JavaScript included", "Margar, með JavaScript"], documented],
          [["Maintainability", "Viðhald"], ["Changes stay local. Repeated classes must be updated together", "Breytingar haldast á einum stað. Endurteknum klösum þarf að breyta saman"], ["One change reaches all components. Overrides can break when you upgrade", "Ein breyting nær til allra eininga. Yfirskriftir geta bilað við uppfærslu"], opinion],
          [["Performance", "Afköst"], [`${kb(t.cssZip + t.jsZip)} KB of CSS and JavaScript, compressed`, `${kb(t.cssZip + t.jsZip).replace(".", ",")} KB af CSS og JavaScript, þjappað`], [`${kb(b.cssZip + b.jsZip)} KB of CSS and JavaScript, compressed`, `${kb(b.cssZip + b.jsZip).replace(".", ",")} KB af CSS og JavaScript, þjappað`], measured],
          [["Production build process", "Production build"], ["Required. Only used classes are included", "Nauðsynlegt. Aðeins notaðir klasar fylgja með"], ["Optional, but needed for Sass. You choose the parts yourself", "Valfrjálst, en nauðsynlegt fyrir Sass. Þú velur hvaða hlutar fylgja"], documented],
          [["Suitable use cases", "Hentar fyrir"], ["Sites with their own strong design, such as this poster style", "Vefi með sterka eigin hönnun, eins og hér"], ["Admin pages, forms and prototypes that need many components quickly", "Stjórnborð, form og prufuútgáfur sem þurfa margar einingar fljótt"], opinion],
        ] }],
    },
    {
      id: "comparison-conclusion", title: ["What does this mean?", "Hvað þýðir þetta?"],
      blocks: [{ text: [
        ["Both frameworks could make the same page. The screenshots differ by at most 0.2% of the pixels. The largest difference is at 1024 pixels, where rounding makes the Bootstrap page one pixel shorter. So the choice is about how you want to work, not about what is possible.", "Bæði framework-in gátu búið til sömu síðuna. Munurinn á skjámyndunum er mest 0,2% af pixlunum. Hann er mestur við 1024 pixla, þar sem námundun gerir Bootstrap-síðuna einum pixli styttri. Valið snýst því um hvernig þú vilt vinna, ekki um hvað er hægt."],
        ["Here, Tailwind needed less code of our own, because the design is unlike Bootstrap's default look. For a site that could use Bootstrap's look as it is, the result could be the opposite.", "Hér þurfti Tailwind minni eigin kóða, því hönnunin er ólík sjálfgefnu útliti Bootstrap. Á vef sem gæti notað útlit Bootstrap óbreytt gæti niðurstaðan orðið þveröfug."],
      ] }],
    },
  ];
};

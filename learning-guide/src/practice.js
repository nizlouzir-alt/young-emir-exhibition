// Only the English texts here are shown. The Icelandic ones are in text/chapter-N.is.md.
// Chapter 6. The experiments themselves are in js/playground-data.js.
const experiment = (id, title, text) => ({
  id: `p-${id}`, title,
  blocks: [{ text: [text] }, { html: `<div class="experiment" data-experiment="${id}"><noscript><p>JavaScript is needed for the experiments. / Æfingarnar þurfa JavaScript.</p></noscript></div>` }],
});

export default [
  experiment("margin", "Margin", ["Margin is the space outside an element. The white area is the box around it.", "Margin er bilið fyrir utan element. Hvíta svæðið er kassinn utan um það."]),
{
    type: "exercise", id: "p-padding", experiment: "padding", title: "Padding",
    goal: [
      ["You practise changing the empty space inside a box. This space is called {{padding|padding}}.", "Þú æfir þig í að breyta auða bilinu inni í kassa. Þetta bil kallast {{padding|padding}}."],
      ["Think of a picture in a frame. The cardboard between the frame and the picture is the padding.", "Hugsaðu þér mynd í ramma. Pappakanturinn á milli rammans og myndarinnar er padding."],
    ],
    parts: [
      [["The light box with the word Emir", "Ljósi kassinn með orðinu Emir"], ["The content. It never changes size in this exercise.", "Innihaldið. Það breytir aldrei um stærð í þessari æfingu."]],
      [["The blue area around it", "Bláa svæðið í kringum hann"], ["The padding. This is what you change.", "Padding. Þetta er það sem þú breytir."]],
      [["The list named Padding", "Listinn sem heitir Padding"], ["Here you choose how large the space is. {{rem|rem}} is a unit, and the number in brackets is the size in {{pixel|pixels}}.", "Hér velur þú hve stórt bilið er. {{rem|rem}} er mælieining og talan í sviganum er stærðin í {{pixel|pixlum}}."]],
      [["Tailwind and Bootstrap", "Tailwind og Bootstrap"], ["The {{class|class}} you would write to get this space in each framework.", "{{class|Klasinn}} sem þú myndir skrifa til að fá þetta bil í hvoru framework."]],
      [["Native CSS", "Venjulegt CSS"], ["The same instruction written in ordinary {{css|CSS}}.", "Sömu fyrirmælin skrifuð í venjulegu {{css|CSS}}."]],
    ],
    steps: [
      ["Look at the box before you change anything. The space is `1rem`, which is 16 pixels.", "Skoðaðu kassann áður en þú breytir neinu. Bilið er `1rem`, sem er 16 pixlar."],
      ["Open the list and choose `0rem`. The blue area disappears.", "Opnaðu listann og veldu `0rem`. Bláa svæðið hverfur."],
      ["Choose `3rem`. The blue area becomes large on all four sides.", "Veldu `3rem`. Bláa svæðið verður stórt á öllum fjórum hliðum."],
      ["Choose `1.5rem` and read the class names. Tailwind says `p-6` and Bootstrap says `p-4`.", "Veldu `1.5rem` og lestu klasanöfnin. Tailwind segir `p-6` og Bootstrap segir `p-4`."],
      ["Press Reset to go back to the beginning.", "Ýttu á Endurstilla til að fara aftur í byrjun."],
    ],
    notice: [
      ["The light box with the text always stays the same size. Only the space around it changes.", "Ljósi kassinn með textanum er alltaf jafnstór. Bara bilið í kringum hann breytist."],
      ["The whole box grows, because the padding is part of the box.", "Allur kassinn stækkar, því padding er hluti af kassanum."],
      ["The class names are different, but the CSS below them is the same.", "Klasanöfnin eru ólík, en CSS-ið er það sama."],
    ],
    why: [
      ["The browser puts the padding between the edge of the box and its content. More padding pushes the edge further away.", "Vafrinn setur padding á milli brúnar kassans og innihaldsins. Meira padding ýtir brúninni lengra út."],
      ["The names differ because the frameworks count in different ways. In Tailwind you multiply the number by 4 pixels: 6 × 4 = 24. In Bootstrap the numbers are steps in a fixed list, and step 4 is 24 pixels.", "Nöfnin eru ólík því framework-in telja á ólíkan hátt. Í Tailwind margfaldar þú töluna með 4 pixlum: 6 × 4 = 24. Í Bootstrap eru tölurnar þrep í föstum lista og þrep 4 er 24 pixlar."],
    ],
    test: {
      q: ["Which Tailwind class gives 32 pixels of padding? Work it out first, then check in the exercise.", "Hvaða Tailwind-klasi gefur 32 pixla padding? Reiknaðu það fyrst og athugaðu svo í æfingunni."],
      a: ["`p-8`, because 8 × 4 = 32. Choose `2rem` to see it. Bootstrap has no ready class for this size.", "`p-8`, því 8 × 4 = 32. Veldu `2rem` til að sjá það. Bootstrap á engan tilbúinn klasa fyrir þessa stærð."],
    },
  },
  experiment("gap", "Gap", ["Gap is the space between children in Flexbox or Grid. It adds nothing at the outer edges.", "Gap er bilið á milli barna í Flexbox eða Grid. Það bætir engu við ytri brúnirnar."]),
  experiment("flexbox", "Flexbox", ["Flexbox places children in one row or column. Try turning on wrapping when they do not fit.", "Flexbox raðar börnum í eina röð eða dálk. Prófaðu að leyfa fleiri línur þegar þau komast ekki fyrir."]),
  experiment("grid", "CSS Grid", ["Grid places children in columns and rows at the same time.", "Grid raðar börnum í dálka og raðir á sama tíma."]),
  experiment("alignment", ["Alignment", "Jöfnun"], ["In a Flexbox row, justify moves things sideways and align moves them up and down.", "Í Flexbox-röð færir justify hluti til hliðar og align færir þá upp og niður."]),
  experiment("size", ["Width and height", "Breidd og hæð"], ["Percentages are measured from the element around it. The white area is 9rem high.", "Prósentur miðast við elementið utan um. Hvíta svæðið er 9rem á hæð."]),
  experiment("radius", "Border radius", ["Border radius rounds the corners.", "Border radius rúnnar hornin."]),
  experiment("typography", ["Typography", "Leturfræði"], ["Size, weight and style work together to show what is most important.", "Stærð, þykkt og stíll vinna saman að því að sýna hvað skiptir mestu máli."]),
  experiment("colours", ["Colours", "Litir"], ["Try the exhibition's colours and watch the contrast. Which pairs are hard to read?", "Prófaðu liti sýningarinnar og fylgstu með litaskilunum. Hvaða pör er erfitt að lesa?"]),
  experiment("breakpoints", "Responsive breakpoints", ["Drag to change the screen width. The number of columns changes at 768 and 1024 pixels.", "Dragðu til að breyta skjábreiddinni. Fjöldi dálka breytist við 768 og 1024 pixla."]),
];

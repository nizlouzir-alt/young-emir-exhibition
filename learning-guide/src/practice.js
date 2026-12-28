// Chapter 6. The experiments themselves are in js/playground-data.js.
const experiment = (id, title, text) => ({
  id: `p-${id}`, title,
  blocks: [{ text: [text] }, { html: `<div class="experiment" data-experiment="${id}"><noscript><p>JavaScript is needed for the experiments. / Æfingarnar þurfa JavaScript.</p></noscript></div>` }],
});

export default [
  experiment("margin", "Margin", ["Margin is the space outside an element. The white area is the box around it.", "Margin er bilið fyrir utan element. Hvíta svæðið er kassinn utan um það."]),
  experiment("padding", "Padding", ["Padding is the space inside an element, between the edge and the content.", "Padding er bilið inni í elementi, á milli brúnar og innihalds."]),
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

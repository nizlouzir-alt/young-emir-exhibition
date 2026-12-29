// Only the English texts here are shown. The Icelandic ones are in text/chapter-N.is.md.
// Chapter 1. Every text is [English, Icelandic]. The lessons use the same
// ten steps as chapter 0.
const TW = "emir-tailwind/index.html";
const BS = "emir-bootstrap/index.html";
const CARD_TW = '<li class="border-2 border-ink bg-plaster p-6 lg:p-8">';
const CARD_BS = '<div class="card h-100 bg-plaster p-4 p-lg-32">';
const image = (file, alt, caption) => ({ images: [[file, alt, caption]] });

export const about = {
  what: [
    ["In chapter 0 you saw one card made in three ways: with our own {{css|CSS}}, with Tailwind and with Bootstrap. This chapter explains what Tailwind and Bootstrap are.", "Í kafla 0 sást þú eitt spjald gert á þrjá vegu: með okkar eigin {{css|CSS}}, með Tailwind og með Bootstrap. Þessi kafli útskýrir hvað Tailwind og Bootstrap eru."],
    ["Both are CSS frameworks, but they think in different ways. One gives you small pieces, the other gives you finished parts.", "Bæði eru CSS frameworks, en þau hugsa á ólíkan hátt. Annað gefur þér litla búta, hitt gefur þér tilbúnar einingar."],
  ],
  before: ["You need to know what {{html|HTML}}, {{css|CSS}} and a {{class|class}} are. If not, read chapter 0 first.", "Þú þarft að vita hvað {{html|HTML}}, {{css|CSS}} og {{class|klasi}} eru. Ef ekki skaltu lesa kafla 0 fyrst."],
  after: [
    ["You can explain what a CSS framework is, in your own words.", "Þú getur útskýrt með eigin orðum hvað CSS framework er."],
    ["You know the main difference between Tailwind and Bootstrap.", "Þú þekkir helsta muninn á Tailwind og Bootstrap."],
    ["You can read the classes on a card and say what they do.", "Þú getur lesið klasana á spjaldi og sagt hvað þeir gera."],
  ],
};
export const words = ["framework", "tailwind", "bootstrap", "utility", "component", "padding", "margin"];

export const recap = {
  points: [
    ["A CSS framework is CSS that others have written. You use it by writing its class names.", "CSS framework er CSS sem aðrir hafa skrifað. Þú notar það með því að skrifa klasanöfnin þess."],
    ["Tailwind: many small classes that you put together yourself.", "Tailwind: margir litlir klasar sem þú raðar saman."],
    ["Bootstrap: finished parts that you adjust.", "Bootstrap: tilbúnar einingar sem þú lagar til."],
  ],
  quiz: [
    { q: ["You see `class=\"card\"`. Does it come from Tailwind or Bootstrap in this project?", "Þú sérð `class=\"card\"`. Kemur þetta frá Tailwind eða Bootstrap í þessu verkefni?"], a: ["Bootstrap. `card` is a finished part.", "Bootstrap. `card` er tilbúin eining."] },
    { q: ["What does the class `bg-plaster` do?", "Hvað gerir klasinn `bg-plaster`?"], a: ["It sets the background to the beige colour plaster. `bg` is short for background.", "Hann setur bakgrunninn í drapplitaða litinn plaster. `bg` er stytting á *background*."] },
    { q: ["Why is it still good to know CSS when you use a framework?", "Af hverju er samt gott að kunna CSS þegar þú notar framework?"], a: ["Because every class is only CSS behind a short name. When something looks wrong, you need to know what is behind the name.", "Af því að hver klasi er bara CSS á bak við stutt nafn. Þegar eitthvað lítur rangt út þarftu að vita hvað er á bak við nafnið."] },
  ],
};

export default [
  {
    type: "lesson", id: "html-css-relationship", title: ["How a class name becomes a look", "Hvernig klasanafn verður að útliti"],
    what: [
      ["You write a {{class|class}} name in the {{html|HTML}}. In another {{file|file}}, the CSS file, there is a rule with the same name.", "Þú skrifar nafn á {{class|klasa}} í {{html|HTML}}. Í annarri {{file|skrá}}, CSS-skránni, er regla með sama nafni."],
      ["The {{browser|browser}} reads both files and connects them. That is how a word in the code becomes a red button on the screen.", "{{browser|Vafrinn}} les báðar skrárnar og tengir þær saman. Þannig verður orð í kóðanum að rauðum hnappi á skjánum."],
    ],
    like: ["It is like a number in a restaurant. You say \"number 12\", the kitchen looks at the list and knows what to make.", "Þetta er eins og númer á matseðli. Þú segir „númer 12“, eldhúsið flettir því upp og veit hvað á að elda."],
    why: ["All frameworks work like this. If you understand this connection, you understand how both Tailwind and Bootstrap are used.", "Öll frameworks virka svona. Ef þú skilur þessa tengingu skilur þú hvernig bæði Tailwind og Bootstrap eru notuð."],
    see: { flow: [["HTML: `class=\"btn-primary\"`", "HTML: `class=\"btn-primary\"`"], ["CSS: the rule `.btn-primary`", "CSS: reglan `.btn-primary`"], ["Screen: a red button", "Skjárinn: rauður hnappur"]] },
    code: [[TW, 'btn btn-primary" href="#heimsokn"'], ["emir-tailwind/src/input.css", "  .btn-primary {", "  }"]],
    parts: [
      ["class=\"btn btn-primary\"", ["In the HTML: the link gets two classes. `btn` is short for button. `primary` means that this is the most important button.", "Í HTML: tengillinn fær tvo klasa. `btn` er stytting á *button*, sem þýðir hnappur. `primary` þýðir að þetta er mikilvægasti hnappurinn."]],
      ["href=\"#heimsokn\"", ["Where the link leads: down to the part of the page named `heimsokn`.", "Hvert tengillinn vísar: niður á þann hluta síðunnar sem heitir `heimsokn`."]],
      [".btn-primary", ["In the CSS file: the rule for the name. The dot means class.", "Í CSS-skránni: reglan fyrir nafnið. Punkturinn þýðir klasi."]],
      ["@apply", ["A special word in Tailwind. It means: use these ready classes here.", "Sérstakt orð í Tailwind. Það þýðir: notaðu þessa tilbúnu klasa hér."]],
      ["bg-brick text-sand", ["Red background and light text.", "Rauður bakgrunnur og ljós texti."]],
      ["hover:bg-ink", ["When the mouse is over the button, the background becomes dark.", "Þegar músin er yfir hnappinum verður bakgrunnurinn dökkur."]],
    ],
    change: [["If you write `btn-secondary` instead of `btn-primary` in the HTML, the button becomes beige. You changed one word, and another rule was used.", "Ef þú skrifar `btn-secondary` í stað `btn-primary` í HTML-inu verður hnappurinn drapplitaður. Þú breyttir einu orði og þá gildir önnur regla."]],
    mistake: ["Misspelling the class name. The browser gives no warning. The look is simply missing.", "Að skrifa klasanafnið vitlaust. Vafrinn varar þig ekki við. Útlitið vantar bara."],
    remember: ["The name in the HTML must be exactly the same as the name in the CSS.", "Nafnið í HTML þarf að vera nákvæmlega það sama og nafnið í CSS."],
    related: ["s-class", "css-framework"], docs: [["MDN: Getting started with CSS", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Getting_started"]],
  },
  {
    type: "lesson", id: "css-framework", title: "CSS framework",
    what: [
      ["A CSS framework is a large collection of CSS rules that others have already written and tested.", "CSS framework er stórt safn af CSS-reglum sem aðrir hafa þegar skrifað og prófað."],
      ["You connect the collection to your page. After that it is enough to write the right {{class|class}} names in the {{html|HTML}}, and the look comes with them.", "Þú tengir safnið við síðuna þína. Eftir það nægir að skrifa rétt nöfn á {{class|klösum}} í {{html|HTML}} og þá fylgir útlitið með."],
      ["Tailwind and Bootstrap are two such collections.", "Tailwind og Bootstrap eru tvö slík söfn."],
    ],
    like: ["You can saw every board for a bookcase yourself, or buy a kit with finished boards and screws. The framework is the kit. You still decide what to build.", "Þú getur sagað allar spýtur í bókahillu sjálf eða sjálfur, eða keypt pakka með tilbúnum spýtum og skrúfum. Framework er pakkinn. Þú ræður samt hvað þú smíðar."],
    why: ["All websites need buttons, columns and spacing that fit both phones and large screens. That takes a long time to write from scratch. With a framework, much of it is already done.", "Allir vefir þurfa hnappa, dálka og bil sem passa bæði í síma og á stóra skjái. Það tekur langan tíma að skrifa það frá grunni. Með framework er stór hluti þess þegar tilbúinn."],
    see: image("show-button.jpg", "Beige button with a frame around it", ["The button in the pink frame. Both lines of code below create it.", "Hnappurinn í bleika rammanum. Báðar kóðalínurnar hér fyrir neðan búa hann til."]),
    code: [[TW, "btn btn-secondary mt-8"], [BS, "btn btn-secondary mt-32"]],
    parts: [
      ["<a", ["Opens a link. It only looks like a button.", "Opnar tengil. Hann lítur bara út eins og hnappur."]],
      ["btn", ["The basic look of all buttons: height, space and thick letters.", "Grunnútlit allra hnappa: hæð, bil og þykkir stafir."]],
      ["btn-secondary", ["The colours of the button that is second in importance: beige with dark text.", "Litirnir á hnappinum sem er næstmikilvægastur: drapplitaður með dökkum texta."]],
      ["mt-8", ["In the Tailwind version: 32 pixels of space above the button. `mt` is short for margin top.", "Í Tailwind-útgáfunni: 32 pixla bil fyrir ofan hnappinn. `mt` er stytting á *margin top*."]],
      ["mt-32", ["In the Bootstrap version: also 32 pixels. The number is different because the frameworks count in different ways.", "Í Bootstrap-útgáfunni: líka 32 pixlar. Talan er önnur því framework-in telja á ólíkan hátt."]],
      ["Meira um listamanninn", ["The text on the button.", "Textinn á hnappinum."]],
    ],
    change: [["If you delete `mt-8`, the button moves up and touches the text above it. It keeps its colour, because the colour comes from another class.", "Ef þú eyðir `mt-8` færist hnappurinn upp að textanum fyrir ofan. Hann heldur litnum, því liturinn kemur frá öðrum klasa."]],
    mistake: ["Thinking that a framework does everything for you. You still have to know what you want, and basic CSS to correct what goes wrong.", "Að halda að framework geri allt fyrir þig. Þú þarft samt að vita hvað þú vilt og kunna grunninn í CSS til að laga það sem fer úrskeiðis."],
    remember: ["A framework is CSS that others wrote, and you use it through class names.", "Framework er CSS sem aðrir skrifuðu og þú notar það í gegnum klasanöfn."],
    related: ["html-css-relationship", "utility-first", "component-based"], docs: [["Tailwind CSS", "https://tailwindcss.com/docs/styling-with-utility-classes"], ["Bootstrap", "https://getbootstrap.com/docs/5.3/getting-started/introduction/"]],
  },
  {
    type: "lesson", id: "utility-first", title: ["Utility-first: Tailwind's way", "Utility-first: aðferð Tailwind"],
    what: [
      ["A utility class is a small {{class|class}} that does only one thing. One sets the background colour, another draws a border, the third makes space.", "Utility-klasi er lítill {{class|klasi}} sem gerir bara einn hlut. Einn stillir bakgrunnslit, annar teiknar ramma og sá þriðji býr til bil."],
      ["Utility-first means that you begin with these small classes and put them together until the look is right. This is how {{tailwind|Tailwind}} works.", "Utility-first þýðir að þú byrjar á þessum litlu klösum og raðar þeim saman þar til útlitið er rétt. Þannig virkar {{tailwind|Tailwind}}."],
    ],
    like: ["It is like Lego bricks. Each brick is simple, but you can build almost anything from them.", "Þetta er eins og legókubbar. Hver kubbur er einfaldur, en þú getur byggt næstum hvað sem er úr þeim."],
    why: ["You can see the whole look directly in the HTML and do not have to jump between files. You are not bound to a look that others have decided.", "Þú sérð allt útlitið beint í HTML-inu og þarft ekki að hoppa á milli skráa. Þú ert heldur ekki bundin/n af útliti sem aðrir hafa ákveðið."],
    see: image("show-card.jpg", "Three cards with a frame around the first one", ["The card in the pink frame. Its border, colour and space come from the classes below.", "Spjaldið í bleika rammanum. Dökki ramminn, liturinn og bilið á því koma frá klösunum hér fyrir neðan."]),
    code: [[TW, CARD_TW]],
    parts: [
      ["<li", ["Opens one item in a list. The cards are three steps in a list.", "Opnar eitt atriði í lista. Spjöldin eru þrjú skref í lista."]],
      ["border-2", ["A border that is 2 pixels thick.", "Rammi sem er 2 pixlar á þykkt."]],
      ["border-ink", ["The border has the colour ink, which is almost black.", "Ramminn er í litnum ink, sem er næstum svartur."]],
      ["bg-plaster", ["The background has the colour plaster, which is beige. bg is short for background.", "Bakgrunnurinn er í litnum plaster, sem er drapplitaður. bg er stytting á *background*."]],
      ["p-6", ["Space inside the card, on all sides. p is short for padding. 6 × 4 = 24 pixels.", "Bil inni í spjaldinu, á öllum hliðum. p er stytting á *padding*. 6 × 4 = 24 pixlar."]],
      ["lg:p-8", ["On large screens the space is larger: 8 × 4 = 32 pixels. lg is short for large.", "Á stórum skjám er bilið meira: 8 × 4 = 32 pixlar. lg er stytting á *large*."]],
    ],
    change: [
      ["If you change `bg-plaster` to `bg-robe`, the card becomes green.", "Ef þú breytir `bg-plaster` í `bg-robe` verður spjaldið grænt."],
      ["If you delete `border-2`, the border disappears, but everything else stays.", "Ef þú eyðir `border-2` hverfur ramminn, en allt annað helst."],
    ],
    mistake: ["Reading the number as pixels. `p-6` is not 6 pixels. In Tailwind you multiply the number by 4.", "Að lesa töluna sem pixla. `p-6` er ekki 6 pixlar. Í Tailwind margfaldar þú töluna með 4."],
    remember: ["Tailwind: many small classes, and each does one thing.", "Tailwind: margir litlir klasar og hver þeirra gerir einn hlut."],
    related: ["component-based", "utility-class", "s-class"], docs: [["Tailwind: Styling with utility classes", "https://tailwindcss.com/docs/styling-with-utility-classes"]],
  },
  {
    type: "lesson", id: "component-based", title: ["Component-based: Bootstrap's way", "Component-based: aðferð Bootstrap"],
    what: [
      ["A component is a finished part of a page, for example a card, a button or a menu.", "Component, eða eining, er tilbúinn hluti af síðu, til dæmis spjald, hnappur eða valmynd."],
      ["In {{bootstrap|Bootstrap}} each component has one class that does many things at once. You write `card` and get most of a card. Then you adjust it with small classes.", "Í {{bootstrap|Bootstrap}} á hver eining sér klasa sem gerir margt í einu. Þú skrifar `card` og færð spjald að mestu leyti tilbúið. Svo lagar þú það til með litlum klösum."],
    ],
    like: ["It is like buying a finished shelf. It stands ready at once. If you want another colour, you paint over the one that came with it.", "Þetta er eins og að kaupa samsetta hillu. Hún er strax tilbúin. Ef þú vilt annan lit málar þú yfir þann sem fylgdi."],
    why: ["You get a result quickly and write fewer words in the HTML. This suits websites that need many common parts.", "Þú færð útkomu fljótt og skrifar færri orð í HTML-ið. Það hentar vefjum sem þurfa margar algengar einingar."],
    see: image("show-card.jpg", "Three cards with a frame around the first one", ["The same card as before. Now it is made with Bootstrap.", "Sama spjald og áðan. Nú er það gert með Bootstrap."]),
    code: [[BS, CARD_BS]],
    parts: [
      ["<div", ["Opens a box.", "Opnar kassa."]],
      ["card", ["The component. It brings the border and the structure of a card.", "Einingin sjálf. Henni fylgir rammi og uppbygging spjalds."]],
      ["h-100", ["The height is 100%, so that all three cards are equally high.", "Hæðin er 100%, svo öll þrjú spjöldin séu jafnhá."]],
      ["bg-plaster", ["Beige background. We added this class to Bootstrap for this project.", "Drapplitaður bakgrunnur. Við bættum þessum klasa við Bootstrap fyrir þetta verkefni."]],
      ["p-4", ["Space inside: 24 pixels. In Bootstrap the numbers are steps in a fixed list, and step 4 is 24 pixels.", "Bil fyrir innan: 24 pixlar. Í Bootstrap eru tölurnar þrep í föstum lista og þrep 4 er 24 pixlar."]],
      ["p-lg-32", ["On large screens the space is 32 pixels. We added this step ourselves.", "Á stórum skjám er bilið 32 pixlar. Við bættum þessu þrepi við."]],
    ],
    change: [["If you delete `card`, the border disappears, because it came with the component. The beige colour and the space stay.", "Ef þú eyðir `card` hverfur ramminn, því hann fylgdi einingunni. Drapplitaði liturinn og bilið haldast."]],
    mistake: ["Thinking that `p-4` is the same in both frameworks. It is 24 pixels in Bootstrap but 16 in Tailwind.", "Að halda að `p-4` sé það sama í báðum frameworks. Það er 24 pixlar í Bootstrap en 16 í Tailwind."],
    remember: ["Bootstrap: one word gives a finished part, and you adjust it.", "Bootstrap: eitt orð gefur tilbúna einingu og þú lagar hana til."],
    related: ["utility-first", "bs-components", "bs-customisation"], docs: [["Bootstrap: Cards", "https://getbootstrap.com/docs/5.3/components/card/"]],
  },
  {
    id: "framework-pros-cons", title: ["Which one is better?", "Hvort er betra?"],
    blocks: [
      { text: [["Neither. They suit different things. Here are the main advantages and disadvantages of using a framework at all.", "Hvorugt. Þau henta í ólík verkefni. Hér eru helstu kostir og gallar þess að nota framework yfirleitt."]] },
      { columns: [
        { title: ["Advantages", "Kostir"], items: [
          ["You save time, because common things like buttons and columns are ready.", "Þú sparar tíma, því algengir hlutir eins og hnappar og dálkar eru tilbúnir."],
          ["Spacing and sizes follow a fixed system, so the page looks tidy.", "Bil og stærðir fylgja föstu kerfi, svo síðan lítur snyrtilega út."],
          ["Others who know the framework understand your code sooner.", "Aðrir sem þekkja framework-ið skilja kóðann þinn fyrr."],
        ] },
        { title: ["Disadvantages", "Gallar"], items: [
          ["You have to learn the names in the framework as well as CSS.", "Þú þarft að læra nöfnin í framework-inu til viðbótar við CSS."],
          ["The page can become heavier, because CSS that is never used comes along.", "Síðan getur orðið þyngri, því CSS sem er aldrei notað fylgir með."],
          ["The ready-made look may not suit your design, and then you have to change it.", "Tilbúna útlitið passar kannski ekki við þína hönnun og þá þarftu að breyta því."],
        ] },
      ] },
      { text: [["Chapter 7 compares the two frameworks with measured numbers from this project.", "Í kafla 7 eru framework-in tvö borin saman með mældum tölum úr þessu verkefni."]] },
    ],
  },
];

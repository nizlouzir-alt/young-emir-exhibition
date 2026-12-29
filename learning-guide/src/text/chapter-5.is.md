<!-- skrá: chapter-5.html -->

# 5. Tíu hlutar sýningarvefsins bornir saman

## Um hvað fjallar kaflinn?

Ímyndaðu þér að þú eigir að breyta einni valmynd. Þú þarft fyrst að finna hana á báðum vefjum og greina hvaða kóði ræður útliti og hvaða kóði opnar hana. Við förum frá efri brún síðunnar niður að fæti hennar. Hver mynd sýnir viðmiðið fyrir báðar útgáfur.

### Hvaða grunnþekkingu þarftu að hafa?

Þú hefur séð dæmi úr báðum römmum í köflum 3 og 4. Lestu fyrst aðeins þá kóðabúta sem taflan nefnir.

### Hvað munt þú læra í þessum kafla?

- Þú lærir að finna sama hlut í báðum útgáfum.
- Þú lærir að bera saman hegðun hans í síma og tölvu.
- Þú lærir að greina hvenær vafrinn sér sjálfur um virkni.

### Hugtök sem þú munt kynnast

| Hugtak | Merking |
|---|---|
| Eining | afmarkaður hluti vefs |
| Staða | hvernig hlutur er hverju sinni, til dæmis opinn eða lokaður |
| Skjálesari | forrit sem flytur efni og merkingu þess með tali eða blindraletri |

## Hvernig á að lesa dæmin?

Veldu einn hlut í einu. Byrjaðu á myndinni. Lestu svo samanburðartöfluna og finndu sömu orð í kóðanum fyrir hvora útgáfu. Kóðinn sýnir brot úr stærri skrám. Það er eðlilegt að sjá upphafsmerki án lokamerkis þegar aðeins fyrstu línurnar eru sýndar.

<<live: ten-parts>>

<!-- id: c-navbar -->

## Haus og valmynd

Skrunaðu niður þar til myndin færist upp fyrir efri brún gluggans. Hvar er heiti sýningarinnar núna?

[Mynd: navbar.jpg]

| Leitaðu í Tailwind | Leitaðu í Bootstrap | Hvað skýrir samanburðurinn? |
|---|---|---|
| `sticky top-0` | `sticky-top` | Hausinn helst við efri brún þegar síðan færist undir hann. |

Sýnir hvaða vefur þetta er og kemur gestum í helstu hlutana. Hún helst efst þegar þú skrunar.

Kóði (emir-tailwind/index.html):

```
<header class="sticky top-0 z-10 border-b-2 border-ink bg-sand">
  <div class="mx-auto flex max-w-page flex-wrap items-center justify-between px-6 py-3 md:px-10 lg:px-20">
    <a class="font-display text-heading font-black" href="./" aria-label="The Young Emir, forsíða" lang="en">The Young Emir</a>
```

Kóði (emir-bootstrap/index.html):

```
<header class="navbar navbar-expand-lg sticky-top border-bottom">
  <div class="container-fluid mw-page px-4 px-md-40 px-lg-80">
    <a class="navbar-brand" href="./" aria-label="The Young Emir, forsíða" lang="en">The Young Emir</a>
```

- **Uppbygging í HTML**: Báðar nota `<header>`, `<nav>` og lista af tenglum. Skjálesarar geta hoppað beint í `<nav>`.
- **Klasar**: Tailwind telur allt upp: `sticky top-0`, `flex`, `justify-between`. Í Bootstrap kemur flest með `navbar`, og `sticky-top` heldur henni efst.
- **Útlit og hegðun**: `position: sticky` heldur valmyndinni sýnilegri. `display: flex` með `justify-content: space-between` ýtir nafninu og tenglunum út til hliðanna.
- **Hegðun eftir skjástærð**: Tenglarnir birtast frá 1024 {{pixel|pixlum}}. Undir því er valmyndarhnappur. Sjá næsta hluta.
- **Helsti munur**: Tailwind sýnir alla uppskriftina í HTML-inu. Bootstrap felur hana í einingunni og við breyttum útlitinu með breytum.

### Hvernig nýtist Tailwind hér?

Auðvelt að breyta einu smáatriði. Fleiri klasar til að lesa.

### Hvernig nýtist Bootstrap hér?

Fljótlegt í byrjun og þekkt uppbygging. Þú þarft að vita hvaða breytur stjórna henni.

<!-- id: c-menu -->

## Valmynd á mjóum skjá

Minnkaðu breiddina niður fyrir 1024 pixla. Finndu hnappinn, opnaðu valmyndina og lokaðu henni aftur.

[Mynd: menu.jpg]

| Leitaðu í Tailwind | Leitaðu í Bootstrap | Hvað skýrir samanburðurinn? |
|---|---|---|
| `lg:hidden` | `d-lg-none` | Bæði heitin fela hnappinn þegar pláss er fyrir tenglana sjálfa. |

Sparar pláss á litlum skjám með því að fela tenglana á bak við hnapp.

Kóði (emir-tailwind/index.html):

```
<button class="grid size-11 cursor-pointer place-items-center bg-plaster hover:bg-robe lg:hidden" type="button" aria-expanded="false" aria-controls="valmynd" aria-label="Valmynd" data-menu-button>
  <svg class="size-6" aria-hidden="true"><use href="../assets/icons/ui.svg#menu"/></svg>
</button>
<nav id="valmynd" class="hidden w-full pt-3 lg:block lg:w-auto lg:pt-0" aria-label="Aðalvalmynd">
  <ul class="flex flex-col gap-1 lg:-mr-4 lg:flex-row lg:gap-2">
```

Kóði (emir-bootstrap/index.html):

```
<button class="navbar-toggler d-lg-none" type="button" data-bs-toggle="collapse" data-bs-target="#valmynd" aria-expanded="false" aria-controls="valmynd" aria-label="Valmynd">
  <svg class="icon" aria-hidden="true"><use href="../assets/icons/ui.svg#menu"/></svg>
</button>
<nav id="valmynd" class="collapse navbar-collapse justify-content-end pt-12 pt-lg-0" aria-label="Aðalvalmynd">
  <ul class="navbar-nav gap-1 gap-lg-2">
```

Kóði (emir-tailwind/js/main.js):

```
function setMenu(open) {
  // "hidden" is a Tailwind class. aria-expanded tells screen readers the state.
  menu.classList.toggle("hidden", !open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton
.querySelector("use")
.setAttribute("href", `../assets/icons/ui.svg#${open ? "close": "menu"}`);
}
```

- **Uppbygging í HTML**: Alvöru `<button>` virkar með lyklaborði af sjálfu sér. `aria-expanded` segir hvort valmyndin er opin og `aria-label` gefur hnappinum nafn.
- **Klasar**: Tailwind: `hidden` lokar valmyndinni og `lg:block` sýnir hana alltaf á breiðum skjám. Bootstrap: `collapse navbar-collapse` gerir það sama ásamt `navbar-expand-lg`.
- **Útlit og hegðun**: `display: none` felur tenglana alveg, líka fyrir skjálesurum og Tab-takkanum.
- **Hegðun eftir skjástærð**: Undir 1024 pixlum: hnappur. Frá 1024 pixlum: tenglar í röð og enginn hnappur.
- **Helsti munur**: Í Tailwind skrifuðum við sjálf fallið sem opnar og lokar (þriðja dæmið). Bootstrap á það tilbúið, en gesturinn sækir þá JavaScript frá Bootstrap. Við bættum við Escape til að loka í báðum.

### Hvernig nýtist Tailwind hér?

Mjög lítið JavaScript, en þú berð ábyrgð á aðgenginu.

### Hvernig nýtist Bootstrap hér?

Prófuð hegðun án þess að skrifa hana. Meira niðurhal.

<!-- id: c-hero -->

## Fyrsta sýn á málverkið

Berðu saman staðsetningu myndar og fyrirsagnar rétt fyrir og eftir 1024 pixla.

[Mynd: hero.jpg]

| Leitaðu í Tailwind | Leitaðu í Bootstrap | Hvað skýrir samanburðurinn? |
|---|---|---|
| `lg:grid-cols-2` | `row` | Tailwind skiptir fletinum í reiti. Í Bootstrap vinnur röðin með dálkunum inni í henni. |

Það fyrsta sem gestir sjá. Hann á að sýna um hvað sýningin er og hvað er hægt að gera næst.

Kóði (emir-tailwind/index.html):

```
<div class="mx-auto max-w-page px-6 md:px-10 lg:px-20 py-12 lg:grid lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-24">
  <div>
    <h1 class="origin-left -rotate-5 font-display text-display font-black sm:text-display-lg xl:text-display-xl">
```

Kóði (emir-bootstrap/index.html):

```
<section class="overflow-hidden">
  <div class="container-fluid mw-page px-4 px-md-40 px-lg-80 py-5 py-lg-96">
    <div class="row align-items-center gy-64 gx-lg-64">
      <div class="col-lg-6">
        <h1 class="poster-title">
```

- **Uppbygging í HTML**: Eina `<h1>` síðunnar er hér. `fetchpriority="high"` biður vafrann að sækja málverkið snemma.
- **Klasar**: Tailwind býr til grid með `lg:grid-cols-2`. Bootstrap notar `row` með tveimur `col-lg-6`.
- **Útlit og hegðun**: Tailwind notar hér CSS Grid en Bootstrap Flexbox. Málverkið er 165% af breidd dálksins og `overflow: hidden` á hlutanum kemur í veg fyrir lárétta skrun.
- **Hegðun eftir skjástærð**: Símar sýna textann fyrst og málverkið fyrir neðan. Frá 1024 pixlum eru þau hlið við hlið.
- **Helsti munur**: Bootstrap þarf eitt element í viðbót utan um dálkana (`row`). Hallandi nafnið og yfirstærðin á málverkinu þurftu eigið CSS í Bootstrap.

### Hvernig nýtist Tailwind hér?

Óvenjulegar stærðir og staðsetningar haldast í HTML-inu.

### Hvernig nýtist Bootstrap hér?

Dálkarnir tveir eru auðlesnir. Sérstök smáatriði færast í aðra skrá.

<!-- id: c-buttons -->

## Tenglar sem líta út eins og hnappar

Finndu „Skipuleggja heimsókn“. Skoðaðu hvert tengillinn vísar áður en þú virkjar hann.

[Mynd: buttons.jpg]

| Leitaðu í Tailwind | Leitaðu í Bootstrap | Hvað skýrir samanburðurinn? |
|---|---|---|
| `btn-primary` | `btn-primary` | Heitin eru eins. Finndu hvar litirnir eru skilgreindir í hvorri útgáfu. |

Bjóða gestinum að gera eitthvað. Sá rauði er aðalaðgerðin, hinn skiptir minna máli.

Kóði (emir-tailwind/index.html):

```
<a class="btn btn-primary" href="#heimsokn">Skipuleggja heimsókn</a>
<a class="btn btn-text" href="#naermynd">Skoða í nærmynd</a>
```

Kóði (emir-bootstrap/index.html):

```
<a class="btn btn-primary" href="#heimsokn">Skipuleggja heimsókn</a>
<a class="btn btn-text" href="#naermynd">Skoða í nærmynd</a>
```

Kóði (emir-tailwind/src/input.css):

```
.btn {
  @apply inline-flex min-h-13 items-center justify-center px-8 py-3 text-center text-body font-semibold transition-colors;
}
.btn-primary {
  @apply bg-brick text-sand hover:bg-ink active:bg-ink;
}
.btn-secondary {
  @apply bg-plaster text-ink hover:bg-robe active:bg-robe;
}
.btn-text {
```

Kóði (emir-bootstrap/scss/_custom.scss):

```
.btn-check:focus-visible +.btn {
  outline: 3px solid var(--focus-ring, #{$brick});
  outline-offset: 3px;
  box-shadow: none; // Bootstrap's own ring, which would show as a second one.
}

// Bootstrap gives a focused button its hover colours. Keep them for hover only.
.btn:focus-visible:not(:hover) {
  background-color: var(--bs-btn-bg);
  color: var(--bs-btn-color);
}

.navbar-toggler:focus:not(:focus-visible) {
  outline: 0;
}

.skip-link:focus {
  position: fixed;
  top: 0.75rem;
  left: 0.75rem;
  z-index: $zindex-sticky + 1;
}

// ---------- Typography ----------
.font-display {
  font-family: $font-family-display;
}

.text-caption {
  font-size: 0.9375rem;
  line-height: 1.45;
}

.text-title {
  font-size: 2.125rem;
  line-height: 1.2;
}

.text-title-lg {
  font-size: 3rem;
  line-height: 1.15;
}

// The larger text steps start at lg.
@include media-breakpoint-up(lg) {
.section-title {
    font-size: 3rem;
    line-height: 1.15;
  }
}

// ---------- Navigation bar ----------
.navbar {
  background-color: $sand;

.navbar-brand {
    font-family: $font-family-display;
    font-weight: 900;
    line-height: 1.25;
    margin-right: 0;
  }

.nav-link {
    --bs-nav-link-padding-x: 1rem;

    &:hover {
      background-color: $plaster;
    }

    &.active {
      font-weight: 600;
      text-decoration: underline;
      text-underline-offset: 4px;
    }
  }
}

.navbar-toggler {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  padding: 0;
  border: 0;
  background-color: $plaster;
  color: $ink;

  &:hover {
    background-color: $robe;
  }
}

@include media-breakpoint-up(lg) {
.navbar-nav {
    margin-right: -1rem; // Lines the last word up with the page edge.
  }
}

// ---------- Buttons ----------
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 3.25rem;
}

// button-variant() is Bootstrap's own mixin for making button colours.
.btn-primary {
  @include button-variant(
    $background: $brick, $border: $brick, $color: $sand,
    $hover-background: $ink, $hover-border: $ink, $hover-color: $sand,
    $active-background: $ink, $active-border: $ink, $active-color: $sand
  );
}

.btn-secondary {
```

- **Uppbygging í HTML**: Þetta eru tenglar (`<a>`) því þeir fara á annan stað á síðunni. Formið notar alvöru `<button>`.
- **Klasar**: Nöfnin eru þau sömu, en í Tailwind skrifuðum við klasana sjálf með `@apply`.
- **Útlit og hegðun**: `min-height: 3.25rem` gefur 52 pixla, nógu stórt fyrir fingur. `transition` lætur litinn breytast mjúklega.
- **Hegðun eftir skjástærð**: Í síma raðast hnapparnir hvor fyrir neðan annan og fylla breiddina. Frá 640 pixlum eru þeir í röð.
- **Helsti munur**: Bootstrap gefur hnöppum í focus hover-litina og aukahring. Við slökktum á því til að fylgja hönnuninni.

### Hvernig nýtist Tailwind hér?

Inniheldur bara það sem við þurfum. Þú þarft að búa það til.

### Hvernig nýtist Bootstrap hér?

Allar stöður eru tilbúnar, líka óvirkur hnappur. Það þurfti aukakóða til að taka sjálfgefið útlit af.

<!-- id: c-cards -->

## Þrjú sýningarspjöld

Teldu spjöldin í hverri röð við 767 og 768 pixla.

[Mynd: cards.jpg]

| Leitaðu í Tailwind | Leitaðu í Bootstrap | Hvað skýrir samanburðurinn? |
|---|---|---|
| `md:grid-cols-3` | `row-cols-md-3` | Báðar leiðir sýna þrjú spjöld hlið við hlið frá sömu breidd. |

Hópa saman litlu efni. Hér eru það þrjú skref í ákveðinni röð.

Kóði (emir-tailwind/index.html):

```
<ol class="mt-8 grid gap-6 md:grid-cols-3">
  <li class="border-2 border-ink bg-plaster p-6 lg:p-8">
    <p class="font-display text-title italic" aria-hidden="true">1</p>
    <h3 class="mt-6 font-display text-heading font-black">Stattu langt frá</h3>
    <p class="mt-2">Sjáðu hvernig græna skikkjan liggur eins og lína þvert yfir myndina.</p>
  </li>
```

Kóði (emir-bootstrap/index.html):

```
<ol class="row row-cols-1 row-cols-md-3 g-4 list-unstyled mb-0">
  <li class="col">
    <div class="card h-100 bg-plaster p-4 p-lg-32">
      <p class="font-display text-title fst-italic" aria-hidden="true">1</p>
      <h3 class="mt-4">Stattu langt frá</h3>
      <p class="mt-2">Sjáðu hvernig græna skikkjan liggur eins og lína þvert yfir myndina.</p>
    </div>
  </li>
```

- **Uppbygging í HTML**: `<ol>` er raðaður listi, því skrefin eru í ákveðinni röð. Hvert spjald á sína `<h3>`.
- **Klasar**: Tailwind: `border-2 border-ink bg-plaster p-6`. Bootstrap: `card h-100 bg-plaster p-4`. Báðir gefa 24 pixla padding.
- **Útlit og hegðun**: Grid teygir öll spjöldin í sömu hæð af sjálfu sér. Í Bootstrap sér `h-100` (`height: 100%`) um það.
- **Hegðun eftir skjástærð**: Eitt spjald í röð í síma, þrjú frá 768 pixlum.
- **Helsti munur**: Bootstrap þarf tvö element fyrir hvert spjald: `col` fyrir staðinn og `card` fyrir útlitið.

### Hvernig nýtist Tailwind hér?

Minna HTML utan um hvert spjald.

### Hvernig nýtist Bootstrap hér?

`card` á tilbúna hluta fyrir myndir, haus og fót ef þú þarft þá síðar.

<!-- id: c-content -->

## Nærmynd af málverkinu

Veldu annað smáatriði og athugaðu hvaða texti breytist með myndinni.

[Mynd: closeup.jpg]

| Leitaðu í Tailwind | Leitaðu í Bootstrap | Hvað skýrir samanburðurinn? |
|---|---|---|
| `aspect-2/1` | `detail-frame` | Ramminn er tvöfalt breiðari en hann er hár. Nafnið á Bootstrap-hliðinni er valið fyrir þetta verkefni. |

Leyfir gestum að rýna í málverkið. Þeir velja atriði og myndin færist að því.

Kóði (emir-tailwind/index.html):

```
<div class="aspect-2/1 overflow-hidden border-2 border-sand">
  <img class="size-full object-cover transition-transform duration-700 motion-reduce:transition-none" src="../assets/images/young-emir-studying.jpg" alt="Ungur maður í ljósgrænni skikkju og með ljósan túrban liggur á teppi og les í stórri bók fyrir framan vegg með bláum flísum." width="3000" height="1495" loading="lazy" data-detail-image>
</div>
<!-- role="status" makes screen readers announce the new text. -->
<figcaption class="mt-4 min-h-14 max-w-2xl"><span role="status" data-detail-text>Olía á striga, 45,5 × 90 sentimetrar. Frummyndin er í Louvre Abu Dhabi.</span></figcaption>
```

Kóði (emir-bootstrap/index.html):

```
<div class="detail-frame">
  <img class="detail-image" src="../assets/images/young-emir-studying.jpg" alt="Ungur maður í ljósgrænni skikkju og með ljósan túrban liggur á teppi og les í stórri bók fyrir framan vegg með bláum flísum." width="3000" height="1495" loading="lazy" data-detail-image>
</div>
<!-- role="status" makes screen readers announce the new text. -->
<figcaption class="detail-text mt-3 mw-42"><span role="status" data-detail-text>Olía á striga, 45,5 × 90 sentimetrar. Frummyndin er í Louvre Abu Dhabi.</span></figcaption>
```

Kóði (emir-tailwind/js/main.js):

```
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
```

- **Uppbygging í HTML**: `<figure>` með `<figcaption>` tengir saman myndina og textann. `role="status"` lætur skjálesara lesa upp nýja textann. Valkostirnir eru radio-hnappar, svo örvatakkarnir virka.
- **Klasar**: Tailwind: `aspect-2/1 overflow-hidden` býr til rammann. Bootstrap á engan {{class|klasa}} sem passar, svo við skrifuðum `detail-frame` og `detail-image`.
- **Útlit og hegðun**: JavaScript stillir `transform: scale()` til að stækka myndina. `transform-origin` er punkturinn sem helst kyrr. `overflow: hidden` klippir það sem fer út fyrir rammann.
- **Hegðun eftir skjástærð**: Ramminn er alltaf tvöfalt breiðari en hann er hár. Valkostirnir fara í fleiri línur í síma.
- **Helsti munur**: JavaScript-ið fyrir nærmyndina er eins í báðum útgáfum. Aðeins útlit rammans er gert á ólíkan hátt.

### Hvernig nýtist Tailwind hér?

Óvenjulegi ramminn þarf enga CSS-skrá. Klasalistinn er langur.

### Hvernig nýtist Bootstrap hér?

Stutt HTML. Næstum allt útlitið hér er okkar eigið CSS.

<!-- id: c-images -->

## Myndir í ferningi

Skoðaðu brúnir myndarinnar. Hvað gæti hafa lent utan við ferninginn?

[Mynd: photos.jpg]

| Leitaðu í Tailwind | Leitaðu í Bootstrap | Hvað skýrir samanburðurinn? |
|---|---|---|
| `object-cover` | `square` | Til að fylla ferning án þess að teygja myndina getur þurft að skera af jöðrunum. |

Sýna þrjú önnur verk eftir sama málara.

Kóði (emir-tailwind/index.html):

```
<img class="aspect-square w-full object-cover" src="../assets/images/tortoise-trainer.jpg" alt="Maður í síðri rauðri skikkju heldur á flautu fyrir aftan bak og horfir niður á skjaldbökur á gólfinu." width="960" height="1796" loading="lazy">
```

Kóði (emir-bootstrap/index.html):

```
<img class="img-fluid square d-block w-100" src="../assets/images/tortoise-trainer.jpg" alt="Maður í síðri rauðri skikkju heldur á flautu fyrir aftan bak og horfir niður á skjaldbökur á gólfinu." width="960" height="1796" loading="lazy">
```

- **Uppbygging í HTML**: `alt` lýsir málverkinu fyrir þau sem sjá hana ekki. `width` og `height` taka frá pláss svo síðan hoppi ekki til. `loading="lazy"` bíður þar til myndin nálgast.
- **Klasar**: Tailwind: `aspect-square w-full object-cover`. Bootstrap: `img-fluid w-100` og okkar eigin klasi `square`.
- **Útlit og hegðun**: `aspect-ratio: 1` býr til ferning og `object-fit: cover` sker myndina án þess að teygja hana.
- **Hegðun eftir skjástærð**: Þrjár í röð frá 768 pixlum, annars ein. Málverkin eru ólík í laginu, en ferningarnir raðast rétt á öllum breiddum.
- **Helsti munur**: Tailwind lætur allar myndir skalast sjálfkrafa. Bootstrap þarf klasann `img-fluid` og á engan klasa sem sker mynd í ferning.

### Hvernig nýtist Tailwind hér?

`aspect-square` getur skorið hvaða mynd sem er í ferning.

### Hvernig nýtist Bootstrap hér?

Einn klasi dugar í flestum tilfellum. Skurðurinn þurfti eigið CSS.

<!-- id: c-form -->

## Nafnareitur í eyðublaði

Ýttu á orðið „Nafn“. Athugaðu hvort bendill birtist í reitnum.

[Mynd: form.jpg]

| Leitaðu í Tailwind | Leitaðu í Bootstrap | Hvað skýrir samanburðurinn? |
|---|---|---|
| `for` | `for` | Gildið á merkingunni þarf að passa við auðkenni reitsins í báðum útgáfum. |

Leyfir gestinum að prófa að búa til miða. Ekkert er sent eða geymt.

Kóði (emir-tailwind/index.html):

```
<label class="block font-semibold" for="nafn">Nafn</label>
<input class="mt-2 block min-h-13 w-full border-2 border-ink bg-sand px-4 py-3 aria-invalid:border-wine" id="nafn" name="nafn" type="text" maxlength="40" autocomplete="off" required aria-describedby="nafn-hjalp nafn-villa">
<p class="mt-2 text-caption" id="nafn-hjalp">Nafnið birtist bara á miðanum hér á síðunni.</p>
<p class="mt-1 text-caption font-semibold text-wine empty:hidden" id="nafn-villa" data-name-error></p>
```

Kóði (emir-bootstrap/index.html):

```
<label class="form-label" for="nafn">Nafn</label>
<input class="form-control" id="nafn" name="nafn" type="text" maxlength="40" autocomplete="off" required aria-describedby="nafn-hjalp nafn-villa">
<p class="form-text" id="nafn-hjalp">Nafnið birtist bara á miðanum hér á síðunni.</p>
<p class="invalid-feedback" id="nafn-villa" data-name-error></p>
```

Kóði (emir-bootstrap/js/main.js):

```
if (!name) {
  // is-invalid is Bootstrap's class. It shows the error text below the field.
  nameInput.classList.add("is-invalid");
  nameInput.setAttribute("aria-invalid", "true");
  nameError.textContent = "Skrifaðu nafn til að fá miða.";
  nameInput.focus();
  return;
```

- **Uppbygging í HTML**: `for` á label passar við `id` á reitnum, svo smellur á textann velur líka reitinn. `aria-describedby` tengir hjálpartextann og villuna við hann.
- **Klasar**: Tailwind: `aria-invalid:border-wine` litar rammann þegar villa er. Bootstrap: JavaScript bætir við `is-invalid`, sem birtir líka villutextann.
- **Útlit og hegðun**: `border-color` breytist við villu, en textinn segir hvað er að. Litur einn og sér dugar ekki.
- **Hegðun eftir skjástærð**: Miðinn færist undir formið í síma og hnappurinn fyllir breiddina.
- **Helsti munur**: Tailwind á enga form-einingu, svo hvert eigindi er klasi. Bootstrap á `form-control`, `form-text` og `invalid-feedback`.

### Hvernig nýtist Tailwind hér?

Fylgir ARIA-stöðunni beint, svo útlit og merking geta ekki farið í sundur.

### Hvernig nýtist Bootstrap hér?

Stutt og læsilegt HTML. Þú þarft að muna að setja bæði `is-invalid` og `aria-invalid`.

<!-- id: c-questions -->

## Spurningar og svör

Opnaðu eina spurningu með lyklaborðinu og feldu svarið aftur.

[Mynd: questions.jpg]

| Leitaðu í Tailwind | Leitaðu í Bootstrap | Hvað skýrir samanburðurinn? |
|---|---|---|
| `details` | `accordion-item` | Í fyrra dæminu sér vafrinn um opnunina. Í því seinna vinnur hnappur með JavaScript frá Bootstrap. |

Sýnir bara spurningarnar í fyrstu, svo auðvelt sé að renna yfir síðuna.

Kóði (emir-tailwind/listamadurinn.html):

```
<!-- Questions: <details> opens and closes without any JavaScript. -->
<section class="mx-auto max-w-page px-6 md:px-10 lg:px-20 py-16 lg:py-24" aria-labelledby="spurningar-titill">
  <h2 id="spurningar-titill" class="font-display text-title font-black text-balance lg:text-title-lg">Spurningar</h2>
  <div class="mt-6">
    <details class="group border-b-2 border-ink">
      <summary class="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold [&::-webkit-details-marker]:hidden">Hvar er málverkið í raun og veru?<svg class="size-6 shrink-0 group-open:rotate-45 motion-safe:transition-transform" aria-hidden="true"><use href="../assets/icons/ui.svg#plus"/></svg></summary>
      <p class="max-w-2xl pb-6">Í safninu Louvre Abu Dhabi. Það er olía á striga, 45,5 × 90 sentimetrar, málað árið 1878.</p>
    </details>
```

Kóði (emir-bootstrap/listamadurinn.html):

```
<div class="accordion-item">
  <h3 class="accordion-header">
    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#svar-1" aria-expanded="false" aria-controls="svar-1">Hvar er málverkið í raun og veru?</button>
  </h3>
  <div id="svar-1" class="accordion-collapse collapse">
    <p class="accordion-body mw-42">Í safninu Louvre Abu Dhabi. Það er olía á striga, 45,5 × 90 sentimetrar, málað árið 1878.</p>
```

- **Uppbygging í HTML**: Tailwind notar `<details>` og `<summary>`, sem HTML opnar af sjálfu sér. Bootstrap notar hnapp inni í fyrirsögn.
- **Klasar**: `group` og `group-open:rotate-45` snúa plúsnum í kross. Í Bootstrap stillir breyta táknið.
- **Útlit og hegðun**: `transform: rotate(45deg)` snýr tákninu.
- **Hegðun eftir skjástærð**: Eins á öllum breiddum. Langar spurningar fara í tvær línur.
- **Helsti munur**: Þetta er eini raunverulegi munurinn á síðunum: Bootstrap-útgáfan opnast ekki án JavaScript. Tailwind-útgáfan gerir það.

### Hvernig nýtist Tailwind hér?

Ekkert JavaScript. Virkar þótt skrifta bregðist.

### Hvernig nýtist Bootstrap hér?

Spurningarnar eru fyrirsagnir, svo notendur skjálesara geta hoppað á milli þeirra.

<!-- id: c-footer -->

## Fótur síðunnar

Farðu á síðasta tengilinn með Tab. Sést útlínan á dökkum bakgrunni?

[Mynd: footer.jpg]

| Leitaðu í Tailwind | Leitaðu í Bootstrap | Hvað skýrir samanburðurinn? |
|---|---|---|
| `bg-ink` | `on-dark` | Litur sem sást vel á ljósum fleti getur horfið á dökkum. Athugaðu bæði texta og útlínu. |

Lokar síðunni með tenglum og upplýsingum um verkefnið.

Kóði (emir-tailwind/index.html):

```
<footer class="bg-ink text-sand [--focus-ring:var(--color-candle)]">
  <div class="mx-auto grid max-w-page gap-8 px-6 py-16 md:grid-cols-2 md:px-10 lg:px-20">
    <div>
      <p class="font-display text-title font-black lg:text-title-lg" lang="en">The Young Emir</p>
      <p class="mt-1 font-display text-heading font-normal italic">15. janúar til 30. mars 2027</p>
    </div>
    <nav aria-label="Tenglar í síðufæti">
      <ul class="flex flex-col gap-2 md:items-end">
        <li><a class="inline-block py-1 underline underline-offset-4 hover:no-underline" href="#heimsokn">Skipuleggja heimsókn</a></li>
        <li><a class="inline-block py-1 underline underline-offset-4 hover:no-underline" href="listamadurinn.html">Listamaðurinn</a></li>
        <li><a class="inline-block py-1 underline underline-offset-4 hover:no-underline" href="../">Um verkefnið</a></li>
      </ul>
    </nav>
```

Kóði (emir-bootstrap/index.html):

```
<footer class="on-dark bg-ink text-sand">
  <div class="container-fluid mw-page px-4 px-md-40 px-lg-80 py-64">
    <div class="row g-32">
      <div class="col-md-6">
        <p class="section-title font-display text-title fw-black" lang="en">The Young Emir</p>
        <p class="mt-1 h3 fw-normal fst-italic">15. janúar til 30. mars 2027</p>
      </div>
      <nav class="col-md-6" aria-label="Tenglar í síðufæti">
        <ul class="list-unstyled d-flex flex-column align-items-start align-items-md-end gap-2 mb-0">
          <li><a class="footer-link" href="#heimsokn">Skipuleggja heimsókn</a></li>
          <li><a class="footer-link" href="listamadurinn.html">Listamaðurinn</a></li>
          <li><a class="footer-link" href="../">Um verkefnið</a></li>
        </ul>
      </nav>
```

- **Uppbygging í HTML**: `<footer>` merkir lok síðunnar. Seinna `<nav>` á sitt eigið `aria-label` svo það þekkist frá aðalvalmyndinni.
- **Klasar**: Tailwind stillir focus-litinn í klasanum `[--focus-ring:var(--color-candle)]`. Bootstrap notar okkar eigin klasa, `on-dark`.
- **Útlit og hegðun**: Rauður hringur sæist illa á dökka grunninum, svo CSS-breyta skiptir honum í gulan.
- **Hegðun eftir skjástærð**: Einn dálkur í síma, tveir frá 768 pixlum.
- **Helsti munur**: Tenglarnir endurtaka sömu klasana í Tailwind. Í Bootstrap bjuggum við til klasann `footer-link` fyrir þá.

<<live: theme>>

### Hvernig nýtist Tailwind hér?

Ekkert falið í annarri skrá. Endurtekningin sést.

### Hvernig nýtist Bootstrap hér?

Styttra HTML, en einn eigin klasi í viðbót til að muna.

<!-- id: c-motion -->

## Hvernig hreyfist myndin?

Staða lýsir því hvernig myndin lítur út á tilteknu augnabliki. Hreyfing verður þegar vafrinn sýnir milliskref milli tveggja staða. Í myndadæminu í kafla 2 hallar veggspjaldið fyrst. Þegar bendillinn fer yfir það réttist það af.

| Atriði | Tailwind í myndadæminu | Hvar leitum við í Bootstrap-útgáfunni? |
|---|---|---|
| Upphaf | `-rotate-5` hallar myndinni um fimm gráður. | Finndu regluna fyrir `.poster-image`. |
| Endir | `hover:rotate-0` réttir myndina af. | Leitaðu að `:hover` og skoðaðu hvort snúningurinn breytist. |
| Tími | `transition-transform duration-500` lætur umbreytinguna taka hálfa sekúndu. | Leitaðu að `transition` í CSS. Klasaheitið eitt segir ekkert um lengdina. |
| Minni hreyfing | `motion-reduce:transition-none` sleppir milliskrefum þegar gestur óskar eftir minni hreyfingu. | Skoðaðu reglur sem vísa í `prefers-reduced-motion` og prófaðu hegðunina. |

<<live: motion>>

### Einfaldað dæmi um eigið CSS með Bootstrap

```css
.poster-image { transform: rotate(-5deg); }
.poster-image:hover { transform: rotate(0deg); }
@media (prefers-reduced-motion: no-preference) {
  .poster-image { transition: transform 500ms; }
}
```

Fyrsta línan velur myndina og hallar henni. Í næstu línu merkir `:hover` að bendillinn sé yfir myndinni. Síðasta reglan leyfir milliskref þegar engin ósk um minni hreyfingu er virk. Hér útbúum við hreyfinguna sjálf. Bootstrap býður líka upp á hreyfingu í tilbúnum einingum, til dæmis við opnun á efni með Collapse. Í sýningarverkefninu var valmyndin sérstaklega látin opnast án hreyfingar.


<!-- id: recap-5 -->

## Samantekt og spurningar

Sama útlit getur byggst á ólíkum reglum. Í næsta kafla breytirðu einni stillingu í einu.

### 1. Hvor valmyndin helst efst?

**Svar** · Báðar. Leitaðu að sticky top-0 annars vegar og sticky-top hins vegar.

### 2. Af hverju er heimsóknarhnappurinn tengill?

**Svar** · Hann flytur gestinn á annan stað á síðunni.

### 3. Hvernig opnast svar í Tailwind-útgáfunni?

**Svar** · Vafrinn sér um details og summary með innbyggðri virkni HTML.

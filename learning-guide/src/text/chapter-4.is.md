<!-- skrá: chapter-4.html -->

# 4. Hvernig varð sami vefur til með Bootstrap?

## Um hvað fjallar kaflinn?

Í fyrri útgáfunni sáum við margar ákvarðanir í nöfnum klasa. Nú rekumst við á stutt heiti á borð við card. Hvar eru reglurnar sem fylgja því? Við skoðum hvað fæst tilbúið og hvernig höfundur lagaði útlitið að sýningunni.

### Hvaða grunnþekkingu þarftu að hafa?

Þú þekkir klasa, bil og brotpunkta. Skoðaðu síðasta spjaldið í kafla 3 ef þú vilt rifja upp samanburðinn.

### Hvað munt þú læra í þessum kafla?

- Þú lærir að lesa röð og dálka.
- Þú lærir að greina stillingar verkefnisins frá tilbúnum reglum.
- Þú lærir að rekja hvernig hnappur opnar efni.

### Hugtök sem þú munt kynnast

| Hugtak | Merking |
|---|---|
| Sass | verkfæri sem breytir stílreglum í CSS |
| SCSS | ritreglur Sass í skrám sem enda á .scss |
| Breyta | nafn sem geymir gildi |
| JavaScript | forritunarmál sem stýrir meðal annars viðbrögðum við smellum |

## Þrír staðir þar sem útlitið er ákveðið

1. Áður en CSS er búið til velur höfundur til dæmis liti í Sass. Nöfn Sass-breyta byrja á dollaramerki.
2. Þegar vafrinn les síðuna finnur hann klasa eins og `card` og beitir tilheyrandi CSS-reglum.
3. Þegar gestur opnar valmynd getur JavaScript breytt því hvaða reglur eiga við. Taktu sérstaklega eftir því hvað er sýnilegt áður en ýtt er á hnappinn.

<!-- id: bs-installation -->

## Í hvaða röð les Sass stillingar?

### 1. Hvað merkir hugtakið?

Bootstrap er sett upp sem npm-pakki. Við setjum líka upp Sass, sem þýðir frumskrár Bootstrap yfir í CSS.

### 2. Dæmi úr daglegu lífi

Áður en skyrta er saumuð velurðu mál. Að öðrum kosti eru hefðbundin mál notuð.

### 3. Hver er tilgangurinn?

Með því að byggja úr frumskránum getum við stillt liti og stærðir sýningarinnar áður en Bootstrap býr til klasana sína.

### 4. Hvernig virkar þetta í framkvæmd?

1. Okkar gildi: `tokens`
2. Bootstrap fyllir í eyðurnar
3. Okkar eigið CSS síðast

Leitaðu fyrst að `tokens`. Röð stillinga skiptir máli þegar Sass útbýr CSS.

### 5. Dæmi um kóða

Kóði (emir-bootstrap/scss/styles.scss):

```
// 1. Bootstrap's functions, then our values
@import "bootstrap/scss/functions";
@import "tokens";

// 2. Bootstrap's own variables. They skip everything set in tokens.
@import "bootstrap/scss/variables";
@import "bootstrap/scss/variables-dark";
@import "bootstrap/scss/maps";
@import "bootstrap/scss/mixins";
@import "bootstrap/scss/utilities";
```

### 6. Skýringar á einstökum hlutum kóðans

| Hluti | Merking | Áhrif í dæminu |
|---|---|---|
| tokens | gildi verkefnisins | lesin snemma |
| !default | sjálfgefið gildi | notað þegar breytan er óskilgreind eða án gildis |

`tokens` er flutt inn á undan `variables`. Breytur Bootstrap eru merktar `!default`, sem þýðir að þær gilda aðeins ef ekkert hefur verið stillt áður.

### 7. Hvaða áhrif hefur breytingin?

Ef eigin gildi koma of seint gætu reglur þegar hafa verið búnar til með öðrum lit.

### 8. Algeng mistök og hvernig má forðast þau

Að flytja eigin gildi inn á eftir Bootstrap. Þá er þegar búið að búa klasana til.

Fluttu aðeins inn þá hluta sem þú notar. Hér er til dæmis töflum og modals sleppt.

### 9. Helstu atriði

Röð stillinga skiptir máli þegar Sass útbýr CSS.

### 10. Ítarefni

- Bootstrap: Sass (https://getbootstrap.com/docs/5.3/customize/sass/)
- Bootstrap: Optimize (https://getbootstrap.com/docs/5.3/customize/optimize/)

<!-- id: bs-containers -->

## Hvað heldur utan um efnið?

### 1. Hvað merkir hugtakið?

Ytri eining (container) er kassinn utan um efni síðunnar sem gefur því spássíur.

### 2. Dæmi úr daglegu lífi

Spássíur í bók halda textanum frá brún blaðsins.

### 3. Hver er tilgangurinn?

Annars myndi textinn snerta brúnir skjásins og línur yrðu of langar á breiðum skjám.

### 4. Hvernig virkar þetta í framkvæmd?

[Mynd: show-container.jpg]

Myndatexti: Bleiku svæðin eru padding á container. Efnið helst á milli þeirra

Leitaðu fyrst að `container-fluid`. Berðu saman breidd ytri einingar og {{padding|innra bil}} hennar.

### 5. Dæmi um kóða

Kóði (emir-bootstrap/index.html):

```
<div class="container-fluid mw-page px-4 px-md-40 px-lg-80">
```

### 6. Skýringar á einstökum hlutum kóðans

| Hluti | Merking | Áhrif í dæminu |
|---|---|---|
| container-fluid | sveigjanleg breidd | nýtir tiltækt pláss |
| mw-page | hámarksbreidd verkefnis | takmarkar hversu breitt efnið verður |

`px-4` er 24 pixlar á hvorri hlið. `mw-page`, `px-md-40` og `px-lg-80` eru ekki í venjulegu Bootstrap. Við bættum þeim þrepum við sjálf.

### 7. Hvaða áhrif hefur breytingin?

Ef hámarksbreiddin fellur út sést munurinn helst í mjög breiðum glugga.

### 8. Algeng mistök og hvernig má forðast þau

Að setja `row` beint á síðuna án container. Neikvæð {{margin|margin}} hennar geta þá valdið láréttri skrun.

Hafðu bakgrunnslit á `section` og container inni í henni.

### 9. Helstu atriði

Berðu saman breidd ytri einingar og innra bil hennar.

### 10. Ítarefni

- Bootstrap: Containers (https://getbootstrap.com/docs/5.3/layout/containers/)

<!-- id: bs-grid -->

## Raðir og dálkar í Bootstrap

### 1. Hvað merkir hugtakið?

Grid-kerfi Bootstrap skiptir hverri röð í 12 jafna hluta. Dálkar segja hve marga hluta þeir taka.

### 2. Dæmi úr daglegu lífi

Tveir hlutir sem taka sex af tólf reitum hvor fylla eina röð.

### 3. Hver er tilgangurinn?

12 er deilanleg með 2, 3, 4 og 6, svo flest útlit passa.

### 4. Hvernig virkar þetta í framkvæmd?

[Mynd: show-columns.jpg]

Myndatexti: Tveir dálkar með `col-lg-6`: 6 + 6 = 12 hlutar

Leitaðu fyrst að `row`. Fjöldi spjalda í röð er annað en fjöldi tólfthluta sem hver dálkur notar.

### 5. Dæmi um kóða

Kóði (emir-bootstrap/index.html):

```
<div class="row align-items-center gy-64 gx-lg-64">
  <div class="col-lg-6">
```

Kóði (emir-bootstrap/index.html):

```
<ol class="row row-cols-1 row-cols-md-3 g-4 list-unstyled mb-0">
```

### 6. Skýringar á einstökum hlutum kóðans

| Hluti | Merking | Áhrif í dæminu |
|---|---|---|
| row | röð | heldur utan um dálka |
| row-cols-md-3 | fjöldi í röð | þrír frá md |

`g-4` er gutter, 24 pixlar á milli dálka. `gx-` er bara til hliðar og `gy-` bara upp og niður. Símar fá einn dálk vegna `row-cols-1`.

### 7. Hvaða áhrif hefur breytingin?

Á 767 {{pixel|pixla}} breiðum skjá er eitt spjald í röð en við 768 rúmast þrjú samkvæmt reglunni.

### 8. Algeng mistök og hvernig má forðast þau

Að setja bakgrunn beint á `col`. Hann þekur þá líka gutter-inn. Settu `card` inn í dálkinn.

Settu dálka alltaf beint inn í `row`.

### 9. Helstu atriði

Fjöldi spjalda í röð er annað en fjöldi tólfthluta sem hver dálkur notar.

### 10. Ítarefni

- Bootstrap: Grid system (https://getbootstrap.com/docs/5.3/layout/grid/)
- Bootstrap: Gutters (https://getbootstrap.com/docs/5.3/layout/gutters/)

<!-- id: bs-components -->

## Hvernig opnast svar við spurningu?

### 1. Hvað merkir hugtakið?

Einingar (components) eru tilbúnir hlutar af síðu: valmynd, spjöld, hnappar, accordion og fleira.

### 2. Dæmi úr daglegu lífi

Númer á lykli vísar á ákveðinn skáp.

### 3. Hver er tilgangurinn?

Þú færð bæði útlitið og hegðunina án þess að búa það til frá grunni.

### 4. Hvernig virkar þetta í framkvæmd?

[Mynd: show-accordion.jpg]

Myndatexti: Spurning sem opnast þegar þú ýtir á hana

Leitaðu fyrst að `data-bs-target`. Hnappur og svar þurfa að vísa saman með réttu auðkenni.

### 5. Dæmi um kóða

Kóði (emir-bootstrap/listamadurinn.html):

```
<div class="accordion-item">
  <h3 class="accordion-header">
    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#svar-1" aria-expanded="false" aria-controls="svar-1">Hvar er málverkið í raun og veru?</button>
  </h3>
  <div id="svar-1" class="accordion-collapse collapse">
    <p class="accordion-body mw-42">Í safninu Louvre Abu Dhabi. Það er olía á striga, 45,5 × 90 sentimetrar, málað árið 1878.</p>
```

### 6. Skýringar á einstökum hlutum kóðans

| Hluti | Merking | Áhrif í dæminu |
|---|---|---|
| data-bs-target | vísun á svar | velur rétt svæði |
| aria-expanded | opin eða lokuð staða | upplýsir hjálpartæki |

Hnappurinn opnar eininguna sem er nefnt í `data-bs-target`. `aria-expanded` segir skjálesurum hvort það sé opið og Bootstrap uppfærir það.

### 7. Hvaða áhrif hefur breytingin?

Ef vísunin bendir á annað auðkenni getur rangt svar opnast eða ekkert gerst.

<<live: question>>

### 8. Algeng mistök og hvernig má forðast þau

Að sleppa hluta af uppbyggingunni, til dæmis `accordion-collapse`. Þá virkar einingin ekki.

Lestu það sem skjölin segja um aðgengi hverrar einingar.

### 9. Helstu atriði

Hnappur og svar þurfa að vísa saman með réttu auðkenni.

### 10. Ítarefni

- Bootstrap: Accordion (https://getbootstrap.com/docs/5.3/components/accordion/)
- Bootstrap: Navbar (https://getbootstrap.com/docs/5.3/components/navbar/)

<!-- id: bs-utilities -->

## Einstakar stillingar í Bootstrap

### 1. Hvað merkir hugtakið?

Bootstrap á líka litla {{class|klasa}} sem gera einn hlut, til dæmis `mt-3` og `d-flex`.

### 2. Dæmi úr daglegu lífi

Stærð merkt M fer eftir stærðartöflu framleiðandans.

### 3. Hver er tilgangurinn?

Þeir laga einingar og layout til án þess að þú skrifir eigið CSS.

### 4. Hvernig virkar þetta í framkvæmd?

[Mynd: show-card.jpg]

Myndatexti: `p-4` kemur frá Bootstrap. `bg-plaster` og `p-lg-32` eru okkar

Leitaðu fyrst að `$spacers`. Leitaðu í stærðartöflunni áður en þú túlkar töluna.

### 5. Dæmi um kóða

Kóði (emir-bootstrap/scss/_tokens.scss):

```
$spacers: (
  0: 0,
  1: 0.25rem,
  2: 0.5rem,
  3: 1rem,
  4: 1.5rem,
  5: 3rem,
  12: 0.75rem,
  20: 1.25rem,
  32: 2rem,
  40: 2.5rem,
  64: 4rem,
  80: 5rem,
  96: 6rem
);
```

Kóði (emir-bootstrap/scss/styles.scss):

```
"emir-background": (property: background-color, class: bg, values: $emir-colors),
```

### 6. Skýringar á einstökum hlutum kóðans

| Hluti | Merking | Áhrif í dæminu |
|---|---|---|
| $spacers | listi bilstærða | tengir heiti og gildi |
| mt-32 | viðbót verkefnisins | 32 px ofan við hlut við 16 px grunnletur |

Þrep 1 til 5 eru frá Bootstrap. Hin eru okkar og heita eftir pixlum: `mt-32` er 32 pixlar. Síðasta línan býr til `bg-plaster`, `bg-brick` og hina litina.

### 7. Hvaða áhrif hefur breytingin?

Ef aðeins sjálfgefinn listi er notaður vantar viðbótarþrep verkefnisins.

### 8. Algeng mistök og hvernig má forðast þau

Að gera ráð fyrir að tölurnar séu þær sömu og í Tailwind. `p-4` er 24 pixlar í Bootstrap en 16 í Tailwind.

Skráðu hvaða klasar eru þínir eigin, svo aðrir leiti ekki að þeim í skjölunum.

### 9. Helstu atriði

Leitaðu í stærðartöflunni áður en þú túlkar töluna.

### 10. Ítarefni

- Bootstrap: Spacing (https://getbootstrap.com/docs/5.3/utilities/spacing/)
- Bootstrap: Utility API (https://getbootstrap.com/docs/5.3/utilities/api/)

<!-- id: bs-breakpoints -->

## Hvar breytist uppsetningin?

### 1. Hvað merkir hugtakið?

Brotpunktur er breidd vafragluggans þar sem útlitið getur breyst.

### 2. Dæmi úr daglegu lífi

Aldurstakmark segir frá hvaða aldri regla gildir.

### 3. Hver er tilgangurinn?

Þú ákveður við hvaða breidd er pláss fyrir fleiri dálka.

### 4. Hvernig virkar þetta í framkvæmd?

[Mynd: show-phone.jpg]

Myndatexti: Sími, 375 pixlar: einn dálkur

[Mynd: show-wide.jpg]

Myndatexti: Breiður skjár, 1280 pixlar: tveir dálkar

Leitaðu fyrst að `$grid-breakpoints`. Sama heiti getur táknað ólíka breidd milli verkefna.

### 5. Dæmi um kóða

Kóði (emir-bootstrap/scss/_tokens.scss):

```
$grid-breakpoints: (
  xs: 0,
  sm: 640px,
  md: 768px,
  lg: 1024px,
  xl: 1280px,
  xxl: 1536px
);
```

Kóði (emir-bootstrap/scss/_custom.scss):

```
@include media-breakpoint-up(lg) {
.section-title {
    font-size: 3rem;
    line-height: 1.15;
  }
}
```

### 6. Skýringar á einstökum hlutum kóðans

| Hluti | Merking | Áhrif í dæminu |
|---|---|---|
| $grid-breakpoints | listi lágmarksbreidda | geymir mörkin |
| lg | heiti þreps | 1024 px hér |

Listinn geymir minnstu breidd fyrir hvert nafn. Í okkar eigin CSS skrifar `media-breakpoint-up(lg)` media query fyrir okkur.

### 7. Hvaða áhrif hefur breytingin?

Við 1000 pixla hefur sjálfgefið Bootstrap náð lg en þessi útgáfa bíður til 1024.

<<live: marks>>

### 8. Algeng mistök og hvernig má forðast þau

Að rugla röðinni: Tailwind skrifar `lg:py-24` en Bootstrap `py-lg-96`.

Dragðu gluggann hægt úr mjóu í breitt. Leitaðu að stöðum þar sem útlitið brotnar á milli breakpoints.

### 9. Helstu atriði

Sama heiti getur táknað ólíka breidd milli verkefna.

### 10. Ítarefni

- Bootstrap: Breakpoints (https://getbootstrap.com/docs/5.3/layout/breakpoints/)

<!-- id: bs-customisation -->

## Hönnun hnappa með Sass

### 1. Hvað merkir hugtakið?

Bootstrap er lagað til í tveimur skrefum: fyrst Sass-breyturnar, svo eigið CSS fyrir afganginn.

### 2. Dæmi úr daglegu lífi

Þú velur grunnsnið flíkur og síðan lit fyrir hverja gerð.

### 3. Hver er tilgangurinn?

Vefurinn á að líta út eins og veggspjald sýningarinnar, ekki eins og venjuleg Bootstrap-síða.

### 4. Hvernig virkar þetta í framkvæmd?

[Mynd: show-buttons.jpg]

Myndatexti: Breyturnar gefa stærð og hvöss horn, mixin gefur rauða litinn

Leitaðu fyrst að `$btn-padding-y`. Stilltu fyrst það sem allir hnappar eiga að eiga sameiginlegt.

### 5. Dæmi um kóða

Kóði (emir-bootstrap/scss/_tokens.scss):

```
$btn-padding-y: 0.75rem;
$btn-padding-x: 2rem;
$btn-font-weight: 600;
$btn-border-width: 0;
$btn-border-radius: 0;
```

Kóði (emir-bootstrap/scss/_custom.scss):

```
// button-variant() is Bootstrap's own mixin for making button colours.
.btn-primary {
  @include button-variant(
    $background: $brick, $border: $brick, $color: $sand,
    $hover-background: $ink, $hover-border: $ink, $hover-color: $sand,
    $active-background: $ink, $active-border: $ink, $active-color: $sand
  );
}
```

### 6. Skýringar á einstökum hlutum kóðans

| Hluti | Merking | Áhrif í dæminu |
|---|---|---|
| $btn-padding-y | lóðrétt bil | breytir plássi ofan og neðan texta |
| button-variant | endurtekin aðgerð í Sass | býr til reglur fyrir stöður hnapps |

Breyturnar stilla stærð og hvöss horn allra hnappa. `button-variant` er verkfæri frá Bootstrap: við gefum því litina og það skrifar allar stöðurnar.

### 7. Hvaða áhrif hefur breytingin?

Aukið lóðrétt bil getur hækkað hnapp án þess að stækka letrið.

### 8. Algeng mistök og hvernig má forðast þau

Að grípa til `!important` þegar stíll virkar ekki. Oftast er til breyta fyrir hann.

Leitaðu fyrst að „Sass variables“ á síðu einingarinnar í skjölunum.

### 9. Helstu atriði

Stilltu fyrst það sem allir hnappar eiga að eiga sameiginlegt.

### 10. Ítarefni

- Bootstrap: Sass (https://getbootstrap.com/docs/5.3/customize/sass/)
- Bootstrap: Buttons (https://getbootstrap.com/docs/5.3/components/buttons/)

<!-- id: bs-css-variables -->

## CSS-breytur í vafranum

### 1. Hvað merkir hugtakið?

CSS-breyta er nafngreint gildi sem vafrinn getur lesið á meðan síðan er opin. Nafnið byrjar á `--`.

### 2. Dæmi úr daglegu lífi

Verð á matseðli getur vísað í sameiginlega verðskrá.

### 3. Hver er tilgangurinn?

Þú getur breytt einni einingu á einum stað án þess að skrifa öll eigindin aftur.

### 4. Hvernig virkar þetta í framkvæmd?

[Mynd: show-text-button.jpg]

Myndatexti: Bendillinn er yfir hnappinum. Drapplitaði liturinn kemur úr `--bs-btn-hover-bg`

Leitaðu fyrst að `--bs-`. Sass vinnur fyrr en vafrinn les CSS-breyturnar.

### 5. Dæmi um kóða

Kóði (emir-bootstrap/scss/_custom.scss):

```
.btn-text {
  --bs-btn-color: #{$brick};
  --bs-btn-hover-color: #{$brick};
  --bs-btn-hover-bg: #{$plaster};
  --bs-btn-active-color: #{$brick};
  --bs-btn-active-bg: #{$plaster};
  --bs-btn-padding-x: 1rem;
}
```

### 6. Skýringar á einstökum hlutum kóðans

| Hluti | Merking | Áhrif í dæminu |
|---|---|---|
| --bs- | upphaf breytuheitis Bootstrap | hjálpar að finna stillinguna |
| $brick | litagildi í Sass | sett í regluna við vinnslu |

Ekkert eigindi eins og `color` er stillt beint. `#{$brick}` setur gildi Sass-breytu inn í CSS-breytu.

### 7. Hvaða áhrif hefur breytingin?

CSS-breyta sem er lesin á hnappinum getur breytt lit hans meðan síðan er opin. Breyting á Sass-frumskrá krefst nýrrar vinnslu.

### 8. Algeng mistök og hvernig má forðast þau

Að rugla saman `$nafn` og `--nafn`. Sú fyrri hverfur í build, sú seinni lifir í vafranum.

Opnaðu Inspect í vafranum og breyttu `--bs-` gildi til að sjá áhrifin strax.

### 9. Helstu atriði

Sass vinnur fyrr en vafrinn les CSS-breyturnar.

### 10. Ítarefni

- Bootstrap: CSS variables (https://getbootstrap.com/docs/5.3/customize/css-variables/)
- MDN: CSS custom properties (https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascading_variables/Using_CSS_custom_properties)

<!-- id: bs-javascript -->

## JavaScript og valmyndin

### 1. Hvað merkir hugtakið?

Sumar einingar í Bootstrap þurfa JavaScript til að opnast, lokast eða hreyfast.

### 2. Dæmi úr daglegu lífi

Ljós við lyftu kviknar þegar hún leggur af stað.

### 3. Hver er tilgangurinn?

Bootstrap hefur þegar leyst hegðunina, líka þá hluta sem skjálesarar þurfa.

### 4. Hvernig virkar þetta í framkvæmd?

[Mynd: show-menu.jpg]

Myndatexti: Bootstrap opnar valmyndina. Kóðinn okkar breytir tákninu í kross

Leitaðu fyrst að `bootstrap.Collapse`. Ein aðgerð getur bæði birt efni og breytt tákni.

### 5. Dæmi um kóða

Kóði (emir-bootstrap/js/main.js):

```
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
```

### 6. Skýringar á einstökum hlutum kóðans

| Hluti | Merking | Áhrif í dæminu |
|---|---|---|
| bootstrap.Collapse | stýring á sýnileika | opnar eða lokar |
| show.bs.collapse | tilkynning | berst þegar opnun hefst |

`new bootstrap.Collapse` gefur okkur aðgang að valmyndinni. Bootstrap sendir atburðinn `show.bs.collapse` þegar hún opnast og við notum hann til að skipta um tákn.

### 7. Hvaða áhrif hefur breytingin?

Ef táknið uppfærist ekki getur valmyndin samt opnast. Prófaðu hvorn hlut fyrir sig.

### 8. Algeng mistök og hvernig má forðast þau

Að hlaða eigin skriftu á undan Bootstrap. Þá er `bootstrap` ekki til enn þá.

Athugaðu hvort síðan sé enn skiljanleg ef JavaScript bregst.

### 9. Helstu atriði

Ein aðgerð getur bæði birt efni og breytt tákni.

### 10. Ítarefni

- Bootstrap: JavaScript (https://getbootstrap.com/docs/5.3/getting-started/javascript/)
- Bootstrap: Collapse (https://getbootstrap.com/docs/5.3/components/collapse/)



<!-- id: recap-4 -->

## Samantekt og spurningar

Í Bootstrap geta reglur komið frá tilbúinni einingu, stillingum verkefnisins og eigin CSS. Næst skoðum við þetta í tíu hlutum síðunnar.

### 1. Hvað gerir row-cols-md-3?

**Svar** · Frá md raðast þrjú atriði í hverja röð.

### 2. Hvenær breytist lg hér?

**Svar** · Við 1024 pixla samkvæmt stillingu verkefnisins.

### 3. Hvernig veit Bootstrap hvaða svar á að opna?

**Svar** · Hnappurinn vísar með data-bs-target á auðkenni svarsins.

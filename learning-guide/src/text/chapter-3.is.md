<!-- skrá: chapter-3.html -->

# 3. Hvernig varð sýningarvefurinn til með Tailwind CSS?

## Um hvað fjallar kaflinn?

Finndu spjaldið „Stattu langt frá“. Á mjóum skjá þarf það að komast fyrir undir öðrum spjöldum. Þegar meira pláss gefst geta þau staðið hlið við hlið. Við lesum klasanöfnin í litlum hópum til að sjá hvar þessar ákvarðanir voru teknar.

### Hvaða grunnþekkingu þarftu að hafa?

Rifjaðu upp hvernig frumskrá verður að CSS-skrá í kafla 2.

### Hvað munt þú læra í þessum kafla?

- Þú lærir að lesa klasa frá vinstri til hægri.
- Þú lærir að rekja lit að skilgreiningu.
- Þú lærir að spá fyrir um útlit við tvær breiddir.

### Hugtök sem þú munt kynnast

| Hugtak | Merking |
|---|---|
| Þema | samræmt safn lita, stærða og annarra gilda |
| Forskeyti | hluti fremst í klasaheiti sem setur skilyrði |
| Brotpunktur | breidd þar sem ný regla tekur gildi |
| Fókus | sá staður á síðu sem tekur við næstu lyklaborðsaðgerð |

## Hvernig lesum við klasanöfnin?

Í `md:px-10` skaltu byrja á tvípunktinum. Vinstra megin stendur skilyrðið, hér að glugginn sé að minnsta kosti 768 pixlar á breidd við venjulegt viðmið. Hægra megin stendur stillingin. Hér er það innra bil hægra og vinstra megin. Við miðum við 16 pixla grunnletur í útreikningum.

<!-- id: tw-installation -->

## Hvar leitar Tailwind að klösum?

### 1. Hvað merkir hugtakið?

Tailwind er sett upp sem tveir npm-pakkar: `tailwindcss` sjálft og `@tailwindcss/cli`, forritið sem býr til CSS-ið.

### 2. Dæmi úr daglegu lífi

Þegar leitað er í tveimur tilteknum möppum sleppa skjöl utan þeirra við leitina.

### 3. Hver er tilgangurinn?

Skipanalínutólið er einfaldasta uppsetningin þegar verkefnið er venjulegt HTML.

### 4. Hvernig virkar þetta í framkvæmd?

1. `@import`: ná í Tailwind
2. `@source`: leita í þessum skrám
3. CSS fyrir klasana sem finnast

Leitaðu fyrst að `@import`. Tailwind þarf að finna heiti {{class|klasa}} til að útbúa reglurnar.

### 5. Dæmi um kóða

Kóði (emir-tailwind/src/input.css):

```
@import "tailwindcss" source(none);
@source "../*.html";
@source "../js/*.js";
```

### 6. Skýringar á einstökum hlutum kóðans

| Hluti | Merking | Áhrif í dæminu |
|---|---|---|
| @import | sækja reglur | tengir Tailwind við frumskrána |
| @source | nefna leitarsvæði | tilgreinir hvaða skrár á að lesa |

`source(none)` slekkur á sjálfvirkri leit. Næstu tvær línur nefna HTML- og JavaScript-skrárnar. Þannig vitum við nákvæmlega hvað Tailwind les.

### 7. Hvaða áhrif hefur breytingin?

Ef ný síða er utan leitarsvæðisins geta nýir klasar hennar vantað í lokaútgáfuna.

### 8. Algeng mistök og hvernig má forðast þau

Að fylgja leiðbeiningum fyrir útgáfu 3. Þær nota `@tailwind base` og `tailwind.config.js`, sem virka öðruvísi í útgáfu 4.

Athugaðu útgáfunúmerið efst í skjölunum.

### 9. Helstu atriði

Tailwind þarf að finna heiti klasa til að útbúa reglurnar.

### 10. Ítarefni

- Tailwind: Tailwind CLI (https://tailwindcss.com/docs/installation/tailwind-cli)
- Tailwind: Detecting classes in source files (https://tailwindcss.com/docs/detecting-classes-in-source-files)

<!-- id: tw-theme -->

## Litir og stærðir í þema

### 1. Hvað merkir hugtakið?

`@theme` er þar sem þú geymir sameiginleg hönnunargildi, til dæmis liti, stærðir og letur hönnunarinnar.

### 2. Dæmi úr daglegu lífi

Nafn á litaprufu gerir þér kleift að velja sama lit aftur.

### 3. Hver er tilgangurinn?

Hvert gildi er skrifað á einum stað. Breyttu því þar og það breytist alls staðar.

### 4. Hvernig virkar þetta í framkvæmd?

- ink `#1e1a16`
- sand `#efe6d4`
- brick `#9f3420`
- candle `#e8cf7a`
- robe `#b5dd7f`
- wine `#8a1538`
- sash `#2f6b52`
- plaster `#e4d6b5`
- tile `#0d4c63`

Leitaðu fyrst að `@theme`. Eitt litaheiti getur tengt marga hluta síðunnar við sama gildi.

### 5. Dæmi um kóða

Kóði (emir-tailwind/src/input.css):

```
/* Remove Tailwind's default palette so only these colours can be used. */
--color-*: initial;
--color-ink: #1e1a16;
--color-sand: #efe6d4;
--color-brick: #9f3420;
--color-candle: #e8cf7a;
--color-robe: #b5dd7f;
--color-wine: #8a1538;
--color-sash: #2f6b52;
--color-plaster: #e4d6b5;
--color-tile: #0d4c63;
```

### 6. Skýringar á einstökum hlutum kóðans

| Hluti | Merking | Áhrif í dæminu |
|---|---|---|
| @theme | safn gilda | gefur stillingum heiti |
| --color-* | hópur lita | initial hreinsar sjálfgefin litagildi í hópnum |

`--color-*: initial` fjarlægir liti Tailwind. Höfundur skilgreinir síðan níu liti sýningarinnar.

### 7. Hvaða áhrif hefur breytingin?

Ef þú breytir gildinu fyrir brick og vinnur skrána aftur geta allir sem nota þann lit breyst saman.

### 8. Algeng mistök og hvernig má forðast þau

Að skrifa `--plaster` án `color-`. Þá verða engir klasar til.

Nefndu tokens eftir hönnuninni, ekki eftir einum stað þar sem þau eru notuð.

### 9. Helstu atriði

Eitt litaheiti getur tengt marga hluta síðunnar við sama gildi.

### 10. Ítarefni

- Tailwind: Theme variables (https://tailwindcss.com/docs/theme)

<!-- id: utility-class -->

## Hvað gerir hver klasi?

### 1. Hvað merkir hugtakið?

Klasi fyrir eina stillingu (utility class) getur til dæmis valið bakgrunnslit.

### 2. Dæmi úr daglegu lífi

Á ljósastýringu eru sérstakir takkar fyrir lit og birtu.

### 3. Hver er tilgangurinn?

Þú raðar þeim saman í hvaða útlit sem er, án þess að skrifa nýtt CSS.

### 4. Hvernig virkar þetta í framkvæmd?

[Mynd: show-section.jpg]

Myndatexti: `bg-tile` gefur bláa litinn og `py-16` bilið fyrir ofan og neðan

Leitaðu fyrst að `bg-tile`. Lestu hvert heiti sem eina stillingu.

### 5. Dæmi um kóða

Kóði (emir-tailwind/index.html):

```
<section id="naermynd" class="overflow-hidden bg-tile py-16 text-sand lg:py-24" aria-labelledby="naermynd-titill">
```

### 6. Skýringar á einstökum hlutum kóðans

| Hluti | Merking | Áhrif í dæminu |
|---|---|---|
| bg-tile | bakgrunnur | velur litinn tile |
| text-sand | texti | velur litinn sand |

`overflow-hidden` felur það sem stendur út fyrir, `bg-tile` er bakgrunnurinn, `text-sand` er textaliturinn og `py-16` er 64 pixlar fyrir ofan og neðan.

### 7. Hvaða áhrif hefur breytingin?

Með því að breyta aðeins bg-tile geturðu skipt um bakgrunn án þess að velja nýjan textalit. Athugaðu læsileika parsins.

### 8. Algeng mistök og hvernig má forðast þau

Að setja klasanöfn saman úr bútum í JavaScript, til dæmis `"bg-" + litur`. Tailwind finnur bara heil nöfn.

Settu upp Tailwind-viðbótina í VS Code. Hún stingur upp á nöfnum og sýnir CSS-ið.

### 9. Helstu atriði

Lestu hvert heiti sem eina stillingu.

### 10. Ítarefni

- Tailwind: Styling with utility classes (https://tailwindcss.com/docs/styling-with-utility-classes)
- Tailwind: Editor setup (https://tailwindcss.com/docs/editor-setup)

<!-- id: tw-layout -->

## Röðun með Flexbox og Grid

### 1. Hvað merkir hugtakið?

Flexbox og Grid eru tvær leiðir til að raða efni á síðu.

### 2. Dæmi úr daglegu lífi

Biðröð hefur eina meginstefnu. Dagatal skiptist bæði í raðir og dálka.

### 3. Hver er tilgangurinn?

Flexbox hentar best fyrir eina röð eða einn dálk. Grid hentar best fyrir raðir og dálka saman.

### 4. Hvernig virkar þetta í framkvæmd?

[Mynd: show-cards.jpg]

Myndatexti: Þrír dálkar gerðir með `grid`. Bilið á milli spjaldanna er `gap-6`

Leitaðu fyrst að `grid`. Flexbox hentar röðun eftir einum ás og Grid gefur stjórn á dálkum og röðum.

### 5. Dæmi um kóða

Kóði (emir-tailwind/index.html):

```
<ol class="mt-8 grid gap-6 md:grid-cols-3">
```

### 6. Skýringar á einstökum hlutum kóðans

| Hluti | Merking | Áhrif í dæminu |
|---|---|---|
| grid | virkja reitaskiptingu | gerir dálka mögulega |
| md:grid-cols-3 | þrír dálkar frá md | breytir röðun við 768 px |

`grid` kveikir á CSS Grid og `gap-6` setur 24 pixla á milli spjaldanna. `md:grid-cols-3` býr til þrjá jafna dálka frá 768 pixlum. Undir því raðast þau í einn dálk.

### 7. Hvaða áhrif hefur breytingin?

Berðu saman 767 og 768 {{pixel|pixla}}. Talning spjaldanna helst sú sama en röðunin breytist.

<<live: cards>>

### 8. Algeng mistök og hvernig má forðast þau

Að setja `grid-cols-3` á spjöldin í stað einingarinnar sem heldur utan um þau.

Notaðu `gap` fyrir bil á milli hluta í stað {{margin|margin}} á hvern og einn.

### 9. Helstu atriði

Flexbox hentar röðun eftir einum ás og Grid gefur stjórn á dálkum og röðum.

### 10. Ítarefni

- Tailwind: grid-template-columns (https://tailwindcss.com/docs/grid-template-columns)
- Tailwind: flex (https://tailwindcss.com/docs/flex)

<!-- id: tw-typography -->

## Leturgerð, stærð og þykkt

### 1. Hvað merkir hugtakið?

Leturklasar stjórna leturgerð, stærð, þykkt og línuhæð texta.

### 2. Dæmi úr daglegu lífi

Sami bókartitill getur verið smár á kili og stór á kápu.

### 3. Hver er tilgangurinn?

Fáar stærðir skapa skýra röð: hvað er lesið fyrst, næst og þar á eftir.

### 4. Hvernig virkar þetta í framkvæmd?

[Mynd: show-heading.jpg]

Myndatexti: Fyrirsögnin sem kóðadæmið hér fyrir neðan býr til

Leitaðu fyrst að `font-display`. Leturstærð getur breyst óháð hlutverki fyrirsagnar.

### 5. Dæmi um kóða

Kóði (emir-tailwind/src/input.css):

```
--text-title: 2.125rem;
--text-title--line-height: 1.2;
--text-title-lg: 3rem;
--text-title-lg--line-height: 1.15;
```

Kóði (emir-tailwind/index.html):

```
<h2 id="skodun-titill" class="font-display text-title font-black text-balance lg:text-title-lg">Svona skoðar þú málverkið</h2>
```

### 6. Skýringar á einstökum hlutum kóðans

| Hluti | Merking | Áhrif í dæminu |
|---|---|---|
| font-display | leturgerð | velur fyrirsagnaletrið |
| text-title | leturstærð | sækir stærðina fyrir titil |

Fyrirsögnin notar display-letrið, 34 pixla og þykkustu gerðina. Frá 1024 pixlum hækkar `lg:text-title-lg` hana í 48. `text-balance` reynir að jafna lengd línanna.

### 7. Hvaða áhrif hefur breytingin?

Berðu saman 1023 og 1024 pixla. Fyrirsögnin stækkar en er áfram sama {{element|HTML-eining}}.

### 8. Algeng mistök og hvernig má forðast þau

Að velja `h3` af því að hún er nógu lítil. Fyrirsagnarstigið snýst um uppbyggingu, klasinn um stærð.

Notaðu `rem` fyrir leturstærðir. Þær fylgja þá stillingum lesandans í vafranum.

### 9. Helstu atriði

Leturstærð getur breyst óháð hlutverki fyrirsagnar.

### 10. Ítarefni

- Tailwind: font-size (https://tailwindcss.com/docs/font-size)
- Tailwind: font-family (https://tailwindcss.com/docs/font-family)

<!-- id: tw-colours -->

## Hvernig fær tákn lit?

### 1. Hvað merkir hugtakið?

Litaklasar stilla lit á bakgrunni, texta, línum og teikningum.

### 2. Dæmi úr daglegu lífi

Stimpill skilur eftir sig litinn sem er á blekpúðanum.

### 3. Hver er tilgangurinn?

Nöfnin koma úr hönnuninni, svo kóðinn talar sama mál og hönnunin.

### 4. Hvernig virkar þetta í framkvæmd?

[Mynd: show-colour.jpg]

Myndatexti: Græni ferningurinn: `bg-sash` er ferningurinn, `text-sand` er táknið

Leitaðu fyrst að `bg-sash`. Finndu fyrst hvort liturinn á við flötinn eða táknið.

### 5. Dæmi um kóða

Kóði (emir-tailwind/index.html):

```
<span class="grid size-11 shrink-0 place-items-center bg-sash text-sand"><svg class="size-6" aria-hidden="true"><use href="../assets/icons/ui.svg#museum"/></svg></span>
```

### 6. Skýringar á einstökum hlutum kóðans

| Hluti | Merking | Áhrif í dæminu |
|---|---|---|
| bg-sash | bakgrunnur | litar flötinn |
| text-sand | forgrunnur | táknið getur tekið sama lit |

Ferningurinn er grænn og táknið sandlitað. Táknið er teiknað með `currentColor` og fylgir því textalitnum.

### 7. Hvaða áhrif hefur breytingin?

Ef táknið notar currentColor fylgir það lit textans þegar honum er breytt.

### 8. Algeng mistök og hvernig má forðast þau

Að nota gula litinn `candle` á texta á `sand`. Litaskilin eru aðeins 1,2:1 en venjulegur texti þarf 4,5:1.

Láttu lit aldrei einan bera merkinguna. Hér er líka tákn og texti við hvert starf.

### 9. Helstu atriði

Finndu fyrst hvort liturinn á við flötinn eða táknið.

### 10. Ítarefni

- Tailwind: Colors (https://tailwindcss.com/docs/colors)
- WCAG: Contrast (https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

<!-- id: tw-spacing -->

## Bil við brúnir og milli hluta

### 1. Hvað merkir hugtakið?

Bilklasar stilla margin (bil fyrir utan), padding (bil fyrir innan) og gap (bil á milli).

### 2. Dæmi úr daglegu lífi

Í bók er munur á spássíu og bili milli tveggja dálka.

### 3. Hver er tilgangurinn?

Einn sameiginlegur kvarði gefur síðunni rólegan takt.

### 4. Hvernig virkar þetta í framkvæmd?

[Mynd: show-spacing.jpg]

Myndatexti: Bleiku svæðin eru padding: `lg:px-20` er 80 pixlar á hvorri hlið

Leitaðu fyrst að `px-6`. Forskeytið segir hvenær gildið á að breytast.

### 5. Dæmi um kóða

Kóði (emir-tailwind/index.html):

```
<div class="mx-auto flex max-w-page flex-wrap items-center justify-between px-6 py-3 md:px-10 lg:px-20">
```

### 6. Skýringar á einstökum hlutum kóðans

| Hluti | Merking | Áhrif í dæminu |
|---|---|---|
| px-6 | innra bil til hliðanna | 24 px hvorum megin |
| md:px-10 | breyting frá md | 40 px hvorum megin |

`px-6` er 24 pixlar á hvorri hlið í síma, `md:px-10` er 40 á spjaldtölvu og `lg:px-20` er 80 á breiðum skjá. `mx-auto` miðjar kassann.

### 7. Hvaða áhrif hefur breytingin?

Við 768 pixla eykst bilið um 16 pixla hvorum megin. Hér merkir x lárétta stefnu.

### 8. Algeng mistök og hvernig má forðast þau

Að lesa töluna sem pixla. `p-6` er ekki 6 pixlar.

Haltu þig við kvarðann. Notaðu stakt gildi eins og `p-[13px]` aðeins þegar ekkert annað passar.

### 9. Helstu atriði

Forskeytið segir hvenær gildið á að breytast.

### 10. Ítarefni

- Tailwind: padding (https://tailwindcss.com/docs/padding)
- Tailwind: margin (https://tailwindcss.com/docs/margin)
- Tailwind: gap (https://tailwindcss.com/docs/gap)

<!-- id: tw-responsive -->

## Þegar plássið breytist

### 1. Hvað merkir hugtakið?

Aðlögun að skjástærð (responsive design) merkir að síðan lagar sig að breidd skjásins.

### 2. Dæmi úr daglegu lífi

Á mjóu borði liggja tvö blöð hvort fyrir neðan annað. Á breiðara borði rúmast þau hlið við hlið.

### 3. Hver er tilgangurinn?

Sama HTML virkar í síma og á stórum skjá.

### 4. Hvernig virkar þetta í framkvæmd?

[Mynd: show-phone.jpg]

Myndatexti: Sími, 375 pixlar: einn dálkur

[Mynd: show-wide.jpg]

Myndatexti: Breiður skjár, 1280 pixlar: tveir dálkar

Leitaðu fyrst að `lg:`. Það er breiddin sem ræður hvaða regla gildir.

### 5. Dæmi um kóða

Kóði (emir-tailwind/index.html):

```
<div class="mx-auto max-w-page px-6 md:px-10 lg:px-20 py-12 lg:grid lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-24">
```

### 6. Skýringar á einstökum hlutum kóðans

| Hluti | Merking | Áhrif í dæminu |
|---|---|---|
| lg: | skilyrði | gildir frá 1024 px |
| grid-cols-2 | tveir dálkar | skiptir plássinu í tvennt |

Í síma gildir ekkert með `lg:`, svo textinn kemur fyrst og myndin fyrir neðan. Frá 1024 pixlum verður hlutinn að grid með tveimur jöfnum dálkum.

### 7. Hvaða áhrif hefur breytingin?

Minnkaðu breiddina úr 1024 í 1023 pixla. Myndin færist niður fyrir textann.

### 8. Algeng mistök og hvernig má forðast þau

Að halda að `md:` þýði „bara á spjaldtölvum“. Það þýðir 768 pixlar og allt sem er breiðara.

Hannaðu mjóa skjáinn fyrst. Bættu svo við því sem breiði skjárinn þarf.

### 9. Helstu atriði

Það er breiddin sem ræður hvaða regla gildir.

### 10. Ítarefni

- Tailwind: Responsive design (https://tailwindcss.com/docs/responsive-design)

<!-- id: tw-states -->

## Bendill, val og lyklaborð

### 1. Hvað merkir hugtakið?

Staða lýsir því hvernig eining lítur út á ákveðnu augnabliki, til dæmis þegar bendillinn er yfir því (hover) eða lyklaborðið er komið að því (focus).

### 2. Dæmi úr daglegu lífi

Þú getur bent á kost á matseðli án þess að hafa valið hann.

### 3. Hver er tilgangurinn?

Þau sýna að hægt sé að ýta á eitthvað og hvar þú ert.

### 4. Hvernig virkar þetta í framkvæmd?

[Mynd: show-states.jpg]

Myndatexti: Rauður þýðir valið. Hringurinn sýnir að lyklaborðið er statt hér

Leitaðu fyrst að `hover:`. Skoðaðu sérstaklega hvað er valið og hvað hefur fókus.

### 5. Dæmi um kóða

Kóði (emir-tailwind/index.html):

```
<label class="cursor-pointer bg-sand px-4 py-3 text-ink hover:bg-robe has-checked:font-semibold has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-checked:bg-brick has-checked:text-sand has-focus-visible:outline-brick">
```

Kóði (emir-tailwind/src/input.css):

```
:focus-visible {
  outline: 3px solid var(--focus-ring, var(--color-brick));
  outline-offset: 3px;
}
```

### 6. Skýringar á einstökum hlutum kóðans

| Hluti | Merking | Áhrif í dæminu |
|---|---|---|
| hover: | bendill yfir hlut | sýnir tímabundið útlit |
| :focus-visible | sýnilegur fókus | merkir hvar þú ert með lyklaborðinu |

`has-checked:bg-brick` gerir label rauðan þegar radio-hnappurinn inni í honum er valinn. `:focus-visible` teiknar 3 pixla hring þegar einhver notar lyklaborðið.

### 7. Hvaða áhrif hefur breytingin?

Færðu bendilinn burt eftir val. Litur valins kosts getur haldist þótt áhrif bendilsins hverfi.

### 8. Algeng mistök og hvernig má forðast þau

Að fjarlægja focus-hringinn af því að hann þykir ljótur. Þá sér fólk sem notar lyklaborð ekki hvar það er statt.

Farðu í gegnum allar síður sem þú gerir með Tab-takkanum.

### 9. Helstu atriði

Skoðaðu sérstaklega hvað er valið og hvað hefur fókus.

### 10. Ítarefni

- Tailwind: Hover, focus and other states (https://tailwindcss.com/docs/hover-focus-and-other-states)
- WCAG: Focus visible (https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)

<!-- id: tw-custom -->

## Reglur sem hnappar deila

### 1. Hvað merkir hugtakið?

Þegar sami hópur klasa endurtekur sig oft geturðu gefið honum eigið nafn.

### 2. Dæmi úr daglegu lífi

Sama sniðmát fyrir boðskort getur haft fleiri en eina litaútgáfu.

### 3. Hver er tilgangurinn?

Allir hnappar breytast saman þegar einni reglu er breytt.

### 4. Hvernig virkar þetta í framkvæmd?

[Mynd: show-buttons.jpg]

Myndatexti: Sama hæð og lögun úr `.btn`, ólíkir litir úr seinni klasanum

Leitaðu fyrst að `.btn`. Sameinaðu endurteknar stillingar sem eiga að breytast saman.

### 5. Dæmi um kóða

Kóði (emir-tailwind/src/input.css):

```
@layer components {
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

### 6. Skýringar á einstökum hlutum kóðans

| Hluti | Merking | Áhrif í dæminu |
|---|---|---|
| .btn | sameiginlegt útlit | stillir meðal annars bil |
| .btn-primary | aðalhnappur | velur sérstaka liti |

`.btn` geymir það sem allir hnappar eiga sameiginlegt: hæð, padding og leturþykkt. `.btn-primary` og `.btn-secondary` bæta aðeins við litunum.

### 7. Hvaða áhrif hefur breytingin?

Ef grunnreglan breytist geta báðar tegundir hnappa breyst. Breyting á lit aðalhnappsins nær aðeins til hans.

### 8. Algeng mistök og hvernig má forðast þau

Að nota `@apply` á allt. Þá er þetta aftur orðið venjulegt CSS og ávinningurinn hverfur.

Bíddu þangað til eitthvað hefur endurtekið sig nokkrum sinnum áður en þú gefur því nafn.

### 9. Helstu atriði

Sameinaðu endurteknar stillingar sem eiga að breytast saman.

### 10. Ítarefni

- Tailwind: Adding custom styles (https://tailwindcss.com/docs/adding-custom-styles)

<!-- id: tw-production -->

## Hvaða CSS fær gesturinn?

### 1. Hvað merkir hugtakið?

Við vinnslu fyrir birtingu verður til CSS-skráin sem gestir sækja.

### 2. Dæmi úr daglegu lífi

Prentsmiðjan fær lokaútgáfu bæklingsins án vinnugagna.

### 3. Hver er tilgangurinn?

Minni skrá hleðst hraðar.

### 4. Hvernig virkar þetta í framkvæmd?

1. Tailwind finnur klasana í HTML-inu
2. Það skrifar bara CSS fyrir þá
3. `--minify` fjarlægir bil

Leitaðu fyrst að `-i`. Athugaðu bæði hvað Tailwind les og hvað það skrifar.

### 5. Dæmi um kóða

Kóði (emir-tailwind/package.json):

```
"build": "tailwindcss -i./src/input.css -o./css/styles.css --minify",
```

Kóði (Terminal):

```
npm run build
```

### 6. Skýringar á einstökum hlutum kóðans

| Hluti | Merking | Áhrif í dæminu |
|---|---|---|
| -i | inntak | vísar á frumskrá |
| -o | úttak | tilgreinir hvar lokaútgáfan lendir |

Tailwind les `src/input.css` og skrifar `css/styles.css`. Leitin nær líka til annarra tilgreindra skráa.

### 7. Hvaða áhrif hefur breytingin?

Ef klasaheiti hverfur af öllum leitarsvæðum og ekkert annað krefst þess getur regla þess horfið við næstu vinnslu.

### 8. Algeng mistök og hvernig má forðast þau

Að nota Play CDN á alvöru vef. Það er ætlað til að prófa sig áfram.

Láttu GitHub keyra build við birtingu, svo birta CSS-ið sé alltaf nýjast.

### 9. Helstu atriði

Athugaðu bæði hvað Tailwind les og hvað það skrifar.

### 10. Ítarefni

- Tailwind: Optimizing for production (https://tailwindcss.com/docs/optimizing-for-production)
- Tailwind: Detecting classes in source files (https://tailwindcss.com/docs/detecting-classes-in-source-files)



<!-- id: recap-3 -->

## Samantekt og spurningar

Tailwind notar nöfnin í frumskránum til að útbúa CSS. Næst skoðum við hvernig Bootstrap gefur sömu spjöldum útlit.

### 1. Hvað velur bg-tile?

**Svar** · Bakgrunnslit sem heitir tile í þema verkefnisins.

### 2. Hvað gerist við 768 pixla í spjaldalistanum?

**Svar** · Reglan md:grid-cols-3 tekur gildi og spjöldin raðast í þrjá dálka.

### 3. Hvar leitarðu ef nýr klasi virkar ekki?

**Svar** · Athugaðu fyrst að skráin sé í leitarsvæði Tailwind og að CSS hafi verið búið til aftur.

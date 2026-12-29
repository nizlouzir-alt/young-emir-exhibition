<!-- skrá: chapter-1.html -->

# 1. Tvær leiðir til að gefa spjaldi útlit

## Um hvað fjallar kaflinn?

Í kafla 0 breyttirðu bilinu milli texta og ramma. Hvað ef öll sjö spjöldin á vefnum eiga að hafa sama bil? Við skulum skoða hvernig má endurnýta reglur og hvað þú þarft að vita áður en þú velur úr þeim.

### Hvaða grunnþekkingu þarftu að hafa?

Þekktu muninn á HTML og CSS og finndu class í upphafsmerki.

### Hvað munt þú læra í þessum kafla?

- Þú lærir að tengja klasa við reglu.
- Þú lærir að bera saman tvær leiðir til að smíða spjald.

### Hugtök sem þú munt kynnast

| Hugtak | Merking |
|---|---|
| CSS-rammi | safn reglna og verkfæra fyrir útlit vefs |
| Klasi | heiti í HTML sem CSS getur valið |
| Eining | hluti síðu sem má nota aftur, til dæmis hnappur |

<!-- id: html-css-relationship -->

## Hvernig tengjast HTML og CSS?

### 1. Hvað merkir hugtakið?

Í HTML merkjum við tengil með heiti. Í CSS velur regla alla tengla sem bera það heiti. Þannig getur tengillinn „Skipuleggja heimsókn“ litið út eins og rauður hnappur.

### 2. Dæmi úr daglegu lífi

Þetta er eins og númer á matseðli. Þú segir „númer 12“, eldhúsið flettir því upp og veit hvað á að elda.

### 3. Hver er tilgangurinn?

Við viljum geta breytt litnum án þess að breyta áfangastað tengilsins.

### 4. Hvernig virkar þetta í framkvæmd?

1. HTML: `class="btn-primary"`
2. CSS: reglan `.btn-primary`
3. Skjárinn: rauður hnappur

### 5. Dæmi um kóða

Kóði (emir-tailwind/index.html):

```
<a class="btn btn-primary" href="#heimsokn">Skipuleggja heimsókn</a>
```

Kóði (emir-tailwind/src/input.css):

```
.btn-primary {
  @apply bg-brick text-sand hover:bg-ink active:bg-ink;
}
```

### 6. Skýringar á einstökum hlutum kóðans

| Kóðabútur | Hvað segir hann okkur? |
|---|---|
| `class="btn btn-primary"` | Í HTML: tengillinn fær tvo klasa. `btn` er stytting á *button*, sem þýðir hnappur. `primary` þýðir að þetta er mikilvægasti hnappurinn. |
| `href="#heimsokn"` | Hvert tengillinn vísar: niður á þann hluta síðunnar sem heitir `heimsokn`. |
| `.btn-primary` | Í CSS-skránni: reglan fyrir nafnið. Punkturinn þýðir klasi. |
| `@apply` | Sérstakt orð í Tailwind. Það þýðir: notaðu þessa tilbúnu klasa hér. |
| `bg-brick text-sand` | Rauður bakgrunnur og ljós texti. |
| `hover:bg-ink` | Þegar músin er yfir hnappinum verður bakgrunnurinn dökkur. |

### 7. Hvaða áhrif hefur breytingin?

Ef þú skrifar `btn-secondary` í stað `btn-primary` í HTML-inu verður hnappurinn drapplitaður. Þú breyttir einu orði og þá gildir önnur regla.

<<live: button>>

### 8. Algeng mistök og hvernig má forðast þau

Að skrifa klasanafnið vitlaust. Vafrinn varar þig ekki við. Útlitið vantar bara.

### 9. Helstu atriði

Klasaheitið í HTML þarf að samsvara heitinu á eftir punktinum í CSS.

### 10. Ítarefni

- MDN: Getting started with CSS (https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Getting_started)

<!-- id: css-framework -->

## Hvað er CSS-rammi?

### 1. Hvað merkir hugtakið?

{{framework|CSS-rammi}} gefur þér reglur sem þú getur notað strax þegar þær hafa verið tengdar við síðuna. Til að velja reglu seturðu viðeigandi klasaheiti í HTML.

### 2. Dæmi úr daglegu lífi

Þú getur sagað allar spýtur í bókahillu sjálf eða sjálfur, eða keypt pakka með tilbúnum spýtum og skrúfum. CSS-ramminn samsvarar pakkanum. Þú ræður samt hvað þú smíðar.

### 3. Hver er tilgangurinn?

Við viljum hafa jafnt bil ofan við tengil í báðum útgáfum. Leitaðu að nöfnum sem byrja á mt og berðu saman stærðina sem þau tákna.

### 4. Hvernig virkar þetta í framkvæmd?

[Mynd: show-button.jpg]

Myndatexti: Hnappurinn í bleika rammanum. Báðar kóðalínurnar hér fyrir neðan búa hann til.

### 5. Dæmi um kóða

Kóði (emir-tailwind/index.html):

```
<a class="btn btn-secondary mt-8" href="listamadurinn.html">Meira um listamanninn</a>
```

Kóði (emir-bootstrap/index.html):

```
<a class="btn btn-secondary mt-32" href="listamadurinn.html">Meira um listamanninn</a>
```

### 6. Skýringar á einstökum hlutum kóðans

| Kóðabútur | Hvað segir hann okkur? |
|---|---|
| `<a` | Opnar tengil. Hann lítur bara út eins og hnappur. |
| `btn` | Grunnútlit allra hnappa: hæð, bil og þykkir stafir. |
| `btn-secondary` | Litirnir á hnappinum sem er næstmikilvægastur: drapplitaður með dökkum texta. |
| `mt-8` | Í Tailwind-útgáfunni: 32 pixla bil fyrir ofan hnappinn. `mt` er stytting á *margin top*. |
| `mt-32` | Í Bootstrap-útgáfunni: líka 32 pixlar. Talan er önnur því rammarnir telja á ólíkan hátt. |
| `Meira um listamanninn` | Textinn á hnappinum. |

### 7. Hvaða áhrif hefur breytingin?

Ef þú eyðir `mt-8` færist hnappurinn upp að textanum fyrir ofan. Hann heldur litnum, því liturinn kemur frá öðrum {{class|klasa}}.

### 8. Algeng mistök og hvernig má forðast þau

Að halda að ramminn geri allt fyrir þig. Þú þarft samt að vita hvað þú vilt og kunna grunninn í CSS til að laga það sem fer úrskeiðis.

### 9. Helstu atriði

CSS-rammi gefur þér tilbúnar reglur sem þú getur valið með klösum.

### 10. Ítarefni

- Tailwind CSS (https://tailwindcss.com/docs/styling-with-utility-classes)
- Bootstrap (https://getbootstrap.com/docs/5.3/getting-started/introduction/)

<!-- id: utility-first -->

## Tailwind og klasar fyrir einstakar stillingar

### 1. Hvað merkir hugtakið?

Í Tailwind er algengt að raða saman klösum sem hver um sig sér um afmarkað verkefni. Þetta kallast utility-first. Einn stjórnar til dæmis bakgrunni og annar {{padding|innra bili}}.

### 2. Dæmi úr daglegu lífi

Þetta er eins og legókubbar. Hver kubbur er einfaldur, en þú getur byggt næstum hvað sem er úr þeim.

### 3. Hver er tilgangurinn?

Þegar bilið er of lítið viljum við breyta því án þess að raska lit eða ramma. Finndu p-6 í dæminu.

### 4. Hvernig virkar þetta í framkvæmd?

[Mynd: show-card.jpg]

Myndatexti: Spjaldið í bleika rammanum. Dökki ramminn, liturinn og bilið á því koma frá klösunum hér fyrir neðan.

### 5. Dæmi um kóða

Kóði (emir-tailwind/index.html):

```
<li class="border-2 border-ink bg-plaster p-6 lg:p-8">
```

### 6. Skýringar á einstökum hlutum kóðans

| Kóðabútur | Hvað segir hann okkur? |
|---|---|
| `<li` | Opnar eitt atriði í lista. Spjöldin eru þrjú skref í lista. |
| `border-2` | Rammi sem er 2 pixlar á þykkt. |
| `border-ink` | Ramminn er í litnum ink, sem er næstum svartur. |
| `bg-plaster` | Bakgrunnurinn er í litnum plaster, sem er drapplitaður. bg er stytting á *background*. |
| `p-6` | Bil inni í spjaldinu, á öllum hliðum. p er stytting á *padding*. 6 × 4 = 24 pixlar. |
| `lg:p-8` | Á stórum skjám er bilið meira: 8 × 4 = 32 pixlar. lg er stytting á *large*. |

### 7. Hvaða áhrif hefur breytingin?

Ef þú breytir `bg-plaster` í `bg-robe` verður spjaldið grænt.

Ef þú eyðir `border-2` hverfur ramminn, en allt annað helst.

### 8. Algeng mistök og hvernig má forðast þau

Að lesa töluna sem {{pixel|pixla}}. `p-6` er ekki 6 pixlar. Í þessu dæmi er hvert þrep 4 pixlar við 16 pixla grunnletur.

### 9. Helstu atriði

Tailwind: margir litlir klasar og hver þeirra gerir einn hlut.

### 10. Ítarefni

- Tailwind: Styling with utility classes (https://tailwindcss.com/docs/styling-with-utility-classes)

<!-- id: component-based -->

## Bootstrap og tilbúnar einingar

### 1. Hvað merkir hugtakið?

Eining er hluti af síðu sem má endurnýta. Í Bootstrap gefur card okkur grunnútlit spjalds. Við getum síðan bætt við klösum til að stilla einstök atriði. Þetta kallast að byggja á einingum (component-based).

### 2. Dæmi úr daglegu lífi

Þetta er eins og að kaupa samsetta hillu. Hún er strax tilbúin. Ef þú vilt annan lit málar þú yfir þann sem fylgdi.

### 3. Hver er tilgangurinn?

Við viljum sjá hvaða hluti útlitsins fylgir spjaldinu og hvað var valið sérstaklega fyrir sýninguna.

### 4. Hvernig virkar þetta í framkvæmd?

[Mynd: show-card.jpg]

Myndatexti: Sama spjald og áðan. Nú er það gert með Bootstrap.

### 5. Dæmi um kóða

Kóði (emir-bootstrap/index.html):

```
<div class="card h-100 bg-plaster p-4 p-lg-32">
```

### 6. Skýringar á einstökum hlutum kóðans

| Kóðabútur | Hvað segir hann okkur? |
|---|---|
| `<div` | Opnar kassa. |
| `card` | Einingin sjálf. Henni fylgir rammi og uppbygging spjalds. |
| `h-100` | Hæðin er 100%, svo öll þrjú spjöldin séu jafnhá. |
| `bg-plaster` | Drapplitaður bakgrunnur. Við bættum þessum klasa við Bootstrap fyrir þetta verkefni. |
| `p-4` | Bil fyrir innan: 24 pixlar. Í Bootstrap eru tölurnar þrep í föstum lista og þrep 4 er 24 pixlar. |
| `p-lg-32` | Á stórum skjám er bilið 32 pixlar. Við bættum þessu þrepi við. |

### 7. Hvaða áhrif hefur breytingin?

Ef þú eyðir `card` hverfur ramminn, því hann fylgdi einingunni. Drapplitaði liturinn og bilið haldast.

### 8. Algeng mistök og hvernig má forðast þau

Að halda að `p-4` sé það sama í báðum römmum. Það er 24 pixlar í Bootstrap en 16 í Tailwind.

### 9. Helstu atriði

Bootstrap: eitt orð gefur tilbúna einingu og þú lagar hana til.

### 10. Ítarefni

- Bootstrap: Cards (https://getbootstrap.com/docs/5.3/components/card/)

<!-- id: framework-pros-cons -->

## Hvora leiðina myndirðu velja?

| Verkefni | Hvar myndi ég byrja? | Hvað þarf að hafa í huga? |
|---|---|---|
| Sýningarvefur þar sem letur, litir og bil eru ákveðin fyrir fram | Tailwind gerir auðvelt að raða saman nákvæmlega þeim stillingum sem hönnunin krefst. | Langir listar klasa geta orðið erfiðir í yfirferð. Endurtekin mynstur má sameina undir einu heiti. |
| Skráningarform með hefðbundnum hnöppum og fellilistum | Bootstrap býður upp á tilbúið útlit fyrir marga hluta formsins. | Ef hönnunin víkur mikið frá grunnútlitinu getur tekið tíma að laga allar stöður og stærðir. |

Báðir rammar bjóða upp á klasa fyrir einstakar stillingar. Í báðum má líka búa til eigin einingar. Spyrðu fyrst hversu nálægt tilbúna útlitið er því sem þú ætlar að smíða.

<!-- id: recap-1 -->



## Samantekt og spurningar

Þú getur nú rakið útlitið frá skjánum að klasaheiti. Næst finnum við skrárnar sem geyma reglurnar.

### 1. Hvar er liturinn skilgreindur?

**Svar** · Í CSS-reglu eða í breytu sem reglan notar. Heitið í HTML hjálpar okkur að finna hana.

### 2. Hvað gerir p-6 í Tailwind-dæminu?

**Svar** · Það bætir 24 pixlum við innan rammans miðað við 16 pixla grunnletur.

### 3. Hvers vegna þarf að skoða meira en orðið card?

**Svar** · Því verkefnið getur breytt stillingum spjaldsins og bætt við öðrum klösum.

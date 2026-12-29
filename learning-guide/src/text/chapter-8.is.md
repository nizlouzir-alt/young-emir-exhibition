<!-- skrá: chapter-8.html -->

# 8. Hvað lærðist við gerð vefjanna?

## Um hvað fjallar kaflinn?

Hnappur getur litið vel út á mynd en fengið tvo ramma þegar þú velur hann með lyklaborði. Þess vegna skiptir máli hvernig þú prófar vefinn. Hér skoðum við vandamál úr sýningarverkefninu og vinnunni við Sila sem það byggir á.

### Hvaða grunnþekkingu þarftu að hafa?

Rifjaðu upp fókus, breytur og brotpunkta úr köflum 3 og 4. Lestu fyrst lýsinguna á vandanum og skoðaðu kóðann á eftir.

### Hvað munt þú læra í þessum kafla?

- Þú lærir að greina einkenni frá orsök.
- Þú lærir að velja próf sem sýnir hvort lagfæring virkar.
- Þú lærir að greina á milli þess sem var gert og tillagna að úrbótum.

### Hugtök sem þú munt kynnast

| Hugtak | Merking |
|---|---|
| Útgáfunúmer | auðkenni á tiltekinni gerð hugbúnaðar |
| Erfðir | þegar stilling færist frá ytri einingu til innri einingar |
| Aðgengispróf | athugun á því hvort fólk geti skynjað efni og notað viðmót |

## Hvernig lesum við dæmin?

Fyrst er lýst því sem kom upp og hvernig brugðist var við því. Undir „Prófaðu sjálf eða sjálfur“ eru tillögur að því hvernig þú getur kannað niðurstöðuna. Þær eru aðskildar frá frásögninni af verkefninu.

<<live: problems>>

<!-- id: l-sass -->

## Þegar útgáfur verkfæra passa ekki saman

Sass les stílskrárnar áður en þær verða að CSS. Fall er nafngreind aðgerð. Hér snýst ágreiningurinn um aðgerðir sem lesa litagildi.

### Hvað kom upp?

Í upphaflegu verkefnalýsingunni er vandinn rakinn til þess hvernig Bootstrap 5.3.9 notar föllin `red()`, `green()` og `blue()`. Þetta var staðfest með prófun 29. desember 2026. Sass 2.3.0 þekkir ekki lengur `red()` sem fall og vinnslan stöðvaðist með villunni `Undefined operation "red(#9f3420) > 0"`.

### Hvernig var það leyst?

Í verkefninu var Sass fest í útgáfu 1.78.0.

Kóði (emir-bootstrap/package.json):

```
"devDependencies": {
  "sass": "1.78.0"
}
```

### Hvað má læra af þessu?

Nýjasta útgáfan er ekki alltaf sú rétta. Pakkarnir þurfa að passa saman.

### Prófaðu sjálf eða sjálfur

Finndu útgáfunúmerið í package.json og berðu saman við læstu útgáfuna í package-lock.json. Staðfestu útgáfu sem var í notkun þegar villan kom upp í vinnsluskrá.

<!-- id: l-breakpoints -->

## Sama heiti en ólík breidd

Þegar tvær síður breytast á ólíkum tíma getur munurinn farið fram hjá þér ef þú prófar aðeins mjög mjóan og mjög breiðan glugga.

### Hvað kom upp?

`lg` byrjar við 992 pixla í Bootstrap en 1024 í Tailwind. Síðurnar hefðu litið ólíkt út þar á milli.

### Hvernig var það leyst?

Bootstrap fékk sömu tölur og Tailwind, í einum Sass-lista.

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

### Hvað má læra af þessu?

Ákveddu sameiginlegar reglur áður en þú berð saman. Annars ertu bara að mæla sjálfgefnar stillingar.

### Prófaðu sjálf eða sjálfur

Berðu saman 991, 992, 1023 og 1024 {{pixel|pixla}}. Athugaðu nákvæmlega hvenær valmyndarhnappurinn hverfur.

<!-- id: l-focus -->

## Tvær útlínur á sama hnappi

Outline teiknar útlínu. Box-shadow getur líka líkst útlínu ef skugginn dreifist jafnt kringum hnappinn.

### Hvað kom upp?

Bootstrap bætti við annarri útlínu. Þegar hnappur fékk fókus birtust líka litirnir sem áttu að sjást þegar bendillinn fór yfir hann.

### Hvernig var það leyst?

Við töldum upp einingarnar sem áttu að fá sömu útlínu og fjarlægðum aukaskuggann.

Kóði (emir-bootstrap/scss/_custom.scss):

```
// One visible keyboard focus style. Bootstrap removes the outline from its own
// components, so they are listed here by name to get it back.
:focus-visible,
.btn:focus-visible,
.nav-link:focus-visible,
.navbar-toggler:focus,
.accordion-button:focus-visible,
.form-control:focus,
.form-control.is-invalid:focus,
.btn-check:focus-visible +.btn {
  outline: 3px solid var(--focus-ring, #{$brick});
  outline-offset: 3px;
  box-shadow: none; // Bootstrap's own ring, which would show as a second one.
}
```

### Hvað má læra af þessu?

Þetta sást ekki á venjulegum skjámyndum. Það fannst með því að bera saman hverja stöðu: hover, focus, villu og opið.

### Prófaðu sjálf eða sjálfur

Notaðu Tab og síðan Shift+Tab. Á hverju skrefi á ein greinileg útlína að sýna hvar þú ert, líka á dökkum fleti.

<!-- id: l-font -->

## Af hverju breyttist letur spurningarinnar?

Ytri fyrirsögnin og hnappurinn inni í henni geta deilt leturgerð vegna erfða. Sérstök regla á hnappinum getur breytt henni.

### Hvað kom upp?

Í Bootstrap er spurningahnappurinn inni í fyrirsögn, svo hann erfði fyrirsagnaletrið.

### Hvernig var það leyst?

Hnappurinn fékk meginmálsletrið aftur.

Kóði (emir-bootstrap/scss/_custom.scss):

```
.accordion-button {
  gap: 1rem;
  font-family: $font-family-sans-serif; // The button sits inside a heading.
  line-height: $line-height-base;
```

### Hvað má læra af þessu?

Mörg CSS-eigindi erfast frá elementinu utan um. Leitaðu upp á við þegar stíll kemur á óvart.

### Prófaðu sjálf eða sjálfur

Berðu letur spurningar saman við meginmál og fyrirsögn. Skoðaðu síðan opna og lokaða spurningu.

<!-- id: l-status -->

## Hvernig fær skjálesari að vita að textinn breyttist?

Myndatextinn stendur inni í figcaption. Innri span-eining afmarkar nákvæmlega orðin sem uppfærast. Hlutverkið status gefur hjálpartækjum til kynna að breytingin skipti máli.

### Hvað kom upp?

Textinn undir nærmyndinni breytist, svo `role="status"` var sett beint á `<figcaption>`. Sú {{element|HTML-eining}} má ekki hafa það hlutverk.

### Hvernig var það leyst?

Hlutverkið fór á `<span>` inni í `<figcaption>`.

Kóði (emir-tailwind/index.html):

```
<figcaption class="mt-4 min-h-14 max-w-2xl"><span role="status" data-detail-text>Olía á striga, 45,5 × 90 sentimetrar. Frummyndin er í Louvre Abu Dhabi.</span></figcaption>
```

### Hvað má læra af þessu?

Síðan leit eins út og virkaði eins fyrir og eftir. Aðeins sjálfvirka aðgengisprófið sýndi villuna.

### Prófaðu sjálf eða sjálfur

Veldu aðra nærmynd með skjálesara í gangi. Athugaðu hvort nýi textinn heyrist án þess að þú þurfir að færa fókusinn.

<!-- id: l-jump -->

## Af hverju færðist textinn meðan síðan opnaðist?

Ef sýnilegur listi lokast skyndilega losnar plássið sem hann tók. Efnið fyrir neðan færist þá upp.

### Hvað kom upp?

Í síma birtist kaflalistinn opinn og JavaScript lokaði honum augnabliki síðar. Allur textinn hoppaði upp.

### Hvernig var það leyst?

Stuttur JavaScript-kóði beint á eftir listanum lokar honum áður en síðan er teiknuð.

### Hvað má læra af þessu?

Síðan leit rétt út á öllum skjámyndum, því þær voru teknar eftir hleðslu. Lighthouse fann þetta, því það fylgist líka með hleðslunni.

### Prófaðu sjálf eða sjálfur

Opnaðu námsvefinn í mjóum glugga. Endurhladdu og fylgstu með fyrsta augnablikinu. Athugaðu líka hvort hægt sé að opna listann á eftir.

<!-- id: l-decisions -->

## Ákvarðanir

- Bakgrunnur, dökki liturinn og letrið koma af veggspjaldinu. Hinir litirnir koma úr málverkinu.
- Letrið er geymt í verkefninu, svo síðan er ekki háð öðrum vef.
- Valmyndin í Bootstrap opnast án hreyfingar, svo báðar útgáfur hegði sér eins.
- Forrit sækir dæmin úr frumskránum. Prófin hjálpa til við að finna frávik.

<!-- id: l-improvements -->

## Hvað mætti bæta?

Þetta eru hugmyndir að næstu skrefum.

- Hlaða aðeins Collapse úr Bootstrap í stað allrar JavaScript-skrárinnar.
- Fjarlægja {{class|klasa}} fyrir einstakar stillingar úr Bootstrap sem síðurnar nota ekki.
- Nærmyndin hleður 3000 pixla breiðri mynd í öllum tækjum. Símar gætu fengið minni mynd.
- Haus og fótur eru endurteknir á báðum síðum. Sniðmátatól gæti geymt þá á einum stað.
- Prófa með raunverulegu fólki og skjálesara.



<!-- id: recap-8 -->

## Samantekt og spurningar

Prófaðu vefinn meðan hann hleðst, með lyklaborði og við ólíkar breiddir. Veldu síðan eitt dæmi til að segja frá með eigin orðum.

### 1. Hvernig mátti sjá tvöfalda rammann?

**Svar** · Með því að færa fókus á hnapp með lyklaborði.

### 2. Af hverju sást tilfærslan ekki á lokamynd?

**Svar** · Efnið hafði þegar færst þegar myndin var tekin.

### 3. Hvað er enn tillaga?

**Svar** · Að senda minni nærmynd í síma. Prófa þyrfti að bera saman gagnamagn og myndgæði.

<!-- Mínar hugleiðingar eru í learning-guide/src/reflections.js -->

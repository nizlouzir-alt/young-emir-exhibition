<!-- skrá: chapter-0.html -->

# 0. Úr hverju er vefsíða gerð?

## Um hvað fjallar kaflinn?

**Ef tvær vefsíður líta eins út, hvers vegna ættum við þá að læra að búa þær til á tvo ólíka vegu?**

Ímyndaðu þér að þú hafir hannað vefsíðu fyrir listasýningu. Þú hefur ákveðið hvar málverkið á að birtast, hvaða letur á að nota og hvernig textinn við hlið myndarinnar á að líta út. Áður en gestir geta skoðað sýninguna á netinu þarf að breyta þessari hönnun í vefsíðu sem virkar bæði í síma og tölvu.

Þá vakna spurningar sem ein mynd af hönnuninni svarar ekki. Ef textinn er við hlið málverksins á stórum skjá, hvert á hann að fara þegar skjárinn er of mjór fyrir hvort tveggja? Ef þú vilt breyta bakgrunnslit á öllum spjöldum sýningarinnar, geturðu gert það á einum stað?

Á þessum námsvef skoðum við hvernig hægt er að leysa slík verkefni með tveimur verkfærum. Við byrjum á því að sjá hvernig hægt er að birta fyrirsögn og málsgrein saman á skjánum.

<!-- id: s-welcome -->

## Ein hönnun, tvær útfærslur og einn námsvefur

Þessi námsvefur er hluti af skólaverkefni í vefforritun. Viðfangsefnið er ímynduð sýning á raunverulegu málverki, *The Young Emir Studying* eftir Osman Hamdi Bey.

Útgangspunkturinn er **veggspjald** fyrir sýninguna. Þaðan koma letrið og grunnlitirnir. Hinir litirnir koma úr málverkinu sjálfu. Til að koma hönnuninni á skjá þarf að skrifa **kóða**. Það er texti sem fylgir ákveðnum ritreglum svo að forrit geti lesið hann. Forritið sem þú notar til að skoða vefsíður kallast **vafri**.

Sá hluti kóðans sem lýsir útliti síðunnar kallast **CSS**. Með CSS má til dæmis ákveða lit fyrirsagnar, breidd myndar og bil milli þeirra. Margir vefir þurfa á svipuðum reglum að halda. Þess vegna hafa verið búin til söfn af reglum sem hægt er að nota aftur og aftur. Slíkt safn, ásamt aðferðum til að nota reglurnar saman, kallast **CSS-rammi** (*CSS framework*).

Í verkefninu voru tveir slíkir rammar valdir, **Tailwind CSS** og **Bootstrap**. Verkefnið felst í að fá sama gervigreindarforritið til að útfæra hönnunina tvisvar, einu sinni með hvorum ramma, og útbúa síðan gagnvirkt námsefni um muninn.

### Hvað finnurðu á sameiginlegu forsíðunni?

Á forsíðu verkefnisins eru þrír meginhlutar. Fyrstu tveir leiða þig á sýninguna. Sá þriðji leiðir þig hingað.

| Hvert ferðu? | Hvað geturðu skoðað þar? |
|---|---|
| 1. Sýningarvefur með Tailwind CSS | Fyrri útfærslu hönnunarinnar. Finndu málverkið og ábendingarnar sem fylgja því. |
| 2. Sýningarvefur með Bootstrap | Seinni útfærslu sömu hönnunar. Finndu sömu ábendingu og berðu saman staðsetningu hennar, liti og bil. |
| 3. Námsvefurinn sem þú lest núna | Hér skoðarðu kóðann á bak við báðar útgáfur og prófar hvernig einstakar breytingar hafa áhrif á útlitið. |

### Hvers vegna notum við sömu hönnun tvisvar?

Ef annar vefurinn sýndi málverk en hinn væri netverslun væri erfitt að segja hvers vegna kóðinn væri ólíkur. Kannski þyrfti netverslunin einfaldlega fleiri hnappa. Þegar báðir vefir eiga að sýna sama efni á sama hátt getum við borið saman hvernig sama verkefni er leyst.

Tökum eitt dæmi. Við viljum setja ramma utan um texta og hafa svolítið bil milli textans og rammans. Í Tailwind getum við valið ramma, lit og bil hvert fyrir sig. Í Bootstrap getum við byrjað með tilbúið spjald sem hefur þegar ramma og lagað það að hönnuninni.

Hvor leiðin sparar meiri vinnu? Það fer meðal annars eftir því hversu vel tilbúna spjaldið passar við hönnunina. Til að svara spurningunni þurfum við að skoða hvað fylgdi hvoru verkfæri og hverju þurfti að bæta við.

### Hvað berum við saman á námsvefnum?

| Viðfangsefni | Spurning sem þú getur kannað í báðum útgáfum |
|---|---|
| Aðlögun að skjástærð (*responsive web design*) | Hvenær færist textinn niður fyrir myndina þegar glugginn mjókkar? Hvaða regla ræður því? |
| Hreyfingar (*animations*) | Ef valmynd á að opnast smám saman, hvernig stjórnum við hreyfingunni og hversu lengi hún varir? |
| Litaþemu (*color themes*) | Hvernig getum við látið sama lit birtast á mörgum stöðum og breytt honum síðar? |
| Kostir og gallar | Hvenær flýtir tilbúið spjald fyrir okkur? Hvenær er einfaldara að velja útlit hvers hluta sjálf? |

Hluti af verkefninu er að kanna hvort skýringar gervigreindarinnar passi við vefina sem hún hjálpaði til við að smíða. Ef dæmi segir að texti færist undir mynd þegar glugginn mjókkar geturðu prófað það á báðum sýningarvefjum. Ef útkoman er önnur þarf að skoða kóðann og leiðrétta skýringuna. Þannig lærirðu líka að meta hvort tæknileg útskýring standist skoðun.

### Hvar byrjum við í kafla 0?

Við byrjum á einni ábendingu til sýningargesta. Á vefnum mynda fyrirsögnin og textinn undir henni eina afmarkaða heild. Við köllum hana **spjald**.

> **Stattu langt frá**
>
> Sjáðu hvernig græna skikkjan liggur eins og lína þvert yfir myndina.

Til að skilja hvernig spjaldið varð til fylgjum við því frá því að þú opnar síðuna þar til þú sérð textann innan rammans.

1. **Hvaðan kemur efnið?** Við skoðum hvernig vafrinn finnur textann og myndina sem tilheyra síðunni.
2. **Hvernig þekkir vafrinn fyrirsögnina?** Við skoðum hvernig orðin „Stattu langt frá“ eru merkt sem fyrirsögn og tengd málsgreininni fyrir neðan.
3. **Hvað ræður útlitinu?** Við finnum reglurnar sem gefa spjaldinu bakgrunn, ramma og bil innan við rammann.
4. **Hvernig leysa verkfærin tvö sama verkefni?** Í lokaæfingunni berum við eigin reglu fyrir bilið saman við tilbúnar reglur í Tailwind og Bootstrap.

Á leiðinni skoðum við líka tvö atriði sem koma við sögu þegar við förum frá einu spjaldi yfir í heilan vef. Annað er hvernig hnappur getur opnað valmynd. Hitt er hvernig sá sem smíðar vefinn undirbýr skrárnar sem vafrinn þarf að lesa.

### Hvaða grunnþekkingu þarftu að hafa?

Þú þarft enga reynslu af forritun. Þú þarft hvorki að setja upp forrit né skrifa neitt. Í æfingunni berðu saman tvö dæmi hér í textanum.

### Hvað munt þú læra í þessum kafla?

- Þú lærir að greina á milli textans sem birtist á spjaldinu og merkjanna sem segja vafranum hvernig textinn er uppbyggður.
- Þú lærir að finna stillinguna sem ræður bilinu innan við rammann.
- Þú sérð hvernig vafrinn sækir texta og myndir úr mismunandi skrám og birtir saman á einni síðu.

### Hugtök sem þú munt kynnast

| Orð | Merking í þessum kafla |
|---|---|
| Vafri | Forrit sem þú notar til að skoða vefsíður. |
| Kóði | Texti sem fylgir ákveðnum ritreglum svo að forrit geti lesið hann. |
| Skrá og mappa | Skrá geymir gögn, til dæmis texta. Mappa heldur utan um skrár og aðrar möppur. |
| HTML | Leið til að merkja hvaða hlutverki efnið á síðu gegnir. |
| CSS | Leið til að lýsa útliti efnisins. |
| Klasi | Nafn sem þú getur gefið fleiri en einum hluta síðu til að velja þá saman. |
| JavaScript | Forritunarmál sem má til dæmis nota til að láta síðu bregðast við því að þú ýtir á hnapp. |

<!-- id: s-how -->

## Svona er námsefnið uppbyggt

Þegar þú sérð texta á borð við `<p>Halló</p>` ertu að horfa á kóðann. Sá sem heimsækir síðuna sér bara orðið **Halló**. Táknin sitt hvorum megin segja {{browser|vafranum}} að orðið sé í málsgrein.

Hvert hugtak fær tíu liði í sömu röð.

1. **Hvað merkir hugtakið?** Hér færðu merkingu orðsins.
2. **Dæmi úr daglegu lífi** Hér tengjum við orðið við eitthvað kunnuglegt.
3. **Hver er tilgangurinn?** Hér kemur fram hvaða verkefni við viljum leysa.
4. **Hvernig virkar þetta í framkvæmd?** Byrjaðu á að skoða útkomuna.
5. **Dæmi um kóða.** Lestu dæmið einu sinni í heild.
6. **Skýringar á einstökum hlutum kóðans.** Berðu hverja skýringu saman við samsvarandi hluta dæmisins.
7. **Hvaða áhrif hafa breytingar á kóðanum?** Giskaðu fyrst og lestu svo hvað breytist.
8. **Algeng mistök og hvernig má forðast þau.** Hér sérðu hvað getur ruglað þig og hvernig þú athugar það.
9. **Helstu atriði.** Reyndu að segja aðalatriðið með eigin orðum.
10. **Ítarefni.** Hér er valfrjálst ítarefni á ensku frá MDN, fræðsluvef um veftækni.

Ýttu á orð með punktalínu undir til að sjá skýringu. Ýttu fyrir utan skýringuna eða á Escape á lyklaborðinu til að loka henni.

<!-- id: s-browser -->

## Vefsíða og vafri

### 1. Hver er munurinn á vefsíðu og vafra?

**Vefsíða** er það sem þú skoðar þegar þú opnar tiltekið heimilisfang á netinu. Heimilisfangið kallast **vefslóð**. Vefur getur verið ein síða eða margar tengdar síður.

**Vafrinn** er forritið sem sækir efnið og sýnir það. Safari, Chrome og Firefox eru dæmi um vafra.

### 2. Dæmi úr daglegu lífi

Í bókasafni notarðu staðsetningarnúmer til að finna bók. Á netinu notar vafrinn slóð til að finna efni.

### 3. Hver er tilgangurinn?

Sýningarvefurinn geymir texta og myndir í aðskildum skrám. Vafrinn les lýsingu á síðunni, sækir myndirnar og raðar efninu saman á skjánum.

### 4. Hvernig virkar þetta í framkvæmd?

Horfðu efst í vafragluggann. Þar er reitur sem sýnir slóðina, stundum stytta. Fyrir neðan hann sérðu síðuna sjálfa. Ef þú ferð á aðra síðu í sama glugga breytist efnið en þú ert enn í sama vafra.

<<live: browser>>

### 5. Dæmi um vefslóð

Hér skoðum við fyrst slóðina sem vísar á verkefnið. Kóðann sem vafrinn finnur þar skoðum við síðar.

```text
https://nizlouzir-alt.github.io/young-emir-exhibition/
```

### 6. Hvernig lesum við vefslóðina?

| Hluti | Hvað segir hann vafranum? |
|---|---|
| `https://` | Sæktu efnið um dulkóðaða tengingu. Það þýðir að gögnunum er umbreytt á leiðinni svo að utanaðkomandi geti ekki auðveldlega lesið þau. |
| `nizlouzir-alt.github.io` | Hér er heitið sem vafrinn notar til að finna vefinn. |
| `/young-emir-exhibition/` | Leitaðu að sýningarverkefninu á þessum stað. |

### 7. Hvað gerist ef vefslóðin breytist?

Ef þú sleppir síðasta hlutanum biðurðu um forsíðu staðarins. Þar gæti birst allt annað efni eða tilkynning um að síðan finnist ekki.

### 8. Algeng mistök og hvernig má forðast þau

Google-leit og Chrome geta virst vera sami hluturinn þegar leit opnast um leið og þú ræsir Chrome. Þú getur líka opnað Google-leit í Safari. Þá notarðu sömu leitarþjónustu í öðrum vafra.

### 9. Helstu atriði

Slóðin segir vafranum hvert hann á að sækja efnið sem þú sérð á skjánum.

### 10. Ítarefni

[MDN – How the web works](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works)

<!-- id: s-files -->

## Skrár og möppur

### 1. Hvað eru skrár, möppur og skráarslóðir?

**Skrá** geymir til dæmis eina mynd eða texta. **Mappa** getur geymt margar skrár og aðrar möppur. **Skráarslóð** lýsir leiðinni að tiltekinni skrá.

### 2. Dæmi úr daglegu lífi

Ímyndaðu þér að þú sért í sýningarsal. Leiðbeiningarnar „farðu út úr salnum og inn í myndageymsluna“ virka aðeins ef þú veist í hvaða sal þú byrjar.

### 3. Hver er tilgangurinn?

Skráin sem lýsir síðunni þarf að vísa á málverkið. Ef myndin er í annarri möppu þarf vafrinn leiðbeiningar til að finna hana.

### 4. Hvernig virkar þetta í framkvæmd?

Í aðalmöppunni `young-emir-exhibition` eru tvær möppur sem skipta okkur máli.

| Mappa | Hvað er í henni? |
|---|---|
| `emir-tailwind` | `index.html`, skráin sem lýsir síðunni. Hér byrjum við. |
| `assets` | Mappan `images`. Þar inni er myndin `osman-hamdi-bey.jpg`. |

Endingin á eftir síðasta punktinum gefur til kynna gerð skrárinnar. Hér er `.html` vefsíðuskrá og `.jpg` myndskrá.

### 5. Dæmi um kóða

Þetta er leiðin frá möppunni sem geymir `index.html` að myndinni.

```text
../assets/images/osman-hamdi-bey.jpg
```

### 6. Skýringar á einstökum hlutum kóðans

1. `../` fer upp um eina möppu, úr `emir-tailwind` í aðalmöppuna.
2. `assets/` fer inn í möppuna `assets`.
3. `images/` fer þaðan inn í möppuna `images`.
4. `osman-hamdi-bey.jpg` velur myndskrána.

Skástrikið `/` aðgreinir skrefin á leiðinni.

<<live: files>>

### 7. Hvaða áhrif hafa breytingar á kóðanum?

Ef þú sleppir `../` leitar vafrinn að `assets` inni í `emir-tailwind`. Í dæminu okkar eru möppurnar hlið við hlið. Myndin finnst því ekki þar.

### 8. Algeng mistök og hvernig má forðast þau

Það er auðvelt að byrja að telja frá aðalmöppunni. Finndu fyrst skrána sem vísar á myndina og byrjaðu í möppunni sem geymir hana.

### 9. Helstu atriði

Til að lesa slóð sem byrjar á `../` þarftu fyrst að vita í hvaða möppu þú ert.

### 10. Ítarefni

[MDN – Dealing with files](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Dealing_with_files)

<!-- id: s-html -->

## HTML gefur textanum hlutverk

### 1. Hvað er HTML?

**HTML** er ritmál sem við notum til að merkja efni á vefsíðu. Við setjum merki utan um texta til að segja til dæmis „þetta er fyrirsögn“ eða „þetta er málsgrein“.

### 2. Dæmi úr daglegu lífi

Ritstjóri getur merkt eina línu í handriti sem fyrirsögn áður en nokkur ákveður hvaða letur á að nota.

### 3. Hver er tilgangurinn?

Á spjaldinu okkar eru tvær setningar. {{browser|Vafrinn}} þarf að vita hvor kynnir efnið og hvor útskýrir það. Forrit sem lesa síður upphátt geta líka nýtt þessar merkingar til að finna fyrirsagnir.

### 4. Hvernig virkar þetta í framkvæmd?

<<demo: plain>>

Fyrri línan er fyrirsögn spjaldsins. Seinni línan er málsgrein undir henni.

### 5. Dæmi um kóða

Einfaldað dæmi

```html
<h3>Stattu langt frá</h3>
<p>Sjáðu hvernig græna skikkjan liggur eins og lína þvert yfir myndina.</p>
```

### 6. Skýringar á einstökum hlutum kóðans

| Bútur | Merking |
|---|---|
| `<h3>` | Hér byrjar fyrirsögn á þriðja stigi. Aðalfyrirsögn síðunnar er á fyrsta stigi, fyrirsögn kafla á öðru og spjald innan kaflans á þriðja. |
| `Stattu langt frá` | Þessi orð birtast á skjánum. |
| `</h3>` | Skástrikið segir að fyrirsögninni ljúki hér. |
| `<p>` | Hér byrjar málsgrein. Bókstafurinn kemur úr enska orðinu *paragraph*. |
| `</p>` | Hér lýkur málsgreininni. |

<<live: parts-html>>

### 7. Hvaða áhrif hafa breytingar á kóðanum?

Skiptu í huganum út „Stattu langt frá“ fyrir „Gakktu nær“. Orðin breytast. Nýju orðin eru enn fyrirsögn því sömu merki standa utan um þau.

### 8. Algeng mistök og hvernig má forðast þau

Talan í `h3` getur litið út eins og leturstærð. Hún gefur til kynna hvar fyrirsögnin er í skipulagi síðunnar. Við stillum stærðina sérstaklega með CSS.

### 9. Helstu atriði

HTML segir vafranum hvaða hlutverki hver hluti efnisins gegnir.

### 10. Ítarefni

[MDN – HTML](https://developer.mozilla.org/en-US/docs/Web/HTML)

<!-- id: s-element -->

## HTML-merki og HTML-einingar (tag og element)

### 1. Hver er munurinn á HTML-merki og HTML-einingu?

**Merki** (*tag*) er sá hluti kóðans sem byrjar á `<` og endar á `>`. **Eining** (*element*) er heildin sem merkin afmarka. Í dæminu okkar nær hún frá upphafsmerki til lokamerkis og inniheldur allt þar á milli.

### 2. Dæmi úr daglegu lífi

Hugsaðu um sviga utan um nokkur orð. Opnunarsviginn og lokunarsviginn sýna mörkin. Þú getur líka sett sviga utan um lengri texta sem inniheldur sitt eigið svigapar.

### 3. Hver er tilgangurinn?

Við viljum einn ramma utan um bæði fyrirsögnina og málsgreinina. Þess vegna setjum við báðar einingarnar inn í eina stærri einingu. Til þess notum við `div`, sem heldur utan um efni sem á saman.

### 4. Hvernig virkar þetta í framkvæmd?

Í `<p>Halló</p>` eru tvö merki, `<p>` og `</p>`. Öll línan er ein málsgrein. Í næsta dæmi eru þrjár einingar. Reyndu að finna þær áður en þú lest töfluna.

### 5. Dæmi um kóða

Einfaldað dæmi

```html
<div>
  <h3>Stattu langt frá</h3>
  <p>Sjáðu hvernig græna skikkjan liggur eins og lína þvert yfir myndina.</p>
</div>
```

### 6. Skýringar á einstökum hlutum kóðans

| Bútur | Merking |
|---|---|
| `<div>` | Hér byrjar hópurinn sem verður að spjaldi. |
| `<h3>Stattu langt frá</h3>` | Fyrsta einingin inni í hópnum er fyrirsögnin. |
| `<p>…</p>` | Önnur einingin er málsgreinin. Punktarnir hér í töflunni standa fyrir textann. |
| `</div>` | Hér lýkur hópnum. Báðar einingarnar eru innan hans. |

<<reading: parts-element>>

<<demo: outline>>

<<end>>

<<live: parts-element>>

### 7. Hvaða áhrif hafa breytingar á kóðanum?

Færðu `</div>` upp fyrir málsgreinina í huganum. Þá er aðeins fyrirsögnin inni í hópnum. Ef þú setur síðar ramma á hópinn lendir málsgreinin fyrir utan hann.

### 8. Algeng mistök og hvernig má forðast þau

Inndrátturinn, auða bilið fremst í línum tvö og þrjú, hjálpar okkur að lesa kóðann. Það eru merkin sem ráða því hvað er inni í hópnum. Fylgdu þeim ef þú ert í vafa.

### 9. Helstu atriði

Merkin sýna mörkin og einingin nær yfir heildina.

### 10. Ítarefni

[MDN – Basic HTML syntax](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax)

<!-- id: s-attribute -->

## Viðbótarupplýsingar í HTML (attribute)

### 1. Hvað merkir orðið „attribute“ í HTML?

Stundum þarf vafrinn að vita meira um einingu en hvaða hlutverki hún gegnir. Við skrifum þá viðbótarupplýsingar í {{tag|upphafsmerkið}}. Hver slík stilling kallast **attribute** á ensku. Hér hefur hún nafn og gildi, það sem við veljum fyrir stillinguna.

### 2. Dæmi úr daglegu lífi

Á dyrabjöllu stendur nafn sem gesturinn les. Tengingin bak við hnappinn ræður því í hvaða íbúð hringir.

### 3. Hver er tilgangurinn?

**Tengill** er til dæmis texti sem þú getur ýtt á til að fara á aðra síðu. Við þurfum bæði að velja hvað stendur á tenglinum og hvert hann leiðir.

### 4. Hvernig virkar þetta í framkvæmd?

<<demo: link>>

Gesturinn les „Meira um listamanninn“. Þegar hann ýtir á orðin á vafrinn að opna síðu um listamanninn. Í þessu dæmi gerum við ráð fyrir að sú síða sé í sömu möppu.

### 5. Dæmi um kóða

Einfaldað dæmi

```html
<a href="listamadurinn.html">Meira um listamanninn</a>
```

### 6. Skýringar á einstökum hlutum kóðans

| Bútur | Merking |
|---|---|
| `<a` | Byrjun á merki fyrir tengil. Bilið á eftir a skilur heitið frá stillingunni. |
| `href` | Nafn stillingarinnar sem segir hvert tengillinn vísar. |
| `=` | Tengir nafnið við gildið sem kemur á eftir. |
| `"listamadurinn.html"` | Gæsalappirnar afmarka gildið. Hér er það nafn skrárinnar sem á að opna. |
| `>` | Nú er upphafsmerkið búið. |
| `Meira um listamanninn` | Orðin sem gesturinn sér og getur ýtt á. |
| `</a>` | Hér lýkur tenglinum. |

### 7. Hvaða áhrif hafa breytingar á kóðanum?

Breyttu aðeins sýnilegu orðunum í „Um málarann“. Gesturinn sér nýtt orðalag en fer enn á sömu síðu. Breytirðu aðeins gildinu á eftir `href=` geturðu sent gestinn annað án þess að textinn breytist.

<<live: link>>

### 8. Algeng mistök og hvernig má forðast þau

Ef tengill lítur rétt út en opnar ranga síðu skaltu lesa það sem stendur milli gæsalappanna. Þar finnurðu áfangastaðinn.

### 9. Helstu atriði

Í tengli segir `href` hvert þú ferð og textinn milli merkjanna segir hvað þú sérð.

### 10. Ítarefni

[MDN – HTML attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes)

<!-- id: s-css -->

## CSS ræður útlitinu

### 1. Hvað er CSS?

**CSS** er ritmál sem við notum til að lýsa útliti vefsíðu. Ein CSS-regla svarar tveimur spurningum. Hvaða einingar á að velja? Hvernig eiga þær að líta út?

### 2. Dæmi úr daglegu lífi

Í sýningarskrá gæti hönnuður skrifað „Hafið allar fyrirsagnir spjalda múrsteinsrauðar.“ Fyrri hlutinn velur textann og sá síðari lýsir litnum.

### 3. Hver er tilgangurinn?

Við viljum geta breytt lit á mörgum fyrirsögnum í einu. Til þess getum við skrifað eina reglu sem velur allar fyrirsagnir á þriðja stigi.

### 4. Hvernig virkar þetta í framkvæmd?

<<reading: colour>>

Hugsaðu um fyrirsögnina „Stattu langt frá“ í svörtu. Eftir breytinguna eru sömu orð múrsteinsrauð. Málsgreinin fyrir neðan heldur sínum lit.

<<demo: heading-colour>>

<<end>>

<<live: colour>>

Við gerum ráð fyrir að vafrinn hafi sótt bæði {{html|HTML}} og CSS fyrir síðuna. Dæmin sýna aðeins þann hluta sem við erum að skoða hverju sinni.

### 5. Dæmi um kóða

Einfaldað dæmi

```css
h3 {
  color: #9f3420;
}
```

### 6. Skýringar á einstökum hlutum kóðans

| Bútur | Merking |
|---|---|
| `h3` | Þetta kallast veljari. Hann velur allar HTML-einingar af gerðinni h3. |
| `{` | Hér byrja stillingarnar sem eiga við um valdar einingar. |
| `color` | Við ætlum að stilla lit textans. |
| `:` | Hér á eftir kemur gildið sem við veljum. |
| `#9f3420` | Litakóði fyrir múrsteinsrauðan lit. Hér mynda sex stafir og tölustafir þrjú pör fyrir rautt, grænt og blátt. |
| `;` | Hér lýkur þessari stillingu. |
| `}` | Hér lýkur reglunni. |

### 7. Hvaða áhrif hafa breytingar á kóðanum?

Ef þú skiptir `h3` út fyrir `p` í þessari einu reglu færist rauði liturinn yfir á málsgreinarnar. Ef þú heldur `h3` en setur `blue` í stað litakóðans verða fyrirsagnirnar bláar.

### 8. Algeng mistök og hvernig má forðast þau

Í HTML skrifum við `<h3>`. Í CSS skrifum við bara `h3` þegar við veljum þessa tegund fyrirsagnar. Hornklofarnir tilheyra HTML-merkinu.

### 9. Helstu atriði

Lestu fyrst það sem stendur á undan slaufusviganum til að finna hvað reglan velur og síðan það sem stendur innan sviganna til að finna hvað hún gerir.

### 10. Ítarefni

[MDN – What is CSS?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/What_is_CSS)

<!-- id: s-property -->

## Eigindi og gildi í CSS

### 1. Hver er munurinn á eigindi og gildi?

Í CSS heitir það sem þú stillir **eigindi** (*property*). Það sem þú velur fyrir eigindið heitir **gildi** (*value*). Í `color: blue;` er litur eigindið og blár gildið.

### 2. Dæmi úr daglegu lífi

Þegar þú velur leturstærð í ritvinnslu er „leturstærð“ heiti stillingarinnar. Talan sem þú velur er gildið.

### 3. Hver er tilgangurinn?

Nú viljum við stilla þrjá hluti á sama spjaldinu. Bakgrunnurinn á að vera drapplitaður, ramminn dökkur og dálítið autt svæði á að vera innan við hann.

### 4. Hvernig virkar þetta í framkvæmd?

Byrjaðu á ytri brún spjaldsins. Þar er ramminn (`border`). Á leiðinni inn að textanum ferðu yfir autt svæði (`padding`). Liturinn sem þú sérð á svæðinu er bakgrunnsliturinn (`background-color`).

<<live: callouts>>

Til að lýsa lengd notum við hér mælieininguna pixil, skammstafað `px`. Stærri tala merkir meiri lengd.

### 5. Dæmi um kóða

Einfaldað dæmi

```css
div {
  background-color: #e4d6b5;
  border: 2px solid #1e1a16;
  padding: 24px;
}
```

### 6. Skýringar á einstökum hlutum kóðans

| Bútur | Merking |
|---|---|
| `div` | Velur alla div-hópa. Í þessu litla dæmi er aðeins einn. |
| `background-color: #e4d6b5;` | Gefur spjaldinu drapplitaðan bakgrunn. |
| `border` | Stillir rammann. Hér samanstendur gildið af þremur hlutum. |
| `2px` | Ramminn er tveggja pixla þykkur. |
| `solid` | Línan er samfelld. |
| `#1e1a16` | Línan er dökkbrún. |
| `padding: 24px;` | Bætir 24 pixlum af auðu svæði innan við rammann á öllum fjórum hliðum. |

### 7. Hvaða áhrif hafa breytingar á kóðanum?

Breyttu aðeins `2px` í `6px`. Ramminn þykknar. Breyttu þess í stað `24px` í `6px`. Þá færist efnið nær rammanum en línan er áfram jafnþykk.

### 8. Algeng mistök og hvernig má forðast þau

Ef þú vilt meira bil innan rammans skaltu leita að `padding`. Það er auðvelt að rugla því saman við `margin`, sem stýrir bili utan við rammann.

### 9. Helstu atriði

Vinstra megin við tvípunktinn sérðu hvað er stillt og hægra megin hvaða gildi var valið.

### 10. Ítarefni

[MDN – CSS properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties)

<!-- id: s-pixel -->

## Hvernig mælum við bil með px og rem?

### 1. Hvað merkja px og rem?

**Pixill** (`px`) er lengdareining í {{css|CSS}}. **rem** er líka lengdareining. Stærð hennar fer eftir leturstærðinni sem er stillt á grunneiningu síðunnar, `html`. Þar er meðal annars hægt að velja leturstærð sem aðrar stærðir á síðunni miðast við.

### 2. Dæmi úr daglegu lífi

Þú getur lýst breidd hillu í sentimetrum eða sagt að hún sé þrjár bókarbreiddir. Ef þú skiptir um viðmiðunarbók breytist seinni mælingin. Í CSS er grunnleturstærðin viðmiðið fyrir `rem`.

### 3. Hver er tilgangurinn?

Stundum viljum við að bilið stækki þegar grunnletrið stækkar. Með `rem` getum við tengt þessar tvær stærðir saman.

### 4. Hvernig virkar þetta í framkvæmd?

Ef grunnleturstærðin er 16 pixlar er `1rem` jafnt og 16 pixlar. Hálft rem er þá 8 pixlar. Eitt og hálft rem er því 16 + 8 eða 24 pixlar.

<<demo: rem>>

### 5. Dæmi um kóða

Einfaldað dæmi

```css
padding: 24px;

padding: 1.5rem;
```

### 6. Skýringar á einstökum hlutum kóðans

| Bútur | Merking |
|---|---|
| `padding` | Báðar línurnar stilla bilið innan við rammann. Veldu aðra þeirra í CSS-regluna. |
| `24px` | Bilið er 24 CSS-pixlar. |
| `1.5rem` | Bilið er ein og hálf grunnleturstærð. Í kóða er punktur á milli 1 og 5. |

### 7. Hvaða áhrif hafa breytingar á kóðanum?

Ef grunnleturstærðin fer úr 16 í 20 pixla verður `1.5rem` jafnt og 30 pixlar. Hin leiðin gefur enn 24 CSS-pixla.

<<live: rem>>

### 8. Algeng mistök og hvernig má forðast þau

Stærð fyrirsagnarinnar sjálfrar getur verið 32 pixlar. Þú notar samt grunnleturstærð síðunnar þegar þú reiknar út `rem`. Stækkun í vafranum getur líka látið báðar mælingar líta stærri út á skjánum.

### 9. Helstu atriði

Til að breyta rem í CSS-pixla margfaldarðu töluna fyrir framan rem með grunnleturstærð síðunnar í pixlum.

### 10. Ítarefni

[MDN – CSS values and units](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Values_and_units)

<!-- id: s-class -->

## Klasi tengir valdar einingar við útlitsreglu

### 1. Hvað er klasi?

**Klasi** (*class*) er heiti sem þú gefur einni eða fleiri {{element|HTML-einingum}}. Þú getur síðan notað heitið í CSS til að velja einmitt þær einingar.

### 2. Dæmi úr daglegu lífi

Ímyndaðu þér skjalaskáp þar sem sumar möppurnar eru merktar með grænum límmiða. Þú getur beðið einhvern að sækja allar möppurnar með græna miðanum jafnvel þótt þær séu í mismunandi hillum.

### 3. Hver er tilgangurinn?

Reglan fyrir `div` hér á undan myndi líka lita aðra hópa á stærri síðu. Við viljum aðeins lita þá hópa sem eiga að vera sýningarspjöld.

### 4. Hvernig virkar þetta í framkvæmd?

Ímyndaðu þér tvo hópa. Annar inniheldur „Stattu langt frá“ og hinn „Opnunartímar“. Við gefum aðeins þeim fyrri heitið `spjald`. Hann einn fær drapplitaðan bakgrunn.

<<demo: class>>

Fyrst sérðu HTML. Þar á eftir kemur CSS-reglan sem velur hópinn.

### 5. Dæmi um kóða

Einfaldað dæmi

```html
<div class="spjald">Stattu langt frá</div>
<div>Opnunartímar</div>
```

```css
.spjald {
  background-color: #e4d6b5;
}
```

### 6. Skýringar á einstökum hlutum kóðans

| Bútur | Merking |
|---|---|
| `class` | Stilling í upphafsmerkinu sem geymir klasanöfn. |
| `"spjald"` | Nafnið sem við völdum. Við gætum líka hafa valið annað nafn. |
| `<div>Opnunartímar</div>` | Hér vantar klasann. Þessi hópur verður því fyrir utan valið. |
| `.spjald` | Punkturinn segir CSS að leita að klasa. Orðið á eftir honum segir hvaða klasa. |
| `background-color: #e4d6b5;` | Gefur öllum völdum einingum drapplitaðan bakgrunn. |

### 7. Hvaða áhrif hafa breytingar á kóðanum?

Ef þú breytir seinna upphafsmerkinu í `<div class="spjald">` fá opnunartímarnir sama bakgrunn. Þú þarft enga nýja CSS-reglu.

<<live: class>>

### 8. Algeng mistök og hvernig má forðast þau

Ef liturinn birtist ekki skaltu bera saman `class="spjald"` og `.spjald`. Nafnið þarf að vera eins báðum megin. Punkturinn á aðeins heima í CSS-veljaranum.

### 9. Helstu atriði

HTML gefur einingunni klasa og CSS getur valið hana með punkti og klasaheitinu.

### 10. Ítarefni

[MDN – class](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/class)

<!-- id: s-javascript -->

## JavaScript og viðbrögð við því sem þú gerir

### 1. Hvað er JavaScript?

**JavaScript** er forritunarmál. Með því getum við skrifað fyrirmæli um hvað síðan á að gera þegar eitthvað gerist. Slíkt kallast **atburður**. Eitt dæmi er þegar þú ýtir á hnapp.

### 2. Dæmi úr daglegu lífi

Á leslampa er rofi. Til að skilja hvernig hann virkar þarftu að vita hvaða rofa þú snertir, hvað þú gerir við hann og hvaða ljós kviknar.

### 3. Hver er tilgangurinn?

Á sýningarvefnum viljum við geta falið lista af tenglum þar til gestur vill skoða hann. Slíkur listi kallast valmynd. Hér skoðum við hvernig hægt er að tengja hnapp við aðgerð sem opnar valmynd.

### 4. Hvernig virkar þetta í framkvæmd?

Fyrst sérðu hnapp merktan „Valmynd“. Þú ýtir á hann. Þá birtast tenglarnir. Leitaðu nú að þrennu í línunni hér á eftir. Hvar er hnappurinn, hvar er ýtt á hann og hvað á þá að gerast?

<<reading: menu>>

<<demo: menu>>

<<end>>

<<live: menu>>

### 5. Dæmi um kóða

Einfaldað dæmi

```js
button.addEventListener("click", openMenu);
```

### 6. Skýringar á einstökum hlutum kóðans

| Bútur | Merking |
|---|---|
| `button` | Nafn sem höfundur kóðans hefur áður tengt við hnappinn. |
| `.` | Tengir hnappinn við það sem við ætlum að gera við hann. |
| `addEventListener` | Biður vafrann að fylgjast með tilteknum atburði á hnappinum. |
| `( )` | Innan sviganna tilgreinum við tvennt, aðskilið með kommu. |
| `"click"` | Atburðurinn sem við bíðum eftir. Hann getur líka orðið þegar einhver virkjar hnapp með lyklaborði. |
| `openMenu` | Nafn á aðgerð sem höfundur hefur skrifað annars staðar. Sú aðgerð sér um að opna valmyndina. |
| `;` | Markar lok fyrirmælanna. |

### 7. Hvaða áhrif hafa breytingar á kóðanum?

Ef önnur aðgerð sem heitir `showPainting` hefur verið skrifuð til að sýna málverkið getum við sett það nafn í stað `openMenu`. Sami hnappur sýnir þá málverkið þegar ýtt er á hann.

### 8. Algeng mistök og hvernig má forðast þau

Þessi eina lína dugar ekki ein og sér. Vafrinn þarf þegar að vita hvaða hnapp `button` vísar á og hvaða fyrirmæli felast í `openMenu`. Hann skilur ekki aðgerðina út frá enska heitinu einu.

### 9. Helstu atriði

Þegar einhver ýtir á hnappinn keyrir vafrinn aðgerðina `openMenu`.

### 10. Ítarefni

[MDN – What is JavaScript?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript)

<!-- id: s-terminal -->

## Skipanir í Terminal

### 1. Hvað er Terminal og hvað er skipun?

**Terminal** er forrit þar sem þú getur gefið tölvunni fyrirmæli með því að skrifa texta. Þegar þú skrifar slík fyrirmæli í Terminal kallast þau **skipun**.

### 2. Dæmi úr daglegu lífi

Í stað þess að velja verk úr valmynd í forriti geturðu skrifað heiti verksins og sagt hvar eigi að vinna það.

### 3. Hver er tilgangurinn?

Í þessu verkefni þarf að útbúa {{css|CSS-skrá}} úr þeim reglum sem höfundur valdi. Höfundur hefur þegar skilgreint verkið og nefnt það `build`. Forrit sem heitir `npm` getur sett verkið af stað.

### 4. Hvernig virkar þetta í framkvæmd?

Höfundur vinnur í aðalmöppu verkefnisins á tölvunni sinni. Hann skrifar skipunina í Terminal og ýtir á Enter. Þegar verkinu er lokið getur vafrinn lesið CSS-skrána sem varð til.

Hér áttu aðeins að lesa skipunina. Uppsetning verkfæranna kemur í kafla 2.

### 5. Dæmi um kóða

Einfaldað dæmi

```text
npm run build --prefix emir-tailwind
```

### 6. Skýringar á einstökum hlutum kóðans

| Bútur | Merking |
|---|---|
| `npm` | Forritið sem tekur við beiðninni. |
| `run` | Biður forritið að setja skilgreint verk af stað. |
| `build` | Heiti verksins í þessu verkefni. |
| `--prefix` | Segir að næsti hluti tilgreini möppuna sem á að nota. |
| `emir-tailwind` | Mappan þar sem npm á að leita að lýsingu verksins. |

<<live: command>>

### 7. Hvaða áhrif hafa breytingar á kóðanum?

Ef síðasta orðið verður `emir-bootstrap` notar npm lýsinguna í möppu hinnar útgáfunnar. Verk með sama nafni geta innihaldið ólík fyrirmæli.

### 8. Algeng mistök og hvernig má forðast þau

Ef mappan finnst ekki skaltu athuga hvar þú byrjar, rétt eins og í dæminu um myndskrána. Hér gerum við ráð fyrir að báðar möppurnar séu inni í möppunni sem þú vinnur í.

### 9. Helstu atriði

Skipunin segir hvaða forrit á að vinna hvaða verk og hvar það finnur verkefnið.

### 10. Ítarefni

[MDN – Command line crash course](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Command_line)

<!-- id: s-card -->

## Æfing – Hvernig verður texti að sýningarspjaldi?

<<reading: spacing>>

### 1. Hvað lærirðu í þessari æfingu?

Í þessari æfingu lærirðu að finna línuna sem ræður bilinu milli ramma og texta. Í lokin berðu hana saman við tvær styttri leiðir til að velja sama bil.

### 2. Hvernig er æfingin sett upp?

Fyrst sérðu HTML fyrir spjaldið. Þar á eftir koma tvær CSS-reglur, A og B. Hugsaðu þér að við notum aðra í einu með sama HTML-kóðanum.

Þetta er lestraræfing. Þú getur leyst hana með því að lesa dæmin hér fyrir neðan. Beindu athyglinni að bilinu milli vinstri brúnar rammans og fyrsta stafsins í „Stattu“.

### 3. Æfingin skref fyrir skref

1. Finndu orðin „Stattu langt frá“ í HTML. Skoðaðu hvaða merki standa sitt hvorum megin við þau.

```html
<div class="spjald">
  <h3>Stattu langt frá</h3>
  <p>Sjáðu hvernig græna skikkjan liggur eins og lína þvert yfir myndina.</p>
</div>
```

2. Finndu nú `class="spjald"` í fyrstu línu. Fylgdu hópnum að `</div>` í síðustu línu. Hvaða texti lendir innan rammans?

3. Lestu reglu A. Finndu nafnið úr HTML á eftir punktinum. Finndu svo báðar tölurnar sem enda á `px`. Hvor þeirra lýsir þykkt línunnar?

**A · Fyrri útgáfan**

```css
.spjald {
  background-color: #e4d6b5;
  border: 2px solid #1e1a16;
  padding: 8px;
}
```

4. Berðu reglu B saman við A, línu fyrir línu. Finndu eina gildið sem breyttist.

**B · Seinni útgáfan**

```css
.spjald {
  background-color: #e4d6b5;
  border: 2px solid #1e1a16;
  padding: 24px;
}
```

5. Veldu A eða B áður en þú lest áfram. Á hvoru spjaldinu byrjar orðið „Stattu“ lengra frá vinstri rammanum?

### 4. Hver er munurinn á útgáfunum?

**Á spjaldi B er meira bil.** Bæði fyrirsögn og málsgrein eru innan sama ramma. Hugsaðu þér að vinstri ramminn haldist kyrr og textinn hafi ekkert annað bil vinstra megin.

<<demo: a-and-b>>

| Það sem þú skoðar | A | B |
|---|---|---|
| Þykkt rammans | 2 pixlar | 2 pixlar |
| Bil frá innri brún að texta vinstra megin | 8 pixlar | 24 pixlar |
| Bakgrunnur | Drapplitaður | Drapplitaður |

Fyrsti stafurinn færist því 16 pixlum til hægri. Ef heildarbreidd spjaldsins er föst verður líka minna pláss fyrir orðin í hverri línu. Þá gæti málsgreinin tekið fleiri línur.

### 5. Hvað skýrir muninn?

Við breyttum aðeins `padding`. Þegar eitt gildi fylgir þeirri stillingu gildir það efst, hægra megin, neðst og vinstra megin. Við skoðuðum vinstri hliðina til að auðveldara væri að greina breytinguna.

<<end>>

<<live: spacing>>

**Hvernig tengist þetta Tailwind og Bootstrap?**

Í reglu B völdum við sjálf nafnið `spjald` og skrifuðum þrjár stillingar fyrir það. Nú skoðum við hvernig má velja tilbúnar reglur með því að setja fleiri {{class|klasanöfn}} í sama upphafsmerkið. Bil á milli nafna skilur þau að.

Hér eru tvær mögulegar fyrstu línur í HTML-dæminu. Fyrirsögnin, málsgreinin og lokamerkið haldast óbreytt. Hvor lína gerir ráð fyrir að viðeigandi CSS úr verkefninu sé til staðar.

**Tailwind**

```html
<div class="bg-plaster border-2 border-ink p-6">
```

**Bootstrap**

```html
<div class="card bg-plaster p-4">
```

<<caption: Dæmi við 24 pixla>>

| Hvað viljum við velja? | Okkar eigið CSS | Tailwind | Bootstrap |
|---|---|---|---|
| Drapplitaðan bakgrunn | `background-color: #e4d6b5;` | `bg-plaster` | `bg-plaster` |
| Ramma | `border: 2px solid #1e1a16;` | `border-2` velur þykkt og `border-ink` lit | `card` gefur spjaldinu ramma. Útlit hans fer eftir stillingum verkefnisins. |
| 24 pixla innra bil við 16 pixla grunnletur | `padding: 24px;` | `p-6` | `p-4` |

Í þessum nöfnum stendur `bg` fyrir bakgrunn og `p` fyrir innra bil. Litirnir `plaster` og `ink` hafa verið skilgreindir sérstaklega fyrir sýningarvefinn.

Hvers vegna eru tölurnar ólíkar? Hvort kerfi hefur sinn eigin lista yfir bilstærðir. Talan í klasaheitinu velur stærð af þeim lista. Í þessum dæmum velja bæði `p-6` í Tailwind og `p-4` í Bootstrap stærðina `1.5rem`. Við 16 pixla grunnletur gefur það 24 pixla.

<<reading: spacing>>

### 6. Prófaðu þig

**Spurning** · Þú vilt halda dökka rammanum á spjaldi B en minnka bilið innan hans í 12 pixla. Hvaða línu breytirðu og hvernig á hún að líta út?

**Svar** · Rétta gildið er 12 pixlar. Í kóðanum stæði þá `padding: 12px;` í stað `padding: 24px;`. Línan sem byrjar á `border` helst óbreytt því hún ræður útliti rammans sjálfs.

<<end>>

<<live: spacing-test>>

<!-- id: recap-0 -->

## Samantekt og spurningar

Vafrinn sækir skrár og sýnir efni þeirra saman á einni síðu. HTML segir hvaða orð eru fyrirsögn og hvaða orð eru málsgrein. Með klasa getum við valið allan hópinn í CSS og gefið honum bakgrunn, ramma og innra bil.

JavaScript getur tengt hnapp við aðgerð. Skipunin í Terminal kemur fyrr í vinnunni þegar höfundur undirbýr skrárnar sem vafrinn á að lesa.

### 1. Þú vilt breyta „Stattu langt frá“ í „Gakktu nær“ en halda litnum. Hvar gerirðu það?

**Svar** · Í HTML. Skiptu um orðin milli `<h3>` og `</h3>`. CSS-reglan sem velur fyrirsögnina á enn við.

### 2. Hvaða hluta velur reglan `.spjald` í `<div class="spjald"><p>Halló</p></div>`?

**Svar** · Hún velur alla `div`-eininguna sem ber klasann `spjald`. Ef þú setur ramma á hana umlykur hann líka málsgreinina sem er inni í henni.

### 3. Þú sérð `padding: 24px;` og `padding: 1.5rem;`. Gefa þær alltaf sama bil?

**Svar** · Þær gefa sama bil þegar grunnleturstærðin er 16 pixlar. Ef hún er 20 pixlar gefur fyrri stillingin 24 pixla og sú seinni 30 pixla.

Í næsta kafla skoðum við hvernig tilbúnum CSS-reglum er raðað saman í söfn eins og Tailwind og Bootstrap. Þá þekkirðu nú þegar eitt dæmi um það sem slík söfn hjálpa þér að gera.

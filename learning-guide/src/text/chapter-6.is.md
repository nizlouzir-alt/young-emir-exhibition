<!-- skrá: chapter-6.html -->

# 6. Prófaðu hvað breytist á skjánum

## Um hvað fjallar kaflinn?

Hvað færir spjaldið frá næsta spjaldi og hvað færir textann frá rammanum? Hér geturðu reynt hvort tveggja. Byrjaðu á fyrstu þremur æfingunum í röð. Veldu svo þá æfingu sem hjálpar þér að svara næstu spurningu.

### Hvaða grunnþekkingu þarftu að hafa?

Þú þekkir innra bil og ramma úr kafla 0. Þú þarft hvorki að setja upp forrit né skrifa kóða.

### Hvað munt þú læra í þessum kafla?

- Þú lærir að velja rétta stillingu fyrir bil.
- Þú lærir að stýra röðun og stærð.
- Þú lærir að prófa hvar uppsetning breytist.

### Hugtök sem þú munt kynnast

| Hugtak | Merking |
|---|---|
| Viðmið | stærðin sem við berum breytinguna saman við |
| rem | eining sem miðast við grunnletur, hér 16 pixla |
| px | CSS-pixill |
| Sýnishorn | hlutinn á skjánum sem breytist þegar þú velur gildi |

## Svona notarðu æfingarnar

Við hverja æfingu sérðu sýnishorn og eina eða fleiri stillingar. Sýnið notar venjulegt CSS. Fyrir neðan það geturðu borið saman CSS-regluna og nöfnin sem þú myndir nota í hvorum ramma. Ef bein samsvörun er ekki til útskýrum við hvað þarf að gera sérstaklega.

Í fyrstu þremur æfingunum miðum við við 16 pixla grunnletur. Taflan sýnir hvernig ólík heiti geta lýst sama bili.

| Bil | Tailwind, innra bil | Bootstrap í verkefninu, innra bil |
|---|---|---|
| 1rem eða 16 px | `p-4` | `p-3` |
| 1.5rem eða 24 px | `p-6` | `p-4` |
| 2rem eða 32 px | `p-8` | `p-32` með viðbót verkefnisins |

Þrep 32 er viðbót í bilatöflu sýningarvefsins. Ef þú notar Bootstrap án þeirrar viðbótar geturðu skrifað `padding: 2rem;` í eigin CSS.

<!-- id: p-margin -->

## Ytra bil (margin)

### 1. Hvað lærirðu í þessari æfingu?

Í þessari æfingu lærirðu að færa spjald frá jaðri svæðisins sem það er inni í.

### 2. Hvernig er æfingin sett upp?

Finndu ytri brún spjaldsins og hvíta flötinn umhverfis það. Fylgstu með vinstri brúninni.

[Gagnvirk æfing: margin]

- Stilling „Margin“: 0rem (0 px), 0.25rem (4 px), 0.5rem (8 px), 1rem (16 px), 1.5rem (24 px), 2rem (32 px), 3rem (48 px)

### 3. Æfingin skref fyrir skref

1. Veldu 0rem í {{margin|Margin}}.
2. Veldu 1rem.
3. Veldu 2rem og skoðaðu bilið vinstra megin.
4. Veldu „Endurstilla“ þegar þú hefur borið niðurstöðuna saman við skýringuna.

### 4. Hverju áttu að taka eftir?

Bilið fer úr 0 í 16 {{pixel|pixla}} og síðan í 32 pixla. Skoðaðu hvar ramminn byrjar.

### 5. Hvað skýrir muninn?

Margin bætir við bili utan við rammann. Textinn þarf ekki að færast frá innri brún hans.

### 6. Prófaðu þig

Hvar myndirðu bæta við plássi fyrir ofan spjald?

**Svar** · Með margin-top á spjaldinu. Sú stilling snertir aðeins efri hliðina.

<!-- id: p-padding -->

## Innra bil (padding)

### 1. Hvað lærirðu í þessari æfingu?

Í þessari æfingu lærirðu að greina á milli stærðar innihalds og bilsins í kringum það.

### 2. Hvernig er æfingin sett upp?

Ljósi reiturinn með orðinu Emir er innihaldið. Bláa svæðið sýnir {{padding|innra bilið}}. Í upphafi er það 1rem.

[Gagnvirk æfing: padding]

- Stilling „Padding“: 0rem (0 px), 0.25rem (4 px), 0.5rem (8 px), 1rem (16 px), 1.5rem (24 px), 2rem (32 px), 3rem (48 px)

### 3. Æfingin skref fyrir skref

1. Veldu 0rem í Padding.
2. Veldu 3rem og skoðaðu allar fjórar hliðarnar.
3. Veldu 1.5rem og lestu bæði klasaheitin.
4. Veldu „Endurstilla“ þegar þú hefur borið niðurstöðuna saman við skýringuna.

### 4. Hverju áttu að taka eftir?

Bláa svæðið hverfur fyrst og verður síðan 48 pixlar á hverri hlið. Í lokin er það 24 pixlar.

### 5. Hvað skýrir muninn?

Í þessu sýni heldur innihaldið stærð sinni og ytri kassinn vex. Ef heildarbreidd væri föst gæti textinn fengið minna pláss.

### 6. Prófaðu þig

Hvaða tveir klasar gefa 24 pixla við þetta viðmið?

**Svar** · p-6 í Tailwind og p-4 í Bootstrap. Leitaðu að stærðinni í töflunni fremur en að bera saman tölurnar í nöfnunum.

<!-- id: p-gap -->

## Bil á milli hluta (gap)

### 1. Hvað lærirðu í þessari æfingu?

Í þessari æfingu lærirðu að auka bilið milli spjalda án þess að bæta bili utan um allan hópinn.

### 2. Hvernig er æfingin sett upp?

Skoðaðu tvö samliggjandi spjöld og vinstri jaðar fyrsta spjaldsins.

[Gagnvirk æfing: gap]

- Stilling „Gap“: 0rem (0 px), 0.25rem (4 px), 0.5rem (8 px), 1rem (16 px), 1.5rem (24 px), 2rem (32 px), 3rem (48 px)

### 3. Æfingin skref fyrir skref

1. Veldu 0rem í Gap.
2. Veldu 0.5rem.
3. Veldu 1.5rem og berðu saman bilin innan og utan hópsins.
4. Veldu „Endurstilla“ þegar þú hefur borið niðurstöðuna saman við skýringuna.

### 4. Hverju áttu að taka eftir?

Á milli spjaldanna bætast fyrst 8 og síðan alls 24 pixlar við miðað við upphafið.

### 5. Hvað skýrir muninn?

Gap lýsir bilinu milli eininga í hópi. Viðbótarbil við ystu brúnir kemur frá öðrum stillingum.

### 6. Prófaðu þig

Hve mörg bil eru milli þriggja spjalda í einni röð?

**Svar** · Tvö. Við 24 pixla tekur bilið samtals 48 pixla.

<!-- id: p-flexbox -->

## Röðun með Flexbox

### 1. Hvað lærirðu í þessari æfingu?

Í þessari æfingu lærirðu að breyta stefnu raðar og leyfa hlutum að færast í næstu línu.

### 2. Hvernig er æfingin sett upp?

Flexbox raðar hlutum eftir einum meginási. Stefna ræður hvort þú lest röðina til hliðar eða ofan frá.

[Gagnvirk æfing: flexbox]

- Stilling „Stefna“: row, row-reverse, column

- Stilling „Skipta í fleiri línur“: nowrap, wrap

### 3. Æfingin skref fyrir skref

1. Veldu row og nowrap.
2. Breyttu Stefnu í row-reverse.
3. Veldu aftur row og síðan wrap í mjóu sýni.
4. Veldu column.
5. Veldu „Endurstilla“ þegar þú hefur borið niðurstöðuna saman við skýringuna.

### 4. Hverju áttu að taka eftir?

Í öfugri röð skipta endarnir um stað. Þegar wrap er virkt færast hlutir sem komast ekki fyrir niður í næstu línu. Í síðasta skrefinu raðast þeir niður.

### 5. Hvað skýrir muninn?

Stefna ræður meginásnum. Wrap gefur leyfi til línuskipta þegar plássið þrýtur.

### 6. Prófaðu þig

Af hverju gæti wrap virst áhrifalaust?

**Svar** · Ef allir hlutirnir rúmast í einni línu er engin ástæða til að byrja á annarri.

<!-- id: p-grid -->

## Dálkar í CSS Grid

### 1. Hvað lærirðu í þessari æfingu?

Í þessari æfingu lærirðu að skipta sama fleti í jafnbreiða dálka.

### 2. Hvernig er æfingin sett upp?

Hver reitur er einn hluti af grind. Fyrsta talan í repeat segir hversu oft dálkurinn er endurtekinn.

[Gagnvirk æfing: grid]

- Stilling „Dálkar“: repeat(1, minmax(0, 1fr)), repeat(2, minmax(0, 1fr)), repeat(3, minmax(0, 1fr)), repeat(4, minmax(0, 1fr))

### 3. Æfingin skref fyrir skref

1. Veldu einn dálk.
2. Veldu tvo dálka.
3. Veldu fjóra og skoðaðu breidd fyrsta reitsins.
4. Veldu „Endurstilla“ þegar þú hefur borið niðurstöðuna saman við skýringuna.

### 4. Hverju áttu að taka eftir?

Reitirnir mjókka eftir því sem fleiri dálkar deila sama rými.

### 5. Hvað skýrir muninn?

1fr táknar einn hlut af lausu plássi. minmax(0, 1fr) leyfir dálkinum að mjókka niður í núll. Venjuleg row í Bootstrap notar Flexbox. Sambærilegt útlit getur því byggst á annarri aðferð.

### 6. Prófaðu þig

Hvað verður um fjórða spjaldið ef dálkarnir eru þrír og hvert spjald tekur einn reit?

**Svar** · Við venjulega röðun færist það fremst í næstu röð.

<!-- id: p-alignment -->

## Jöfnun í röð

### 1. Hvað lærirðu í þessari æfingu?

Í þessari æfingu lærirðu að færa hluti eftir röðinni og þvert á hana.

### 2. Hvernig er æfingin sett upp?

Hér liggur röðin frá vinstri til hægri. Gættu þess að laust pláss sé bæði til hliðar og fyrir ofan hlutina.

[Gagnvirk æfing: alignment]

- Stilling „Eftir röðinni“: flex-start, center, flex-end, space-between

- Stilling „Þvert á röðina“: flex-start, center, flex-end, stretch

### 3. Æfingin skref fyrir skref

1. Veldu flex-start í báðum listum.
2. Veldu center undir „Eftir röðinni“.
3. Veldu center undir „Þvert á röðina“.
4. Breyttu fyrra valinu í space-between.
5. Veldu „Endurstilla“ þegar þú hefur borið niðurstöðuna saman við skýringuna.

### 4. Hverju áttu að taka eftir?

Hópurinn færist fyrst að miðju lárétt og svo lóðrétt. Að lokum dreifist lausa plássið milli hlutanna.

### 5. Hvað skýrir muninn?

justify-content stýrir dreifingu eftir meginás. align-items stýrir jöfnun þvert á þann ás.

### 6. Prófaðu þig

Hvernig færðu hópinn neðst til hægri í þessari röð?

**Svar** · Veldu flex-end í báðum listum. Ef röðin verður að dálki skipta ásarnir um hlutverk.

<!-- id: p-size -->

## Breidd og hæð

### 1. Hvað lærirðu í þessari æfingu?

Í þessari æfingu lærirðu að bera saman hlutfallslega stærð og fasta lengd í {{rem|rem}}.

### 2. Hvernig er æfingin sett upp?

Hvíta svæðið er 9rem á hæð, eða 144 pixlar við grunnletur sýnisins. Mældu litaða reitinn miðað við það.

[Gagnvirk æfing: size]

- Stilling „Breidd“: 25%, 50%, 75%, 100%, 8rem (128 px)

- Stilling „Hæð“: auto, 50%, 100%, 5rem (80 px)

### 3. Æfingin skref fyrir skref

1. Veldu 50% breidd.
2. Veldu 50% hæð.
3. Haltu breiddinni og veldu 5rem hæð.
4. Veldu „Endurstilla“ þegar þú hefur borið niðurstöðuna saman við skýringuna.

### 4. Hverju áttu að taka eftir?

Hálf hæð gefur 72 pixla. Síðasta val gefur 80 pixla.

### 5. Hvað skýrir muninn?

Prósentan miðast hér við hæð ytri reitsins sem er skilgreind fyrir fram. Rem miðast við grunnleturstærð. Fyrir föstu gildin í sýninu getur þurft eigið CSS í Bootstrap.

### 6. Prófaðu þig

Hvað gerist við 100% hæð?

**Svar** · Reiturinn nýtir alla skilgreinda hæðina, hér 144 pixla.

<!-- id: p-radius -->

## Ávöl horn (border-radius)

### 1. Hvað lærirðu í þessari æfingu?

Í þessari æfingu lærirðu að stjórna sveigju horna.

### 2. Hvernig er æfingin sett upp?

Finndu efra vinstra horn rétthyrningsins. Breidd og hæð haldast óbreyttar.

[Gagnvirk æfing: radius]

- Stilling „Horn“: 0, 0.25rem (4 px), 0.375rem (6 px), 0.5rem (8 px), 1rem (16 px), 2rem (32 px), 50rem (800 px)

### 3. Æfingin skref fyrir skref

1. Veldu 0 í Horn.
2. Veldu 0.5rem.
3. Veldu 50rem.
4. Veldu „Endurstilla“ þegar þú hefur borið niðurstöðuna saman við skýringuna.

### 4. Hverju áttu að taka eftir?

Fyrst er hornið hvasst. Síðan verður það ávalt. Að lokum verða endar langs rétthyrnings hálfhringlaga.

### 5. Hvað skýrir muninn?

Vafrinn takmarkar sveigjuna svo hornin skarist ekki. Sýningarvefurinn notar hvöss horn en hér geturðu prófað aðra hönnun.

### 6. Prófaðu þig

Verður langur rétthyrningur að hring við mjög hátt gildi?

**Svar** · Nei. Til þess þurfa hæð og breidd líka að vera jafnar.

<!-- id: p-typography -->

## Stærð, þykkt og stíll leturs

### 1. Hvað lærirðu í þessari æfingu?

Í þessari æfingu lærirðu að greina hvaða stilling breytir útliti stafa.

### 2. Hvernig er æfingin sett upp?

Lestu sömu setninguna eftir hvert skref. Skoðaðu bæði stafina og hvar línan brotnar.

[Gagnvirk æfing: typography]

- Stilling „Stærð“: 1rem (16 px), 1.25rem (20 px), 1.5rem (24 px), 2rem (32 px), 2.25rem (36 px)

- Stilling „Þykkt“: 300, 400, 600, 700

- Stilling „Stíll“: normal, italic

### 3. Æfingin skref fyrir skref

1. Veldu 1rem, 400 og normal.
2. Breyttu aðeins stærð í 2rem.
3. Breyttu þykkt í 700.
4. Veldu italic.
5. Veldu „Endurstilla“ þegar þú hefur borið niðurstöðuna saman við skýringuna.

### 4. Hverju áttu að taka eftir?

Stafirnir stækka, verða síðan feitari og að lokum skáletraðir. Línuskipti geta breyst.

### 5. Hvað skýrir muninn?

Stærð, þykkt og stíll eru aðskildar stillingar. Niðurstaðan fer líka eftir því hvaða leturgerðir og þykktir eru til. Sumir tilbúnir klasar breyta jafnframt línuhæð eða stærð eftir breidd.

### 6. Prófaðu þig

Hvernig færðu upprétt feitt letur án þess að minnka það?

**Svar** · Veldu normal undir Stíll og haltu þykktinni 700 og stærðinni óbreyttri.

<!-- id: p-colours -->

## Litir og læsileiki

### 1. Hvað lærirðu í þessari æfingu?

Í þessari æfingu lærirðu að skoða litaskil milli texta og bakgrunns.

### 2. Hvernig er æfingin sett upp?

Litaskil lýsa mun á birtu litanna. Hærra hlutfall gefur meiri birtumun. Stillingarnar eru áfram læsilegar þótt sýnið verði erfitt að lesa.

[Gagnvirk æfing: colours]

- Stilling „Bakgrunnur“: ink, tile, brick, sash, robe, plaster, sand

- Stilling „Texti“: sand, ink, brick, candle

### 3. Æfingin skref fyrir skref

1. Veldu ink sem bakgrunn og sand sem texta.
2. Breyttu aðeins bakgrunninum í sand.
3. Veldu ink sem textalit.
4. Veldu „Endurstilla“ þegar þú hefur borið niðurstöðuna saman við skýringuna.

### 4. Hverju áttu að taka eftir?

Þegar báðir litir heita sand hverfa stafirnir í bakgrunninn. Textinn er enn til staðar.

### 5. Hvað skýrir muninn?

Sami litur á báðum flötum gefur hlutfallið 1:1. Í Tailwind eru nöfnin valin í @theme. Í Bootstrap útbýr verkefnið sérstaka {{class|klasa}} úr litaskrá með verkfæri sem kallast Utilities API.

### 6. Prófaðu þig

Hvað gerist ef þú víxlar ink og sand?

**Svar** · Birtumunurinn helst sá sami en ljós og dökk svæði skipta um hlutverk.

<!-- id: p-breakpoints -->

## Brotpunktar og breidd glugga

### 1. Hvað lærirðu í þessari æfingu?

Í þessari æfingu lærirðu að finna nákvæmlega hvenær röðunin breytist.

### 2. Hvernig er æfingin sett upp?

Sleðinn sýnir breidd ímyndaðs glugga. Hann byrjar við 700 pixla. Sýnið notar mörk sýningarverkefnisins. Listarnir sýna líka upphafleg mörk rammanna.

[Gagnvirk æfing: breakpoints]

- Stilling „Skjábreidd: 700px“ (sleði)

### 3. Æfingin skref fyrir skref

1. Stilltu á 767 pixla.
2. Auktu um einn pixil.
3. Prófaðu 1000 pixla og berðu saman listana.
4. Farðu úr 1023 í 1024 pixla.
5. Veldu „Endurstilla“ þegar þú hefur borið niðurstöðuna saman við skýringuna.

### 4. Hverju áttu að taka eftir?

Fylgstu með dálkafjölda við 768 og 1024 pixla. Við 1000 pixla eru listarnir ósammála um hvort lg sé virkt.

### 5. Hvað skýrir muninn?

Sjálfgefið lg í Bootstrap byrjar við 992 pixla. Hér var það fært í 1024 til samræmis við Tailwind við viðmið verkefnisins.

### 6. Prófaðu þig

Hvernig geturðu prófað hvort breytingin hafi tekist?

**Svar** · Berðu báða sýningarvefi saman við 1000 pixla. Reglur fyrir lg ættu enn að vera óvirkar í báðum útgáfum.



<!-- id: recap-6 -->

## Samantekt og spurningar

Þú hefur séð að eitt gildi getur átt ólík nöfn. Í næsta kafla skoðum við hvaða mun er raunverulega hægt að mæla.

### 1. Hvaða bil skilur textann frá rammanum?

**Svar** · Innra bil, padding.

### 2. Hvaða stilling býr til bil milli reita án þess að bæta við ytri jöðrum?

**Svar** · Gap á einingunni sem heldur utan um reitina.

### 3. Af hverju er 1000 px gagnlegt próf?

**Svar** · Breiddin liggur milli sjálfgefins lg í Bootstrap og lg í þessu verkefni.

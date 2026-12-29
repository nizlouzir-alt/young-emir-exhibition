<!-- skrá: chapter-7.html -->

# 7. Hvað segja mælingarnar okkur?

## Um hvað fjallar kaflinn?

Önnur útgáfan sendir minni skrár til vafrans. Þýðir það að gesturinn sjái málverkið fyrr? Til að svara því þurfum við að aðgreina stærð skráa, mældan tíma og mat á því hversu auðvelt var að vinna með kóðann.

### Hvaða grunnþekkingu þarftu að hafa?

Þú veist hvaða hlutverk HTML, CSS og JavaScript hafa. Þú þarft enga reynslu af tölfræði.

### Hvað munt þú læra í þessum kafla?

- Þú lærir að lesa töflu í sömu einingum.
- Þú lærir að greina mælingu frá mati.
- Þú lærir að rökstyðja val fyrir tvö ólík verkefni.

### Hugtök sem þú munt kynnast

| Hugtak | Merking |
|---|---|
| KB | kílóbæti, mælieining á gagnamagni |
| Þjöppun | leið til að senda sömu gögn í færri bætum |
| Miðgildi | miðtalan þegar niðurstöðum er raðað |
| ms | millisekúnda, einn þúsundasti úr sekúndu |

<!-- id: comparison-kinds -->

## Hvernig lesum við niðurstöðurnar?

| Tegund | Hvað merkir hún? | Dæmi |
|---|---|---|
| Mælt | Tala fengin með talningu eða prófi í þessu verkefni. | Fjöldi lína af eigin CSS. |
| Skjalfest | Eiginleiki sem lýst er í leiðbeiningum viðkomandi verkfæris. | Hvernig má velja reglu fyrir stærri skjái. |
| Mat | Ályktun sem fer eftir aðstæðum og reynslu höfundar. | Hvor kóðinn er auðveldari í lestri. |

Byrjaðu á einni röð. Athugaðu fyrst hvað var talið og svo hvort þú sért að bera saman sömu einingar. Til dæmis segir fjöldi klasaheita í HTML ekkert einn og sér um stærð CSS-skrárinnar.

<!-- id: comparison-measured -->

## Mælt í þessu verkefni

**Lendingarsíðan í báðum útgáfum** Tölurnar eru lesnar úr skránum þegar námsvefurinn er byggður.

| Hvað | Tailwind | Bootstrap |
|---|---|---|
| HTML | 20,0 KB (5,0 KB þjappað) | 18,2 KB (4,8 KB þjappað) |
| CSS | 18,2 KB (4,6 KB þjappað) | 183,9 KB (25,3 KB þjappað) |
| JavaScript | 5,2 KB (2,2 KB þjappað) | 84,1 KB (25,5 KB þjappað) |
| Klasanöfn í HTML | 622 | 412 |
| HTML-einingar | 187 | 203 |
| Línur af eigin CSS og Sass | 81 | 424 |
| Nauðsynlegir npm-pakkar | 24 | 19 |

Þessar tölur eiga við þetta verkefni, ekki rammana almennt. Við hlöðum allri JavaScript-skrá Bootstrap þótt við notum einn hluta hennar, og Bootstrap-CSS-ið inniheldur enn utility-{{class|klasa}} sem síðan notar ekki. Hvort tveggja mætti minnka.

Talan í sviga lýsir stærð við gzip-þjöppun. Vafrinn getur tekið við þjappaðri skrá og endurheimt innihaldið áður en hann notar það.


<<live: sizes>>

### Lestu CSS-röðina með mér

Í Tailwind-dálkinum stendur 18,2 KB og innan sviga 4,6 KB. Þetta er sama efnið fyrir og eftir þjöppun. Við berum því 4,6 KB saman við 25,3 KB í Bootstrap-dálkinum. Munurinn er 20,7 KB fyrir CSS eitt og sér.

Ef þú leggur líka JavaScript við skaltu nota þjöppuðu tölurnar í báðum röðum. Tölurnar eru námundaðar hvor í sínu lagi. Fyrir Bootstrap gefa birtu gildin 25,3 + 25,5 samtals 50,8 KB. Yfirlit verkefnisins tilgreinir 50,9 KB. Munurinn stafar af námundun. Með tveimur aukastöfum eru stærðirnar 25,35 KB fyrir CSS og 25,51 KB fyrir JavaScript. Samtals eru það 50,86 KB, sem námundast í 50,9 KB.

<!-- id: comparison-lighthouse -->

## Mælt með Lighthouse

Lighthouse er tól frá Google sem prófar vefsíður. Það gefur einkunnir frá 0 upp í 100. Tímamælingarnar neðar í töflunum hafa aðra merkingu.

- **LCP** mælir hvenær stærsti sýnilegi mynd- eða textahlutinn sem prófið tekur með birtist. Styttri tími er betri.
- **TBT** leggur saman þann hluta langra verkefna á aðalvinnsluþræði vafrans sem fer umfram 50 millisekúndur á mælitímabilinu. Núll þýðir að engin slík töf mældist.
- **SEO** vísar hér til grunnprófana á því hvort leitarvélar geti fundið og skilið efnið. Einkunnin spáir ekki fyrir um sæti í leitarniðurstöðum.

### Sími með hæga tengingu

| Hvað | Tailwind | Bootstrap |
|---|---|---|
| Afköst | 98 | 97 |
| Aðgengi | 100 | 100 |
| Góðar venjur | 100 | 100 |
| SEO | 100 | 100 |
| Stærsta efnið birtist (LCP) | 2,5 sek. | 2,6 sek. |
| Samanlagður tími sem löng verk tefja svörun (TBT) | 0 ms | 0 ms |

### Borðtölva

| Hvað | Tailwind | Bootstrap |
|---|---|---|
| Afköst | 98 | 98 |
| Aðgengi | 100 | 100 |
| Góðar venjur | 100 | 100 |
| SEO | 100 | 100 |
| Stærsta efnið birtist (LCP) | 1,1 sek. | 1,1 sek. |
| Samanlagður tími sem löng verk tefja svörun (TBT) | 0 ms | 0 ms |

Mælt 2026-12-28 með Lighthouse 13.9.1 og Chrome 159, á einni tölvu og með vefþjón á sömu tölvu. Hver tala er miðgildi úr 3 mælingum og útgáfurnar voru mældar til skiptis. Búast má við öðrum tölum á annarri tölvu eða eftir birtingu.

Munur upp á eitt eða tvö stig segir lítið. Myndirnar og letrið vega meira en báða rammana og eru eins í báðum útgáfum. Einkunnin 100 í aðgengi þýðir aðeins að sjálfvirku prófin fundu ekkert.


### Hvað sér gesturinn?

Í símaprófinu var munur á LCP 0,1 sekúnda. Á borðtölvu var tíminn sá sami. Þótt munurinn á skráarstærðum sé áberandi sjáum við því lítinn mun í þessum tilteknu prófum. Við getum ekki einangrað áhrif rammans út frá þessum tölum einum.

<!-- id: comparison-table -->

## Samanburðartafla

**Útgáfur í samanburðinum** · Tailwind CSS 4.3.5 og Bootstrap 5.3.9

| Atriði | Tailwind | Bootstrap | Byggt á |
|---|---|---|---|
| Aðferð | Litlir utility-klasar í HTML | Tilbúnar einingar, lagaðar með breytum og utility-klösum | Skjalfest |
| Hversu fljótt lærist það | Mörg klasanöfn í byrjun, en þau fylgja CSS náið | Fljótleg fyrsta útkoma. Erfiðara þegar þú ferð frá sjálfgefna útlitinu | Mat |
| Uppsetning | Tveir npm-pakkar og ein lína af CSS | Virkar með tilbúinni CSS-skrá. Hér er Sass notað við aðlögun | Skjalfest |
| Stillingar | Í CSS, með `@theme` | Sass-breytur og CSS-breytur | Skjalfest |
| Sveigjanleiki í hönnun | Við veljum sjálf útlit spjaldanna | Sveigjanlegt, en slökkva þurfti á nokkrum sjálfgefnum stílum fyrir þessa hönnun | Mat |
| Aðlögun | Þemagildi ráða hvaða klasar eru í boði | Breytur breyta einingum. Hér notum við Utilities API til að skilgreina nýja klasa | Skjalfest |
| Aðlögun að skjástærð | Setja má skilyrði fremst í klasaheiti: `lg:p-8` | Innbyggt í suma klasa: `p-lg-5`. Ekki alla, til dæmis ekki breidd | Skjalfest |
| Læsileiki kóða | Langir klasalistar, en allt er á einum stað | Styttri nöfn, en þú þarft að fletta upp hvað þau gera | Mat |
| Flækjustig HTML | 622 klasanöfn á 187 HTML-einingum | 412 klasanöfn á 203 HTML-einingum | Mælt |
| Þörf fyrir eigið CSS | 81 lína, einkum um hönnunargildi og hnappa | 424 línur af breytum og eigin CSS | Mælt |
| Tilbúnar einingar | Hér smíðum við einingarnar úr klösum | Margar, með JavaScript | Skjalfest |
| Viðhald | Breytingar haldast á einum stað. Endurteknum klösum þarf að breyta saman | Ein breyting nær til allra eininga. Yfirskriftir geta bilað við uppfærslu | Mat |
| Afköst | 6,8 KB af CSS og JavaScript, þjappað | 50,9 KB af CSS og JavaScript, þjappað | Mælt |
| Vinnsla fyrir birtingu | Nauðsynlegt. Reglur ráðast meðal annars af klösum sem finnast í frumskrám | Valfrjálst, en nauðsynlegt fyrir Sass. Þú velur hvaða hlutar fylgja | Skjalfest |
| Hentar fyrir | Vefi með sterka eigin hönnun, eins og hér | Stjórnborð, form og prufuútgáfur sem þurfa margar einingar fljótt | Mat |


### Tvö atriði sem sjást illa í skráarstærðum

| Verkefni | Tailwind | Bootstrap |
|---|---|---|
| Skipta um litaþema | Finndu heiti litar í @theme og skoðaðu hvaða klasar nota hann. | Finndu litalista í Sass og athugaðu hvaða CSS-breytur stýra hverri einingu. |
| Láta hlut hreyfast | Finndu upphaf, lok og tíma í klösunum á myndinni í kafla 5. | Skoðaðu hvaða hreyfing fylgir tilbúinni einingu og hvaða breytingar höfundur skrifar í CSS. |

Litaþema er safn lita sem eiga að virka saman. Ef bakgrunnur breytist úr ljósum í dökkan þarf að prófa textann, tenglana og útlínuna sem sýnir fókus. Eitt nýtt litagildi tryggir ekki að allt þemað verði læsilegt.

<!-- id: comparison-conclusion -->

## Hvað þýðir þetta?

Báðir rammarnir gátu búið til sömu síðuna. Munurinn á skjámyndunum er mest 0,2% af pixlunum. Hann er mestur við 1024 {{pixel|pixla}}, þar sem námundun gerir Bootstrap-síðuna einum pixli styttri. Valið snýst því um hvernig þú vilt vinna, ekki um hvað er hægt.

Hér skrifaði höfundur færri línur af eigin stílreglum fyrir Tailwind, því hönnunin er ólík sjálfgefnu útliti Bootstrap. Á vef sem gæti notað útlit Bootstrap óbreytt gæti niðurstaðan orðið þveröfug.

### Hvaða leið myndir þú velja?

**Sérhönnuð sýning.** Ég myndi byrja með Tailwind ef hver brún, litur og leturstærð þarf að fylgja hönnunarhandbókinni nákvæmlega. Í þessu verkefni þurfti 81 línu af eigin stílreglum á móti 424. Á móti þarf að lesa fleiri klasaheiti í HTML.

**Fyrsta útgáfa af bókunarkerfi.** Ég myndi prófa Bootstrap ef teymið þarf mörg stöðluð eyðublöð og fellivalmyndir og má nota útlit þeirra óbreytt. Ef þarf að sérsníða hverja stöðu myndi ég endurmeta valið eftir eina prufusíðu. Þetta er mat á öðru verkefni.


<!-- id: recap-7 -->

## Samantekt og spurningar

Tölurnar lýsa tiltekinni útfærslu við tilteknar aðstæður. Að lokum skoðum við vandamál sem ein tafla sýnir ekki.

### 1. Hvað merkir 4,6 KB í CSS-röðinni?

**Svar** · Þetta er þjöppuð stærð CSS í Tailwind-útgáfunni.

### 2. Hvort mældist með lægra LCP í símaprófinu?

**Svar** · Tailwind með 2,5 sek. á móti 2,6 sek. Ein slík mæling spáir ekki fyrir um alla gesti.

### 3. Sannar 100 í aðgengi að allir geti notað síðuna?

**Svar** · Nei. Sjálfvirk próf ná aðeins til hluta þess sem þarf að kanna.

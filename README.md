# The Young Emir: Tailwind CSS og Bootstrap

Sami sýningarvefurinn gerður tvisvar, einu sinni með Tailwind CSS og einu sinni með Bootstrap, ásamt gagnvirkum námsvef sem útskýrir muninn.

Vefurinn kynnir sýningu á einu málverki, *The Young Emir Studying* eftir Osman Hamdi Bey frá 1878. Málverkin og listamaðurinn eru raunveruleg, en sýningin, dagskráin og Hall of Letters eru skáldskapur fyrir skólaverkefni.

Uppbyggingin og prófin koma úr eldra verkefni, Sila. Það verkefni er óbreytt og í eigin möppu.

## Síðurnar

**Vefurinn á netinu:** https://nizlouzir-alt.github.io/young-emir-exhibition/

| Síða | Mappa | Slóð á þinni tölvu |
|---|---|---|
| Forsíða verkefnisins | [`index.html`](index.html) | http://localhost:8000/ |
| Sýningin með Tailwind CSS | [`emir-tailwind/`](emir-tailwind/) | http://localhost:8000/emir-tailwind/ |
| Sýningin með Bootstrap | [`emir-bootstrap/`](emir-bootstrap/) | http://localhost:8000/emir-bootstrap/ |
| Námsvefur | [`learning-guide/`](learning-guide/) | http://localhost:8000/learning-guide/ |

Slóðirnar virka þegar vefþjónninn er í gangi (sjá [Keyra verkefnið](#keyra-verkefnið)).

## Markmið

**Verkefnið** á að sýna sömu hönnun í tveimur frameworks, þannig að framework-ið sé það eina sem er ólíkt.

**Námsmarkmið:**

- Skilja hvað CSS framework gerir og hvenær það hjálpar.
- Geta smíðað sömu síðuna með utility-klösum (Tailwind) og með tilbúnum einingum (Bootstrap).
- Gera síðu sem virkar jafnt í síma og á breiðum skjá.
- Hafa síðurnar aðgengilegar, líka með lyklaborði.
- Bera framework-in saman með mælingum og greina þær frá skoðunum.

## Tækni og útgáfur

| Tækni | Útgáfa | Til hvers |
|---|---|---|
| Tailwind CSS og `@tailwindcss/cli` | 4.3.5 | CSS fyrir `emir-tailwind` |
| Bootstrap | 5.3.9 | CSS og JavaScript fyrir `emir-bootstrap` |
| Sass | 1.78.0 | Breytir SCSS-skrám Bootstrap í CSS |
| Node.js | 26 (LTS) | Keyrir tólin á tölvunni þinni |
| HTML, CSS og JavaScript | | Forsíðan og námsvefurinn nota ekkert framework |

Sass er viljandi ekki nýjasta útgáfan: Bootstrap 5.3.9 notar föll sem Sass 2 fjarlægði.

## Möppurnar

```text
young-emir-exhibition/
├── index.html              Forsíða verkefnisins
├── css/overview.css        Útlit forsíðunnar
├── assets/                 Myndir, tákn og letur sem síðurnar deila
├── emir-tailwind/          Tailwind-útgáfan
│   ├── index.html          Lendingarsíðan
│   ├── listamadurinn.html    Undirsíðan Listamaðurinn
│   ├── src/input.css       CSS sem þú breytir
│   ├── css/styles.css      Búið til af Tailwind, ekki breyta
│   └── js/main.js          Valmynd, nærmynd og miðaform
├── emir-bootstrap/         Bootstrap-útgáfan
│   ├── index.html          Lendingarsíðan
│   ├── listamadurinn.html    Undirsíðan Listamaðurinn
│   ├── scss/               Sass sem þú breytir
│   ├── css/styles.css      Búið til af Sass, ekki breyta
│   └── js/                 main.js, og Bootstrap-skrá sem er afrituð hingað
├── learning-guide/         Námsvefurinn
│   ├── src/                Textarnir sem þú breytir
│   ├── css/, js/, assets/  Útlit, virkni og myndir
│   └── *.html              Búið til úr src/, ekki breyta
├── tools/                  Próf og skriftan sem býr til námsvefinn
└── .github/workflows/      Birting á GitHub Pages
```

Útgáfurnar tvær deila aðeins `assets/`. Þú getur eytt annarri og hin virkar áfram.

## Uppsetning á macOS

Opnaðu `young-emir-exhibition` í VS Code og veldu **Terminal > New Terminal**. Keyrðu allar skipanir í þeirri möppu.

**1. Settu upp Node.js**, ef það er ekki komið. Það þarf [Homebrew](https://brew.sh).

```bash
brew install node   # Node.js keyrir tólin og npm fylgir með
node -v             # sýnir útgáfuna, svo þú sjáir að þetta tókst
```

**2. Sæktu pakkana.** `npm ci` les `package-lock.json` og sækir nákvæmlega sömu útgáfur og voru notaðar hér. `--prefix` segir í hvaða möppu á að vinna.

```bash
npm ci --prefix emir-tailwind
npm ci --prefix emir-bootstrap
```

**3. Búðu til CSS-skrárnar.** Þær eru ekki geymdar í Git, svo síðurnar eru óstílaðar þar til þú gerir þetta.

```bash
npm run build --prefix emir-tailwind    # leitar að klösum í HTML og JS og skrifar css/styles.css
npm run build --prefix emir-bootstrap   # breytir Sass í CSS og afritar JavaScript-skrá Bootstrap
```

## Keyra verkefnið

```bash
python3 -m http.server 8000   # ræsir vefþjón á tölvunni þinni
```

Opnaðu http://localhost:8000. Ýttu á **Ctrl + C** í terminal til að stoppa hann. Ef skilaboðin segja `Address already in use` er vefþjónn þegar í gangi og þú getur opnað slóðina beint.

**Þegar þú ert að breyta útliti** skaltu opna annan terminal og láta tólið fylgjast með. Þá uppfærist CSS-ið í hvert sinn sem þú vistar og þú endurhleður bara síðuna.

```bash
npm run dev --prefix emir-tailwind    # eða emir-bootstrap
```

Keyrðu `npm run build` aftur þegar breytingunum er lokið, því `dev` þjappar ekki CSS-ið.

## Breyta námsvefnum

Íslensku textarnir eru í `learning-guide/src/text/`, ein skrá fyrir hvern kafla. Ensku textarnir eru í `.js`-skránum í `learning-guide/src/`. Þínar eigin hugleiðingar fara í [`reflections.js`](learning-guide/src/reflections.js).

```bash
npm ci --prefix tools          # aðeins í fyrsta sinn
npm run guide --prefix tools   # býr til HTML-síður námsvefsins
```

Kóðadæmin eru sótt beint úr útgáfunum tveimur. Keyrðu `npm run guide` líka eftir að þú breytir þeim, annars sýnir námsvefurinn gamlan kóða.

## Prófanir

Prófin þurfa Google Chrome, pakkana í `tools` og að báðar útgáfur hafi verið byggðar.

| Skipun | Hvað hún gerir |
|---|---|
| `npm test --prefix tools` | Keyrir öll prófin nema Lighthouse |
| `npm run check --prefix tools` | Skjábreiddir, aðgengi, lyklaborð, form, tenglar og HTML í báðum útgáfum |
| `npm run compare --prefix tools` | Ber skjámyndir útgáfanna saman, pixel fyrir pixel. Keyrðu `check` á undan |
| `npm run site --prefix tools` | Byggir hvora útgáfu án hinnar og prófar vefinn eins og hann birtist á GitHub Pages |
| `npm run lighthouse --prefix tools` | Mælir með Lighthouse. Lokaðu þungum forritum á meðan |

## GitHub

Kóðinn er opinber: https://github.com/nizlouzir-alt/young-emir-exhibition. Vefurinn er á https://nizlouzir-alt.github.io/young-emir-exhibition/

**Senda breytingar:**

```bash
git add .                       # velur breyttu skrárnar, nema þær sem .gitignore útilokar
git commit -m "Hvað breyttist"  # vistar útgáfu á tölvunni þinni
git push                        # sendir hana til GitHub
```

Við hvert push á `main` byggir GitHub CSS-skrárnar og uppfærir vefinn sjálfkrafa, samkvæmt [`deploy.yml`](.github/workflows/deploy.yml). Þú sérð stöðuna undir **Actions**.

## Samanburður

Mælt á lendingarsíðunni 28. desember 2026. Stærðir eru þjappaðar (gzip).

| | Tailwind | Bootstrap |
|---|---|---|
| HTML | 5,0 KB | 4,8 KB |
| CSS | 4,6 KB | 25,3 KB |
| JavaScript | 2,2 KB | 25,5 KB |
| Línur af eigin CSS og Sass | 81 | 424 |
| Klasanöfn í HTML | 622 | 412 |
| Nauðsynlegir npm-pakkar | 24 | 19 |
| Lighthouse, afköst í síma | 98 | 97 |
| Lighthouse, afköst í borðtölvu | 98 | 98 |
| Lighthouse, aðgengi | 100 | 100 |

- **Útlit:** Mest 0,2% af pixlum eru ólíkir á sjö skjábreiddum (320 til 1920 pixlar). Munurinn er mestur við 1024 pixla, þar sem námundun gerir Bootstrap-síðuna einum pixli styttri.
- **Stærð:** Bootstrap er stærra hér, meðal annars af því að öll JavaScript-skráin fylgir þótt aðeins einn hluti sé notaður. Tölurnar eiga við þetta verkefni, ekki framework-in almennt.
- **Hraði:** Munurinn í Lighthouse er of lítill til að skipta máli. Myndir og letur vega meira en bæði framework-in.
- **Mat:** Tailwind hentaði þessari hönnun betur, því hún er ólík sjálfgefnu útliti Bootstrap. Á vef sem notar það útlit óbreytt gæti niðurstaðan orðið þveröfug.

Nánar í [7. kafla námsvefsins](learning-guide/chapter-7.html).

## Þekktar takmarkanir

- Aðeins prófað í Google Chrome. Safari, Firefox og raunverulegir símar eru óprófaðir.
- Ekki prófað með skjálesara. Sjálfvirk próf finna ekki öll aðgengisvandamál.
- Spurningarnar á síðunni Listamaðurinn þurfa JavaScript í Bootstrap-útgáfunni. Í Tailwind-útgáfunni nota þær `<details>` og virka án þess.
- Nærmyndin hleður 3000 pixla breiðri mynd (1,4 MB) í öllum tækjum, líka símum. Hún er þó ekki sótt fyrr en skrunað er í átt að henni.
- Formið býr aðeins til sýnishorn af miða í vafranum. Það sendir hvorki né geymir neitt.

## Heimildir

**Málverkið og listamaðurinn**

- [Louvre Abu Dhabi: Young Emir Studying](https://collection.louvreabudhabi.ae/en/object/young-emir-studying)
- [National Museums Liverpool: Young Emir Studying](https://www.liverpoolmuseums.org.uk/artifact/young-emir-studying)
- [Wikipedia: Osman Hamdi Bey](https://en.wikipedia.org/wiki/Osman_Hamdi_Bey)

**Tækni**

- [Tailwind CSS](https://tailwindcss.com/docs)
- [Bootstrap 5.3](https://getbootstrap.com/docs/5.3/)
- [Sass](https://sass-lang.com/documentation/)
- [npm](https://docs.npmjs.com/)
- [GitHub Pages](https://docs.github.com/en/pages)
- [MDN Web Docs](https://developer.mozilla.org/)
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [Lighthouse](https://developer.chrome.com/docs/lighthouse/)

Letrið er Playfair Display og Oswald, bæði með SIL Open Font License (leyfin eru í `assets/fonts/`). Myndirnar af málverkunum eru í almenningseigu og koma frá [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Osman_Hamdi_Bey).

<!-- skrá: chapter-2.html -->

# 2. Frá verkefnamöppu að vefsíðu

## Um hvað fjallar kaflinn?

Þú hefur breytt lit í skrá en sérð enn gamla litinn í vafranum. Hugsanlega lest þú eina skrá en vafrinn aðra. Við fylgjum breytingunni frá vinnuskjalinu að skránni sem gesturinn fær. Þú getur lesið öll dæmin án þess að keyra skipanir.

### Hvaða grunnþekkingu þarftu að hafa?

Þú þekkir skrá, möppu og slóð úr kafla 0 og hlutverk CSS úr kafla 1.

### Hvað munt þú læra í þessum kafla?

- Þú lærir að finna rétta möppu.
- Þú lærir að greina á milli uppsetningar og vinnslu.
- Þú lærir að finna skrána sem þarf að breyta.

### Hugtök sem þú munt kynnast

| Hugtak | Merking |
|---|---|
| Þróunarumhverfi | verkfærin og skrárnar sem þú notar til að smíða vef |
| Pakki | safn skráa sem hægt er að setja upp saman |
| Frumskrá | skráin sem þú breytir |
| Build | vinnsla sem býr til skrár fyrir vafrann |

## Hvað gerist í hvaða röð?

Höfundur opnar verkefnamöppuna, sækir pakkana sem verkefnið þarf og vinnur úr frumskránum. Vefþjónn afhendir síðan tilbúnar skrár til vafrans. Gesturinn þarf aðeins vafra.

Í dæmunum kemur GitHub fyrir. Þar er geymt safn af skrám verkefnisins með breytingasögu. Slíkt safn kallast *repository*. GitHub getur líka framkvæmt fyrir fram ákveðnar skipanir, til dæmis þegar ný útgáfa er birt. Þú þarft ekki að framkvæma þær samhliða lestrinum.

<!-- id: project-structure -->

## Hvernig eru skrárnar skipulagðar?

### 1. Hvað merkir hugtakið?

Möppuskipulag er hvernig skrám verkefnis er skipt niður í möppur.

### 2. Dæmi úr daglegu lífi

Tvær deildir sækja myndir í sama skjalasafn.

### 3. Hver er tilgangurinn?

Það sýnir hvar hlutir eiga heima. Hér heldur það líka útgáfunum aðskildum, svo hægt sé að eyða annarri án þess að hin bili.

### 4. Hvernig virkar þetta í framkvæmd?

```
young-emir-exhibition/
├── index.html            Forsíða verkefnisins
├── assets/               Myndir, tákn og letur
├── emir-tailwind/        Tailwind-útgáfan
├── emir-bootstrap/       Bootstrap-útgáfan
├── learning-guide/       Þessi námsvefur
└── tools/                Próf
```

Leitaðu fyrst að `src`. Finndu upphafsmöppuna áður en þú lest slóðina.

### 5. Dæmi um kóða

Kóði (emir-tailwind/index.html):

```
<img class="-ml-[15%] w-[135%] max-w-none -rotate-5 shadow-floating transition-transform duration-500 hover:rotate-0 motion-reduce:transition-none lg:ml-0 lg:w-[165%]" src="../assets/images/young-emir-studying-1600.jpg" srcset="../assets/images/young-emir-studying-1000.jpg 1000w,../assets/images/young-emir-studying-1600.jpg 1600w" sizes="(min-width: 1024px) 75vw, 130vw" alt="Ungur maður í ljósgrænni skikkju og með ljósan túrban liggur á teppi og les í stórri bók fyrir framan vegg með bláum flísum." width="1600" height="797" fetchpriority="high">
```

Kóði (emir-bootstrap/index.html):

```
<img class="poster-image shadow" src="../assets/images/young-emir-studying-1600.jpg" srcset="../assets/images/young-emir-studying-1000.jpg 1000w,../assets/images/young-emir-studying-1600.jpg 1600w" sizes="(min-width: 1024px) 75vw, 130vw" alt="Ungur maður í ljósgrænni skikkju og með ljósan túrban liggur á teppi og les í stórri bók fyrir framan vegg með bláum flísum." width="1600" height="797" fetchpriority="high">
```

### 6. Skýringar á einstökum hlutum kóðans

| Hluti | Merking | Áhrif í dæminu |
|---|---|---|
| src | slóð myndar | segir hvar á að leita |
| ../ | eitt þrep upp | fer út úr möppu útgáfunnar |

Báðar síður nota sömu mynd af málverkinu úr `../assets/images/`. Svona slóð virkar líka á GitHub Pages, þar sem vefurinn er inni í möppu með nafni verkefnisins.

### 7. Hvaða áhrif hefur breytingin?

Ef þú sleppir ../ leitar vafrinn í undirmöppu sem er ekki til á þeim stað.

<<live: path>>

### 8. Algeng mistök og hvernig má forðast þau

Að byrja slóð á `/`. Þá hefst leitin við rót lénsins og getur farið fram hjá undirmöppu verkefnisins.

Notaðu afstæðar slóðir og skráarnöfn með litlum stöfum og án bila.

### 9. Helstu atriði

Finndu upphafsmöppuna áður en þú lest slóðina.

### 10. Ítarefni

- MDN: Dealing with files (https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Dealing_with_files)

<!-- id: nodejs -->

## Node.js og JavaScript utan vafrans

### 1. Hvað merkir hugtakið?

Node.js er forrit sem keyrir JavaScript utan vafrans.

### 2. Dæmi úr daglegu lífi

Hljóðskrá þarf spilara. JavaScript þarf líka umhverfi sem skilur fyrirmælin.

### 3. Hver er tilgangurinn?

Í þessu verkefni notar höfundur Node.js við vinnslu á eigin tölvu. Gestir geta skoðað vefinn í vafra án þess að setja upp sömu verkfæri.

### 4. Hvernig virkar þetta í framkvæmd?

1. Þú skrifar skipun
2. Node.js keyrir tólið
3. Tólið skrifar skrá

Leitaðu fyrst að `node`. Node.js gerir tölvunni kleift að keyra verkfæri áður en síðan opnast.

### 5. Dæmi um kóða

Kóði (Terminal):

```
node --version
```

Kóði (.github/workflows/deploy.yml):

```
- uses: actions/setup-node@v7
  with:
    node-version: 26
```

### 6. Skýringar á einstökum hlutum kóðans

| Hluti | Merking | Áhrif í dæminu |
|---|---|---|
| node | forritið | keyrir JavaScript |
| --version | beiðni um útgáfunúmer | sýnir hvaða útgáfa er uppsett |

{{command|Skipunin}} sýnir hvaða útgáfa er uppsett. Seinna dæmið segir GitHub að setja upp Node.js 26 áður en það byggir vefinn.

### 7. Hvaða áhrif hefur breytingin?

Skipunin sýnir útgáfu á þinni tölvu. Breyting á stillingu GitHub breytir henni ekki.

### 8. Algeng mistök og hvernig má forðast þau

Að halda að vefurinn sjálfur keyri á Node.js. Tilbúni vefurinn er bara HTML-, CSS- og JavaScript-skrár.

Notaðu LTS-útgáfu. LTS þýðir að hún fær lagfæringar í langan tíma.

### 9. Helstu atriði

Node.js gerir tölvunni kleift að keyra verkfæri áður en síðan opnast.

### 10. Ítarefni

- Node.js: Introduction (https://nodejs.org/en/learn/getting-started/introduction-to-nodejs)

<!-- id: npm -->

## Hvað gerir npm?

### 1. Hvað merkir hugtakið?

npm er pakkastjóri sem fylgir Node.js. Hann sækir kóða sem aðrir hafa gefið út.

### 2. Dæmi úr daglegu lífi

Innkaupalisti tilgreinir vörurnar og sá sem verslar sækir þær.

### 3. Hver er tilgangurinn?

Ein skipun sækir rétta útgáfu af öllu sem verkefnið þarf.

### 4. Hvernig virkar þetta í framkvæmd?

1. `package.json`: listinn yfir það sem þarf
2. npm sækir það
3. `node_modules`: pakkarnir

Leitaðu fyrst að `cd`. npm sækir pakkana sem rétta verkefnamappan tilgreinir.

### 5. Dæmi um kóða

Kóði (Terminal):

```
cd emir-tailwind
npm ci
```

Kóði (.gitignore):

```
# Installed packages: recreated with "npm ci"
node_modules/
```

### 6. Skýringar á einstökum hlutum kóðans

| Hluti | Merking | Áhrif í dæminu |
|---|---|---|
| cd | skipta um möppu | velur verkefnið |
| npm ci | uppsetning eftir læstum lista | setur upp tilteknar útgáfur |

`cd` fer inn í möppuna. `npm ci` setur upp nákvæmlega þær útgáfur sem eru í `package-lock.json`. Línan í `.gitignore` heldur `node_modules` utan við skráasafnið.

### 7. Hvaða áhrif hefur breytingin?

Veljirðu hina möppuna færðu pakkana hennar. Uppsetningin endurskapar node_modules og fjarlægir eldri uppsetningu þar.

### 8. Algeng mistök og hvernig má forðast þau

Að keyra npm í rangri möppu. Það þarf möppu sem inniheldur `package.json`.

Settu `package-lock.json` í Git, en aldrei `node_modules`.

### 9. Helstu atriði

npm sækir pakkana sem rétta verkefnamappan tilgreinir.

### 10. Ítarefni

- npm: About npm (https://docs.npmjs.com/about-npm)
- npm ci (https://docs.npmjs.com/cli/commands/npm-ci)

<!-- id: package-json -->

## Hvaða upplýsingar geymir package.json?

### 1. Hvað merkir hugtakið?

`package.json` er skrá sem lýsir verkefninu: nafni þess, pökkum og skipunum.

### 2. Dæmi úr daglegu lífi

Á matseðli finnurðu heiti réttar en í uppskriftinni eru skrefin.

### 3. Hver er tilgangurinn?

Allir sem fá verkefnið sjá hvað það þarf og hvernig á að keyra það.

### 4. Hvernig virkar þetta í framkvæmd?

1. Þú skrifar `npm run build`
2. npm flettir upp `build` í `package.json`
3. Langa skipunin á bak við nafnið keyrir

Leitaðu fyrst að `scripts`. Lestu skilgreiningu á build til að vita hvað gerist.

### 5. Dæmi um kóða

Kóði (emir-tailwind/package.json):

```
"scripts": {
  "build": "tailwindcss -i./src/input.css -o./css/styles.css --minify",
  "dev": "tailwindcss -i./src/input.css -o./css/styles.css --watch"
},
```

Kóði (emir-bootstrap/package.json):

```
"scripts": {
  "build:css": "sass --load-path=node_modules --style=compressed --no-source-map scss/styles.scss css/styles.css",
  "build:js": "node -e \"require('fs').cpSync('node_modules/bootstrap/dist/js/bootstrap.bundle.min.js', 'js/bootstrap.bundle.min.js')\"",
  "build": "npm run build:css && npm run build:js",
  "dev": "sass --load-path=node_modules --watch scss/styles.scss css/styles.css"
},
```

### 6. Skýringar á einstökum hlutum kóðans

| Hluti | Merking | Áhrif í dæminu |
|---|---|---|
| scripts | listi yfir verk | tengir heiti við skipun |
| build | heiti verks | velur vinnslu viðkomandi útgáfu |

Í Tailwind er `-i` frumskráin, `-o` tilbúna skráin og `--minify` fjarlægir óþarfa bil. Í Bootstrap keyrir `build` tvær skipanir: eina fyrir CSS og eina sem afritar JavaScript frá Bootstrap.

### 7. Hvaða áhrif hefur breytingin?

Ef tveir listar geyma ólíkar skipanir undir build getur sama beiðni unnið ólík verk.

### 8. Algeng mistök og hvernig má forðast þau

Að skilja eftir kommu á eftir síðasta atriði. JSON leyfir það ekki og npm stöðvast.

Notaðu algengu nöfnin `build` og `dev`, svo aðrir geti giskað á þau.

### 9. Helstu atriði

Lestu skilgreiningu á build til að vita hvað gerist.

### 10. Ítarefni

- npm: package.json (https://docs.npmjs.com/cli/configuring-npm/package-json)

<!-- id: dependencies -->

## Hvaða pakka þarf verkefnið?

### 1. Hvað merkir hugtakið?

Sumir pakkar nýtast við keyrslu verkefnisins. Aðrir eru verkfæri sem höfundur notar til að útbúa síðuna.

### 2. Dæmi úr daglegu lífi

Bakarí notar ofn við bakstur en með kökunni fylgir aðeins það sem á að bera fram.

### 3. Hver er tilgangurinn?

Skiptingin hjálpar okkur að greina hlutverk pakkanna. Skoða þarf tilbúnu skrárnar til að sjá hvað gestir fá.

### 4. Hvernig virkar þetta í framkvæmd?

1. `dependencies`: Bootstrap berst til gestsins
2. `devDependencies`: Sass og Tailwind verða eftir á tölvunni þinni

Leitaðu fyrst að `dependencies`. Pakkalistinn einn segir ekki hversu mikið gesturinn sækir.

### 5. Dæmi um kóða

Kóði (emir-tailwind/package.json):

```
"devDependencies": {
  "@tailwindcss/cli": "4.3.5",
  "tailwindcss": "4.3.5"
}
```

Kóði (emir-bootstrap/package.json):

```
"dependencies": {
  "@popperjs/core": "2.11.8",
  "bootstrap": "5.3.9"
},
"devDependencies": {
  "sass": "1.78.0"
```

### 6. Skýringar á einstökum hlutum kóðans

| Hluti | Merking | Áhrif í dæminu |
|---|---|---|
| dependencies | pakkar fyrir virkni verkefnisins | geta lagt til kóða sem fylgir síðunni |
| devDependencies | verkfæri við þróun | nýtast til að útbúa skrár |

Það er ekkert `^` fyrir framan útgáfurnar, svo npm setur upp nákvæmlega þessar. `@popperjs/core` er þarna af því að Bootstrap krefst þess.

### 7. Hvaða áhrif hefur breytingin?

Ef þú sleppir þróunarpökkum getur vantað verkfæri til að búa til CSS þó að tilbúin síða virki áfram.

### 8. Algeng mistök og hvernig má forðast þau

Að taka alltaf nýjustu útgáfuna. Sass 2 er nýrra en Bootstrap 5.3.9 virkar ekki með því.

Athugaðu hvort pakkarnir styðja hver annan áður en þú uppfærir.

### 9. Helstu atriði

Pakkalistinn einn segir ekki hversu mikið gesturinn sækir.

### 10. Ítarefni

- npm: Specifying dependencies (https://docs.npmjs.com/specifying-dependencies-and-devdependencies-in-a-package-json-file)

<!-- id: install-commands -->

## Hvernig veljum við útgáfu við uppsetningu?

### 1. Hvað merkir hugtakið?

Uppsetningarskipanir sækja pakka í verkefnið.

### 2. Dæmi úr daglegu lífi

Útgáfunúmer greinir tvær útgáfur bókar með sama titli.

### 3. Hver er tilgangurinn?

`npm install` er til að bæta við eða breyta pökkum. `npm ci` er til að gera tilbúið verkefni keyrsluhæft.

### 4. Hvernig virkar þetta í framkvæmd?

1. `npm install`: bæta við nýjum pakka
2. `npm ci`: gera tilbúið verkefni keyrsluhæft

Leitaðu fyrst að `@4.3.5`. Greindu á milli þess að velja nýjan pakka og endurheimta læstan pakkalista.

### 5. Dæmi um kóða

Kóði (Terminal):

```
# Tailwind version
npm install --save-dev --save-exact tailwindcss@4.3.5 @tailwindcss/cli@4.3.5

# Bootstrap version
npm install --save-exact bootstrap@5.3.9 @popperjs/core@2.11.8
npm install --save-dev --save-exact sass@1.78.0
```

### 6. Skýringar á einstökum hlutum kóðans

| Hluti | Merking | Áhrif í dæminu |
|---|---|---|
| @4.3.5 | útgáfunúmer | velur tiltekna útgáfu |
| --save-exact | nákvæm skráning | geymir númerið án bils leyfilegra útgáfa |

`@4.3.5` velur útgáfu. `--save-exact` skráir nákvæmlega þá tölu í `package.json`. Línur sem byrja á `#` eru athugasemdir og gera ekkert.

### 7. Hvaða áhrif hefur breytingin?

Ef þú velur aðra útgáfu geta aðrar reglur fylgt henni. Hér þarftu aðeins að lesa dæmið.

### 8. Algeng mistök og hvernig má forðast þau

Að afrita skipun án þess að lesa hvað hún setur upp.

Afritaðu uppsetningarskipanir úr opinberum skjölum, ekki úr gömlum bloggfærslum.

### 9. Helstu atriði

Greindu á milli þess að velja nýjan pakka og endurheimta læstan pakkalista.

### 10. Ítarefni

- npm install (https://docs.npmjs.com/cli/commands/npm-install)
- npm ci (https://docs.npmjs.com/cli/commands/npm-ci)

<!-- id: build-process -->

## Hvernig verða skrárnar til?

### 1. Hvað merkir hugtakið?

Vinnslan breytir skránum sem þú skrifar í skrárnar sem vafrinn fær.

### 2. Dæmi úr daglegu lífi

Útflutningur úr ritvinnslu í PDF býr til eintak sem lesandinn fær.

### 3. Hver er tilgangurinn?

Þú skrifar á þægilegu formi. Gesturinn fær litlar og einfaldar skrár.

### 4. Hvernig virkar þetta í framkvæmd?

1. Þú skrifar `src/input.css`
2. `npm run build`
3. Vafrinn fær `css/styles.css`

Leitaðu fyrst að `npm run build`. Vinnslan tekur frumskrár og býr til skrár sem vafrinn notar.

### 5. Dæmi um kóða

Kóði (Terminal):

```
npm run build --prefix emir-tailwind
npm run build --prefix emir-bootstrap
```

Kóði (.github/workflows/deploy.yml):

```
- name: Build the Tailwind version
  working-directory: emir-tailwind
  run: npm ci && npm run build
```

### 6. Skýringar á einstökum hlutum kóðans

| Hluti | Merking | Áhrif í dæminu |
|---|---|---|
| npm run build | ræsa skilgreint verk | les fyrirmælin í verkefninu |
| --prefix | velja möppu | beinir verkinu að réttri útgáfu |

`--prefix` segir npm hvaða möppu á að nota, svo þú getur verið í aðalmöppunni. Seinna dæmið er sama skref á GitHub.

### 7. Hvaða áhrif hefur breytingin?

Skiptu um möppuheiti og lestu hvaða build-lýsing yrði valin. Hin útgáfan helst óbreytt.

<<live: build>>

### 8. Algeng mistök og hvernig má forðast þau

Að breyta frumskrá og gleyma að byggja. Þá sýnir vafrinn áfram gamla útlitið.

Notaðu `npm run dev` á meðan þú vinnur. Það byggir aftur í hvert sinn sem þú vistar.

### 9. Helstu atriði

Vinnslan tekur frumskrár og býr til skrár sem vafrinn notar.

### 10. Ítarefni

- Tailwind CLI (https://tailwindcss.com/docs/installation/tailwind-cli)
- Sass: Guide (https://sass-lang.com/guide/)

<!-- id: source-generated -->

## Hvaða skrá á ég að breyta?

### 1. Hvað merkir hugtakið?

Þú skrifar frumskrár (source files). Verkfæri býr til úttaksskrár úr þeim.

### 2. Dæmi úr daglegu lífi

Ef þú leiðréttir aðeins útprentað eintak er villan enn í frumritinu.

### 3. Hver er tilgangurinn?

Þú þarft að vita hvaða skrá á að breyta. Breyting í generated file hverfur við næsta build.

### 4. Hvernig virkar þetta í framkvæmd?

1. Breyttu þessum: `src/input.css` og `scss/`
2. Ekki breyta þessari: `css/styles.css`

Leitaðu fyrst að `.gitignore`. Gerðu varanlegar breytingar í frumskránni.

### 5. Dæmi um kóða

Kóði (.gitignore):

```
# Generated files: recreated with "npm run build"
emir-tailwind/css/styles.css
emir-bootstrap/css/styles.css
emir-bootstrap/css/styles.css.map
emir-bootstrap/js/bootstrap.bundle.min.js
```

### 6. Skýringar á einstökum hlutum kóðans

| Hluti | Merking | Áhrif í dæminu |
|---|---|---|
| .gitignore | listi fyrir útgáfustýringuna Git | tilgreinir hvaða óskráðu skrám á að sleppa |
| styles.css | úttak | verður til aftur við vinnslu |

Í þessu verkefni býr vinnslan á GitHub til úttaksskrárnar fyrir birtingu.

### 7. Hvaða áhrif hefur breytingin?

Breyting beint í úttakinu getur horfið þegar frumskráin er lesin aftur.

### 8. Algeng mistök og hvernig má forðast þau

Að breyta `css/styles.css` beint.

Skrifaðu í skrána sjálfa, eða við tengilinn á hana, að hún sé búin til af tóli. HTML-ið hér gerir það.

### 9. Helstu atriði

Gerðu varanlegar breytingar í frumskránni.

### 10. Ítarefni

- Git: gitignore (https://git-scm.com/docs/gitignore)

<!-- id: dev-server -->

## Skoðaðu vefinn á eigin tölvu

### 1. Hvað merkir hugtakið?

Staðbundinn vefþjónn sendir skrár vefsins í vafrann, af þinni eigin tölvu.

### 2. Dæmi úr daglegu lífi

Þjónustuborð hefur bæði heimilisfang og númer sem vísar að réttum afgreiðslustað.

### 3. Hver er tilgangurinn?

Síðurnar hegða sér eins og þær munu gera á netinu. Sumt, til dæmis sameiginlega táknaskráin, getur bilað ef þú opnar HTML-skrána beint.

### 4. Hvernig virkar þetta í framkvæmd?

1. Vafrinn biður um `localhost:8000`
2. Vefþjónninn á tölvunni þinni finnur skrána
3. Síðan birtist

Leitaðu fyrst að `localhost`. Vefþjónninn afhendir skrárnar sem þegar hafa verið búnar til.

### 5. Dæmi um kóða

Kóði (Terminal):

```
python3 -m http.server 8000
```

### 6. Skýringar á einstökum hlutum kóðans

| Hluti | Merking | Áhrif í dæminu |
|---|---|---|
| localhost | þessi tölva | vafrinn leitar á eigin tölvu |
| 8000 | gátt eða þjónustunúmer | beinir beiðni að dæmisþjóninum |

Skipunin ræsir einfaldan vefþjón á porti 8000. Opnaðu `http://localhost:8000` í vafranum. Ýttu á Ctrl og C í {{terminal|terminal}} til að stöðva hann.

### 7. Hvaða áhrif hefur breytingin?

Ef þjónninn hlustar á annarri gátt þarf sama númer í slóðinni. Dæmið er til lestrar. Til staðbundinna prófana má afmarka þjóninn við eigin tölvu með --bind 127.0.0.1.

### 8. Algeng mistök og hvernig má forðast þau

Að loka terminal og skilja svo ekki af hverju síðan hleðst ekki lengur.

Hafðu tvo terminal opna: einn fyrir vefþjóninn og einn fyrir `npm run dev`.

### 9. Helstu atriði

Vefþjónninn afhendir skrárnar sem þegar hafa verið búnar til.

### 10. Ítarefni

- MDN: Set up a local testing server (https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Tools_and_setup/set_up_a_local_testing_server)



<!-- id: recap-2 -->

## Samantekt og spurningar

Mappan segir hvaða verkefni þú vinnur í og skipunin hvaða verk á að vinna. Næst fylgjum við Tailwind í gegnum þessa vinnslu.

### 1. Hvaðan kemur myndin sem vefirnir deila?

**Svar** · Úr assets/images. Frá hvorri verkefnamöppu förum við fyrst upp um eitt þrep.

### 2. Hvenær nýtist npm ci?

**Svar** · Þegar læst útgáfuskrá fylgir verkefninu og við viljum setja upp þær útgáfur sem þar eru skráðar.

### 3. Af hverju hvarf breyting eftir næstu vinnslu?

**Svar** · Ef hún var gerð í úttaksskrá skrifaði vinnslan yfir hana. Breyttu frumskránni.

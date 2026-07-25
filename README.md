# TopPhoneDeals — homepage v13

Herpositionering van de homepage: van **"beste deals"** naar **"welke moet je kopen"**.

## Advies vooraf: niet opnieuw bouwen

De vraag was of de homepage opnieuw gebouwd moest worden. Nee.

De v12.9-homepage is technisch goed. De CSS is doordacht en, belangrijker, *doorleefd* —
in de versiegeschiedenis staan opgeloste bugs die je niet nog een keer wilt oplossen:
het specificiteits-pantser tegen de Kadence-customizer, de mobiele hero die op zijn
eindstand bleef hangen, het WordPress-escaping-probleem met `&&` in Custom HTML-blokken.
Dat is allemaal gratis kennis die je weggooit bij een herbouw.

Het probleem van de homepage was nooit het ontwerp. Het was dat de pagina ~150 woorden
eigen tekst had en verder alleen labels en knoppen — precies het profiel dat Google's
Helpful Content-systeem bij affiliate-sites afstraft. Dat los je op door content toe te
voegen, niet door de gevel te slopen.

**v13 is daarom v12.9 plus wat ontbrak.** De hele CSS-architectuur, alle sectie-ID's,
alle shortcodes en alle compare-tool-hooks zijn ongewijzigd.

---

## Bestanden

| Bestand | Waar het hoort |
|---|---|
| `wordpress/homepage-production.html` | **Custom HTML-blok op de homepage** — dit plakken |
| `wordpress/homepage.html` | Zelfde pagina mét alle uitleg — naslag, niet plakken |
| `assets/js/homepage-extra.js` | WPCode → JavaScript-snippet → Site Wide Footer |
| `wordpress/schema-homepage-rankmath.html` | WPCode → HTML-snippet → Site Wide Header, **alleen homepage** |
| `wordpress/schema-homepage.html` | Niet gebruiken — variant zonder SEO-plugin |

Je bestaande `homepage.js` blijft zoals hij is. `homepage-extra.js` is een aanvulling,
geen vervanging — ze raken elkaars elementen niet.

### Installatievolgorde

1. Plak `homepage-production.html` in het Custom HTML-blok (vervangt de oude inhoud).
2. Nieuwe WPCode JS-snippet met `homepage-extra.js`, Site Wide Footer, activeren.
3. Nieuwe WPCode HTML-snippet met `schema-homepage-rankmath.html`, Site Wide Header.
   **Zet een conditie op "Is Front Page"** — sitewide plaatsen is fout, zie hieronder.
4. Controleer via <https://search.google.com/test/rich-results>.

Het domein `https://topphonedeals.com` staat ingevuld en is bevestigd als non-www.
Er valt niets meer te vervangen.

### Waarom twee homepage-bestanden

`homepage.html` is de bron met alle toelichting erin. Prettig om te lezen, maar HTML-
en CSS-commentaar wordt gewoon meegestuurd naar de browser: 12,5 KB per paginaweergave,
11% van het blok. Na gzip blijft daar weinig van over, dus dat is niet het punt.

Het punt is dat er onderhoudsnotities in staan die niet in een openbare paginabron
horen — regels over welke cijfers op de oude pagina niet te staven waren, en over de
merknaam. Iedereen kan die met "paginabron weergeven" lezen.

`homepage-production.html` is hetzelfde bestand zonder commentaar. Geverifieerd
identiek op hrefs, id's, shortcodes, sectiestructuur en het aantal `<style>`-tags.
Bewerk je iets, doe het dan in `homepage.html` en genereer de productieversie opnieuw.

---

## Wat er inhoudelijk is veranderd

### Nieuw

**Keuzehulp (`#s-choose`)** — vijf vragen, één aanbeveling, met de reden erbij en een
runner-up. Dit is het enige blok op de pagina dat iets doet wat GSMArena niet doet, en
het is de "expert"-positionering letterlijk gemaakt in plaats van geclaimd. De
scoringslogica staat bovenin `homepage-extra.js` en is expres simpel gehouden zodat je
er zelf een model aan toe kunt voegen.

Zonder JavaScript blijven alle vijf vragen gewoon leesbaar staan met een link naar de
volledige vergelijking — geen dood blok.

**Redactioneel blok (`#s-editorial`)** — ~550 woorden die de vraag uit je H1 daadwerkelijk
beantwoorden. Dit is de belangrijkste toevoeging voor SEO.

**FAQ (`#s-faq`)** — zes vragen met echte koopintentie, die de `FAQPage`-schema voeden.

**Structured data** — `Organization`, `WebSite`, `WebPage`, `FAQPage` en een `ItemList`
met alle 21 modellen. Je had nul structured data; dit is de goedkoopste zichtbaarheids-
winst die er is.

**Affiliate-disclosure** — stond als 11px grijs onderaan, dus *na* elke affiliate-link.
Nu een zichtbare balk direct boven de eerste Live Deals-module. eBay Partner Network en
de FTC willen 'm vóór de link, niet erna.

### Herschreven

| Was | Is |
|---|---|
| H1 "Best deals, worldwide" | "Which one should you buy?" |
| "Today's top eBay listings" | "What they actually cost today" |
| "Why TopPhoneDeals" | "Why buy through us" |
| "What we do" | "Independent. No stock. No hidden fees." |
| "Apple iPhone" / "Samsung Galaxy" (kaartkoppen) | "Buy an iPhone if…" / "Buy a Galaxy if…" |
| "View all storage options" | "Buy the iPhone 17 Pro Max" |

**"Deals" is bewust niet overal geschrapt.** Het staat nog als eyebrow boven de
Live Deals-sectie, omdat het daar accuraat is én omdat `iphone deals` een zoekterm met
koopintentie is die verkeer oplevert. De herpositionering zit in de koppen en de content,
niet in een find-replace.

### Overige aanpassingen

- **Stats-balk**: "10K+ Live Deals" en "50+ Buying Guides" waren niet te staven en stonden
  precies op de plek waar je vertrouwen moet winnen. Vervangen door "21 Models" — dat is
  letterlijk het aantal modellen in de line-up eronder, dus iedereen kan het natellen.
  Pas de andere twee aan zodra je ze kunt hardmaken.
- **Fonts**: van 12 naar 7 gewichten. De weggehaalde gewichten werden nergens gebruikt,
  dus geen visueel verschil. Bricolage is een variable font, dus de winst is bescheiden —
  reken op een merkbare maar niet dramatische LCP-verbetering.
- **Specificiteits-pantser** (blok 18) uitgebreid met alle nieuwe secties. Zonder dat
  worden ze op de live site platgeslagen naar 16px, precies zoals dat eerder met de
  hero-pill en de subline gebeurde.
- **Animatie-vangnet** uitgebreid met `.s-faq` en `.s-choose`. De keuzehulp mag nooit
  half-transparant hangen: tijdens gebruik scrollt de pagina niet, dus een scroll-driven
  animatie zou hem laten steken.

---

## Wat NIET is aangeraakt

- **Alle hrefs staan exact zoals in v12.9.** Ik heb eerder gesuggereerd dat
  `/iphone-17-series/iphone-17-pro-max/` en de diep geneste variant dezelfde pagina waren;
  dat klopte niet — het zijn aparte pagina's en ze werken allebei. Er is niets aan gewijzigd.
- Alle sectie-ID's (`s0`–`s8`, `s-videos`) — je ankers, menu-links en eventuele
  analytics-events blijven werken.
- Beide shortcodes: `[iphone_deals]` en `[captain-feed-for-youtube]`.
- Alle compare-tool-ID's (`#device1_brand` t/m `#default-deals`) — je bestaande
  `homepage.js` werkt zonder aanpassing verder.

---

## Aandachtspunten

**De FAQ-tekst op twee plekken.** De antwoorden in `schema-homepage-rankmath.html` moeten
woordelijk overeenkomen met wat er in `homepage.html` staat. Verander je er één,
verander dan de andere ook. Schema die niet matcht met de zichtbare pagina is een
overtreding van Google's richtlijnen, geen slordigheidje.

**Schema niet sitewide plaatsen.** De `FAQPage` hoort bij de FAQ op de homepage.
Zonder pagina-conditie vertel je Google dat op elke pagina vragen staan die er niet
staan — dat is een reden voor een handmatige maatregel.

**Modellen bijwerken.** Voeg je een model toe, dan moet dat op drie plekken:
de `MODELS`-array in `homepage-extra.js`, de line-up in `homepage.html`, en de
`ItemList` in `schema-homepage-rankmath.html`.

---

## Nog te doen

Buiten de scope van deze homepage, maar dit is wat er nu bovenaan zou staan:

1. **Cannibalisatie tussen je twee iPhone 17 Pro Max-pagina's.** Twee aparte pagina's over
   hetzelfde toestel concurreren in Google met elkaar om dezelfde zoekterm. Dat is
   oplosbaar met een canonical van de één naar de ander, maar daarvoor moet duidelijk zijn
   wat er inhoudelijk op elk van de twee staat.
2. **URL-diepte.** Vier niveaus en 90+ tekens per URL verdunt interne linkwaarde en maakt
   de URL onmisbaar deelbaar. Een plattere structuur is meetbaar beter, maar het is een
   redirect-klus — pas doen als de rest staat.
3. **`Product`-schema op de modelpagina's.** Op de homepage heeft dat geen zin; op een
   modelpagina met een prijsrange wel.
4. **De keuzehulp doortrekken naar de modelpagina's** als "is dit de juiste voor mij?"-blok.

---

## Rank Math-gebruikers: welk schema-bestand?

Er staan twee varianten in `wordpress/`:

| Bestand | Wanneer |
|---|---|
| `schema-homepage-rankmath.html` | **Je gebruikt Rank Math of Yoast** — alleen `FAQPage` + `ItemList` |
| `schema-homepage.html` | Geen SEO-plugin — inclusief `Organization`, `WebSite`, `WebPage` |

Rank Math genereert `Organization`, `WebSite`, `WebPage` en `BreadcrumbList` al zelf.
Die er nog eens overheen zetten levert twee concurrerende definities van dezelfde site
op in één `<head>`, en dan moet Google gokken welke hij gelooft. Gebruik dus de
rankmath-variant en laat de andere ongebruikt staan.

### Ook in Rank Math zelf aanpassen

De schema-snippet regelt de FAQ, maar niet je meta-titel. Die staat in Rank Math en is
wat mensen daadwerkelijk in Google zien staan:

**Rank Math → Titles & Meta → Homepage** (of via de Rank Math-metabox onderaan de
homepage zelf).

Als daar nog iets staat in de trant van "TopPhoneDeals – Best iPhone & Samsung Deals",
dan is dat het eerste wat een zoeker van je ziet — en dan is de hele herpositionering
op de pagina zelf voor niets.

**Titel** (56 tekens):

```
iPhone vs Samsung Galaxy 2026: Which One Should You Buy?
```

**Description** (153 tekens):

```
Not sure which phone to buy? Answer 5 questions for a clear recommendation, then see live eBay prices in your currency. Every iPhone and Galaxy compared.
```

De titel opent met `iPhone vs Samsung Galaxy` — de woordvolgorde die mensen daadwerkelijk
intypen, en Google weegt de eerste woorden iets zwaarder. Daarna de koopvraag, die
één op één matcht met de nieuwe H1 en met wat de keuzehulp doet. Je belooft in de
zoekresultaten dus precies wat de pagina levert.

De description opent met de gemoedstoestand van de zoeker in plaats van met jezelf,
noemt daarna het unieke (de vijf vragen) en pas dan de prijzen. "Deals" komt er niet
in voor; "eBay" wel, want dat is een vertrouwenswoord.

Alternatieven als je twijfelt:

| Titel | Tekens |
|---|---|
| `Which Should You Buy: iPhone or Samsung Galaxy? (2026)` | 54 |
| `iPhone vs Galaxy 2026: Compare Every Model & Real Prices` | 56 |

De eerste zet de koopvraag vooraan — sterker voor de klik, iets zwakker voor het
keyword. De tweede mikt op vergelijkers in plaats van op twijfelaars.

### Drie valkuilen

**Geen sitenaam erachter.** Rank Math vult standaard iets als `%title% %sep% %sitename%`
in. Laat je dat staan, dan wordt het "…Which One Should You Buy? - TopPhoneDeals" — dat
kost tekens én het is precies het woord waar je vanaf wilt. Zet de kale titel in het
veld, zonder variabelen.

**Juiste plek.** De homepage is een statische pagina, dus de Rank Math-velden ín de
pagina-editor winnen van Titles & Meta → Homepage. Rank Math meldt dat zelf. Vul het
onderaan de bewerkpagina in.

**Pixels, niet tekens.** Google kapt af op breedte. Rank Math toont een live voorbeeld
met een balkje — hou dat groen. Hoofdletters en brede letters tellen zwaarder dan het
aantal doet vermoeden.

Tot slot een verwachting: Google herschrijft meta-descriptions regelmatig op eigen
houtje, afhankelijk van de zoekopdracht. De titel wordt veel vaker gerespecteerd.
Reken op de titel voor je positionering en zie de description als een voorstel dat
soms wordt overgenomen. Een hercrawl duurt dagen tot weken; je kunt 'm versnellen via
Search Console → URL-inspectie → Indexering aanvragen.

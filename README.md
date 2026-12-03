# Portfolio Rune Suys

Statische site, klaar voor GitHub Pages. Geen build, geen installatie.

## Online zetten (eenmalig, ongeveer 10 minuten)

1. Maak een gratis account op github.com en maak een **publieke** repository, bijvoorbeeld `portfolio`.
2. Pak de zip uit. Klik in de repository op "Add file", "Upload files" en sleep **de inhoud van de map** erin (dus `index.html`, `admin`, `assets`, `content`, `images` en `.nojekyll`). Let op: de bestanden zelf, niet de map eromheen. Klik op "Commit changes".
3. Settings, Pages: Source "Deploy from a branch", branch `main`, map `/ (root)`. Na een minuut staat je site op `jouwnaam.github.io/portfolio`.

## Domein koppelen (Vimexx)

Koop bij Vimexx enkel de **domeinnaam**. Hosting heb je niet nodig.

1. GitHub: Settings, Pages, Custom domain: vul je domein in (bv. `runesuys.be`) en bewaar. Doe dit **voor** je de DNS aanpast.
2. Vimexx: ga naar het DNS-beheer van je domein. Verwijder bestaande A-, AAAA- en CNAME-records voor `@` en `www` en maak aan:
   - vier **A**-records voor `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - een **CNAME** voor `www` naar `jouwgebruikersnaam.github.io`
3. Raak bestaande **MX**-records niet aan, want die zorgen dat je mail blijft werken.
4. Wacht tot GitHub bij Pages een groen vinkje toont (soms tot 24 uur) en vink dan "Enforce HTTPS" aan.

## Beheer (CMS)

Ga naar `jouwdomein.be/admin/`. Je beheert er:

- **Projecten**: titels, teksten, een aparte cover, foto's, video's, PDF's en volgorde
- **Home**: hoofdfoto, naam, intro, visie, slogan, woordenband
- **Services**, **About** (met portretfoto) en **Contact** (formulier, voettekst, sociale links)
- **Privacy**: de tekst van de privacyverklaring en de links ernaar
- **Menu en Google**: menunamen en de titel en beschrijving die Google toont

Klik daarna op Publiceren. Dat wordt één wijziging in je repository en GitHub Pages zet het binnen een paar minuten live.

Een woord tussen sterretjes, bv. `*beweging*`, krijgt de oranje accentkleur.

Eenmalig heb je een token nodig:

1. GitHub, Settings, Developer settings, Personal access tokens, Fine-grained tokens, Generate new token.
2. Repository access: alleen deze repository.
3. Permissions, Repository permissions: **Contents** op **Read and write**.
4. Kies een vervaldatum (maximaal 1 jaar). Daarna maak je gewoon een nieuw token.
5. Plak het token in de beheerpagina. Het blijft enkel in jouw browser bewaard.

Foto's worden in de browser verkleind. Video's (mp4 of webm) en PDF's mogen tot 90 MB zijn. GitHub laat geen bestanden boven 100 MB toe. Heel zware video's comprimeer je best eerst, en upload bij veel grote bestanden er één of twee per keer voor je op Publiceren klikt.

## Projecten: cover, formaten en PDF

- **Cover (apart)**: upload per project een foto of video die enkel als tegel op de homepage staat. Met het vinkje "Toon de cover ook bovenaan in het project zelf" bepaal je of ze ook in het project verschijnt. Zonder aparte cover blijft het eerste beeld de cover, zoals voorheen.
- **Formaat**: elk vakje past zich aan het formaat van het beeld aan (4:5, 9:16, 16:9, 1:1, ...). Het formaat wordt bij het uploaden gemeten en bewaard. In het project staan liggende beelden breed, staande beelden per twee naast elkaar op gelijke hoogte.
- **PDF**: upload een PDF bij de beelden van een project. Ze wordt in het project getoond met pijltjes om van pagina te wisselen (ook met de pijltjestoetsen of door te vegen op telefoon), en met eronder een knop om ze apart te openen. Een PDF kan niet als cover dienen.

## Privacyverklaring

De verklaring staat op `jouwdomein.be/#privacy` en je past ze aan in de CMS, tabblad Privacy. Een regel met `## ` ervoor is een tussentitel, een lege regel een nieuwe alinea en `{email}` wordt je e-mailadres als link. De link "Privacy" staat in de voettekst en onder het contactformulier. De tekst is een degelijk vertrekpunt, maar vul gerust je adres en ondernemingsnummer aan en laat ze nakijken als je zeker wil zijn.

## Contactformulier

Zonder extra stap opent het formulier het mailprogramma van de bezoeker. Voor berichten die rechtstreeks in je mailbox binnenkomen: maak een gratis formulier bij Formspree, kopieer de URL (`https://formspree.io/f/...`) en plak die in de beheerpagina, tab Contact, bij "Formulieradres".

## Lokaal bekijken

Dubbelklik op `index.html`. De beheerpagina werkt enkel online, omdat die met GitHub praat.

## Waar staat wat

- `content/content.js`: alle teksten, foto-verwijzingen en projecten (dit bestand past de CMS aan)
- `index.html`: de structuur van de pagina, met dezelfde teksten als reserve
- `images/`: foto's. Door de CMS geüploade beelden komen in `images/uploads/`
- `assets/css/style.css` en `assets/js/app.js`: opmaak en animaties
- `admin/index.html`: de CMS

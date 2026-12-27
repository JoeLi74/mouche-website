// Deutsch (Hauptsprache). Texte mit HTML nur in h1, betreiber und den Rechtsseiten.
const email = "info@mouche-app.ch";
const betreiber = {
  name: "Jörn Lippitz",
  strasse: "Schützenhausweg 24",
  ort: "3415 Rüegsauschachen",
  land: "Schweiz",
};
const STAND = "27. Dezember 2026";

export default {
  htmlLang: "de-CH",
  hreflang: "de",
  ogLocale: "de_CH",
  sprachname: "Deutsch",
  email,
  betreiber,
  hinweis: { text: "Mouche ist in Entwicklung und wird bald veröffentlicht.", cta: "Jetzt vormerken lassen", betreff: "Bitte benachrichtigen, sobald Mouche verfügbar ist" },
  meta: {
    title: "Mouche · Software für Schiessanlässe, vom Stich bis zur Rangliste",
    description: "Mouche digitalisiert Schiessanlässe von Schweizer Schützenvereinen: Stiche generieren, anmelden, Treffer am Stand erfassen, Live-Rangliste, Kasse. Läuft offline im Schützenhaus.",
  },
  nav: { funktionen: "Funktionen", einblick: "Einblick", verein: "Testverein", preise: "Preise", faq: "Fragen", kontakt: "Kontakt", menue: "Menü", label: "Hauptnavigation", sprache: "Sprache wählen", sprung: "Zum Inhalt springen", start: "Mouche, zur Startseite" },
  hero: {
    eyebrow: "Anmeldung · Schiessbetrieb · Rangliste",
    h1: "Jeder Schuss zählt.<br>Mouche zählt mit.",
    lead: "Die Software für Schiessanlässe von Schweizer Schützenvereinen: vom Stichplan über Anmeldung und Standblatt bis zur Live-Rangliste. Ein Laptop im Schützenhaus genügt, Internet braucht es nicht.",
    cta1: "Jetzt vormerken lassen",
    cta2: "Funktionen ansehen",
    marken: ["Offline am Stand", "Daten bleiben im Verein", "Oberfläche DE · FR · IT", "Entwickelt im Emmental"],
    live: "Live-Rangliste",
    altTv: "Live-Rangliste von Mouche auf einem grossen Bildschirm im Schützenhaus, Winterschiessen 25 m.",
    altLaptop: "Live-Rangliste von Mouche auf dem Laptop mit Einzelrangliste Winterschiessen 50 m.",
    altPhone: "Live-Rangliste von Mouche auf dem iPhone mit Auswahl nach Distanz und Stich.",
  },
  zahlenLabel: "Mouche in Zahlen",
  zahlen: [["0", "Internet am Stand nötig"], ["1", "Laptop als Server"], ["3", "Sprachen in der App"], ["10", "Schützen gratis"]],
  ablauf: {
    eyebrow: "Ablauf",
    h2: "Ein System für den ganzen Anlass",
    intro: "Büro, Stand, Gabenabgabe und Kasse arbeiten mit denselben Daten. Kein Abtippen von Standblättern, keine Excel-Listen am Abend.",
    schritte: [
      ["Stiche generieren", "Stichplan mit Passen, Schusszahlen, Kranzlimiten, Stichgeld und Gaben in drei Schritten erstellen, auf Wunsch aus der Stich-Bibliothek."],
      ["Anmelden", "Schützen im Büro erfassen oder importieren, Stiche lösen und das Standblatt mit QR-Code drucken."],
      ["Schiessen", "Der Warner scannt den QR-Code und erfasst die Treffer Schuss für Schuss auf dem Tablet."],
      ["Rangieren", "Ranglisten entstehen laufend nach SSV-Regeln, getrennt nach Distanz und Waffenkategorie, und sind live auf jedem Handy sichtbar."],
      ["Abschliessen", "Gaben auszahlen, Kasse kontrollieren, Rangliste drucken. Fertig."],
    ],
  },
  funktionen: {
    eyebrow: "Funktionen",
    h2: "Alles, was ein Schiessanlass braucht",
    intro: "Mouche ist mit Schützen für Schützen gebaut. Jede Funktion ist für die Hektik am Stand gedacht: grosse Schaltflächen, klare Zahlen, wenig Klicks.",
    extrasLabel: "Weitere Funktionen",
    karten: [
      ["stich", "Stich-Generierung", "Assistent für Anlass und Stiche, mit je einem Modul für Pistole 25/50 m und Gewehr 300 m, Vorlagen aus der Stich-Bibliothek, Monatsstiche und Jahresmeisterschaft mit Jahresplan."],
      ["anmeldung", "Anmeldung und Standblatt", "Schützen anmelden oder aus Mitgliederliste und Online-Anmeldung importieren. Standblatt mit QR-Code auf A4 oder SIGEL LP202."],
      ["stand", "Schiessbetrieb", "Der Warner betreut mehrere Scheiben auf einem Tablet, erfasst jeden Schuss und schliesst den Stich ab. Korrekturen nur durch die Standaufsicht."],
      ["live", "Live-Rangliste", "Schützen und Publikum sehen die Rangliste per QR-Code auf dem eigenen Handy, ohne Login, mit sofortigen Updates."],
      ["scan", "Standblatt-Scan", "Handschriftliche Standblätter einscannen: Mouche liest Treffer per Texterkennung direkt im Browser, ohne Cloud."],
      ["kasse", "Kasse", "Soll aus Stichgeld und Gabenabgabe, eigene Buchungen, Kassensturz mit Zählhilfe und Einnahmen-Überschuss-Rechnung."],
      ["datenschutz", "Datenschutz", "Zustimmung des Schützen am iPhone im Büro, AHV-Nummer verschlüsselt gespeichert, Rollen mit eigener PIN."],
      ["offline", "Offline am Stand", "Ein Laptop ist Server und Datenbank. Fällt das WLAN kurz aus, merken sich die Tablets die Schüsse und gleichen später ab."],
    ],
    extras: ["Gabenabgabe mit Bestätigung", "Gruppenrangliste", "SSV-Altersstufen U10 bis SV", "Waffenkategorien Pistole und Gewehr nach SSV", "Waffenfaktor für Sport- und Ordonnanzgewehr", "Gleichstand nach Tiefschüssen", "Nachdoppel", "Rangliste als PDF und CSV", "Rollen und Protokoll", "Automatische Sicherung", "Lizenz offline einspielbar", "iPad, Android, iPhone", "Windows-Installer"],
  },
  einblick: {
    eyebrow: "Einblick",
    h2: "Gebaut für den Stand, nicht fürs Büro allein",
    intro: "So sieht Mouche im Einsatz aus. Alle Bilder zeigen Beispieldaten.",
    buehnen: [
      { h: "Am Stand: Schuss für Schuss", p: "Der Warner scannt das Standblatt und tippt jeden Treffer an. Das Total steht sofort da, Fehler sind mit einem Tipp korrigiert, solange der Stich offen ist.", li: ["Mehrere Scheiben pro Tablet, abgeschlossene grau markiert", "Standblatt per QR-Code oder Nummer öffnen", "Korrekturen nach Abschluss nur durch die Standaufsicht, mit Begründung"], img: "warner-scheiben", alt: "Tablet des Warners mit zwei Scheiben, Serien mit Zehnern und Total 100.", cap: "Warner mit zwei Scheiben auf dem Tablet" },
      { h: "Live-Rangliste auf jedem Handy", p: "Ein QR-Code am Stand genügt: Schützen, Begleitung und Vereinskollegen sehen die Rangliste live, nach Distanz, Stich, Einzel oder Gruppe.", li: ["Ohne Login und ohne App", "Aktualisiert sich bei jedem abgeschlossenen Stich", "Auf Deutsch, Französisch oder Italienisch"], img: "live-iphone", alt: "Live-Rangliste auf dem iPhone, Winterschiessen 2026 mit Auswahl 25 m und 50 m.", cap: "Live-Rangliste auf dem iPhone", hoch: true },
      { h: "Im Büro: anmelden, drucken, fertig", p: "Der Anlass ist in Minuten eingerichtet. Danach meldet das Büro an, löst Stiche und druckt Standblätter einzeln oder gesammelt.", li: ["Übersicht über alle Standblätter und ihren Stand", "Import von Mitgliedern und Online-Anmeldungen", "Druck auf A4 oder SIGEL LP202 (2 × A5)"], img: "buero-anlass", alt: "Büro-Ansicht eines Anlasses mit Anmeldemaske und Liste der Standblätter.", cap: "Büro: Anlass mit Anmeldung und Standblättern" },
      { h: "Papier bleibt erlaubt", p: "Wo noch von Hand geschrieben wird, liest Mouche die Standblätter ein. Ein Raster auf dem Blatt sorgt dafür, dass die Texterkennung die Zahlen sicher findet.", li: ["Texterkennung lokal im Browser", "Kontrolle und Korrektur vor dem Übernehmen", "Kein Bild verlässt den Laptop"], img: "standblatt-scan", alt: "Standblatt mit Erkennungsraster, Feldern für Einzelfeuer und Schnellfeuer und QR-Code.", cap: "Standblatt mit Raster für den Scan" },
    ],
    galerie: {
      h: "Weitere Ansichten",
      hinweis: "Zum Blättern seitlich wischen oder scrollen.",
      bilder: [
        ["rangliste", "Rangliste", "Podest, Kranzresultate und Auszeichnungen auf einen Blick.", "Einzelrangliste Feldschiessen Pistole 25 m mit Podest und Auszeichnungen."],
        ["stichkonfiguration", "Stichkonfiguration", "Stiche aus Vorlagen wählen, Distanzen frei kombinieren.", "Stichkonfiguration Schritt 2 mit Auswahl der Stiche aus Vorlagen."],
        ["stich-bibliothek", "Stich-Bibliothek", "Muster-Stiche aus der Schweiz und Deutschland, filterbar.", "Admin-Bereich mit Stich-Bibliothek, Filter nach Land, Distanz und Programm."],
        ["gabenabgabe", "Gabenabgabe", "Gaben auszahlen, der Schütze bestätigt am iPhone.", "Gabenabgabe mit Liste der bereiten Standblätter und Knopf Auszahlen."],
        ["kasse", "Kasse", "Soll, Ist und Differenz, auf den Franken genau.", "Kassenkontrolle mit Einnahmen, Ausgaben, Kassenbestand und Überschuss."],
        ["jahresmeisterschaft", "Jahresmeisterschaft", "Monatsstiche zählen automatisch, Streichresultate inklusive.", "Rangliste der Jahresmeisterschaft mit Monatsresultaten und Total."],
        ["datenschutz-iphone", "Datenschutz am iPhone", "Der Schütze liest den Hinweis und stimmt selbst zu.", "iPhone mit Datenschutz-Hinweis für den Schützen in Deutsch, Französisch und Italienisch."],
        ["erfassung", "Erfassung", "Grosse Tasten für die Treffer, auch mit Handschuhen.", "Tablet-Erfassung mit Tasten 10 bis 0 und Total 43."],
        ["standblatt-lp202", "Standblatt SIGEL LP202", "Zwei Standblätter pro A4, sauber abtrennbar.", "Gedrucktes Standblatt auf SIGEL LP202 mit QR-Code und Passen."],
      ],
    },
  },
  netz: {
    eyebrow: "Betrieb",
    h2: "Läuft dort, wo geschossen wird",
    intro: "Schützenhäuser haben selten gutes Internet. Mouche braucht keins: Der Laptop des Vereins ist Server, alle anderen Geräte verbinden sich über das WLAN im Schützenhaus.",
    svg: {
      titel: "So ist Mouche im Schützenhaus vernetzt",
      beschreibung: "Ein Laptop ist Server mit Datenbank. Über das lokale WLAN verbinden sich Tablets am Stand, Laptops im Büro und iPhones. Eine Verbindung ins Internet ist nicht nötig.",
      laptop: "Vereinslaptop", laptopUnter: "Server und Datenbank",
      wlan: "WLAN im Schützenhaus",
      tablet: "Tablets am Stand", tabletUnter: "Warner, Standaufsicht",
      buero: "Büro und Gaben", bueroUnter: "Laptop oder Tablet",
      phone: "iPhones und Handys", phoneUnter: "Datenschutz, Gaben, Live",
      internet: "Internet nicht nötig",
    },
    vorteile: [
      ["Im Browser", "Tablets und Handys öffnen Mouche im Browser. iPad, Android und iPhone, ohne App-Installation."],
      ["Ausfallsicher", "Wartende Schüsse bleiben auf dem Tablet gespeichert, bis die Verbindung wieder steht. Sicherungen laufen automatisch."],
      ["Einfach installiert", "Ein Installationsprogramm richtet den Windows-Laptop ein, mit Startprogramm und eigener Testumgebung."],
    ],
  },
  verein: {
    eyebrow: "Aus der Praxis",
    h2: "Getestet bei den Pistolenschützen Hasle-Rüegsau",
    p: [
      "Mouche entsteht nicht am Schreibtisch, sondern im Schützenhaus. Unser Praxispartner, die Pistolenschützen Hasle-Rüegsau im Emmental, setzt jede neue Funktion zuerst im eigenen Vereinsbetrieb ein.",
      "Was sich dort am Stand, im Büro und bei der Gabenabgabe nicht bewährt, wird verbessert, bevor es zu anderen Vereinen kommt.",
    ],
    li: ["Jede Version zuerst in einer Testumgebung des Vereins geprüft", "Rückmeldungen von Warnern, Büro und Standaufsicht fliessen direkt ein", "Echte Anlässe wie Winterschiessen, Monatsstiche und Jahresmeisterschaft"],
    alt: "Einzelrangliste mit Podest, Kranzresultaten und Auszeichnungen der PS Hasle-Rüegsau.",
    cap: "Rangliste mit Beispieldaten im Stil der PS Hasle-Rüegsau",
  },
  sicherheit: {
    eyebrow: "Datenschutz und Sicherheit",
    h2: "Die Daten Ihrer Schützen bleiben bei Ihnen",
    intro: "Mouche speichert nichts in einer Cloud. Die Daten liegen auf dem Laptop Ihres Vereins, und nur wer eine Rolle hat, sieht, was er braucht.",
    schilde: [
      ["Lokal gespeichert", "Datenbank und Sicherungen liegen auf dem Vereinslaptop. Keine Übertragung an Dritte."],
      ["AHV-Nummer verschlüsselt", "Die AHV-Nummer wird verschlüsselt gespeichert und nur dort angezeigt, wo sie gebraucht wird."],
      ["Zustimmung digital", "Der Schütze bestätigt den Datenschutz-Hinweis selbst am iPhone, auf Deutsch, Französisch oder Italienisch."],
      ["Rollen mit PIN", "Büro, Warner, Standaufsicht, Gaben und Admin haben eigene Zugänge. Jede Änderung wird protokolliert."],
      ["Geprüft nach OWASP Top 10", "Jede neue Version wird gegen die OWASP Top 10 geprüft. Gefundene Lücken werden behoben, ohne den Betrieb am Stand zu erschweren."],
      ["Diese Website ohne Cookies", "Keine Cookies, keine Werbung, keine fremden Schriften. Besuche werden nur anonym gezählt, ohne Profile."],
    ],
  },
  preise: {
    eyebrow: "Preise",
    h2: "Klein anfangen, mit dem Verein wachsen",
    intro: "Mouche kann ohne Lizenz mit allen Funktionen ausprobiert werden. Für den vollen Vereinsbetrieb gibt es eine Jahreslizenz.",
    free: { name: "Mouche Free", betrag: "CHF 0", einheit: "", li: ["Alle Funktionen", "Bis 10 Schützen", "2 Anlässe pro Jahr", "3 Stiche pro Anlass"], cta: "Free anfragen", betreff: "Mouche Free" },
    lizenz: { band: "Für Vereine", name: "Vereinslizenz", betrag: "Auf Anfrage", einheit: "pro Jahr", li: ["Alle Funktionen", "Unbegrenzt Schützen, Anlässe und Stiche", "An den Verein gebunden, nicht ans Gerät", "Offline einspielbar, gültig bis 31. Dezember"], cta: "Offerte anfragen", betreff: "Offerte Mouche Vereinslizenz" },
    voraus: {
      h: "Das braucht Ihr Verein",
      items: [
        ["Server-Laptop", "Windows 10 oder 11, 64-bit, 4 GB RAM empfohlen, Chrome oder Edge."],
        ["WLAN im Schützenhaus", "Ein einfacher WLAN-Router genügt. Internet ist nicht nötig."],
        ["Tablets und Handys", "iPad, Android-Tablet oder iPhone mit aktuellem Browser (iOS ab 16.4)."],
      ],
    },
  },
  faq: {
    eyebrow: "Fragen",
    h2: "Häufige Fragen",
    fragen: [
      ["Ab wann gibt es Mouche?", "Mouche ist in Entwicklung und wird bald veröffentlicht. Jede Version wird zuerst bei den Pistolenschützen Hasle-Rüegsau getestet. Schreiben Sie uns, dann melden wir uns, sobald Mouche für weitere Vereine verfügbar ist."],
      ["Braucht es im Schützenhaus Internet?", "Nein. Mouche läuft auf einem Laptop des Vereins. Tablets und Handys verbinden sich über das lokale WLAN. Nur wer die Rangliste zusätzlich online zeigen will, braucht eine Verbindung."],
      ["Müssen wir eine App installieren?", "Nein. Mouche läuft im Browser jedes Tablets und Handys. Installiert wird nur der Server auf dem Windows-Laptop, mit einem Installationsprogramm."],
      ["Was passiert, wenn das WLAN ausfällt?", "Die Tablets merken sich erfasste Schüsse und senden sie, sobald die Verbindung zurück ist. Es geht nichts verloren."],
      ["Können wir unsere eigenen Stiche abbilden?", "Ja. Stiche mit Passen, Schusszahlen, Wertungen, Kranzlimiten, Stichgeld, Nachdoppel und Gaben werden frei erfasst. Viele gängige Programme liegen als Vorlage in der Stich-Bibliothek."],
      ["Welche Sprachen kann Mouche?", "Die App gibt es auf Deutsch, Französisch und Italienisch. Jeder Benutzer wählt seine Sprache selbst, auch der Schütze beim Datenschutz-Hinweis."],
      ["Wo sind unsere Daten gespeichert?", "Ausschliesslich auf Ihrem Vereinslaptop. Sicherungen legt Mouche automatisch an. Wir haben keinen Zugriff auf Ihre Daten."],
      ["Für welche Distanzen ist Mouche gedacht?", "Für Pistole 25 m und 50 m und für Gewehr 300 m. Beim Gewehr kennt Mouche die Kategorien A (Standard- und Freigewehr), D (Karabiner, Stgw 57-03) und E (Stgw 90, Stgw 57-02), das Feldschiessen auf der Feldscheibe B4 und Kranzkarten je Sportgerät. Ranglisten lassen sich je Waffenkategorie getrennt führen. Das obligatorische Programm folgt der Schiessverordnung des VBS, Feldschiessen und OP laufen ohne Gruppen. Pistole und Gewehr sind getrennte Module: Jeder Anlass gehört zu einem Modul, der Laptop im Büro führt beide nebeneinander."],
      ["Gelten die Regeln von Swiss Shooting?", "Altersstufen, Waffenkategorien und die Rangierung bei Punktgleichheit folgen den Reglementen des SSV. Abweichende Regeln eines Schiessplans können pro Anlass gewählt werden."],
      ["Wie können wir Mouche ausprobieren?", "Schreiben Sie uns. Wir zeigen Ihnen Mouche gerne an einem Laptop und melden uns, sobald die Free-Version für einen Testanlass bereitsteht."],
    ],
  },
  kontakt: {
    eyebrow: "Kontakt",
    h2: "Bereit für den nächsten Anlass?",
    p: "Fragen, eine Vorführung oder eine Offerte für Ihren Verein: Schreiben Sie uns, wir melden uns persönlich.",
    cta: "E-Mail schreiben",
    betreff: "Anfrage Mouche",
  },
  fuss: { claim: "Software für Schiessanlässe von Schweizer Schützenvereinen. Anmeldung, Schiessbetrieb, Rangliste.", rechtliches: "Rechtliches", impressum: "Impressum", datenschutz: "Datenschutz", sprache: "Sprache", ort: "Rüegsauschachen, Schweiz", ohneCookies: "Ohne Cookies, Besuche nur anonym gezählt." },
  notfound: { h1: "Seite nicht gefunden", p: "Diese Seite gibt es nicht (mehr).", cta: "Zur Startseite" },

  impressum: {
    titel: "Impressum",
    beschreibung: "Impressum der Website mouche-app.ch.",
    html: (t) => `
    <h1>Impressum</h1>
    <h2>Betreiber und Verantwortlicher</h2>
    <address>
      ${t.betreiber.name}<br>
      ${t.betreiber.strasse}<br>
      ${t.betreiber.ort}<br>
      ${t.betreiber.land}<br>
      E-Mail: <a href="mailto:${t.email}">${t.email}</a>
    </address>
    <h2>Haftungsausschluss</h2>
    <p>Die Inhalte dieser Website werden mit grösster Sorgfalt erstellt. Für Richtigkeit, Vollständigkeit und Aktualität wird jedoch keine Gewähr übernommen. Haftungsansprüche wegen Schäden materieller oder immaterieller Art, die aus dem Zugriff auf, der Nutzung oder Nichtnutzung der veröffentlichten Informationen entstanden sind, werden ausgeschlossen, soweit gesetzlich zulässig.</p>
    <p>Angaben zu Funktionen und Preisen sind unverbindlich. Massgebend sind die jeweils vereinbarten Bedingungen.</p>
    <h2>Links auf andere Websites</h2>
    <p>Für Inhalte externer Websites, auf die verwiesen wird, sind ausschliesslich deren Betreiber verantwortlich.</p>
    <h2>Urheberrechte</h2>
    <p>Texte, Bilder, Logos und Gestaltung dieser Website gehören dem Betreiber, soweit nicht anders vermerkt. Jede Verwendung ausserhalb der Grenzen des Urheberrechts bedarf der schriftlichen Zustimmung. Die Schriften Inter und Barlow Semi Condensed stehen unter der SIL Open Font License.</p>
    <h2>Marken</h2>
    <p>Genannte Namen wie Swiss Shooting (SSV), SIGEL, iPhone, iPad, Android und Windows sind Marken ihrer jeweiligen Inhaber. Mouche steht in keiner Verbindung zu diesen Unternehmen und Verbänden. Bildschirmfotos zeigen Beispieldaten.</p>
    <h2>Datenschutz</h2>
    <p>Siehe <a href="datenschutz.html">Datenschutzerklärung</a>.</p>
    <p class="stand">Stand: ${STAND}</p>`,
  },

  datenschutz: {
    titel: "Datenschutzerklärung",
    beschreibung: "Datenschutzerklärung der Website mouche-app.ch nach dem Schweizer Datenschutzgesetz (DSG) mit Hinweisen zur DSGVO.",
    html: (t) => `
    <h1>Datenschutzerklärung</h1>
    <p>Diese Erklärung informiert darüber, welche Personendaten beim Besuch von <strong>mouche-app.ch</strong> bearbeitet werden. Sie richtet sich nach dem Bundesgesetz über den Datenschutz (DSG) und berücksichtigt die Datenschutz-Grundverordnung der EU (DSGVO), soweit diese anwendbar ist.</p>

    <h2>1. Verantwortlicher</h2>
    <address>${t.betreiber.name}, ${t.betreiber.strasse}, ${t.betreiber.ort}, ${t.betreiber.land}<br>E-Mail: <a href="mailto:${t.email}">${t.email}</a></address>

    <h2>2. Das Wichtigste in Kürze</h2>
    <ul>
      <li>Keine Cookies, keine Werbedienste, keine Besucherprofile.</li>
      <li>Besuche werden mit GoatCounter anonym gezählt (siehe Ziffer 5).</li>
      <li>Keine Formulare: Kontakt nur per E-Mail.</li>
      <li>Schriften, Bilder, Stile und Skripte werden ausschliesslich von mouche-app.ch geladen, nicht von Dritten.</li>
      <li>Beim Hosting fallen technisch notwendige Server-Protokolle an (siehe Ziffer 3).</li>
    </ul>

    <h2>3. Hosting und Server-Protokolle</h2>
    <p>Die Website wird über <strong>GitHub Pages</strong> der GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA, bereitgestellt. Beim Aufruf einer Seite verarbeitet GitHub technisch notwendige Daten, insbesondere die IP-Adresse, Datum und Uhrzeit, die aufgerufene Adresse, den Browser und das Betriebssystem. Diese Daten werden zur Auslieferung der Website, zur Abwehr von Angriffen und zur Sicherstellung des Betriebs verwendet. Wir selbst erhalten keine Protokolle mit IP-Adressen.</p>
    <p>Dabei können Personendaten in die USA bekanntgegeben werden. Der Bundesrat anerkennt seit dem 15. September 2024 für Unternehmen, die nach dem Swiss-U.S. Data Privacy Framework zertifiziert sind, einen angemessenen Datenschutz. GitHub beruft sich in seiner Datenschutzerklärung auf das Data Privacy Framework und setzt zusätzlich Standardvertragsklauseln ein. Weitere Informationen: <a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener noreferrer">Datenschutzerklärung von GitHub</a>.</p>

    <h2>4. Kontakt per E-Mail</h2>
    <p>Wenn Sie uns eine E-Mail schreiben, bearbeiten wir Ihre Adresse, Ihren Namen und den Inhalt Ihrer Nachricht, um Ihre Anfrage zu beantworten und gegebenenfalls eine Offerte zu erstellen. Die E-Mails werden in einem Postfach bei Microsoft 365, bezogen über Hostfactory SA (Microsoft Ireland Operations Ltd., Datenspeicherung in Rechenzentren in der Schweiz) gespeichert. Wir bewahren die Korrespondenz so lange auf, wie es für die Anfrage und gesetzliche Aufbewahrungspflichten nötig ist.</p>

    <h2>5. Keine Cookies, anonyme Besucherzählung</h2>
    <p>Diese Website setzt keine Cookies, nutzt keinen lokalen Speicher des Browsers und bindet keine Inhalte von Dritten ein (keine externen Schriften, Karten, Videos oder Social-Media-Knöpfe).</p>
    <p>Um zu sehen, wie die Website genutzt wird, zählen wir Besuche mit <strong>GoatCounter</strong>, einem Dienst von Martin Tournoij (Irland), betrieben auf Servern der Hetzner Online GmbH in Deutschland und Finnland. Ihr Browser übermittelt dabei die aufgerufene Seite, die Domain der verweisenden Website oder ein Kürzel aus dem Link (z. B. von einem Flyer), die Bildschirmbreite, welche Abschnitte der Startseite angezeigt werden und ob ein E-Mail-Link angeklickt wird. Wie bei jeder Verbindung sieht der Dienst zudem IP-Adresse, Browser, Betriebssystem und Sprache.</p>
    <p>Die IP-Adresse wird laut GoatCounter nicht gespeichert. Sie dient nur dazu, das ungefähre Land oder die Region zu bestimmen und mehrere Aufrufe während höchstens acht Stunden im Arbeitsspeicher als einen Besuch zu erkennen. Wir sehen nur zusammengefasste Zahlen und können Sie nicht identifizieren. Sendet Ihr Browser «Do Not Track» oder «Global Privacy Control», wird nicht gezählt. Weitere Informationen: <a href="https://www.goatcounter.com/help/privacy" rel="noopener noreferrer">Datenschutzangaben von GoatCounter</a>.</p>

    <h2>6. Die Software Mouche</h2>
    <p>Diese Erklärung betrifft nur die Website. Die Software Mouche läuft lokal auf einem Gerät des jeweiligen Vereins. Für die dort bearbeiteten Daten der Schützinnen und Schützen ist der Verein verantwortlich. Wir haben darauf keinen Zugriff.</p>

    <h2>7. Ihre Rechte</h2>
    <p>Sie haben nach dem DSG das Recht auf Auskunft über Ihre Personendaten, auf Berichtigung unrichtiger Daten, auf Löschung, auf Widerspruch gegen eine Bearbeitung sowie auf Herausgabe oder Übertragung Ihrer Daten. Schreiben Sie dazu an <a href="mailto:${t.email}">${t.email}</a>. Wir können einen Identitätsnachweis verlangen.</p>
    <p>Sie können sich ausserdem beim Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB), Feldeggweg 1, 3003 Bern, <a href="https://www.edoeb.admin.ch" rel="noopener noreferrer">www.edoeb.admin.ch</a>, beschweren.</p>

    <h2>8. Hinweise für Personen in der EU und im EWR</h2>
    <p>Soweit die DSGVO anwendbar ist, stützen wir die Bearbeitung der Server-Protokolle auf unser berechtigtes Interesse an einem sicheren und stabilen Betrieb der Website, die anonyme Besucherzählung auf unser berechtigtes Interesse an der Verbesserung der Website (je Art. 6 Abs. 1 lit. f DSGVO) und die Bearbeitung Ihrer E-Mails auf die Beantwortung Ihrer Anfrage beziehungsweise vorvertragliche Massnahmen (Art. 6 Abs. 1 lit. b und f DSGVO). Ihnen stehen die Rechte nach Art. 15 bis 21 DSGVO zu, namentlich Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch. Sie können sich bei einer Datenschutz-Aufsichtsbehörde in Ihrem Wohnsitzstaat beschweren.</p>

    <h2>9. Änderungen</h2>
    <p>Wir passen diese Erklärung an, wenn sich die Website oder die Rechtslage ändert. Es gilt die hier veröffentlichte Fassung.</p>
    <p class="stand">Stand: ${STAND}</p>`,
  },
};

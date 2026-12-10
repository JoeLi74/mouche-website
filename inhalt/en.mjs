// English. Swiss shooting terms explained where needed.
import de from "./de.mjs";
const { email, betreiber } = de;
const STAND = "10 December 2026";

export default {
  htmlLang: "en",
  hreflang: "en",
  ogLocale: "en_GB",
  sprachname: "English",
  email,
  betreiber: { ...betreiber, land: "Switzerland" },
  hinweis: { text: "Mouche is in development and will be released soon.", cta: "Get notified", betreff: "Notify me when Mouche is released" },
  meta: {
    title: "Mouche · Software for shooting events, from match to ranking",
    description: "Mouche digitises pistol shooting events of Swiss clubs: create matches, register shooters, record shots at the range, live ranking, cash desk. Works offline at the range.",
  },
  nav: { funktionen: "Features", einblick: "Preview", verein: "Test club", preise: "Pricing", faq: "FAQ", kontakt: "Contact", menue: "Menu", label: "Main navigation", sprache: "Choose language", sprung: "Skip to content", start: "Mouche, home page" },
  hero: {
    eyebrow: "Registration · Range · Ranking",
    h1: "Every shot counts.<br>Mouche keeps count.",
    lead: "The software for shooting events of Swiss pistol clubs: from the match plan to registration and score sheets, all the way to the live ranking. One laptop at the range is enough, no Internet needed.",
    cta1: "Get notified",
    cta2: "See the features",
    marken: ["Offline at the range", "Data stays with the club", "Interface DE · FR · IT", "Made in the Emmental"],
    live: "Live ranking",
    altLaptop: "Mouche live ranking on a laptop, individual ranking winter shoot 50 m.",
    altPhone: "Mouche live ranking on an iPhone with selection by distance and match.",
  },
  zahlenLabel: "Mouche in numbers",
  zahlen: [["0", "Internet needed at the range"], ["1", "laptop as server"], ["3", "languages in the app"], ["10", "shooters free"]],
  ablauf: {
    eyebrow: "How it works",
    h2: "One system for the whole event",
    intro: "Office, range, prize desk and cash desk all work with the same data. No more retyping score sheets, no more Excel lists in the evening.",
    schritte: [
      ["Create matches", "Build the match plan with series, shot counts, award limits, entry fees and prizes in three steps, optionally from the match library."],
      ["Register", "Enter or import shooters at the office, sell matches and print the score sheet with a QR code."],
      ["Shoot", "The scorer scans the QR code and records the hits shot by shot on the tablet."],
      ["Rank", "Rankings build up continuously, following Swiss Shooting rules, and are visible live on every phone."],
      ["Close", "Hand out prizes, check the cash, print the ranking. Done."],
    ],
  },
  funktionen: {
    eyebrow: "Features",
    h2: "Everything a shooting event needs",
    intro: "Mouche is built by shooters for shooters. Every feature is made for the bustle at the range: big buttons, clear numbers, few clicks.",
    extrasLabel: "More features",
    karten: [
      ["stich", "Match creation", "Wizard for event and matches, templates from the match library, monthly matches and annual championship with yearly plan."],
      ["anmeldung", "Registration and score sheet", "Register shooters or import them from the member list and online registration. Score sheet with QR code on A4 or SIGEL LP202."],
      ["stand", "Range operation", "The scorer handles several targets on one tablet, records every shot and closes the match. Corrections only by the range officer."],
      ["live", "Live ranking", "Shooters and spectators follow the ranking on their own phone via QR code, without login, with instant updates."],
      ["scan", "Score sheet scan", "Scan handwritten score sheets: Mouche reads the hits with text recognition right in the browser, no cloud."],
      ["kasse", "Cash desk", "Expected amount from entry fees and prizes, own bookings, cash count with counting aid and income statement."],
      ["datenschutz", "Data protection", "Shooter consent on the iPhone at the office, Swiss social security (AHV) number stored encrypted, roles with their own PIN."],
      ["offline", "Offline at the range", "A laptop is server and database. If the Wi-Fi drops, tablets keep the shots and sync them later."],
    ],
    extras: ["Prize desk with confirmation", "Team ranking", "Swiss Shooting age classes U10 to SV", "Swiss Shooting weapon classes", "Ties decided by inner hits", "Re-entries", "Ranking as PDF and CSV", "Roles and audit log", "Automatic backup", "Licence installable offline", "iPad, Android, iPhone", "Windows installer"],
  },
  einblick: {
    eyebrow: "Preview",
    h2: "Built for the range, not just the office",
    intro: "This is Mouche in action. All images show sample data; the app interface is available in German, French and Italian.",
    buehnen: [
      { h: "At the range: shot by shot", p: "The scorer scans the score sheet and taps every hit. The total appears instantly, and mistakes are fixed with one tap while the match is open.", li: ["Several targets per tablet, finished ones greyed out", "Open the score sheet by QR code or number", "Corrections after closing only by the range officer, with a reason"], img: "warner-scheiben", alt: "Scorer tablet with two targets, series of tens and total 100.", cap: "Scorer with two targets on the tablet" },
      { h: "Live ranking on every phone", p: "One QR code at the range is enough: shooters, companions and club mates follow the ranking live, by distance, match, individual or team.", li: ["No login, no app", "Updates with every closed match", "In German, French or Italian"], img: "live-iphone", alt: "Live ranking on an iPhone, winter shoot 2026 with 25 m and 50 m selection.", cap: "Live ranking on the iPhone", hoch: true },
      { h: "At the office: register, print, done", p: "The event is set up in minutes. Then the office registers shooters, sells matches and prints score sheets one by one or in bulk.", li: ["Overview of all score sheets and their status", "Import of members and online registrations", "Printing on A4 or SIGEL LP202 (2 × A5)"], img: "buero-anlass", alt: "Office view of an event with registration form and list of score sheets.", cap: "Office: event with registration and score sheets" },
      { h: "Paper is still welcome", p: "Where scores are still written by hand, Mouche reads the score sheets. A grid on the sheet makes sure the text recognition finds the numbers reliably.", li: ["Text recognition locally in the browser", "Check and correct before importing", "No image leaves the laptop"], img: "standblatt-scan", alt: "Score sheet with recognition grid, fields for precision and rapid fire, and QR code.", cap: "Score sheet with grid for scanning" },
    ],
    galerie: {
      h: "More views",
      hinweis: "Swipe or scroll sideways to browse.",
      bilder: [
        ["rangliste", "Ranking", "Podium, award scores and prizes at a glance.", "Individual ranking field shoot pistol 25 m with podium and awards."],
        ["stichkonfiguration", "Match setup", "Pick matches from templates, combine distances freely.", "Match setup step 2 with selection of matches from templates."],
        ["stich-bibliothek", "Match library", "Sample matches from Switzerland and Germany, filterable.", "Admin area with match library, filter by country, distance and programme."],
        ["gabenabgabe", "Prize desk", "Hand out prizes, the shooter confirms on the iPhone.", "Prize desk with list of ready score sheets and Pay out button."],
        ["kasse", "Cash desk", "Expected, counted and difference, to the franc.", "Cash check with income, expenses, cash balance and surplus."],
        ["jahresmeisterschaft", "Annual championship", "Monthly matches count automatically, including dropped scores.", "Annual championship ranking with monthly results and total."],
        ["datenschutz-iphone", "Data protection on the iPhone", "The shooter reads the notice and gives consent personally.", "iPhone with data protection notice for the shooter in German, French and Italian."],
        ["erfassung", "Scoring", "Big keys for the hits, even with gloves.", "Tablet scoring with keys 10 to 0 and total 43."],
        ["standblatt-lp202", "Score sheet SIGEL LP202", "Two score sheets per A4, easy to tear apart.", "Printed score sheet on SIGEL LP202 with QR code and series."],
      ],
    },
  },
  netz: {
    eyebrow: "Operation",
    h2: "Runs where the shooting happens",
    intro: "Shooting ranges rarely have good Internet. Mouche needs none: the club laptop is the server, all other devices connect via the Wi-Fi at the range.",
    svg: {
      titel: "How Mouche is networked at the range",
      beschreibung: "A laptop is server with database. Tablets at the range, office laptops and iPhones connect via the local Wi-Fi. No Internet connection is needed.",
      laptop: "Club laptop", laptopUnter: "Server and database",
      wlan: "Wi-Fi at the range",
      tablet: "Tablets at the range", tabletUnter: "Scorer, range officer",
      buero: "Office and prizes", bueroUnter: "Laptop or tablet",
      phone: "iPhones and phones", phoneUnter: "Consent, prizes, live",
      internet: "No Internet needed",
    },
    vorteile: [
      ["In the browser", "Tablets and phones open Mouche in the browser. iPad, Android and iPhone, no app to install."],
      ["Fail-safe", "Pending shots stay on the tablet until the connection is back. Backups run automatically."],
      ["Easy to install", "An installer sets up the Windows laptop, with a launcher and its own test environment."],
    ],
  },
  verein: {
    eyebrow: "From practice",
    h2: "Tested at Pistolenschützen Hasle-Rüegsau",
    p: [
      "Mouche is not made at a desk but at the shooting range. Our practice partner, the Pistolenschützen Hasle-Rüegsau in the Emmental, uses every new feature first in its own club.",
      "Whatever does not prove itself at the range, the office or the prize desk is improved before it reaches other clubs.",
    ],
    li: ["Every version checked first in a test environment of the club", "Feedback from scorers, office and range officers flows straight in", "Real events: winter shoot, monthly matches and annual championship"],
    alt: "Individual ranking with podium, award scores and prizes of PS Hasle-Rüegsau.",
    cap: "Ranking with sample data in the style of PS Hasle-Rüegsau",
  },
  sicherheit: {
    eyebrow: "Data protection and security",
    h2: "Your shooters’ data stays with you",
    intro: "Mouche stores nothing in a cloud. The data lives on your club laptop, and everyone sees only what their role needs.",
    schilde: [
      ["Stored locally", "Database and backups stay on the club laptop. Nothing is passed to third parties."],
      ["AHV number encrypted", "The Swiss social security number is stored encrypted and only shown where it is needed."],
      ["Digital consent", "The shooter confirms the data protection notice personally on the iPhone, in German, French or Italian."],
      ["Roles with PIN", "Office, scorer, range officer, prizes and admin each have their own access. Every change is logged."],
      ["Checked against OWASP Top 10", "Every new version is checked against the OWASP Top 10. Issues found are fixed without making work at the range harder."],
      ["This website without tracking", "No cookies, no analytics, no external fonts. Everything loads from mouche-app.ch itself."],
    ],
  },
  preise: {
    eyebrow: "Pricing",
    h2: "Start small, grow with your club",
    intro: "Mouche can be tried without a licence, with all features. For full club operation there is an annual licence.",
    free: { name: "Mouche Free", betrag: "CHF 0", einheit: "", li: ["All features", "Up to 10 shooters", "2 events per year", "3 matches per event"], cta: "Request Free", betreff: "Mouche Free" },
    lizenz: { band: "For clubs", name: "Club licence", betrag: "On request", einheit: "per year", li: ["All features", "Unlimited shooters, events and matches", "Bound to the club, not the device", "Installable offline, valid until 31 December"], cta: "Request a quote", betreff: "Quote Mouche club licence" },
    voraus: {
      h: "What your club needs",
      items: [
        ["Server laptop", "Windows 10 or 11, 64-bit, 4 GB RAM recommended, Chrome or Edge."],
        ["Wi-Fi at the range", "A simple Wi-Fi router is enough. No Internet needed."],
        ["Tablets and phones", "iPad, Android tablet or iPhone with a current browser (iOS 16.4 or later)."],
      ],
    },
  },
  faq: {
    eyebrow: "FAQ",
    h2: "Frequently asked questions",
    fragen: [
      ["When will Mouche be available?", "Mouche is in development and will be released soon. Write to us and we will let you know as soon as it is available for other clubs."],
      ["Do we need Internet at the range?", "No. Mouche runs on a club laptop. Tablets and phones connect via the local Wi-Fi. Only if you also want to publish the ranking online do you need a connection."],
      ["Do we have to install an app?", "No. Mouche runs in the browser of every tablet and phone. Only the server is installed on the Windows laptop, with an installer."],
      ["What happens if the Wi-Fi drops?", "Tablets keep the recorded shots and send them as soon as the connection is back. Nothing gets lost."],
      ["Can we model our own matches?", "Yes. Matches with series, shot counts, scoring, award limits, entry fees, re-entries and prizes are entered freely. Many common programmes are available as templates in the match library."],
      ["Which languages does Mouche speak?", "The app is available in German, French and Italian. Every user picks their own language, including the shooter for the data protection notice. This website is also available in English."],
      ["Where is our data stored?", "Only on your club laptop. Mouche creates backups automatically. We have no access to your data."],
      ["Do Swiss Shooting rules apply?", "Age classes, weapon classes and ranking in case of ties follow the Swiss Shooting regulations. Different rules from a match plan can be chosen per event."],
      ["How can we try Mouche?", "Write to us. We are happy to demo Mouche on a laptop and will contact you as soon as the Free version is available for a trial event."],
    ],
  },
  kontakt: {
    eyebrow: "Contact",
    h2: "Ready for your next event?",
    p: "Questions, a demo or a quote for your club: write to us in English, German, French or Italian, and we will answer personally.",
    cta: "Send an e-mail",
    betreff: "Enquiry Mouche",
  },
  fuss: { claim: "Software for shooting events of Swiss pistol clubs. Registration, range, ranking.", rechtliches: "Legal", impressum: "Legal notice", datenschutz: "Privacy policy", sprache: "Language", ort: "Rüegsauschachen, Switzerland", ohneCookies: "No cookies, no tracking." },
  notfound: { h1: "Page not found", p: "This page does not exist (any more).", cta: "Home page" },

  impressum: {
    titel: "Legal notice",
    beschreibung: "Legal notice of the website mouche-app.ch.",
    html: (t) => `
    <h1>Legal notice</h1>
    <p class="stand">Translation of the German version; in case of discrepancies the German version prevails.</p>
    <h2>Operator and responsible person</h2>
    <address>
      ${t.betreiber.name}<br>
      ${t.betreiber.strasse}<br>
      ${t.betreiber.ort}<br>
      ${t.betreiber.land}<br>
      E-mail: <a href="mailto:${t.email}">${t.email}</a>
    </address>
    <h2>Disclaimer</h2>
    <p>The content of this website is created with the greatest care. However, no guarantee is given for its accuracy, completeness or timeliness. To the extent permitted by law, liability for material or immaterial damage arising from access to, use or non-use of the published information is excluded.</p>
    <p>Information on features and prices is not binding. The conditions agreed in each case apply.</p>
    <h2>Links to other websites</h2>
    <p>The operators of referenced external websites are solely responsible for their content.</p>
    <h2>Copyright</h2>
    <p>Texts, images, logos and design of this website belong to the operator unless stated otherwise. Any use beyond the limits of copyright law requires written consent. The fonts Inter and Barlow Semi Condensed are licensed under the SIL Open Font License.</p>
    <h2>Trademarks</h2>
    <p>Names such as Swiss Shooting (SSV), SIGEL, iPhone, iPad, Android and Windows are trademarks of their respective owners. Mouche is not affiliated with these companies and federations. Screenshots show sample data.</p>
    <h2>Data protection</h2>
    <p>See the <a href="datenschutz.html">privacy policy</a>.</p>
    <p class="stand">Last updated: ${STAND}</p>`,
  },

  datenschutz: {
    titel: "Privacy policy",
    beschreibung: "Privacy policy of the website mouche-app.ch under the Swiss Federal Act on Data Protection (FADP), with notes on the GDPR.",
    html: (t) => `
    <h1>Privacy policy</h1>
    <p class="stand">Translation of the German version; in case of discrepancies the German version prevails.</p>
    <p>This policy explains which personal data is processed when you visit <strong>mouche-app.ch</strong>. It is based on the Swiss Federal Act on Data Protection (FADP) and takes into account the EU General Data Protection Regulation (GDPR) where it applies.</p>

    <h2>1. Controller</h2>
    <address>${t.betreiber.name}, ${t.betreiber.strasse}, ${t.betreiber.ort}, ${t.betreiber.land}<br>E-mail: <a href="mailto:${t.email}">${t.email}</a></address>

    <h2>2. In brief</h2>
    <ul>
      <li>No cookies, no tracking, no analytics or advertising services.</li>
      <li>No forms: contact by e-mail only.</li>
      <li>Fonts, images and styles load only from mouche-app.ch, never from third parties.</li>
      <li>Hosting produces technically necessary server logs (see section 3).</li>
    </ul>

    <h2>3. Hosting and server logs</h2>
    <p>The website is provided via <strong>GitHub Pages</strong> of GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. When a page is requested, GitHub processes technically necessary data, in particular the IP address, date and time, the requested address, the browser and the operating system. This data is used to deliver the website, defend against attacks and ensure operation. We ourselves do not receive any logs containing IP addresses.</p>
    <p>Personal data may thereby be disclosed to the USA. Since 15 September 2024 the Swiss Federal Council has recognised an adequate level of data protection for companies certified under the Swiss-U.S. Data Privacy Framework. In its privacy statement GitHub refers to the Data Privacy Framework and additionally uses standard contractual clauses. More information: <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener noreferrer">GitHub privacy statement</a>.</p>

    <h2>4. Contact by e-mail</h2>
    <p>If you send us an e-mail, we process your address, your name and the content of your message to answer your enquiry and, where applicable, to prepare a quote. E-mails are stored in a Microsoft 365 mailbox, obtained through Hostfactory SA (Microsoft Ireland Operations Ltd., data stored in data centres in Switzerland) and additionally forwarded to a mailbox at Google (Google Cloud EMEA Ltd., Ireland, or Google LLC, USA). Google is certified under the Swiss-U.S. Data Privacy Framework. We keep the correspondence as long as needed for the enquiry and statutory retention duties.</p>

    <h2>5. No cookies, no tracking</h2>
    <p>This website sets no cookies, does not use the browser’s local storage and embeds no third-party content (no external fonts, maps, videos, social media buttons or analytics services).</p>

    <h2>6. The Mouche software</h2>
    <p>This policy only covers the website. The Mouche software runs locally on a device of the respective club. The club is responsible for the shooters’ data processed there. We have no access to it.</p>

    <h2>7. Your rights</h2>
    <p>Under the FADP you have the right to access your personal data, to have inaccurate data corrected, to have it deleted, to object to processing and to receive or transfer your data. Write to <a href="mailto:${t.email}">${t.email}</a>. We may ask for proof of identity.</p>
    <p>You may also lodge a complaint with the Federal Data Protection and Information Commissioner (FDPIC), Feldeggweg 1, 3003 Bern, <a href="https://www.edoeb.admin.ch/en" rel="noopener noreferrer">www.edoeb.admin.ch</a>.</p>

    <h2>8. Notes for persons in the EU and EEA</h2>
    <p>Where the GDPR applies, we base the processing of server logs on our legitimate interest in secure and stable operation of the website (Art. 6(1)(f) GDPR) and the processing of your e-mails on answering your enquiry or on pre-contractual measures (Art. 6(1)(b) and (f) GDPR). You have the rights under Art. 15 to 21 GDPR, in particular access, rectification, erasure, restriction, portability and objection. You may lodge a complaint with a data protection supervisory authority in your country of residence.</p>

    <h2>9. Changes</h2>
    <p>We update this policy when the website or the legal situation changes. The version published here applies.</p>
    <p class="stand">Last updated: ${STAND}</p>`,
  },
};

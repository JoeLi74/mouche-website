// Italiano. Termini tecnici secondo docs/SPRACHEN.md dell'applicazione.
import de from "./de.mjs";
const { email, betreiber } = de;
const STAND = "27 dicembre 2026";

export default {
  htmlLang: "it-CH",
  hreflang: "it",
  ogLocale: "it_CH",
  sprachname: "Italiano",
  email,
  betreiber: { ...betreiber, land: "Svizzera" },
  hinweis: { text: "Mouche è in fase di sviluppo e sarà pubblicato a breve.", cta: "Essere avvisati", betreff: "Avvisatemi quando Mouche sarà disponibile" },
  meta: {
    title: "Mouche · Software per i tiri, dal programma alla classifica",
    description: "Mouche digitalizza i tiri delle società di tiro svizzere: creare i programmi, iscrivere, registrare i colpi allo stand, classifica in diretta, cassa. Funziona offline allo stand di tiro.",
  },
  nav: { funktionen: "Funzioni", einblick: "Panoramica", verein: "Società test", preise: "Prezzi", faq: "Domande", kontakt: "Contatto", menue: "Menu", label: "Navigazione principale", sprache: "Scegliere la lingua", sprung: "Vai al contenuto", start: "Mouche, pagina iniziale" },
  hero: {
    eyebrow: "Iscrizione · Tiro · Classifica",
    h1: "Ogni colpo conta.<br>Mouche conta con voi.",
    lead: "Il software per i tiri delle società di tiro svizzere: dal piano di tiro all’iscrizione e al foglio di stand, fino alla classifica in diretta. Basta un portatile allo stand, senza Internet.",
    cta1: "Essere avvisati",
    cta2: "Vedere le funzioni",
    marken: ["Offline allo stand", "I dati restano alla società", "Interfaccia DE · FR · IT", "Sviluppato nell’Emmental"],
    live: "Classifica in diretta",
    altTv: "Classifica in diretta di Mouche su un grande schermo allo stand di tiro, tiro invernale 25 m.",
    altLaptop: "Classifica in diretta di Mouche sul portatile, classifica individuale tiro invernale 50 m.",
    altPhone: "Classifica in diretta di Mouche sull’iPhone con scelta di distanza e programma.",
  },
  zahlenLabel: "Mouche in cifre",
  zahlen: [["0", "Internet necessario allo stand"], ["1", "portatile come server"], ["3", "lingue nell’app"], ["10", "tiratori gratis"]],
  ablauf: {
    eyebrow: "Svolgimento",
    h2: "Un solo sistema per tutto il tiro",
    intro: "Ufficio, stand, consegna dei premi e cassa lavorano con gli stessi dati. Niente più fogli di stand da ricopiare, niente liste Excel la sera.",
    schritte: [
      ["Creare i programmi", "Piano di tiro con serie, numero di colpi, limiti di distinzione, tassa e premi in tre passi, se si vuole dalla biblioteca dei programmi."],
      ["Iscrivere", "Registrare o importare i tiratori in ufficio, vendere i programmi e stampare il foglio di stand con codice QR."],
      ["Tirare", "Il segretario scansiona il codice QR e registra i colpi uno per uno sul tablet."],
      ["Classificare", "Le classifiche nascono in continuo secondo le regole della FST, separate per distanza e categoria d’arma, e sono visibili in diretta su ogni telefono."],
      ["Chiudere", "Consegnare i premi, controllare la cassa, stampare la classifica. Fatto."],
    ],
  },
  funktionen: {
    eyebrow: "Funzioni",
    h2: "Tutto ciò che serve a un tiro",
    intro: "Mouche è fatto da tiratori per tiratori. Ogni funzione è pensata per la frenesia dello stand: pulsanti grandi, cifre chiare, pochi clic.",
    extrasLabel: "Altre funzioni",
    karten: [
      ["stich", "Creazione dei programmi", "Assistente per tiro e programmi, con un modulo per la pistola 25/50 m e uno per il fucile 300 m, modelli dalla biblioteca, programmi mensili e campionato annuale con piano annuale."],
      ["anmeldung", "Iscrizione e foglio di stand", "Iscrivere i tiratori o importarli dalla lista dei soci e dall’iscrizione online. Foglio di stand con codice QR in A4 o SIGEL LP202."],
      ["stand", "Tiro allo stand", "Il segretario gestisce più bersagli su un tablet, registra ogni colpo e chiude il programma. Correzioni solo dal capo stand."],
      ["live", "Classifica in diretta", "Tiratori e pubblico vedono la classifica sul proprio telefono tramite codice QR, senza login, con aggiornamenti immediati."],
      ["scan", "Scansione dei fogli di stand", "Scansionare i fogli compilati a mano: Mouche legge i colpi con il riconoscimento del testo direttamente nel browser, senza cloud."],
      ["kasse", "Cassa", "Importo atteso da tasse e premi consegnati, registrazioni proprie, conteggio di cassa con aiuto al conteggio e conto economico."],
      ["datenschutz", "Protezione dei dati", "Consenso del tiratore sull’iPhone in ufficio, numero AVS salvato cifrato, ruoli con PIN proprio."],
      ["offline", "Offline allo stand", "Un portatile è server e banca dati. Se il Wi-Fi cade, i tablet conservano i colpi e li sincronizzano dopo."],
    ],
    extras: ["Consegna premi con conferma", "Classifica di gruppo", "Categorie d’età FST da U10 a VS", "Categorie d’arma FST pistola e fucile", "Fattore d’arma fucile sportivo e d’ordinanza", "Parità secondo i colpi profondi", "Rachat", "Classifica in PDF e CSV", "Ruoli e protocollo", "Backup automatico", "Licenza installabile offline", "iPad, Android, iPhone", "Installer Windows"],
  },
  einblick: {
    eyebrow: "Panoramica",
    h2: "Fatto per lo stand, non solo per l’ufficio",
    intro: "Ecco Mouche in azione. Tutte le immagini mostrano dati di esempio; l’interfaccia esiste anche in italiano.",
    buehnen: [
      { h: "Allo stand: colpo per colpo", p: "Il segretario scansiona il foglio di stand e tocca ogni colpo. Il totale appare subito, un errore si corregge con un tocco finché il programma è aperto.", li: ["Più bersagli per tablet, quelli chiusi in grigio", "Aprire il foglio di stand con codice QR o numero", "Correzioni dopo la chiusura solo dal capo stand, con motivo"], img: "warner-scheiben", alt: "Tablet del segretario con due bersagli, serie di dieci e totale 100.", cap: "Segretario con due bersagli sul tablet" },
      { h: "Classifica in diretta su ogni telefono", p: "Basta un codice QR allo stand: tiratori, accompagnatori e soci seguono la classifica in diretta, per distanza, programma, individuale o gruppo.", li: ["Senza login e senza app", "Si aggiorna a ogni programma chiuso", "In italiano, tedesco o francese"], img: "live-iphone", alt: "Classifica in diretta sull’iPhone, tiro invernale 2026 con scelta 25 m e 50 m.", cap: "Classifica in diretta sull’iPhone", hoch: true },
      { h: "In ufficio: iscrivere, stampare, fatto", p: "Il tiro si configura in pochi minuti. Poi l’ufficio iscrive, vende i programmi e stampa i fogli di stand singolarmente o in blocco.", li: ["Panoramica di tutti i fogli di stand e del loro stato", "Importazione di soci e iscrizioni online", "Stampa A4 o SIGEL LP202 (2 × A5)"], img: "buero-anlass", alt: "Vista ufficio di un tiro con maschera d’iscrizione e lista dei fogli di stand.", cap: "Ufficio: tiro con iscrizione e fogli di stand" },
      { h: "La carta resta permessa", p: "Dove si scrive ancora a mano, Mouche legge i fogli di stand. Una griglia sul foglio fa sì che il riconoscimento del testo trovi le cifre con sicurezza.", li: ["Riconoscimento locale nel browser", "Controllo e correzione prima di confermare", "Nessuna immagine lascia il portatile"], img: "standblatt-scan", alt: "Foglio di stand con griglia di riconoscimento, campi colpo per colpo e fuoco rapido, codice QR.", cap: "Foglio di stand con griglia per la scansione" },
    ],
    galerie: {
      h: "Altre viste",
      hinweis: "Scorrere lateralmente per sfogliare.",
      bilder: [
        ["rangliste", "Classifica", "Podio, risultati con distinzione e premi a colpo d’occhio.", "Classifica individuale tiro in campagna pistola 25 m con podio e distinzioni."],
        ["stichkonfiguration", "Configurazione dei programmi", "Scegliere i programmi dai modelli, combinare le distanze.", "Configurazione dei programmi, passo 2, scelta dei programmi dai modelli."],
        ["stich-bibliothek", "Biblioteca dei programmi", "Programmi tipo dalla Svizzera e dalla Germania, filtrabili.", "Area admin con biblioteca dei programmi, filtri per paese, distanza e programma."],
        ["gabenabgabe", "Consegna premi", "Consegnare i premi, il tiratore conferma sull’iPhone.", "Consegna premi con lista dei fogli di stand pronti e pulsante Pagare."],
        ["kasse", "Cassa", "Atteso, contato e differenza, al franco.", "Controllo di cassa con entrate, uscite, saldo di cassa ed eccedenza."],
        ["jahresmeisterschaft", "Campionato annuale", "I programmi mensili contano automaticamente, risultati stralciati compresi.", "Classifica del campionato annuale con risultati mensili e totale."],
        ["datenschutz-iphone", "Protezione dei dati sull’iPhone", "Il tiratore legge l’informativa e dà lui stesso il consenso.", "iPhone con informativa sulla protezione dei dati per il tiratore, a scelta DE, FR o IT."],
        ["erfassung", "Registrazione", "Tasti grandi per i colpi, anche con i guanti.", "Registrazione sul tablet con tasti da 10 a 0 e totale 43."],
        ["standblatt-lp202", "Foglio di stand SIGEL LP202", "Due fogli di stand per A4, facili da staccare.", "Foglio di stand stampato su SIGEL LP202 con codice QR e serie."],
      ],
    },
  },
  netz: {
    eyebrow: "Esercizio",
    h2: "Funziona dove si tira",
    intro: "Gli stand di tiro hanno raramente un buon Internet. Mouche non ne ha bisogno: il portatile della società è il server, tutti gli altri apparecchi si collegano al Wi-Fi dello stand.",
    svg: {
      titel: "Come Mouche è collegato in rete allo stand",
      beschreibung: "Un portatile è server con banca dati. Tramite il Wi-Fi locale si collegano i tablet allo stand, i portatili in ufficio e gli iPhone. Non serve alcuna connessione Internet.",
      laptop: "Portatile della società", laptopUnter: "Server e banca dati",
      wlan: "Wi-Fi dello stand",
      tablet: "Tablet allo stand", tabletUnter: "Segretario, capo stand",
      buero: "Ufficio e premi", bueroUnter: "Portatile o tablet",
      phone: "iPhone e telefoni", phoneUnter: "Dati, premi, diretta",
      internet: "Internet non necessario",
    },
    vorteile: [
      ["Nel browser", "Tablet e telefoni aprono Mouche nel browser. iPad, Android e iPhone, senza installare app."],
      ["Resistente ai guasti", "I colpi in attesa restano sul tablet finché la connessione torna. I backup sono automatici."],
      ["Installazione semplice", "Un programma d’installazione prepara il portatile Windows, con programma di avvio e ambiente di test."],
    ],
  },
  verein: {
    eyebrow: "Dalla pratica",
    h2: "Testato dai Pistolenschützen Hasle-Rüegsau",
    p: [
      "Mouche non nasce alla scrivania, ma allo stand di tiro. Il nostro partner pratico, i Pistolenschützen Hasle-Rüegsau nell’Emmental, usa ogni nuova funzione prima nella propria società.",
      "Ciò che non convince allo stand, in ufficio o alla consegna dei premi viene migliorato prima di arrivare ad altre società.",
    ],
    li: ["Ogni versione verificata prima in un ambiente di test della società", "I riscontri di segretari, ufficio e capo stand entrano direttamente", "Tiri veri: tiro invernale, programmi mensili e campionato annuale"],
    alt: "Classifica individuale con podio, risultati con distinzione e premi della PS Hasle-Rüegsau.",
    cap: "Classifica con dati di esempio nello stile della PS Hasle-Rüegsau",
  },
  sicherheit: {
    eyebrow: "Protezione dei dati e sicurezza",
    h2: "I dati dei vostri tiratori restano da voi",
    intro: "Mouche non salva nulla in un cloud. I dati sono sul portatile della vostra società e ognuno vede solo ciò che serve al suo ruolo.",
    schilde: [
      ["Salvato localmente", "Banca dati e backup sul portatile della società. Nessuna trasmissione a terzi."],
      ["Numero AVS cifrato", "Il numero AVS è salvato cifrato e appare solo dove serve."],
      ["Consenso digitale", "Il tiratore conferma lui stesso l’informativa sulla protezione dei dati sull’iPhone, in italiano, tedesco o francese."],
      ["Ruoli con PIN", "Ufficio, segretario, capo stand, premi e admin hanno accessi propri. Ogni modifica viene protocollata."],
      ["Verificato secondo OWASP Top 10", "Ogni nuova versione è verificata secondo l’OWASP Top 10. Le lacune trovate vengono corrette senza complicare il lavoro allo stand."],
      ["Questo sito senza cookie", "Nessun cookie, nessuna pubblicità, nessun font esterno. Le visite sono contate solo in forma anonima, senza profili."],
    ],
  },
  preise: {
    eyebrow: "Prezzi",
    h2: "Iniziare in piccolo, crescere con la società",
    intro: "Mouche si prova senza licenza con tutte le funzioni. Per l’uso completo della società esiste una licenza annuale.",
    free: { name: "Mouche Free", betrag: "CHF 0", einheit: "", li: ["Tutte le funzioni", "Fino a 10 tiratori", "2 tiri all’anno", "3 programmi per tiro"], cta: "Richiedere Free", betreff: "Mouche Free" },
    lizenz: { band: "Per le società", name: "Licenza società", betrag: "Su richiesta", einheit: "all’anno", li: ["Tutte le funzioni", "Tiratori, tiri e programmi illimitati", "Legata alla società, non all’apparecchio", "Installabile offline, valida fino al 31 dicembre"], cta: "Richiedere un’offerta", betreff: "Offerta licenza società Mouche" },
    voraus: {
      h: "Cosa serve alla vostra società",
      items: [
        ["Portatile server", "Windows 10 o 11, 64 bit, 4 GB di RAM consigliati, Chrome o Edge."],
        ["Wi-Fi allo stand", "Basta un semplice router Wi-Fi. Internet non è necessario."],
        ["Tablet e telefoni", "iPad, tablet Android o iPhone con browser aggiornato (iOS 16.4 o superiore)."],
      ],
    },
  },
  faq: {
    eyebrow: "Domande",
    h2: "Domande frequenti",
    fragen: [
      ["Quando sarà disponibile Mouche?", "Mouche è in fase di sviluppo e sarà pubblicato a breve. Ogni versione è testata prima dai Pistolenschützen Hasle-Rüegsau. Scriveteci e vi avviseremo appena Mouche sarà disponibile per altre società."],
      ["Serve Internet allo stand di tiro?", "No. Mouche funziona su un portatile della società. Tablet e telefoni si collegano al Wi-Fi locale. Solo chi vuole pubblicare la classifica anche online ha bisogno di una connessione."],
      ["Bisogna installare un’app?", "No. Mouche funziona nel browser di ogni tablet e telefono. Si installa solo il server sul portatile Windows, con un programma d’installazione."],
      ["Cosa succede se il Wi-Fi cade?", "I tablet conservano i colpi registrati e li inviano appena la connessione torna. Non si perde nulla."],
      ["Possiamo riprodurre i nostri programmi?", "Sì. Programmi con serie, numero di colpi, valutazioni, limiti di distinzione, tassa, rachat e premi si registrano liberamente. Molti programmi comuni esistono come modelli nella biblioteca."],
      ["Quali lingue parla Mouche?", "L’app esiste in tedesco, francese e italiano. Ogni utente sceglie la propria lingua, anche il tiratore per l’informativa sulla protezione dei dati."],
      ["Dove sono salvati i nostri dati?", "Esclusivamente sul portatile della vostra società. Mouche crea backup automatici. Non abbiamo alcun accesso ai vostri dati."],
      ["Per quali distanze è pensato Mouche?", "Per la pistola 25 m e 50 m e per il fucile 300 m. Al fucile Mouche conosce le categorie A (fucile standard e fucile libero), D (moschetto, Fass 57-03) ed E (Fass 90, Fass 57-02), il tiro in campagna sul bersaglio B4 e le carte corona per arma. Le classifiche si possono separare per categoria d’arma. Il programma obbligatorio segue l’ordinanza del DDPS sul tiro, il tiro in campagna e il programma obbligatorio si svolgono senza gruppi. Pistola e fucile sono moduli separati: ogni tiro appartiene a un modulo, il portatile dell’ufficio li gestisce entrambi in parallelo."],
      ["Valgono le regole della Federazione sportiva svizzera di tiro?", "Categorie d’età, categorie d’arma e classifica in caso di parità seguono i regolamenti della FST. Regole diverse di un piano di tiro si possono scegliere per ogni tiro."],
      ["Come possiamo provare Mouche?", "Scriveteci. Vi mostriamo volentieri Mouche su un portatile e vi ricontattiamo appena la versione Free sarà pronta per un tiro di prova."],
    ],
  },
  kontakt: {
    eyebrow: "Contatto",
    h2: "Pronti per il prossimo tiro?",
    p: "Domande, una dimostrazione o un’offerta per la vostra società: scriveteci (in italiano, tedesco o francese), rispondiamo personalmente.",
    cta: "Scrivere un’e-mail",
    betreff: "Richiesta Mouche",
  },
  fuss: { claim: "Software per i tiri delle società di tiro svizzere. Iscrizione, tiro, classifica.", rechtliches: "Note legali", impressum: "Colophon", datenschutz: "Protezione dei dati", sprache: "Lingua", ort: "Rüegsauschachen, Svizzera", ohneCookies: "Senza cookie, visite contate in forma anonima." },
  notfound: { h1: "Pagina non trovata", p: "Questa pagina non esiste (più).", cta: "Pagina iniziale" },

  impressum: {
    titel: "Colophon",
    beschreibung: "Colophon del sito mouche-app.ch.",
    html: (t) => `
    <h1>Colophon</h1>
    <p class="stand">Traduzione della versione tedesca; in caso di divergenze fa fede la versione tedesca.</p>
    <h2>Gestore e responsabile</h2>
    <address>
      ${t.betreiber.name}<br>
      ${t.betreiber.strasse}<br>
      ${t.betreiber.ort}<br>
      ${t.betreiber.land}<br>
      E-mail: <a href="mailto:${t.email}">${t.email}</a>
    </address>
    <h2>Esclusione di responsabilità</h2>
    <p>I contenuti di questo sito sono redatti con la massima cura. Non si garantisce tuttavia la loro correttezza, completezza e attualità. Nella misura consentita dalla legge, è esclusa ogni responsabilità per danni materiali o immateriali derivanti dall’accesso, dall’uso o dal mancato uso delle informazioni pubblicate.</p>
    <p>Le indicazioni su funzioni e prezzi sono senza impegno. Fanno fede le condizioni convenute di volta in volta.</p>
    <h2>Link ad altri siti</h2>
    <p>Dei contenuti dei siti esterni citati sono responsabili esclusivamente i rispettivi gestori.</p>
    <h2>Diritti d’autore</h2>
    <p>Testi, immagini, loghi e grafica di questo sito appartengono al gestore, salvo indicazione contraria. Ogni uso al di là dei limiti del diritto d’autore richiede il consenso scritto. I font Inter e Barlow Semi Condensed sono sotto licenza SIL Open Font License.</p>
    <h2>Marchi</h2>
    <p>I nomi citati come Swiss Shooting (FST), SIGEL, iPhone, iPad, Android e Windows sono marchi dei rispettivi titolari. Mouche non ha alcun legame con queste aziende e federazioni. Le schermate mostrano dati di esempio.</p>
    <h2>Protezione dei dati</h2>
    <p>Vedi la <a href="datenschutz.html">dichiarazione sulla protezione dei dati</a>.</p>
    <p class="stand">Stato: ${STAND}</p>`,
  },

  datenschutz: {
    titel: "Dichiarazione sulla protezione dei dati",
    beschreibung: "Dichiarazione sulla protezione dei dati del sito mouche-app.ch secondo la legge svizzera sulla protezione dei dati (LPD), con indicazioni sul RGPD.",
    html: (t) => `
    <h1>Dichiarazione sulla protezione dei dati</h1>
    <p class="stand">Traduzione della versione tedesca; in caso di divergenze fa fede la versione tedesca.</p>
    <p>Questa dichiarazione informa su quali dati personali vengono trattati durante la visita di <strong>mouche-app.ch</strong>. Si basa sulla legge federale sulla protezione dei dati (LPD) e tiene conto del regolamento generale sulla protezione dei dati dell’UE (RGPD) nella misura in cui è applicabile.</p>

    <h2>1. Titolare del trattamento</h2>
    <address>${t.betreiber.name}, ${t.betreiber.strasse}, ${t.betreiber.ort}, ${t.betreiber.land}<br>E-mail: <a href="mailto:${t.email}">${t.email}</a></address>

    <h2>2. L’essenziale in breve</h2>
    <ul>
      <li>Nessun cookie, nessun servizio di pubblicità, nessun profilo dei visitatori.</li>
      <li>Le visite sono contate in forma anonima con GoatCounter (vedi cifra 5).</li>
      <li>Nessun modulo: contatto solo per e-mail.</li>
      <li>Font, immagini, stili e script sono caricati esclusivamente da mouche-app.ch, mai da terzi.</li>
      <li>L’hosting genera protocolli del server tecnicamente necessari (vedi cifra 3).</li>
    </ul>

    <h2>3. Hosting e protocolli del server</h2>
    <p>Il sito è fornito tramite <strong>GitHub Pages</strong> di GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, Stati Uniti. Alla visita di una pagina GitHub tratta dati tecnicamente necessari, in particolare l’indirizzo IP, data e ora, l’indirizzo richiamato, il browser e il sistema operativo. Questi dati servono a fornire il sito, a difendersi da attacchi e a garantirne il funzionamento. Noi stessi non riceviamo protocolli con indirizzi IP.</p>
    <p>Dati personali possono così essere comunicati negli Stati Uniti. Dal 15 settembre 2024 il Consiglio federale riconosce un livello di protezione adeguato per le aziende certificate secondo lo Swiss-U.S. Data Privacy Framework. Nella sua informativa sulla privacy GitHub fa riferimento al Data Privacy Framework e utilizza inoltre clausole contrattuali standard. Maggiori informazioni: <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener noreferrer">informativa sulla privacy di GitHub</a>.</p>

    <h2>4. Contatto per e-mail</h2>
    <p>Se ci scrivete un’e-mail, trattiamo il vostro indirizzo, il vostro nome e il contenuto del messaggio per rispondere alla richiesta ed eventualmente allestire un’offerta. Le e-mail sono salvate in una casella Microsoft 365, ottenuta tramite Hostfactory SA (Microsoft Ireland Operations Ltd., dati conservati in centri di calcolo in Svizzera). Conserviamo la corrispondenza per il tempo necessario alla richiesta e agli obblighi legali di conservazione.</p>

    <h2>5. Nessun cookie, conteggio anonimo delle visite</h2>
    <p>Questo sito non imposta cookie, non usa la memoria locale del browser e non integra contenuti di terzi (nessun font esterno, mappe, video o pulsanti social).</p>
    <p>Per capire come viene usato il sito contiamo le visite con <strong>GoatCounter</strong>, un servizio di Martin Tournoij (Irlanda), gestito su server di Hetzner Online GmbH in Germania e Finlandia. Il vostro browser trasmette la pagina visitata, il dominio del sito di provenienza o una sigla contenuta nel link (p. es. di un volantino), la larghezza dello schermo, quali sezioni della pagina iniziale vengono visualizzate e se viene cliccato un link e-mail. Come per ogni connessione, il servizio vede inoltre l’indirizzo IP, il browser, il sistema operativo e la lingua.</p>
    <p>Secondo GoatCounter l’indirizzo IP non viene salvato. Serve solo a determinare approssimativamente il Paese o la regione e a riconoscere più accessi come un’unica visita, nella memoria di lavoro e per al massimo otto ore. Vediamo solo cifre aggregate e non possiamo identificarvi. Se il vostro browser invia «Do Not Track» o «Global Privacy Control», non viene contato nulla. Maggiori informazioni: <a href="https://www.goatcounter.com/help/privacy" rel="noopener noreferrer">informazioni di GoatCounter sulla protezione dei dati</a>.</p>

    <h2>6. Il software Mouche</h2>
    <p>Questa dichiarazione riguarda solo il sito web. Il software Mouche funziona localmente su un apparecchio della rispettiva società. La società è responsabile dei dati dei tiratori e delle tiratrici trattati in esso. Non vi abbiamo alcun accesso.</p>

    <h2>7. I vostri diritti</h2>
    <p>Secondo la LPD avete il diritto di ottenere informazioni sui vostri dati personali, di far rettificare dati inesatti, di farli cancellare, di opporvi a un trattamento e di ottenere la consegna o la trasmissione dei vostri dati. Scrivete a <a href="mailto:${t.email}">${t.email}</a>. Possiamo chiedere una prova d’identità.</p>
    <p>Potete inoltre presentare reclamo all’Incaricato federale della protezione dei dati e della trasparenza (IFPDT), Feldeggweg 1, 3003 Berna, <a href="https://www.edoeb.admin.ch/it" rel="noopener noreferrer">www.edoeb.admin.ch</a>.</p>

    <h2>8. Indicazioni per persone nell’UE e nello SEE</h2>
    <p>Nella misura in cui si applica il RGPD, il trattamento dei protocolli del server si basa sul nostro legittimo interesse a un funzionamento sicuro e stabile del sito, il conteggio anonimo delle visite sul nostro legittimo interesse a migliorare il sito (in entrambi i casi art. 6 par. 1 lett. f RGPD) e il trattamento delle vostre e-mail sulla risposta alla richiesta o su misure precontrattuali (art. 6 par. 1 lett. b e f RGPD). Disponete dei diritti degli art. 15–21 RGPD, in particolare accesso, rettifica, cancellazione, limitazione, portabilità e opposizione. Potete presentare reclamo a un’autorità di controllo del vostro Stato di residenza.</p>

    <h2>9. Modifiche</h2>
    <p>Adeguiamo questa dichiarazione quando il sito o la situazione giuridica cambiano. Fa fede la versione qui pubblicata.</p>
    <p class="stand">Stato: ${STAND}</p>`,
  },
};

// Français. Termes métier selon docs/SPRACHEN.md de l'application.
import de from "./de.mjs";
const { email, betreiber } = de;
const STAND = "27 décembre 2026";

export default {
  htmlLang: "fr-CH",
  hreflang: "fr",
  ogLocale: "fr_CH",
  sprachname: "Français",
  email,
  betreiber: { ...betreiber, land: "Suisse" },
  hinweis: { text: "Mouche est en développement et sera bientôt disponible.", cta: "Être informé", betreff: "Merci de m’informer dès que Mouche est disponible" },
  meta: {
    title: "Mouche · Logiciel pour les tirs, de la passe au classement",
    description: "Mouche numérise les tirs des sociétés de tir suisses : créer les passes, inscrire, saisir les coups au stand, classement en direct, caisse. Fonctionne hors ligne au stand de tir.",
  },
  nav: { funktionen: "Fonctions", einblick: "Aperçu", verein: "Société test", preise: "Prix", faq: "Questions", kontakt: "Contact", menue: "Menu", label: "Navigation principale", sprache: "Choisir la langue", sprung: "Aller au contenu", start: "Mouche, page d’accueil" },
  hero: {
    eyebrow: "Inscription · Tir · Classement",
    h1: "Chaque coup compte.<br>Mouche compte avec vous.",
    lead: "Le logiciel pour les tirs des sociétés de tir suisses : du plan de tir à l’inscription et à la feuille de stand, jusqu’au classement en direct. Un ordinateur portable au stand suffit, sans Internet.",
    cta1: "Être informé",
    cta2: "Voir les fonctions",
    marken: ["Hors ligne au stand", "Les données restent à la société", "Interface DE · FR · IT", "Développé dans l’Emmental"],
    live: "Classement en direct",
    altTv: "Classement en direct de Mouche sur un grand écran au stand de tir, tir d’hiver 25 m.",
    altLaptop: "Classement en direct de Mouche sur l’ordinateur portable, classement individuel tir d’hiver 50 m.",
    altPhone: "Classement en direct de Mouche sur l’iPhone, en français, avec choix de la distance et de la passe.",
  },
  zahlenLabel: "Mouche en chiffres",
  zahlen: [["0", "Internet nécessaire au stand"], ["1", "ordinateur comme serveur"], ["3", "langues dans l’application"], ["10", "tireurs gratuits"]],
  ablauf: {
    eyebrow: "Déroulement",
    h2: "Un seul système pour tout le tir",
    intro: "Bureau, stand, remise des prix et caisse travaillent avec les mêmes données. Plus de feuilles de stand à recopier, plus de listes Excel le soir.",
    schritte: [
      ["Créer les passes", "Plan de tir avec séries, nombre de coups, limites de distinction, finance de passe et prix, en trois étapes, au besoin depuis la bibliothèque de passes."],
      ["Inscrire", "Saisir ou importer les tireurs au bureau, vendre les passes et imprimer la feuille de stand avec code QR."],
      ["Tirer", "Le secrétaire scanne le code QR et saisit les coups un par un sur la tablette."],
      ["Classer", "Les classements se construisent en continu selon les règles de la FST, séparés par distance et catégorie d’arme, et sont visibles en direct sur chaque téléphone."],
      ["Clôturer", "Remettre les prix, contrôler la caisse, imprimer le classement. Terminé."],
    ],
  },
  funktionen: {
    eyebrow: "Fonctions",
    h2: "Tout ce dont un tir a besoin",
    intro: "Mouche est conçu par des tireurs pour des tireurs. Chaque fonction est pensée pour l’agitation du stand : grands boutons, chiffres clairs, peu de clics.",
    extrasLabel: "Autres fonctions",
    karten: [
      ["stich", "Création des passes", "Assistant pour le tir et les passes, avec un module pour le pistolet 25/50 m et un pour le fusil 300 m, modèles de la bibliothèque de passes, passes mensuelles et championnat annuel avec plan annuel."],
      ["anmeldung", "Inscription et feuille de stand", "Inscrire les tireurs ou les importer depuis la liste des membres et l’inscription en ligne. Feuille de stand avec code QR en A4 ou SIGEL LP202."],
      ["stand", "Tir au stand", "Le secrétaire gère plusieurs cibles sur une tablette, saisit chaque coup et clôture la passe. Corrections uniquement par le chef de stand."],
      ["live", "Classement en direct", "Tireurs et public voient le classement sur leur propre téléphone via code QR, sans connexion, avec mises à jour immédiates."],
      ["scan", "Scan des feuilles de stand", "Scanner les feuilles remplies à la main : Mouche lit les coups par reconnaissance de texte directement dans le navigateur, sans cloud."],
      ["kasse", "Caisse", "Montant attendu selon finances de passe et prix remis, écritures propres, contrôle de caisse avec aide au comptage et compte de résultat."],
      ["datenschutz", "Protection des données", "Consentement du tireur sur l’iPhone au bureau, numéro AVS enregistré chiffré, rôles avec PIN propre."],
      ["offline", "Hors ligne au stand", "Un ordinateur portable est serveur et base de données. Si le Wi-Fi tombe, les tablettes gardent les coups et les synchronisent ensuite."],
    ],
    extras: ["Remise des prix avec confirmation", "Classement de groupes", "Catégories d’âge FST U10 à SV", "Catégories d’arme FST pistolet et fusil", "Facteur d’arme fusil de sport et d’ordonnance", "Égalité selon les coups profonds", "Rachats", "Classement en PDF et CSV", "Rôles et journal", "Sauvegarde automatique", "Licence importable hors ligne", "iPad, Android, iPhone", "Installateur Windows"],
  },
  einblick: {
    eyebrow: "Aperçu",
    h2: "Conçu pour le stand, pas seulement pour le bureau",
    intro: "Voici Mouche en action. Toutes les images montrent des données d’exemple ; l’interface existe aussi en français.",
    buehnen: [
      { h: "Au stand : coup par coup", p: "Le secrétaire scanne la feuille de stand et touche chaque coup. Le total s’affiche aussitôt, une erreur se corrige d’un geste tant que la passe est ouverte.", li: ["Plusieurs cibles par tablette, les terminées en gris", "Ouvrir la feuille de stand par code QR ou numéro", "Corrections après clôture uniquement par le chef de stand, avec motif"], img: "warner-scheiben", alt: "Tablette du secrétaire avec deux cibles, séries de dix et total 100.", cap: "Secrétaire avec deux cibles sur la tablette" },
      { h: "Classement en direct sur chaque téléphone", p: "Un code QR au stand suffit : tireurs, accompagnants et membres suivent le classement en direct, par distance, passe, individuel ou groupe.", li: ["Sans connexion ni application", "Mis à jour à chaque passe clôturée", "En français, allemand ou italien"], img: "live-iphone", alt: "Classement en direct en français sur l’iPhone, tir d’hiver 2026.", cap: "Classement en direct sur l’iPhone", hoch: true },
      { h: "Au bureau : inscrire, imprimer, c’est fait", p: "Le tir est configuré en quelques minutes. Ensuite, le bureau inscrit, vend les passes et imprime les feuilles de stand une à une ou en lot.", li: ["Vue d’ensemble de toutes les feuilles de stand et de leur état", "Import des membres et des inscriptions en ligne", "Impression A4 ou SIGEL LP202 (2 × A5)"], img: "buero-anlass", alt: "Vue bureau d’un tir avec masque d’inscription et liste des feuilles de stand.", cap: "Bureau : tir avec inscription et feuilles de stand" },
      { h: "Le papier reste permis", p: "Là où l’on écrit encore à la main, Mouche lit les feuilles de stand. Une grille sur la feuille permet à la reconnaissance de texte de trouver les chiffres en toute sécurité.", li: ["Reconnaissance locale dans le navigateur", "Contrôle et correction avant reprise", "Aucune image ne quitte l’ordinateur"], img: "standblatt-scan", alt: "Feuille de stand avec grille de reconnaissance, cases coup par coup et feu rapide, code QR.", cap: "Feuille de stand avec grille pour le scan" },
    ],
    galerie: {
      h: "Autres vues",
      hinweis: "Glisser ou défiler latéralement pour parcourir.",
      bilder: [
        ["rangliste", "Classement", "Podium, résultats avec distinction en un coup d’œil.", "Classement individuel tir en campagne pistolet 25 m avec podium et distinctions."],
        ["stichkonfiguration", "Configuration des passes", "Choisir les passes parmi les modèles, combiner les distances.", "Configuration des passes, étape 2, choix des passes depuis les modèles."],
        ["stich-bibliothek", "Bibliothèque de passes", "Passes types de Suisse et d’Allemagne, filtrables.", "Espace admin avec bibliothèque de passes, filtres par pays, distance et programme."],
        ["gabenabgabe", "Remise des prix", "Remettre les prix, le tireur confirme sur l’iPhone.", "Remise des prix avec liste des feuilles de stand prêtes et bouton Payer."],
        ["kasse", "Caisse", "Attendu, compté et différence, au franc près.", "Contrôle de caisse avec recettes, dépenses, état de caisse et excédent."],
        ["jahresmeisterschaft", "Championnat annuel", "Les passes mensuelles comptent automatiquement, résultats biffés compris.", "Classement du championnat annuel avec résultats mensuels et total."],
        ["datenschutz-iphone", "Protection des données sur l’iPhone", "Le tireur lit l’information et donne lui-même son accord.", "iPhone avec information sur la protection des données pour le tireur, au choix DE, FR ou IT."],
        ["erfassung", "Saisie", "De grandes touches pour les coups, même avec des gants.", "Saisie sur tablette avec touches 10 à 0 et total 43."],
        ["standblatt-lp202", "Feuille de stand SIGEL LP202", "Deux feuilles de stand par A4, faciles à détacher.", "Feuille de stand imprimée sur SIGEL LP202 avec code QR et séries."],
      ],
    },
  },
  netz: {
    eyebrow: "Exploitation",
    h2: "Fonctionne là où l’on tire",
    intro: "Les stands de tir ont rarement un bon Internet. Mouche n’en a pas besoin : l’ordinateur de la société est le serveur, tous les autres appareils se connectent au Wi-Fi du stand.",
    svg: {
      titel: "Comment Mouche est mis en réseau au stand",
      beschreibung: "Un ordinateur portable est serveur avec base de données. Via le Wi-Fi local se connectent les tablettes au stand, les ordinateurs du bureau et les iPhones. Aucune connexion Internet n’est nécessaire.",
      laptop: "Ordinateur de la société", laptopUnter: "Serveur et base de données",
      wlan: "Wi-Fi du stand",
      tablet: "Tablettes au stand", tabletUnter: "Secrétaire, chef de stand",
      buero: "Bureau et prix", bueroUnter: "Ordinateur ou tablette",
      phone: "iPhones et téléphones", phoneUnter: "Données, prix, direct",
      internet: "Internet pas nécessaire",
    },
    vorteile: [
      ["Dans le navigateur", "Tablettes et téléphones ouvrent Mouche dans le navigateur. iPad, Android et iPhone, sans installer d’application."],
      ["Résistant aux pannes", "Les coups en attente restent sur la tablette jusqu’au retour de la connexion. Les sauvegardes sont automatiques."],
      ["Installation simple", "Un programme d’installation prépare l’ordinateur Windows, avec programme de démarrage et environnement de test."],
    ],
  },
  verein: {
    eyebrow: "Sur le terrain",
    h2: "Testé chez les Pistolenschützen Hasle-Rüegsau",
    p: [
      "Mouche ne naît pas derrière un bureau, mais au stand de tir. Notre partenaire de terrain, les Pistolenschützen Hasle-Rüegsau dans l’Emmental, utilise chaque nouvelle fonction d’abord dans sa propre société.",
      "Ce qui ne fait pas ses preuves au stand, au bureau ou à la remise des prix est amélioré avant d’arriver dans d’autres sociétés.",
    ],
    li: ["Chaque version d’abord vérifiée dans un environnement de test de la société", "Les retours des secrétaires, du bureau et du chef de stand sont intégrés directement", "De vrais tirs : tir d’hiver, passes mensuelles et championnat annuel"],
    alt: "Classement individuel avec podium, résultats avec distinction et récompenses de la PS Hasle-Rüegsau.",
    cap: "Classement avec données d’exemple dans le style de la PS Hasle-Rüegsau",
  },
  sicherheit: {
    eyebrow: "Protection des données et sécurité",
    h2: "Les données de vos tireurs restent chez vous",
    intro: "Mouche n’enregistre rien dans un cloud. Les données se trouvent sur l’ordinateur de votre société, et chacun ne voit que ce dont son rôle a besoin.",
    schilde: [
      ["Enregistré localement", "Base de données et sauvegardes sur l’ordinateur de la société. Aucune transmission à des tiers."],
      ["Numéro AVS chiffré", "Le numéro AVS est enregistré chiffré et n’apparaît que là où il est nécessaire."],
      ["Consentement numérique", "Le tireur confirme lui-même l’information sur la protection des données sur l’iPhone, en français, allemand ou italien."],
      ["Rôles avec PIN", "Bureau, secrétaire, chef de stand, prix et admin ont des accès propres. Chaque modification est journalisée."],
      ["Vérifié selon l’OWASP Top 10", "Chaque nouvelle version est vérifiée selon l’OWASP Top 10. Les failles trouvées sont corrigées sans compliquer le travail au stand."],
      ["Ce site sans cookies", "Pas de cookies, pas de publicité, pas de polices externes. Les visites sont comptées de façon anonyme, sans profils."],
    ],
  },
  preise: {
    eyebrow: "Prix",
    h2: "Commencer petit, grandir avec la société",
    intro: "Mouche s’essaie sans licence avec toutes les fonctions. Pour l’usage complet de la société, il existe une licence annuelle.",
    free: { name: "Mouche Free", betrag: "CHF 0", einheit: "", li: ["Toutes les fonctions", "Jusqu’à 10 tireurs", "2 tirs par année", "3 passes par tir"], cta: "Demander Free", betreff: "Mouche Free" },
    lizenz: { band: "Pour les sociétés", name: "Licence société", betrag: "Sur demande", einheit: "par année", li: ["Toutes les fonctions", "Tireurs, tirs et passes illimités", "Liée à la société, pas à l’appareil", "Importable hors ligne, valable jusqu’au 31 décembre"], cta: "Demander une offre", betreff: "Offre licence société Mouche" },
    voraus: {
      h: "Ce dont votre société a besoin",
      items: [
        ["Ordinateur serveur", "Windows 10 ou 11, 64 bits, 4 Go de RAM recommandés, Chrome ou Edge."],
        ["Wi-Fi au stand", "Un simple routeur Wi-Fi suffit. Internet n’est pas nécessaire."],
        ["Tablettes et téléphones", "iPad, tablette Android ou iPhone avec navigateur récent (iOS 16.4 ou plus)."],
      ],
    },
  },
  faq: {
    eyebrow: "Questions",
    h2: "Questions fréquentes",
    fragen: [
      ["Quand Mouche sera-t-il disponible ?", "Mouche est en développement et sera bientôt publié. Chaque version est d’abord testée chez les Pistolenschützen Hasle-Rüegsau. Écrivez-nous et nous vous informerons dès que Mouche sera disponible pour d’autres sociétés."],
      ["Faut-il Internet au stand de tir ?", "Non. Mouche fonctionne sur un ordinateur de la société. Tablettes et téléphones se connectent au Wi-Fi local. Seul celui qui veut publier le classement en ligne a besoin d’une connexion."],
      ["Faut-il installer une application ?", "Non. Mouche fonctionne dans le navigateur de chaque tablette et téléphone. Seul le serveur est installé sur l’ordinateur Windows, avec un programme d’installation."],
      ["Que se passe-t-il si le Wi-Fi tombe ?", "Les tablettes gardent les coups saisis et les envoient dès le retour de la connexion. Rien ne se perd."],
      ["Pouvons-nous reproduire nos propres passes ?", "Oui. Passes avec séries, nombre de coups, évaluations, limites de distinction, finance de passe, rachats et prix se saisissent librement. De nombreux programmes courants existent comme modèles dans la bibliothèque."],
      ["Quelles langues Mouche parle-t-il ?", "L’application existe en allemand, français et italien. Chaque utilisateur choisit sa langue, le tireur aussi pour l’information sur la protection des données."],
      ["Où nos données sont-elles enregistrées ?", "Uniquement sur l’ordinateur de votre société. Mouche crée automatiquement des sauvegardes. Nous n’avons aucun accès à vos données."],
      ["Pour quelles distances Mouche est-il conçu ?", "Pour le pistolet 25 m et 50 m et pour le fusil 300 m. Au fusil, Mouche connaît les catégories A (fusil standard et fusil libre), D (mousqueton, Fass 57-03) et E (Fass 90, Fass 57-02), le tir en campagne sur la cible B4 et les cartes-couronne par arme. Les classements peuvent être séparés par catégorie d’arme. Le programme obligatoire suit l’ordonnance du DDPS sur le tir, le tir en campagne et le programme obligatoire se tirent sans groupes. Pistolet et fusil sont des modules séparés : chaque tir appartient à un module, l’ordinateur du bureau gère les deux en parallèle."],
      ["Les règles de la Fédération sportive suisse de tir s’appliquent-elles ?", "Catégories d’âge, catégories d’arme et classement en cas d’égalité suivent les règlements de la FST. Des règles différentes d’un plan de tir peuvent être choisies par tir."],
      ["Comment essayer Mouche ?", "Écrivez-nous. Nous vous montrons volontiers Mouche sur un ordinateur et vous recontactons dès que la version Free est prête pour un tir d’essai."],
    ],
  },
  kontakt: {
    eyebrow: "Contact",
    h2: "Prêts pour le prochain tir ?",
    p: "Questions, démonstration ou offre pour votre société : écrivez-nous (en français, allemand ou italien), nous répondons personnellement.",
    cta: "Écrire un e-mail",
    betreff: "Demande Mouche",
  },
  fuss: { claim: "Logiciel pour les tirs des sociétés de tir suisses. Inscription, tir, classement.", rechtliches: "Informations légales", impressum: "Mentions légales", datenschutz: "Protection des données", sprache: "Langue", ort: "Rüegsauschachen, Suisse", ohneCookies: "Sans cookies, visites comptées de façon anonyme." },
  notfound: { h1: "Page introuvable", p: "Cette page n’existe pas (ou plus).", cta: "Page d’accueil" },

  impressum: {
    titel: "Mentions légales",
    beschreibung: "Mentions légales du site mouche-app.ch.",
    html: (t) => `
    <h1>Mentions légales</h1>
    <p class="stand">Traduction de la version allemande ; en cas de divergence, la version allemande fait foi.</p>
    <h2>Exploitant et responsable</h2>
    <address>
      ${t.betreiber.name}<br>
      ${t.betreiber.strasse}<br>
      ${t.betreiber.ort}<br>
      ${t.betreiber.land}<br>
      E-mail : <a href="mailto:${t.email}">${t.email}</a>
    </address>
    <h2>Exclusion de responsabilité</h2>
    <p>Les contenus de ce site sont élaborés avec le plus grand soin. Aucune garantie n’est toutefois donnée quant à leur exactitude, exhaustivité et actualité. Dans la mesure permise par la loi, toute responsabilité pour des dommages matériels ou immatériels résultant de l’accès, de l’utilisation ou de la non-utilisation des informations publiées est exclue.</p>
    <p>Les indications sur les fonctions et les prix sont sans engagement. Les conditions convenues dans chaque cas font foi.</p>
    <h2>Liens vers d’autres sites</h2>
    <p>Les exploitants des sites externes référencés sont seuls responsables de leurs contenus.</p>
    <h2>Droits d’auteur</h2>
    <p>Textes, images, logos et graphisme de ce site appartiennent à l’exploitant, sauf mention contraire. Toute utilisation au-delà des limites du droit d’auteur requiert un accord écrit. Les polices Inter et Barlow Semi Condensed sont sous licence SIL Open Font License.</p>
    <h2>Marques</h2>
    <p>Les noms cités tels que Swiss Shooting (FST), SIGEL, iPhone, iPad, Android et Windows sont des marques de leurs titulaires respectifs. Mouche n’a aucun lien avec ces entreprises et fédérations. Les captures d’écran montrent des données d’exemple.</p>
    <h2>Protection des données</h2>
    <p>Voir la <a href="datenschutz.html">déclaration de protection des données</a>.</p>
    <p class="stand">État : ${STAND}</p>`,
  },

  datenschutz: {
    titel: "Déclaration de protection des données",
    beschreibung: "Déclaration de protection des données du site mouche-app.ch selon la loi suisse sur la protection des données (LPD), avec indications relatives au RGPD.",
    html: (t) => `
    <h1>Déclaration de protection des données</h1>
    <p class="stand">Traduction de la version allemande ; en cas de divergence, la version allemande fait foi.</p>
    <p>Cette déclaration indique quelles données personnelles sont traitées lors de la visite de <strong>mouche-app.ch</strong>. Elle se fonde sur la loi fédérale sur la protection des données (LPD) et tient compte du règlement général sur la protection des données de l’UE (RGPD) dans la mesure où il est applicable.</p>

    <h2>1. Responsable</h2>
    <address>${t.betreiber.name}, ${t.betreiber.strasse}, ${t.betreiber.ort}, ${t.betreiber.land}<br>E-mail : <a href="mailto:${t.email}">${t.email}</a></address>

    <h2>2. L’essentiel en bref</h2>
    <ul>
      <li>Pas de cookies, aucun service de publicité, aucun profil de visiteurs.</li>
      <li>Les visites sont comptées de façon anonyme avec GoatCounter (voir chiffre 5).</li>
      <li>Pas de formulaires : contact uniquement par e-mail.</li>
      <li>Polices, images, styles et scripts sont chargés uniquement depuis mouche-app.ch, jamais depuis des tiers.</li>
      <li>L’hébergement génère des journaux de serveur techniquement nécessaires (voir chiffre 3).</li>
    </ul>

    <h2>3. Hébergement et journaux de serveur</h2>
    <p>Le site est fourni via <strong>GitHub Pages</strong> de GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis. Lors de l’appel d’une page, GitHub traite des données techniquement nécessaires, notamment l’adresse IP, la date et l’heure, l’adresse appelée, le navigateur et le système d’exploitation. Ces données servent à fournir le site, à se défendre contre les attaques et à garantir l’exploitation. Nous ne recevons nous-mêmes aucun journal contenant des adresses IP.</p>
    <p>Des données personnelles peuvent ainsi être communiquées aux États-Unis. Depuis le 15 septembre 2024, le Conseil fédéral reconnaît un niveau de protection adéquat pour les entreprises certifiées selon le Swiss-U.S. Data Privacy Framework. Dans sa déclaration de confidentialité, GitHub se réfère au Data Privacy Framework et utilise en outre des clauses contractuelles types. Plus d’informations : <a href="https://docs.github.com/fr/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener noreferrer">déclaration de confidentialité de GitHub</a>.</p>

    <h2>4. Contact par e-mail</h2>
    <p>Si vous nous écrivez un e-mail, nous traitons votre adresse, votre nom et le contenu de votre message afin de répondre à votre demande et, le cas échéant, d’établir une offre. Les e-mails sont enregistrés dans une boîte aux lettres Microsoft 365, obtenue via Hostfactory SA (Microsoft Ireland Operations Ltd., données stockées dans des centres de calcul en Suisse). Nous conservons la correspondance aussi longtemps que nécessaire pour la demande et les obligations légales de conservation.</p>

    <h2>5. Pas de cookies, comptage anonyme des visites</h2>
    <p>Ce site ne dépose aucun cookie, n’utilise pas le stockage local du navigateur et n’intègre aucun contenu de tiers (pas de polices externes, cartes, vidéos ni boutons de réseaux sociaux).</p>
    <p>Pour savoir comment le site est utilisé, nous comptons les visites avec <strong>GoatCounter</strong>, un service de Martin Tournoij (Irlande), exploité sur des serveurs de Hetzner Online GmbH en Allemagne et en Finlande. Votre navigateur transmet la page consultée, le domaine du site d’origine ou un code contenu dans le lien (p. ex. d’un dépliant), la largeur de l’écran, les sections de la page d’accueil affichées et le fait qu’un lien e-mail a été cliqué. Comme pour toute connexion, le service voit aussi l’adresse IP, le navigateur, le système d’exploitation et la langue.</p>
    <p>Selon GoatCounter, l’adresse IP n’est pas enregistrée. Elle sert uniquement à déterminer approximativement le pays ou la région et à reconnaître, en mémoire vive et pendant huit heures au maximum, plusieurs consultations comme une seule visite. Nous ne voyons que des chiffres agrégés et ne pouvons pas vous identifier. Si votre navigateur envoie « Do Not Track » ou « Global Privacy Control », rien n’est compté. Plus d’informations : <a href="https://www.goatcounter.com/help/privacy" rel="noopener noreferrer">informations de GoatCounter sur la protection des données</a>.</p>

    <h2>6. Le logiciel Mouche</h2>
    <p>Cette déclaration concerne uniquement le site web. Le logiciel Mouche fonctionne localement sur un appareil de la société concernée. La société est responsable des données des tireuses et tireurs qui y sont traitées. Nous n’y avons aucun accès.</p>

    <h2>7. Vos droits</h2>
    <p>Selon la LPD, vous avez le droit d’accéder à vos données personnelles, de faire rectifier des données inexactes, de les faire effacer, de vous opposer à un traitement et d’obtenir la remise ou la transmission de vos données. Écrivez à <a href="mailto:${t.email}">${t.email}</a>. Nous pouvons demander une preuve d’identité.</p>
    <p>Vous pouvez en outre déposer une plainte auprès du Préposé fédéral à la protection des données et à la transparence (PFPDT), Feldeggweg 1, 3003 Berne, <a href="https://www.edoeb.admin.ch/fr" rel="noopener noreferrer">www.edoeb.admin.ch</a>.</p>

    <h2>8. Indications pour les personnes dans l’UE et l’EEE</h2>
    <p>Dans la mesure où le RGPD s’applique, le traitement des journaux de serveur repose sur notre intérêt légitime à une exploitation sûre et stable du site, le comptage anonyme des visites sur notre intérêt légitime à améliorer le site (art. 6, par. 1, let. f RGPD dans les deux cas) et le traitement de vos e-mails sur la réponse à votre demande ou sur des mesures précontractuelles (art. 6, par. 1, let. b et f RGPD). Vous disposez des droits prévus aux art. 15 à 21 RGPD, notamment accès, rectification, effacement, limitation, portabilité et opposition. Vous pouvez déposer une plainte auprès d’une autorité de contrôle de votre État de résidence.</p>

    <h2>9. Modifications</h2>
    <p>Nous adaptons cette déclaration lorsque le site ou la situation juridique change. La version publiée ici fait foi.</p>
    <p class="stand">État : ${STAND}</p>`,
  },
};

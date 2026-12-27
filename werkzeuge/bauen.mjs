// Baut die statische Website nach _site/ (ohne Abhängigkeiten, nur Node.js).
// Aufruf: node werkzeuge/bauen.mjs
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const wurzel = join(dirname(fileURLToPath(import.meta.url)), "..");
const ziel = join(wurzel, "_site");
const DOMAIN = "https://mouche-app.ch";
const SPRACHEN = ["de", "fr", "it"];
const SEITEN = ["index", "impressum", "datenschutz"];

const texte = {};
for (const s of SPRACHEN) texte[s] = (await import(join(wurzel, "inhalt", `${s}.mjs`))).default;

// ---------- Hilfen ----------
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const praefix = (s) => (s === "de" ? "" : "../");
const pfad = (s, seite) => (s === "de" ? "" : `${s}/`) + (seite === "index" ? "" : `${seite}.html`);
const url = (s, seite) => `${DOMAIN}/${pfad(s, seite)}`;

function webpGroesse(datei) {
  const b = readFileSync(datei);
  const art = b.toString("ascii", 12, 16);
  if (art === "VP8X") return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (art === "VP8L") { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
  if (art === "VP8 ") return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  throw new Error(`Unbekanntes WebP: ${datei}`);
}
function bild(s, name, alt, { lazy = true, klasse = "" } = {}) {
  const datei = join(wurzel, "site", "assets", "img", `${name}.webp`);
  const [w, h] = webpGroesse(datei);
  return `<img src="${praefix(s)}assets/img/${name}.webp" width="${w}" height="${h}" alt="${esc(alt)}"${lazy ? ' loading="lazy" decoding="async"' : ""}${klasse ? ` class="${klasse}"` : ""}>`;
}
const symbol = (pfade) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${pfade}</svg>`;
const SYMBOLE = {
  stich: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>',
  anmeldung: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h5"/><rect x="13" y="14" width="4" height="4"/>',
  stand: '<rect x="5" y="2.5" width="14" height="19" rx="2"/><path d="M9 7h6M9 11h6M9 15h2"/><circle cx="15.5" cy="15.5" r="1" fill="currentColor"/>',
  live: '<path d="M3 20h18"/><path d="M6 16v-5M11 16V7M16 16v-8"/><circle cx="19" cy="5" r="2" fill="currentColor"/>',
  scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><path d="M4 12h16"/>',
  kasse: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6.5 9.5v5M17.5 9.5v5"/>',
  datenschutz: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  offline: '<path d="M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0"/><circle cx="12" cy="19" r="1" fill="currentColor"/>',
};
const HAKEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>';

// ---------- Rahmen ----------
const CSP = "default-src 'none'; script-src 'self'; img-src 'self'; style-src 'self'; font-src 'self'; manifest-src 'self'; connect-src https://mouche-app.goatcounter.com; base-uri 'none'; form-action 'none'; upgrade-insecure-requests";

function kopf(s, t, seite, titel, beschreibung, robots = "index,follow") {
  const p = praefix(s);
  const alternates = SPRACHEN.map((x) => `<link rel="alternate" hreflang="${texte[x].hreflang}" href="${url(x, seite)}">`).join("\n  ");
  return `<!doctype html>
<html lang="${t.htmlLang}">
<head>
  <meta charset="utf-8">
  <meta http-equiv="Content-Security-Policy" content="${CSP}">
  <meta name="referrer" content="no-referrer">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(titel)}</title>
  <meta name="description" content="${esc(beschreibung)}">
  <meta name="robots" content="${robots}">
  <meta name="theme-color" content="#1A1F26">
  <meta name="color-scheme" content="light">
  <link rel="canonical" href="${url(s, seite)}">
  ${alternates}
  <link rel="alternate" hreflang="x-default" href="${url("de", seite)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Mouche">
  <meta property="og:title" content="${esc(titel)}">
  <meta property="og:description" content="${esc(beschreibung)}">
  <meta property="og:url" content="${url(s, seite)}">
  <meta property="og:image" content="${DOMAIN}/assets/img/og.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:locale" content="${t.ogLocale}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="${p}assets/logo/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="${p}assets/logo/favicon-32.png" sizes="32x32" type="image/png">
  <link rel="apple-touch-icon" href="${p}assets/logo/apple-touch-icon.png">
  <link rel="manifest" href="${p}site.webmanifest">
  <link rel="preload" href="${p}assets/fonts/barlow-semi-condensed-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${p}assets/stil.css">
  <script src="${p}assets/zaehlen.js" defer></script>`;
}

function navigation(s, t, seite) {
  const links = [["funktionen", t.nav.funktionen], ["einblick", t.nav.einblick], ["verein", t.nav.verein], ["preise", t.nav.preise], ["faq", t.nav.faq], ["kontakt", t.nav.kontakt]]
    .map(([a, n]) => `<a href="${seite === "index" ? "" : "./"}#${a}">${esc(n)}</a>`).join("\n        ");
  const sprachen = SPRACHEN.map((x) => `<a href="${praefix(s)}${pfad(x, seite) || "./"}" hreflang="${texte[x].hreflang}" lang="${texte[x].htmlLang}"${x === s ? ' aria-current="true"' : ""} title="${esc(texte[x].sprachname)}">${x.toUpperCase()}</a>`).join("");
  return `
<a class="sprung" href="#inhalt">${esc(t.nav.sprung)}</a>
<p class="hinweisband"><span class="punkt" aria-hidden="true"></span>${esc(t.hinweis.text)} <a href="${mailto(t, t.hinweis.betreff)}">${esc(t.hinweis.cta)}</a></p>
<header class="kopf">
  <div class="innen">
    <a class="logo" href="./" aria-label="${esc(t.nav.start)}"><img src="${praefix(s)}assets/logo/mouche-logo-negativ.svg" alt="Mouche" width="128" height="40"></a>
    <nav class="haupt" aria-label="${esc(t.nav.label)}">
        ${links}
    </nav>
    <details class="menue">
      <summary>${esc(t.nav.menue)}</summary>
      <nav aria-label="${esc(t.nav.label)}">
        ${links}
      </nav>
    </details>
    <nav class="sprachen" aria-label="${esc(t.nav.sprache)}">${sprachen}</nav>
  </div>
</header>`;
}

function fuss(s, t) {
  const sprachen = SPRACHEN.map((x) => `<li><a href="${praefix(s)}${pfad(x, "index") || "./"}" hreflang="${texte[x].hreflang}" lang="${texte[x].htmlLang}">${esc(texte[x].sprachname)}</a></li>`).join("");
  return `
<footer class="fuss">
  <div class="innen">
    <div>
      <img src="${praefix(s)}assets/logo/mouche-logo-negativ.svg" alt="Mouche" width="120" height="38" loading="lazy">
      <p>${esc(t.fuss.claim)}</p>
    </div>
    <div>
      <h2>${esc(t.fuss.rechtliches)}</h2>
      <ul>
        <li><a href="impressum.html">${esc(t.fuss.impressum)}</a></li>
        <li><a href="datenschutz.html">${esc(t.fuss.datenschutz)}</a></li>
        <li><a href="mailto:${t.email}">${t.email}</a></li>
      </ul>
    </div>
    <div>
      <h2>${esc(t.fuss.sprache)}</h2>
      <ul>${sprachen}</ul>
    </div>
    <div class="klein">
      <span>© ${new Date().getFullYear()} Mouche · ${esc(t.fuss.ort)}</span>
      <span>${esc(t.fuss.ohneCookies)}</span>
    </div>
  </div>
</footer>
</body>
</html>
`;
}

// ---------- Startseite ----------
function startseite(s, t) {
  const h = t.hero;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Mouche",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Windows 10/11 (Server), iPadOS, Android, iOS (Browser)",
    description: t.meta.description,
    url: url(s, "index"),
    inLanguage: ["de", "fr", "it"],
    offers: { "@type": "Offer", price: "0", priceCurrency: "CHF", description: t.preise.free.name },
  };
  const iphone = s === "fr" ? "live-iphone-fr" : "live-iphone";

  return `${kopf(s, t, "index", t.meta.title, t.meta.description)}
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body>
${navigation(s, t, "index")}
<main id="inhalt">
  <section class="hero">
    <div class="ringe" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span><span class="mouche"></span></div>
    <div class="innen">
      <div>
        <p class="eyebrow">${esc(h.eyebrow)}</p>
        <h1>${h.h1}</h1>
        <p class="lead">${esc(h.lead)}</p>
        <div class="aktionen">
          <a class="knopf" href="${mailto(t, t.hinweis.betreff)}">${esc(h.cta1)}</a>
          <a class="knopf leise" href="#funktionen">${esc(h.cta2)}</a>
        </div>
        <ul class="marken">${h.marken.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>
      </div>
      <div class="geraete">
        <div class="tv"><div class="schirm">${bild(s, "live-tv", h.altTv, { lazy: false })}</div><div class="fuss" aria-hidden="true"></div></div>
        <div class="laptop"><div class="schirm">${bild(s, "live-laptop", h.altLaptop, { lazy: false })}</div><div class="sockel" aria-hidden="true"></div></div>
        <div class="telefon">${bild(s, iphone, h.altPhone, { lazy: false })}</div>
        <div class="live-marke" aria-hidden="true"><i></i>${esc(h.live)}</div>
      </div>
    </div>
  </section>

  <section class="kennzahlen" aria-label="${esc(t.zahlenLabel)}">
    <ul class="innen">${t.zahlen.map(([b, x]) => `<li><b>${esc(b)}</b><span>${esc(x)}</span></li>`).join("")}</ul>
  </section>

  <section class="block" id="ablauf">
    <div class="innen">
      <div class="kopfzeile"><p class="eyebrow">${esc(t.ablauf.eyebrow)}</p><h2>${esc(t.ablauf.h2)}</h2><p class="einleitung">${esc(t.ablauf.intro)}</p></div>
      <ol class="ablauf">${t.ablauf.schritte.map(([a, b]) => `<li><h3>${esc(a)}</h3><p>${esc(b)}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="block weiss" id="funktionen">
    <div class="innen">
      <div class="kopfzeile"><p class="eyebrow">${esc(t.funktionen.eyebrow)}</p><h2>${esc(t.funktionen.h2)}</h2><p class="einleitung">${esc(t.funktionen.intro)}</p></div>
      <div class="raster">${t.funktionen.karten.map(([sym, a, b]) => `
        <article class="karte"><div class="symbol">${symbol(SYMBOLE[sym])}</div><h3>${esc(a)}</h3><p>${esc(b)}</p></article>`).join("")}
      </div>
      <h3 class="sr">${esc(t.funktionen.extrasLabel)}</h3>
      <ul class="extras">${t.funktionen.extras.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
    </div>
  </section>

  <section class="block" id="einblick">
    <div class="innen">
      <div class="kopfzeile"><p class="eyebrow">${esc(t.einblick.eyebrow)}</p><h2>${esc(t.einblick.h2)}</h2><p class="einleitung">${esc(t.einblick.intro)}</p></div>
      ${t.einblick.buehnen.map((b, i) => `
      <div class="buehne${i % 2 ? " umgekehrt" : ""}">
        <div><h3>${esc(b.h)}</h3><p>${esc(b.p)}</p><ul>${b.li.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
        <figure class="bild${b.hoch ? " hoch" : ""}">${bild(s, b.img === "live-iphone" ? iphone : b.img, b.alt)}<figcaption>${esc(b.cap)}</figcaption></figure>
      </div>`).join("")}
      <h3 class="abstand-gross">${esc(t.einblick.galerie.h)}</h3>
      <p class="galerie-hinweis">${esc(t.einblick.galerie.hinweis)}</p>
      <div class="galerie" tabindex="0" role="region" aria-label="${esc(t.einblick.galerie.h)}">${t.einblick.galerie.bilder.map(([img, b, x, alt]) => `
        <figure>${bild(s, img, alt)}<figcaption><b>${esc(b)}</b>${esc(x)}</figcaption></figure>`).join("")}
      </div>
    </div>
  </section>

  <section class="block dunkel" id="betrieb">
    <div class="innen">
      <div class="kopfzeile"><p class="eyebrow">${esc(t.netz.eyebrow)}</p><h2>${esc(t.netz.h2)}</h2><p class="einleitung">${esc(t.netz.intro)}</p></div>
      <div class="netz">${netzDiagramm(t.netz.svg)}</div>
      <div class="vorteile">${t.netz.vorteile.map(([a, b]) => `<div><h3>${esc(a)}</h3><p>${esc(b)}</p></div>`).join("")}</div>
    </div>
  </section>

  <section class="block weiss" id="verein">
    <div class="innen buehne">
      <div>
        <p class="eyebrow">${esc(t.verein.eyebrow)}</p>
        <h2>${esc(t.verein.h2)}</h2>
        ${t.verein.p.map((x) => `<p>${esc(x)}</p>`).join("")}
        <ul>${t.verein.li.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      </div>
      <figure class="bild">${bild(s, "rangliste", t.verein.alt)}<figcaption>${esc(t.verein.cap)}</figcaption></figure>
    </div>
  </section>

  <section class="block" id="sicherheit">
    <div class="innen">
      <div class="kopfzeile"><p class="eyebrow">${esc(t.sicherheit.eyebrow)}</p><h2>${esc(t.sicherheit.h2)}</h2><p class="einleitung">${esc(t.sicherheit.intro)}</p></div>
      <div class="schilde">${t.sicherheit.schilde.map(([a, b]) => `<div class="schild">${HAKEN}<div><h3>${esc(a)}</h3><p>${esc(b)}</p></div></div>`).join("")}</div>
    </div>
  </section>

  <section class="block weiss" id="preise">
    <div class="innen">
      <div class="kopfzeile"><p class="eyebrow">${esc(t.preise.eyebrow)}</p><h2>${esc(t.preise.h2)}</h2><p class="einleitung">${esc(t.preise.intro)}</p></div>
      <div class="preise">
        ${[t.preise.free, t.preise.lizenz].map((x, i) => `<article class="preis${i ? " empfohlen" : ""}">
          ${x.band ? `<span class="band">${esc(x.band)}</span>` : ""}
          <h3>${esc(x.name)}</h3>
          <p class="betrag">${esc(x.betrag)} <small>${esc(x.einheit)}</small></p>
          <ul>${x.li.map((y) => `<li>${esc(y)}</li>`).join("")}</ul>
          <a class="knopf${i ? "" : " hell"}" href="${mailto(t, x.betreff)}">${esc(x.cta)}</a>
        </article>`).join("\n        ")}
      </div>
      <h3 class="abstand">${esc(t.preise.voraus.h)}</h3>
      <div class="voraus">${t.preise.voraus.items.map(([a, b]) => `<div><h3>${esc(a)}</h3><p>${esc(b)}</p></div>`).join("")}</div>
    </div>
  </section>

  <section class="block" id="faq">
    <div class="innen">
      <div class="kopfzeile"><p class="eyebrow">${esc(t.faq.eyebrow)}</p><h2>${esc(t.faq.h2)}</h2></div>
      <div class="faq">${t.faq.fragen.map(([q, a]) => `
        <details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}
      </div>
    </div>
  </section>

  <section class="block ohne-oben" id="kontakt">
    <div class="innen">
      <div class="kontakt">
        <div>
          <p class="eyebrow">${esc(t.kontakt.eyebrow)}</p>
          <h2>${esc(t.kontakt.h2)}</h2>
          <p>${esc(t.kontakt.p)}</p>
          <a class="knopf" href="${mailto(t, t.kontakt.betreff)}">${esc(t.kontakt.cta)}</a>
        </div>
        <address>
          <strong>Mouche</strong><br>
          ${t.betreiber.name}<br>
          ${t.betreiber.ort}<br>
          ${esc(t.betreiber.land)}<br><br>
          <a href="mailto:${t.email}">${t.email}</a>
        </address>
      </div>
    </div>
  </section>
</main>
${fuss(s, t)}`;
}

const mailto = (t, betreff) => `mailto:${t.email}?subject=${encodeURIComponent(betreff)}`;

function netzDiagramm(l) {
  // Schema: Laptop (Server) – WLAN – Tablets und iPhones; Internet durchgestrichen
  const box = (x, y, w, h, titel, unter, farbe = "#2C4A66") => `
    <g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${farbe}" stroke="rgba(255,255,255,.18)"/>
    <text x="${x + w / 2}" y="${y + h / 2 - 4}" text-anchor="middle" fill="#fff" font-size="18" font-weight="600">${esc(titel)}</text>
    <text x="${x + w / 2}" y="${y + h / 2 + 18}" text-anchor="middle" fill="#c9d0d8" font-size="13">${esc(unter)}</text></g>`;
  return `<svg viewBox="0 0 900 360" role="img" aria-labelledby="netz-titel netz-text">
    <title id="netz-titel">${esc(l.titel)}</title><desc id="netz-text">${esc(l.beschreibung)}</desc>
    <g stroke="#E3122C" stroke-width="2.5" stroke-dasharray="6 6" fill="none">
      <path d="M250 180 H380"/><path d="M520 180 C580 180 590 70 650 70"/><path d="M520 180 H650"/><path d="M520 180 C580 180 590 290 650 290"/>
    </g>
    ${box(30, 120, 220, 120, l.laptop, l.laptopUnter, "#E3122C")}
    <g><circle cx="450" cy="180" r="70" fill="#1A1F26" stroke="rgba(255,255,255,.25)" stroke-width="2"/>
      <path d="M418 172a46 46 0 0 1 64 0M428 184a30 30 0 0 1 44 0M439 196a14 14 0 0 1 22 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
      <text x="450" y="228" text-anchor="middle" fill="#c9d0d8" font-size="13">${esc(l.wlan)}</text></g>
    ${box(650, 30, 220, 80, l.tablet, l.tabletUnter)}
    ${box(650, 140, 220, 80, l.buero, l.bueroUnter)}
    ${box(650, 250, 220, 80, l.phone, l.phoneUnter)}
    <g transform="translate(450 40)"><path d="M-34 14a16 16 0 0 1 4-31 22 22 0 0 1 42-4 15 15 0 0 1 22 18 12 12 0 0 1-6 17z" fill="none" stroke="#5B6673" stroke-width="2"/>
      <path d="M-40 -30 L40 30" stroke="#E3122C" stroke-width="3"/><text x="0" y="52" text-anchor="middle" fill="#9aa4af" font-size="13">${esc(l.internet)}</text></g>
  </svg>`;
}

// ---------- Rechtsseiten und 404 ----------
function rechtsseite(s, t, seite) {
  const r = t[seite];
  return `${kopf(s, t, seite, `${r.titel} · Mouche`, r.beschreibung)}
</head>
<body>
${navigation(s, t, seite)}
<main id="inhalt" class="innen">
  <article class="recht">
${r.html(t)}
  </article>
</main>
${fuss(s, t)}`;
}

function nichtGefunden() {
  const t = texte.de;
  return `${kopf("de", t, "index", "404 · Mouche", t.notfound.p, "noindex").replace(/<link rel="canonical"[^>]*>\n/, "").replace(/(href|src)="assets\//g, '$1="/assets/').replace('href="site.webmanifest"', 'href="/site.webmanifest"')}
</head>
<body>
<main id="inhalt" class="leer">
  <div>
    <img class="scheibe" src="/assets/logo/mouche-icon.svg" alt="" width="160" height="160">
    <h1>${SPRACHEN.map((x) => esc(texte[x].notfound.h1)).join(" · ")}</h1>
    ${SPRACHEN.map((x) => `<p lang="${texte[x].htmlLang}">${esc(texte[x].notfound.p)} <a href="/${pfad(x, "index")}">${esc(texte[x].notfound.cta)}</a></p>`).join("\n    ")}
  </div>
</main>
</body>
</html>
`;
}

// ---------- Schreiben ----------
rmSync(ziel, { recursive: true, force: true });
mkdirSync(ziel, { recursive: true });
cpSync(join(wurzel, "site"), ziel, { recursive: true });

for (const s of SPRACHEN) {
  const t = texte[s];
  const ordner = s === "de" ? ziel : join(ziel, s);
  mkdirSync(ordner, { recursive: true });
  writeFileSync(join(ordner, "index.html"), startseite(s, t));
  writeFileSync(join(ordner, "impressum.html"), rechtsseite(s, t, "impressum"));
  writeFileSync(join(ordner, "datenschutz.html"), rechtsseite(s, t, "datenschutz"));
}
writeFileSync(join(ziel, "404.html"), nichtGefunden());

// Sitemap mit Sprachvarianten
const heute = new Date().toISOString().slice(0, 10);
const eintraege = SEITEN.flatMap((seite) => SPRACHEN.map((s) => `  <url>
    <loc>${url(s, seite)}</loc>
    <lastmod>${heute}</lastmod>
${SPRACHEN.map((x) => `    <xhtml:link rel="alternate" hreflang="${texte[x].hreflang}" href="${url(x, seite)}"/>`).join("\n")}
  </url>`));
writeFileSync(join(ziel, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${eintraege.join("\n")}
</urlset>
`);

const anzahl = readdirSync(ziel, { recursive: true }).filter((f) => f.endsWith(".html")).length;
console.log(`_site/ gebaut: ${anzahl} HTML-Seiten in ${SPRACHEN.length} Sprachen.`);

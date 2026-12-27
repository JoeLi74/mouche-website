// Prüft die gebaute Website (_site/) auf Sicherheit, Datenschutz, Links und Zugänglichkeit.
// Ohne Abhängigkeiten. Aufruf: node werkzeuge/pruefen.mjs [--streng]
// --streng: offene Platzhalter (class="platzhalter") gelten als Fehler statt als Warnung.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const wurzel = join(dirname(fileURLToPath(import.meta.url)), "..", "_site");
const streng = process.argv.includes("--streng");
const fehler = [];
const warnungen = [];
const f = (datei, text) => fehler.push(`${relative(wurzel, datei)}: ${text}`);
const w = (datei, text) => warnungen.push(`${relative(wurzel, datei)}: ${text}`);

if (!existsSync(wurzel)) { console.error("_site/ fehlt. Zuerst: node werkzeuge/bauen.mjs"); process.exit(1); }
const alle = readdirSync(wurzel, { recursive: true }).map((x) => join(wurzel, x)).filter((x) => statSync(x).isFile());
const html = alle.filter((x) => x.endsWith(".html"));


for (const datei of html) {
  const s = readFileSync(datei, "utf8");
  const csp = s.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/);
  if (!csp) f(datei, "Content-Security-Policy fehlt");
  else {
    for (const teil of ["default-src 'none'", "base-uri 'none'", "form-action 'none'"]) if (!csp[1].includes(teil)) f(datei, `CSP ohne ${teil}`);
    // Einzige erlaubte fremde Adresse: der Zähler, und nur als Ziel von connect-src
    const eigene = csp[1].replace("connect-src https://mouche-app.goatcounter.com;", "");
    if (/unsafe-inline|unsafe-eval|\*|https?:/.test(eigene)) f(datei, "CSP erlaubt unsichere oder fremde Quellen");
    if (s.indexOf(csp[0]) > s.indexOf("<title>")) f(datei, "CSP muss vor allen anderen Elementen im <head> stehen");
  }
  if (!/<meta name="referrer" content="(no-referrer|strict-origin[^"]*)">/.test(s)) f(datei, "Referrer-Policy fehlt");
  if (!/<html lang="[a-z]{2}(-[A-Z]{2})?">/.test(s)) f(datei, "lang-Attribut fehlt");
  if (!/<title>[^<]{5,}<\/title>/.test(s)) f(datei, "Titel fehlt");
  if (!/<meta name="description" content="[^"]{30,}">/.test(s)) f(datei, "Beschreibung fehlt oder zu kurz");
  const h1 = (s.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) f(datei, `genau ein <h1> erwartet, gefunden ${h1}`);

  // Kein ausführbarer Code, keine Inline-Stile, keine Ereignis-Attribute
  for (const m of s.matchAll(/<script\b([^>]*)>/g)) if (!/type="application\/ld\+json"/.test(m[1]) && !/^ src="(\/|\.\.\/)?assets\/zaehlen\.js" defer$/.test(m[1])) f(datei, "fremdes oder eingebettetes <script> gefunden");
  if (/\sstyle="/.test(s)) f(datei, "Inline-Stil (style=) wird von der CSP blockiert");
  if (/<style[\s>]/.test(s)) f(datei, "<style>-Block wird von der CSP blockiert");
  if (/\son[a-z]+="/i.test(s)) f(datei, "Ereignis-Attribut (on…=) gefunden");
  if (/javascript:/i.test(s)) f(datei, "javascript:-Adresse gefunden");
  if (/<(iframe|object|embed|form)\b/i.test(s)) f(datei, "iframe, object, embed oder form gefunden");

  // Ressourcen nur vom eigenen Server
  for (const m of s.matchAll(/<(link|img|source|video|audio)\b[^>]*\s(?:src|href|srcset)="([^"]+)"/g)) {
    const [, tag, ziel] = m;
    const istVerweis = tag === "link" && /rel="(canonical|alternate)"/.test(m[0]);
    if (/^(https?:)?\/\//.test(ziel) && !istVerweis) f(datei, `fremde Ressource: ${ziel}`);
  }

  // Externe Links ohne Referrer und ohne Fenster-Zugriff
  for (const m of s.matchAll(/<a\b[^>]*href="(https?:\/\/[^"]+)"[^>]*>/g)) {
    if (!/rel="[^"]*noopener[^"]*noreferrer|rel="[^"]*noreferrer[^"]*noopener/.test(m[0])) f(datei, `externer Link ohne rel="noopener noreferrer": ${m[1]}`);
    if (!m[1].startsWith("https://")) f(datei, `externer Link ohne https: ${m[1]}`);
  }

  // Bilder mit Alternativtext und Grösse
  for (const m of s.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="/.test(m[0])) f(datei, `Bild ohne alt: ${m[0].slice(0, 80)}`);
    if (!/\swidth="\d+"/.test(m[0]) || !/\sheight="\d+"/.test(m[0])) f(datei, `Bild ohne width/height: ${m[0].slice(0, 80)}`);
  }

  // Interne Links und Anker
  const ids = new Set([...s.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const m of s.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const ziel = m[1];
    if (/^(https?:|mailto:|data:)/.test(ziel)) continue;
    const [pfad, anker] = ziel.split("#");
    let datei2 = pfad ? (pfad.startsWith("/") ? join(wurzel, pfad) : resolve(dirname(datei), pfad)) : datei;
    if (existsSync(datei2) && statSync(datei2).isDirectory()) datei2 = join(datei2, "index.html");
    if (!existsSync(datei2)) { f(datei, `Link ins Leere: ${ziel}`); continue; }
    if (anker) {
      const zielIds = datei2 === datei ? ids : new Set([...readFileSync(datei2, "utf8").matchAll(/\sid="([^"]+)"/g)].map((x) => x[1]));
      if (!zielIds.has(anker)) f(datei, `Anker fehlt: ${ziel}`);
    }
  }

  // Platzhalter für Angaben, die noch fehlen
  for (const m of s.matchAll(/class="platzhalter">([^<]+)</g)) (streng ? f : w)(datei, `offener Platzhalter: ${m[1]}`);
}

// Sprachvarianten vollständig
for (const datei of html.filter((x) => !x.endsWith("404.html"))) {
  const s = readFileSync(datei, "utf8");
  for (const l of ["de", "fr", "it", "x-default"]) if (!s.includes(`hreflang="${l}" href="https://mouche-app.ch/`)) f(datei, `hreflang ${l} fehlt`);
}

// CSS: keine fremden Quellen, kein @import
for (const datei of alle.filter((x) => x.endsWith(".css"))) {
  const s = readFileSync(datei, "utf8");
  if (/@import/.test(s)) f(datei, "@import in CSS");
  for (const m of s.matchAll(/url\(\s*["']?([^"')]+)/g)) if (/^(https?:)?\/\//.test(m[1])) f(datei, `fremde Quelle in CSS: ${m[1]}`);
}

// SVG ohne Skript und ohne fremde Verweise
for (const datei of alle.filter((x) => x.endsWith(".svg"))) {
  const s = readFileSync(datei, "utf8");
  if (/<script|\son[a-z]+=|javascript:|<foreignObject/i.test(s)) f(datei, "SVG enthält Skript oder aktive Inhalte");
  if (/(xlink:)?href="(https?:)?\/\//.test(s)) f(datei, "SVG verweist auf fremde Quelle");
}

// Dateigrössen und Dateien, die nicht veröffentlicht werden dürfen
for (const datei of alle) {
  const name = relative(wurzel, datei);
  const groesse = statSync(datei).size;
  if (/\.(webp|png|jpg|jpeg)$/.test(name) && groesse > 600_000) w(datei, `Bild grösser als 600 KB (${Math.round(groesse / 1024)} KB)`);
  if (/(^|\/)(\.env|\.git\/|id_rsa|.*\.pem$|.*\.key$|.*\.mouchelizenz$)/.test(name)) f(datei, "Datei darf nicht veröffentlicht werden");
}

// Pflichtdateien
for (const p of ["CNAME", "robots.txt", "sitemap.xml", "404.html", ".well-known/security.txt", "impressum.html", "datenschutz.html"]) if (!existsSync(join(wurzel, p))) fehler.push(`Pflichtdatei fehlt: ${p}`);
const sec = existsSync(join(wurzel, ".well-known/security.txt")) ? readFileSync(join(wurzel, ".well-known/security.txt"), "utf8") : "";
const ablauf = sec.match(/^Expires: (.+)$/m);
if (!ablauf || new Date(ablauf[1]) < new Date(Date.now() + 30 * 864e5)) fehler.push("security.txt: Expires fehlt oder läuft in weniger als 30 Tagen ab");

for (const x of warnungen) console.log(`Warnung: ${x}`);
for (const x of fehler) console.log(`FEHLER: ${x}`);
console.log(`${html.length} Seiten geprüft: ${fehler.length} Fehler, ${warnungen.length} Warnungen.`);
process.exit(fehler.length ? 1 : 0);

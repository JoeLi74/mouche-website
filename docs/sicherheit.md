# Sicherheit der Website mouche-app.ch

Prüfung nach OWASP Top 10 (2025) am 10.12.2026, gemäss Projektregel: Lücken beheben, Nutzbarkeit geht vor.

Die Website ist rein statisch: keine Formulare, keine Cookies, keine Anmeldung. Einziges Skript ist die eigene Besucherzählung `assets/zaehlen.js` (seit 27.12.2026, siehe [Zugriffsmessung](zugriffsmessung.md)). Die Angriffsfläche ist dadurch sehr klein.

## Durchgeführte Scans

| Prüfung | Werkzeug | Ergebnis |
| --- | --- | --- |
| Secret-Scan (Arbeitsverzeichnis und Git-Verlauf) | gitleaks 8.30.1 | keine Funde |
| Sicherheit der GitHub-Abläufe | zizmor 1.33.1 (auch `--persona=pedantic`) | keine Funde (4 Hinweise behoben: Namen, Begründung der Rechte) |
| HTML, CSS und SVG valide | Nu HTML Checker (vnu) | keine Fehler |
| Eigene Prüfung (CSP, fremde Quellen, Inline-Code, Links, Anker, Alternativtexte, hreflang, security.txt) | `werkzeuge/pruefen.mjs` | 0 Fehler; Warnung nur für offene Platzhalter |
| Content-Security-Policy im Browser | Chromium über Playwright, alle Seiten | keine Verstösse (zuerst 10 Inline-Stile gefunden und entfernt) |
| Leistung, Zugänglichkeit, Best Practices, SEO | Lighthouse (mobil und Desktop) | 100 / 100 / 100 / 100 (zuerst Kontrast der Überschriften 4.3:1 und robots.txt-Abruf gefunden und behoben) |
| Abhängigkeiten | – | keine: Bauen und Prüfen laufen mit Node.js ohne npm-Pakete |

Die eigene Prüfung und der Secret-Scan laufen bei jedem Pull Request und vor jeder Veröffentlichung in GitHub Actions. Schlägt eine Prüfung fehl, wird nicht veröffentlicht.

## A01 Broken Access Control
Keine geschützten Bereiche. Veröffentlicht wird nur der Inhalt von `_site/`, ausschliesslich aus `main` über GitHub Actions. Empfehlung an Joern: Branch-Schutz für `main` (nur über Pull Request).

## A02 Security Misconfiguration
- Content-Security-Policy per `<meta>` als erstes Element im Kopf: `default-src 'none'`, nur eigene Bilder, Stile, Schriften und Skripte (`script-src 'self'`, kein Inline-Code); Verbindungen nur zu `https://mouche-app.goatcounter.com`; `base-uri 'none'`, `form-action 'none'`, `upgrade-insecure-requests`.
- `Referrer-Policy: no-referrer` per `<meta>`; externe Links mit `rel="noopener noreferrer"`.
- HTTPS über GitHub Pages erzwingen (Einstellung «Enforce HTTPS», siehe [Domain einrichten](domain-einrichten.md)).
- **Grenze von GitHub Pages:** eigene HTTP-Kopfzeilen sind nicht möglich. Darum fehlen `Strict-Transport-Security`, `X-Frame-Options`/`frame-ancestors` (in `<meta>` wirkungslos) und `Permissions-Policy`. Bewertung: Die Seite hat keine Aktionen, die per Clickjacking ausgelöst werden könnten, und keine Sitzungen; HTTPS wird per Weiterleitung erzwungen. Restrisiko gering, bewusst akzeptiert. Alternative, falls später gewünscht: Cloudflare (Gratis-Plan) als Proxy vor GitHub Pages mit Transform Rules für diese Kopfzeilen. Nicht umgesetzt, weil es einen weiteren Dienst und Datenfluss (Datenschutzerklärung) brächte.

## A03 Software Supply Chain Failures
- Zählskript selbst geschrieben und selbst ausgeliefert, nicht `count.js` von GoatCounter geladen: Ein Vorfall beim Anbieter kann keinen Code auf die Website bringen.
- Keine npm-Abhängigkeiten, keine CDNs, Schriften lokal (OFL).
- GitHub Actions auf Commit-SHA festgelegt (checkout v7.0.1, configure-pages v6.0.0, upload-pages-artifact v5.0.0, deploy-pages v5.0.1); Dependabot meldet monatlich neue Versionen.
- gitleaks wird in CI mit geprüfter SHA-256-Prüfsumme geladen.

## A04 Cryptographic Failures
TLS-Zertifikat von GitHub Pages (Let’s Encrypt), HTTPS erzwungen, `upgrade-insecure-requests`. Keine eigenen Geheimnisse im Repository (gitleaks).

## A05 Injection
Keine Eingaben. Das Zählskript schreibt nichts in die Seite; `?ref=` wird nur übernommen, wenn es `[a-z0-9-]{1,30}` entspricht, und alle Werte werden URL-kodiert. Beim Bauen werden alle Texte HTML-maskiert (`esc`), Betreffzeilen in `mailto:` mit `encodeURIComponent`. Einzige Ausnahme: strukturierte Daten als `application/ld+json` (wird nicht ausgeführt, aus `JSON.stringify`).

## A06 Insecure Design
Datensparsam: keine Formulare, keine Cookies, kein lokaler Speicher. Die Zählung überträgt keine Kennung, von verweisenden Seiten nur die Domain, und achtet auf Do Not Track und Global Privacy Control. Kontakt nur per E-Mail.

## A07 Authentication Failures
Keine Anmeldung auf der Website. Schutz liegt beim GitHub-Konto: Empfehlung 2FA (Passkey) und Domain-Verifizierung in GitHub, damit niemand mouche-app.ch mit einem anderen Repository übernehmen kann.

## A08 Software or Data Integrity Failures
Veröffentlichung nur über den offiziellen Pages-Ablauf mit OIDC (`id-token: write`, nur im Veröffentlichungs-Job). SVG-Logos ohne Skript (geprüft), Metadaten (C2PA) entfernt. Bildschirmfotos neu als WebP ohne EXIF erzeugt und nur mit Beispieldaten; Banner der Testumgebung abgeschnitten.

## A09 Security Logging and Alerting Failures
Server-Protokolle führt GitHub. Meldestelle für Sicherheitslücken: `/.well-known/security.txt` (RFC 9116, läuft am 31.12.2027 ab; die Prüfung warnt 30 Tage vorher) und [SECURITY.md](../SECURITY.md).

## A10 Mishandling of Exceptional Conditions
Eigene 404-Seite in allen vier Sprachen, keine Fehlermeldungen mit internen Angaben. Fehlende Seiten oder Anker bricht die Prüfung ab, bevor veröffentlicht wird.

# mouche-website

Marketing-Website für **Mouche** unter [mouche-app.ch](https://mouche-app.ch), in Deutsch, Französisch und Italienisch.

Dieses Repository ist bewusst vom App-Repository (`JoeLi74/mouche`) getrennt: Hier liegt nur die öffentliche Website, kein Code der Applikation.

## Aufbau

| Ordner / Datei | Inhalt |
| --- | --- |
| `inhalt/de.mjs`, `fr.mjs`, `it.mjs` (gleiche Sprachen wie die App) | Alle Texte pro Sprache, inkl. Impressum und Datenschutzerklärung. Betreiber-Angaben und E-Mail stehen in `de.mjs`. |
| `werkzeuge/bauen.mjs` | Baut die Seiten nach `_site/` (nur Node.js, keine Pakete) |
| `werkzeuge/pruefen.mjs` | Prüft `_site/`: CSP, keine fremden Quellen, nur das eigene Zählskript, Links, Anker, Alternativtexte, hreflang, security.txt, Platzhalter |
| `site/` | Statische Dateien: Stil, Schriften (OFL), Logos, Bilder (WebP, Beispieldaten), `robots.txt`, `CNAME`, `.well-known/security.txt` |
| `.github/workflows/` | `pruefen.yml` (jede Änderung, mit Secret-Scan), `pages.yml` (Veröffentlichen von `main`) |
| `docs/domain-einrichten.md` | Schritt für Schritt: GitHub Pages und DNS bei Hostfactory |
| `docs/zugriffsmessung.md` | Besucherzählung mit GoatCounter: was gemessen wird, Kürzel für Druckmaterial |
| `docs/sicherheit.md` | Prüfung nach OWASP Top 10 und Scan-Ergebnisse |

## Lokal ansehen

```bash
node werkzeuge/bauen.mjs
node werkzeuge/pruefen.mjs
cd _site && python3 -m http.server 8080   # http://localhost:8080
```

## Texte ändern

Text in `inhalt/<sprache>.mjs` anpassen, Pull Request öffnen. Die Prüfung läuft automatisch; nach dem Merge in `main` ist die Änderung nach wenigen Minuten online.
Offene Angaben sind auf der Seite gelb markiert (`class="platzhalter"`) und erscheinen in der Prüfung als Warnung.

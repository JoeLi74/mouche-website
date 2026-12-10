# mouche-app.ch auf GitHub Pages einrichten

Einmalig, etwa 20 Minuten plus Wartezeit für DNS und Zertifikat (meist unter einer Stunde, höchstens 24 Stunden).
Die Domain liegt bei Hostfactory; die Einträge werden dort im Kundencenter unter **Domains › mouche-app.ch › DNS** geändert.

## 1. Repository öffentlich machen (oder GitHub Pro)

GitHub Pages veröffentlicht aus privaten Repositories nur mit einem bezahlten Plan (GitHub Pro). Die Website ist ohnehin öffentlich und das Repository enthält keine Geheimnisse (gitleaks geprüft), darum ist «öffentlich» die einfache Lösung:
GitHub › JoeLi74/mouche-website › **Settings › General › Danger Zone › Change visibility › Public**.

## 2. Pages auf GitHub Actions stellen

**Settings › Pages › Build and deployment › Source: GitHub Actions.**
Ab dann veröffentlicht der Ablauf «Veröffentlichen» jede Änderung auf `main` automatisch, aber nur, wenn die Prüfung fehlerfrei ist.

## 3. Domain bei GitHub verifizieren (Schutz gegen Übernahme)

GitHub › Profilbild › **Settings › Pages › Add a domain** › `mouche-app.ch`.
GitHub zeigt einen TXT-Eintrag an. Bei Hostfactory anlegen:

| Typ | Name | Wert |
| --- | --- | --- |
| TXT | `_github-pages-challenge-JoeLi74` | (Code von GitHub) |

Danach bei GitHub auf **Verify** klicken. Der TXT-Eintrag bleibt stehen.

## 4. DNS bei Hostfactory

Bestehende **A- und AAAA-Einträge für `mouche-app.ch` und `www`** (altes Webhosting) löschen und ersetzen.
**MX-, SPF- und andere Mail-Einträge nicht anfassen**, sonst geht info@mouche-app.ch nicht mehr.

| Typ | Name | Wert |
| --- | --- | --- |
| A | `@` (mouche-app.ch) | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `joeli74.github.io.` |
| CAA (optional) | `@` | `0 issue "letsencrypt.org"` |

Quelle: [GitHub Docs, Managing a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Keine Platzhalter-Einträge (`*`) auf GitHub zeigen lassen.

## 5. Domain im Repository eintragen und HTTPS erzwingen

JoeLi74/mouche-website › **Settings › Pages › Custom domain**: `mouche-app.ch` › **Save**.
Sobald der DNS-Check grün ist und das Zertifikat bereit ist: **Enforce HTTPS** anhaken.
`www.mouche-app.ch` leitet GitHub dann automatisch auf `mouche-app.ch` um.

## 6. Kontrolle

```powershell
nslookup mouche-app.ch
nslookup www.mouche-app.ch
```

Im Browser `http://mouche-app.ch` öffnen: muss auf `https://mouche-app.ch/` umleiten und das Schloss zeigen.
Danach optional [securityheaders.com](https://securityheaders.com) und [Mozilla Observatory](https://developer.mozilla.org/en-US/observatory) laufen lassen; die Grenzen von GitHub Pages bei Kopfzeilen sind in [sicherheit.md](sicherheit.md) beschrieben.

Hinweis: Die Datei `site/CNAME` dient nur der Dokumentation. Beim Veröffentlichen über GitHub Actions zählt die Einstellung aus Schritt 5.

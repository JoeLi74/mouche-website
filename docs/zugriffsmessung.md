# Zugriffsmessung

Die Website zählt Besuche mit [GoatCounter](https://www.goatcounter.com), ohne Cookies und ohne Kennung im Browser. Das Skript `site/assets/zaehlen.js` ist selbst geschrieben und wird von mouche-app.ch geladen. Es sendet nur auf der echten Domain, nicht in lokalen Vorschauen.

| Was | Name in GoatCounter |
| --- | --- |
| Seitenaufruf, mit Domain der Herkunft und Bildschirmbreite | Pfad, z. B. `/fr/` |
| Abschnitt der Startseite erreicht (je Aufruf einmal) | `abschnitt-preise`, `abschnitt-faq` … |
| Klick auf einen E-Mail-Link | `klick-mail` |

Bei Do Not Track oder Global Privacy Control wird nicht gezählt. Werbeblocker können den Zähler sperren, die Zahlen sind also eher zu tief.

## Kürzel für Druckmaterial

`https://mouche-app.ch/?ref=flyer` erscheint als Herkunft `flyer`. Erlaubt sind Kleinbuchstaben, Ziffern und Bindestrich, höchstens 30 Zeichen.

## Konto

Das Konto mit dem Code `mouche-app` gehört dem Betreiber. Es muss bestehen, **bevor** das Skript veröffentlicht wird, sonst könnte jemand anders den Code belegen und die Zahlen erhalten. Die Einzelspeicherung («Individual pageviews») bleibt ausgeschaltet, so wie es die Datenschutzerklärung beschreibt.
Ändert sich, was gezählt wird, muss Ziffer 5 der Datenschutzerklärung in allen Sprachen mitgeändert werden.

# phrank.io – Regeln für Änderungen

- Astro-Seite, Hostinger baut und veröffentlicht automatisch bei jedem Push auf `main`. Kein Kontaktformular, nur WhatsApp, Telefon und E-Mail.
- **Nichts ohne Freigabe von Philipp auf `main`.** Entwürfe auf einen eigenen Zweig, Bilder zeigen, Freigabe abwarten.
- SEO-Ziel: lokal (Grevenbroich, Neuss, Rhein-Kreis). Startseite = Webdesign/Local SEO Grevenbroich, `/webdesign-neuss/` = Neuss. Keine zwei Seiten auf denselben Suchbegriff.
- Neue Suchseite: in `src/data/landing.ts` eintragen, dann verlinkt sie sich selbst (Startseite, Fuß, Block „Passt gut dazu“, Sitemap). Adresse beginnt mit `webdesign-`, sonst die Prüfung in `scripts/seo-pruefen.mjs` erweitern. Jede Seite braucht eigenen Inhalt und eine eigene Ansicht, kein Text mit ausgetauschtem Ortsnamen.
- Vor jedem Hochladen: `npm run build && npm run pruefen` muss „Alles in Ordnung“ melden.
- Keine erfundenen Zahlen, Kundenstimmen oder Zusagen. Ergebnisse nur gemessen und mit Stand. Beispielbetriebe als erfunden kennzeichnen. Kein Büro in Neuss behaupten, Sitz ist Grevenbroich.
- Philipp tritt hier nur als Webdesigner und SEO-Spezialist auf. Keine Angaben zu anderen Firmen oder Tätigkeiten von ihm. Referenzen neutral als Arbeiten beschreiben, nicht als Kunden oder Kundenstimmen.

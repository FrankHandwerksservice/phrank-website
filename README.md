# phrank.io

Webseite von phrank (Philipp Frank): Webseiten und Local SEO für Betriebe vor Ort.

Gebaut mit [Astro](https://astro.build), gehostet bei Hostinger. Jeder Push auf `main` geht automatisch online. Domain und E-Mail liegen bei IONOS.

## Lokal starten

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # fertige Seite in dist/
```

## Inhalte ändern

| Was | Wo |
| --- | --- |
| Kontaktdaten, Adresse, Einzugsgebiet | `src/data/site.ts` |
| Leistungen (Startseite und Unterseiten) | `src/data/services.ts` |
| Referenzen, Kennzahlen, Screenshots | `src/data/references.ts`, Bilder in `src/assets/referenzen/` |
| Startseite | `src/pages/index.astro` |
| Impressum, Datenschutz | `src/pages/impressum.astro`, `src/pages/datenschutz.astro` |
| Design (Farben, Schriften, Abstände) | `src/styles/global.css` |

Bei Referenzen können `before` (Ausgangslage), `work` (Umsetzung) und `quote` (Kundenzitat) ergänzt werden. Sie erscheinen automatisch, sobald sie gesetzt sind.

## Livegang

1. Bei Hostinger eine Node.js-Web-App aus diesem Repo anlegen: Preset Astro, Build-Befehl `npm run build`, Ausgabeordner `dist`.
2. **Domain:** `phrank.io` in Hostinger verbinden und bei IONOS den A-Eintrag (`@`) sowie den CNAME (`www`) setzen. Die MX-Einträge bleiben unverändert.
3. **Formular:** Bei [Formward](https://formward.eu) ein Formular anlegen, Benachrichtigung an hello@phrank.io, `https://phrank.io` als erlaubte Herkunft eintragen, DPA im Dashboard akzeptieren. Die Formular-ID in `src/data/site.ts` bei `formAction` eintragen.
4. **Auftragsverarbeitung:** AV-Vertrag mit Hostinger (Teil der Hostinger-Bedingungen) ablegen.
5. Danach die Seite in der [Google Search Console](https://search.google.com/search-console) anmelden und `https://phrank.io/sitemap-index.xml` einreichen.

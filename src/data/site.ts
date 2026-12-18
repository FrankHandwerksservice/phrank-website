export const site = {
  name: 'phrank',
  url: 'https://phrank.io',
  owner: 'Philipp Frank',
  email: 'hello@phrank.io',
  phone: '01578 5119191',
  phoneIntl: '+4915785119191',
  whatsapp: 'https://wa.me/4915785119191',
  // Formward (EU-Formulardienst): Endpunkt aus dem Formward-Dashboard
  formAction: 'https://forms.formward.eu/f/25b092aa-3a86-4876-bedb-7353dab54079',
  street: 'Im Erftgrund 4',
  zip: '41516',
  city: 'Grevenbroich',
  region: 'Nordrhein-Westfalen',
  areaServed: ['Neuss', 'Grevenbroich', 'Düsseldorf', 'Dormagen', 'Kaarst', 'Rhein-Kreis Neuss'],
  description:
    'Webdesign, Google-Profil und Local SEO für Betriebe vor Ort. Von Philipp Frank aus Grevenbroich, für Neuss, Düsseldorf und den Rhein-Kreis Neuss.',
};

// Einzugsgebiet für strukturierte Daten: Städte und der Kreis
export const areaLd = site.areaServed.map((name) => ({
  '@type': name.includes('Kreis') ? 'AdministrativeArea' : 'City',
  name,
}));

export const nav = [
  { href: '/#leistungen', label: 'Leistungen' },
  { href: '/referenzen/', label: 'Referenzen', key: 'referenzen' },
  { href: '/#pakete', label: 'Pakete' },
  { href: '/#ablauf', label: 'Ablauf' },
  { href: '/#ueber', label: 'Über mich' },
  { href: '/#faq', label: 'FAQ' },
];

// Suchseiten: je Seite ein Suchbegriff. Neue Seite hier eintragen, dann erscheint sie
// automatisch im Fuß, auf der Startseite, auf den Leistungsseiten und in der Sitemap.
export type Landing = {
  slug: string;
  name: string; // Linktext
  teaser: string;
  title: string;
  description: string;
  kicker: string;
  h1: string; // HTML erlaubt (&shy;)
  lead: string;
  visual: 'check' | 'phone';
  intro: { heading: string; outline: string; paragraphs: string[] };
  points: { heading: string; outline: string; items: { title: string; text: string }[] };
  extra: { heading: string; outline: string; paragraphs: string[] };
  faqs: { q: string; a: string }[];
  cta: { title: string; outline: string };
};

export const landings: Landing[] = [
  {
    slug: 'webdesign-neuss',
    name: 'Webdesign Neuss',
    teaser: 'Webseiten für Betriebe in Neuss und im Rhein-Kreis, gebaut für die Suche vor Ort.',
    title: 'Webdesign Neuss: Webseiten für lokale Betriebe | phrank',
    description:
      'Webdesign für Betriebe in Neuss: schnelle Webseite, gepflegtes Google-Profil und Local SEO aus einer Hand. Jetzt kostenlosen Check anfragen.',
    kicker: 'Für Betriebe in Neuss und im Rhein-Kreis',
    h1: 'Webdesign Neuss.',
    lead: 'Eine schöne Webseite allein bringt dir noch keinen Kunden. Ich baue sie so, dass Leute aus Neuss dich bei Google finden und sofort anrufen können.',
    visual: 'check',
    intro: {
      heading: 'Gefunden',
      outline: 'in Neuss.',
      paragraphs: [
        'Wer in Neuss einen Betrieb sucht, tippt meist die Leistung und den Ort ein, zum Beispiel „Elektriker Neuss“. Google zeigt dann oft zuerst die Karte mit drei Betrieben und darunter die Webseiten. Du willst in beiden Bereichen auftauchen.',
        'Deshalb plane ich Webseite und <a href="/leistungen/google-profil/">Google-Profil</a> zusammen. Name, Adresse, Öffnungszeiten und Leistungen stimmen überall überein, und jede wichtige Leistung bekommt einen festen Platz auf der Seite.',
        'Ich arbeite von Grevenbroich aus, also im selben Kreis. Du sprichst immer direkt mit mir.',
      ],
    },
    points: {
      heading: 'Das bekommst',
      outline: 'du.',
      items: [
        { title: 'Eine Webseite fürs Handy', text: 'Anrufen, Route und Öffnungszeiten sind mit einem Tipp erreichbar.' },
        { title: 'Unter einer Sekunde Ladezeit', text: 'Ohne Baukasten und ohne schwere Plugins. Ziel bei Google PageSpeed: 95 und mehr.' },
        { title: 'Leistung und Ort im Text', text: 'Google und deine Kunden erkennen sofort, was du machst und wo.' },
        { title: 'Kein Cookie-Banner', text: 'Keine Tracker, keine Schriften von fremden Servern.' },
        { title: 'Deine Domain bleibt', text: 'Die neue Webseite zieht auf deine bestehende Adresse um.' },
        { title: 'Auf Wunsch mit Betreuung', text: 'Ich pflege Seite und Profil jeden Monat und berichte dir, was sich getan hat.' },
      ],
    },
    extra: {
      heading: 'Was kostet',
      outline: 'das?',
      paragraphs: [
        'Das hängt vor allem von drei Dingen ab: wie viele Seiten du brauchst, ob Texte und Fotos schon da sind und ob ich danach weiter für dich dranbleiben soll. Ein Café kommt oft mit einer einzigen Seite aus. Ein Betrieb mit fünf Leistungen braucht mehr.',
        'Im kostenlosen Check schaue ich mir deinen Betrieb an. Danach bekommst du ein festes Angebot, schriftlich und ohne versteckte Kosten.',
      ],
    },
    faqs: [
      { q: 'Wie lange dauert eine neue Webseite?', a: 'Meist zwei bis drei Wochen. Das hängt vor allem davon ab, wie schnell Texte und Fotos da sind.' },
      { q: 'Arbeitest du nur für Betriebe in Neuss?', a: 'Nein. Ich betreue auch Betriebe in Grevenbroich, Düsseldorf, Dormagen, Kaarst und im übrigen Rhein-Kreis Neuss.' },
      { q: 'Muss meine alte Webseite komplett neu?', a: 'Nicht unbedingt. Im kostenlosen Check sehe ich, ob sie schnell genug ist und bei Google funktioniert. Oft reicht eine Überarbeitung.' },
      { q: 'Stehe ich danach auf Platz 1?', a: 'Das kann dir seriös niemand versprechen. Stabile Platzierungen weit oben brauchen meist drei bis sechs Monate. Ich zeige dir, wo du stehst und was sich bewegt.' },
    ],
    cta: { title: 'Dein Betrieb', outline: 'in Neuss?' },
  },
  {
    slug: 'webdesign-handwerker',
    name: 'Webdesign für Handwerker',
    teaser: 'Webseiten für Handwerksbetriebe, mit eigenen Seiten für Leistungen und einem Knopf zum Anrufen.',
    title: 'Webdesign für Handwerker: Webseiten mit Anrufknopf | phrank',
    description:
      'Webseite für deinen Handwerksbetrieb: mehr passende Anfragen, Bewerbungen und ein Knopf zum Anrufen. Jetzt kostenlosen Check anfragen.',
    kicker: 'Für Handwerksbetriebe',
    h1: 'Webdesign für Handwerker.',
    lead: 'Deine Webseite soll dir passende Anfragen bringen und dir die abnehmen, die dich nur Zeit kosten. So baue ich sie auf.',
    visual: 'phone',
    intro: {
      heading: 'Drei Fragen,',
      outline: 'sofort beantwortet.',
      paragraphs: [
        'Tagsüber klingelt das Telefon auf der Baustelle, abends schreibst du Angebote. Für die Webseite bleibt da keine Zeit.',
        'Deine Kunden sitzen derweil mit einem Problem zu Hause und suchen auf dem Handy. Sie vergleichen zwei oder drei Betriebe und rufen den an, bei dem sie am schnellsten finden, was sie brauchen.',
        'Deine Seite soll drei Fragen sofort beantworten: Macht der das, was ich brauche? Kommt der zu mir? Und wie erreiche ich ihn jetzt?',
      ],
    },
    points: {
      heading: 'Das gehört',
      outline: 'drauf.',
      items: [
        { title: 'Eine Seite je Leistung', text: 'Wer „Bad sanieren“ sucht, soll nicht auf einer Liste mit zwanzig Gewerken landen.' },
        { title: 'Dein Einsatzgebiet', text: 'Nenne die Orte, in denen du wirklich arbeitest. Das spart dir Anfragen von zu weit weg.' },
        { title: 'Fotos von deinen Baustellen', text: 'Echte Bilder vom Handy sind besser als gekaufte Bilder mit sauberem Helm.' },
        { title: 'Ein Knopf zum Anrufen', text: 'Immer sichtbar. Wer einen Rohrbruch hat, füllt kein langes Formular aus.' },
        { title: 'Eine Seite für Bewerber', text: 'Kurz, ehrlich und ohne Anschreiben. Name und Telefonnummer reichen für den ersten Kontakt.' },
        { title: 'Dein Google-Profil', text: 'Bewertungen, Fotos und Öffnungszeiten gehören dazu, damit du auch in der Karte auftauchst.' },
      ],
    },
    extra: {
      heading: 'So wenig Arbeit',
      outline: 'wie möglich.',
      paragraphs: [
        'Du schickst mir Fotos per WhatsApp und erzählst mir am Telefon, was ihr macht. Bei den Texten helfe ich dir. Du liest alles einmal durch und sagst, was nicht stimmt.',
        'Nach dem Start kannst du es dabei belassen oder mir die <a href="/leistungen/betreuung/">monatliche Betreuung</a> überlassen. Hast du mehrere Leistungen und Orte, lohnt sich außerdem <a href="/leistungen/local-seo/">Local SEO</a>.',
      ],
    },
    faqs: [
      { q: 'Was kostet eine Webseite für Handwerker?', a: 'Das hängt davon ab, wie viele Leistungen und Orte eigene Seiten bekommen und ob Texte und Fotos schon da sind. Nach dem kostenlosen Check bekommst du ein festes Angebot, schriftlich und ohne versteckte Kosten.' },
      { q: 'Wir haben genug Aufträge. Brauchen wir trotzdem eine Webseite?', a: 'Sie kann dir helfen, dir die besseren Aufträge auszusuchen. Und wer sich bei dir bewerben will, schaut sich den Betrieb vorher meist online an.' },
      { q: 'Ich habe keine guten Fotos. Was nun?', a: 'Fang einfach an: auf jeder Baustelle ein Bild vorher und eins nachher, quer und bei Tageslicht. Frag den Kunden vorher, ob das in Ordnung ist. Nach ein paar Wochen hast du genug.' },
    ],
    cta: { title: 'Dein Betrieb', outline: 'als nächster?' },
  },
];

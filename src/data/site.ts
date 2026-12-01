// Alle sichtbaren Inhalte der Seite an einem Ort. Texte überarbeitet im Dezember 2026 (Issue #13).
// Regeln für Änderungen:
// - Nur Fakten, die bereits öffentlich sind (alte Seite, eigene LinkedIn-Beiträge, Lebenslauf).
// - Interne Zahlen, Kunden und Systeme der W&S Technik nur mit Freigabe der Firma.
// - Keine erfundenen Kennzahlen. Notizen nur aus tatsächlich veröffentlichten LinkedIn-Beiträgen.
// - Sachlich, in ganzen Sätzen, Leser werden gesiezt.

export type Station = {
  id: string;
  kind: 'ausbildung' | 'arbeit' | 'gruendung';
  title: string;
  org: string;
  from: string;
  to: string;
  status: 'laufend' | 'abgeschlossen';
  /** Ereignis, das in diesen Zustand führt (Zustandsautomat) */
  event: string;
  summary: string;
  points: string[];
};

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  years: string;
  role: string;
  stack: string[];
  summary: string;
  /** Verarbeitungskette aus den echten Projektdaten */
  pipeline: { label: string; note?: string }[];
  facts: { value: string; label: string }[];
  context: string;
  idea: string;
  craft: string[];
  outcome: string;
  link?: { label: string; href: string };
  image?: 'innotrans' | 'sparmahl';
  /** Echte Messwerte als Balken (nur wo vorhanden) */
  chart?: { title: string; unit: string; bars: { label: string; value: number }[]; note: string };
};

export const site = {
  name: 'Moritz Staat',
  short: 'MS',
  role: 'Digitalisierung, Daten und KI',
  place: 'Dortmund',
  coords: '51.51° N · 7.47° O',
  url: 'https://www.moritz-staat.de',
  description:
    'Moritz Staat aus Dortmund: Digitalisierung, Daten und KI im Mittelstand. Werkstudent bei W&S Technik, Master Digitalisierungsmanagement an der FernUni Hagen.',
  email: 'moritz@moritz-staat.de',
  cv: '/Lebenslauf_Moritz_Staat.pdf',
  socials: [
    { label: 'LinkedIn', handle: 'moritz-staat-848192215', href: 'https://www.linkedin.com/in/moritz-staat-848192215/' },
    { label: 'GitHub', handle: 'Moritz-Staat', href: 'https://github.com/Moritz-Staat' },
  ],
  /** Aktuelle Station, steht im Hero über dem Einleitungssatz */
  now: 'Werkstudent Digitalisierung bei der W&S Technik GmbH',
  intro:
    'Ich verbinde Betriebswirtschaft und Technik: Ich führe Systeme ein, mache Abläufe messbar und setze KI dort ein, wo sie Arbeit abnimmt und die Daten im Haus bleiben.',
  about: [
    'Seit März 2023 treibe ich bei der W&S Technik GmbH, einem Zulieferer der Bahntechnik, die Digitalisierung voran.',
    'Ich habe dort ein CRM aufgebaut, das Schulungsmanagement digitalisiert, den Produktkatalog in SAP Ariba umgesetzt und mit WUSGPT eine interne KI-Plattform mit klaren Regeln für Rollen und Daten eingeführt. Derzeit arbeite ich an einem KPI-Framework mit einheitlichen Kennzahlen.',
    'Daneben habe ich die Verwaltung mehrerer Wohnhäuser in Dortmund auf selbst betriebene Systeme umgestellt: Ticketsystem, Workflow-Automatisierung und digitales Archiv, ohne dass Mieterdaten an Cloud-Dienste gehen.',
    'Von 2023 bis 2025 habe ich SparMahl mitgegründet, eine KI-App für Supermarktangebote und Rezepte, gefördert durch das Gründungsstipendium.NRW.',
    'Meinen Bachelor in Wirtschaftswissenschaften habe ich 2024 an der TU Dortmund abgeschlossen. Den Master in der Studienrichtung Digitalisierungsmanagement an der FernUniversität in Hagen schließe ich voraussichtlich 2027 ab.',
  ],
};

export const stations: Station[] = [
  {
    id: 'abitur',
    kind: 'ausbildung',
    title: 'Abitur',
    org: 'Frankfurt am Main',
    from: '2019',
    to: '2019',
    status: 'abgeschlossen',
    event: 'start',
    summary: 'Schulabschluss in Frankfurt am Main, danach Umzug nach Dortmund.',
    points: [],
  },
  {
    id: 'bsc',
    kind: 'ausbildung',
    title: 'B.Sc. Wirtschaftswissenschaften',
    org: 'TU Dortmund',
    from: '2019',
    to: '2024',
    status: 'abgeschlossen',
    event: 'immatrikulation',
    summary:
      'Schwerpunkt Technologiemanagement und Marketing. Bachelorarbeit am Lehrstuhl für Wirtschaftsinformatik zur Nutzung von Self-Service-Kassen, am Beispiel REWE Scan&Go.',
    points: [
      'Technology Acceptance Model erweitert um wahrgenommene Kontrolle, Performance- und Datenrisiko sowie Trusting Beliefs',
      'Feldbefragung direkt am Point of Sale',
      'Schätzung mit PLS-SEM, bewusst statt kovarianzbasiert, weil robuster bei kleinen Stichproben',
    ],
  },
  {
    id: 'sparmahl',
    kind: 'gruendung',
    title: 'Co-Founder',
    org: 'SparMahl',
    from: '2023',
    to: '2025',
    status: 'abgeschlossen',
    event: 'gründung',
    summary: 'KI-App für Supermarktangebote und Rezepte, gefördert durch das Gründungsstipendium.NRW, mit Release im App Store.',
    points: [
      'Positionierung und Go-to-Market',
      'Mitarbeit an der LLM-gestützten Produktklassifikation',
      'EXIST-Förderantrag mit ausgearbeitet',
      'UX-Tests, Nutzerforschung, Analytics und Tracking',
      'Einstellung von Praktikant:innen für UI und UX',
    ],
  },
  {
    id: 'wus',
    kind: 'arbeit',
    title: 'Werkstudent Digitalisierung',
    org: 'W&S Technik GmbH',
    from: '03/2023',
    to: 'heute',
    status: 'laufend',
    event: 'werkstudent',
    summary: 'Digitalisierung bei einem Zulieferer der Bahntechnik: Systeme einführen, Daten nutzbar machen, KI sicher bereitstellen.',
    points: [
      'CRM eingeführt und aufgebaut',
      'Schulungsmanagement digitalisiert, inklusive Lernplattform',
      'Produktkatalog im Lieferantennetzwerk SAP Ariba umgesetzt',
      'KPI-Framework mit einheitlichen Kennzahlendefinitionen als gemeinsame Datengrundlage',
      'WUSGPT: interne KI-Plattform auf Open WebUI mit Leitplanken für Rollen, Prompts und sensible Daten',
      'Standmeister auf der InnoTrans 2024 und 2026 in Berlin',
    ],
  },
  {
    id: 'immo',
    kind: 'arbeit',
    title: 'Digitalisierung Hausverwaltung',
    org: 'Wohnhäuser in Dortmund',
    from: '2025',
    to: 'heute',
    status: 'laufend',
    event: 'erstes_ticket',
    summary: 'Verwaltung mehrerer Wohnhäuser auf eigene Systeme umgestellt, betrieben auf eigener Hardware.',
    points: [
      'Mieteranfragen als Tickets in FreeScout statt im Postfach',
      'n8n-Workflows ordnen Anfragen ein und legen Vorgänge ab',
      'Digitales Dokumentenarchiv mit Paperless',
      'Betrieb in Docker mit automatisierten Backups',
    ],
  },
  {
    id: 'msc',
    kind: 'ausbildung',
    title: 'M.Sc. Wirtschaftswissenschaft',
    org: 'FernUniversität in Hagen',
    from: '2024',
    to: 'heute',
    status: 'laufend',
    event: 'master_start',
    summary:
      'Studienrichtung Digitalisierungsmanagement, die Wirtschaftswissenschaft und Informatik verbindet. Abschluss voraussichtlich 2027.',
    points: [
      'C-Programmierung, Algorithmen und Datenstrukturen, objektorientierter Systementwurf',
      'Business Intelligence mit Auswertung in R',
      'Seminar Angewandtes Digitales Entrepreneurship in der Gesundheitswirtschaft (mycycle), verteidigt im Juli 2026',
      'Mendix Rapid Developer Certification (Mai 2026)',
    ],
  },
];

export const projects: Project[] = [
  {
    slug: 'sparmahl',
    title: 'SparMahl',
    kicker: 'KI-App, Co-Founder',
    years: '2023 bis 2025',
    role: 'Co-Founder, Wirtschaft und Produkt',
    stack: ['LLM', 'Embeddings', 'k-Nearest-Neighbor', 'iOS'],
    summary: 'Eine App, die Supermarktangebote und Rezepte zusammenbringt und dafür Produkte versteht statt nur Wörter vergleicht.',
    pipeline: [
      { label: 'Produkt', note: 'rund 25.000' },
      { label: 'Embedding', note: '3.072 Dimensionen' },
      { label: 'kNN', note: 'nächste Treffer' },
      { label: 'LLM', note: 'entscheidet' },
      { label: 'Kategorie', note: 'über 1.000' },
    ],
    facts: [
      { value: '25.000', label: 'Produkte im Vektorraum' },
      { value: '3.072', label: 'Dimensionen je Produkt' },
      { value: '1.000+', label: 'Kategorien' },
    ],
    context:
      'Einkaufslisten scheitern an Bezeichnungen: „Tomaten, gehackt“ und „Tomaten, frisch“ teilen ein Wort, aber kein Regal. Ein reiner Textabgleich findet deshalb die falschen Angebote.',
    idea:
      'Ein hybrides Modell: ein eigenes, domänenspezifisches Wissensmodell sucht per k-Nearest-Neighbor die nächsten Produkte im Vektorraum, ein Sprachmodell trifft danach die Kategorieentscheidung. So ließen sich Einkaufslisten marken- und bezeichnungsunabhängig gegen die Günstigstpreise aller Märkte auflösen.',
    craft: [
      'Als Co-Founder verantwortete ich die wirtschaftliche Seite: Positionierung, Go-to-Market und Nutzerforschung, aus der die MVP-Iterationen entstanden.',
      'An der LLM-gestützten Klassifikation habe ich mitentwickelt, den EXIST-Förderantrag habe ich mit ausgearbeitet.',
      'Gefördert durch das Gründungsstipendium.NRW ab Dezember 2023, begleitet vom Centrum für Entrepreneurship & Transfer der TU Dortmund.',
    ],
    outcome:
      'Die App erschien im App Store. Im März 2025 haben wir die Weiterentwicklung pausiert, Ende 2025 endete das Projekt. Drei Erkenntnisse nehme ich mit: Technik muss intuitiv sein, ein Konzept muss zur Marktdynamik passen, und Wachstum braucht gezielte Kommunikation.',
    image: 'sparmahl',
  },
  {
    slug: 'immobilien-ki',
    title: 'Digitale Hausverwaltung',
    kicker: 'Automatisierung, Wohnimmobilien',
    years: 'seit 2025',
    role: 'Konzeption, Aufbau und Betrieb',
    stack: ['n8n', 'FreeScout', 'Paperless', 'Docker'],
    summary: 'Die Verwaltung mehrerer Wohnhäuser, in der Anfragen, Vorgänge und Dokumente automatisch an der richtigen Stelle landen.',
    pipeline: [
      { label: 'E-Mail', note: 'Mieter' },
      { label: 'FreeScout', note: 'Ticket' },
      { label: 'n8n', note: 'Workflow' },
      { label: 'Kategorie', note: 'automatisch' },
      { label: 'Paperless', note: 'Archiv' },
    ],
    facts: [
      { value: '3', label: 'Systeme verbunden: Ticketsystem, Workflows, Archiv' },
      { value: '0', label: 'Mieterdaten bei Cloud-Diensten' },
    ],
    context:
      'Eine Hausverwaltung arbeitet mit E-Mails, Briefen und Rückfragen. Vieles davon wiederholt sich, ist aber sensibel: Mieterdaten gehören nicht in beliebige Cloud-Dienste.',
    idea:
      'Alles läuft auf eigener Infrastruktur. Eingehende Nachrichten landen als Ticket in FreeScout, n8n-Workflows ordnen sie ein und legen Dokumente mit Korrespondent und Haus in Paperless ab.',
    craft: [
      'Mieterkommunikation über FreeScout, verknüpft mit n8n-Workflows.',
      'Automatische Kategorisierung eingehender Tickets.',
      'Dokumentenarchiv mit Paperless, inklusive Anhängen und Dublettenschutz.',
      'Selbst gehostete Server mit Docker und automatisierten Backups.',
    ],
    outcome: 'Das System ist im täglichen Einsatz und wird schrittweise erweitert.',
  },
  {
    slug: 'innotrans',
    title: 'InnoTrans Quiz-Automat',
    kicker: 'Touch-Kiosk, Bahnindustrie',
    years: '2024 und 2026',
    role: 'Standmeister und Entwickler',
    stack: ['TypeScript', 'Vite', 'postMessage', 'Mikrocontroller'],
    summary: 'Ein Quiz-Preisautomat für den Messestand auf der InnoTrans, der ohne Server, Datenbank und Internet läuft.',
    pipeline: [
      { label: 'Touch', note: 'Start' },
      { label: 'Quiz', note: 'drei Stufen' },
      { label: 'postMessage', note: 'Origin-Prüfung' },
      { label: 'HTTP POST', note: 'fire and forget' },
      { label: 'Relais', note: 'Preis' },
    ],
    facts: [
      { value: '2160 × 3840', label: 'Pixel im Hochformat' },
      { value: '3', label: 'Schwierigkeitsgrade, eine Engine' },
      { value: '0', label: 'Server, Datenbanken, Internet' },
    ],
    context:
      'Auf der InnoTrans in Berlin, der internationalen Leitmesse der Verkehrstechnik, war ich 2024 und 2026 Standmeister der W&S Technik GmbH. Der Stand sollte Besucher anziehen, und auf Messe-WLAN ist kein Verlass.',
    idea:
      'Ein Quiz-Preisautomat als Touch-Kiosk: Vite bündelt TypeScript zu rein statischem HTML, CSS und JavaScript. Drei Schwierigkeitsgrade teilen sich eine Quiz-Engine und unterscheiden sich nur in ihren Fragenkatalogen.',
    craft: [
      'Die Quizlaufzeit liegt in einem eigenen iFrame und spricht per postMessage mit Origin-Prüfung mit der Host-Seite.',
      'Die Preisausgabe löst per HTTP-POST die Relais eines Mikrocontrollers aus. Fällt der aus, läuft der Automat unbeirrt weiter.',
      'Das Layout skaliert über eine fluide Wurzelschriftgröße und sitzt ohne feste Pixelwerte auf dem Panel.',
    ],
    outcome: 'Der Automat lief auf beiden Messen am Stand. Der Code liegt offen auf GitHub.',
    link: { label: 'Code auf GitHub', href: 'https://github.com/Moritz-Staat/Snackautomat' },
    image: 'innotrans',
  },
  {
    slug: 'mycycle',
    title: 'mycycle',
    kicker: 'Digitale Gesundheitsanwendung, Seminarprojekt',
    years: '2026',
    role: 'Konzeption und Prototyp',
    stack: ['React 18', 'TypeScript', 'Zustand', 'Recharts'],
    summary: 'Konzept und Prototyp einer digitalen Gesundheitsanwendung für Zyklusgesundheit, die Wearable-Daten auswertet.',
    pipeline: [
      { label: 'Wearable', note: 'HRV, Schlaf' },
      { label: 'Zeitreihe', note: 'Basaltemperatur' },
      { label: 'Insight', note: 'nach Severity' },
      { label: 'Arzt-Export' },
      { label: 'Partner', note: 'reduziert' },
    ],
    facts: [
      { value: '8', label: 'Iterationen des Prototyps' },
      { value: '§ 33a', label: 'SGB V als Zulassungsrahmen' },
      { value: 'Juni 2026', label: 'Digital Health on Campus, Hamburg' },
    ],
    context:
      'Entstanden im Seminar Angewandtes Digitales Entrepreneurship an der FernUniversität in Hagen: Zyklusgesundheit, Fruchtbarkeit, Vorsorge und Diagnose für Frauen.',
    idea:
      'Eine Digitale Gesundheitsanwendung nach § 33a SGB V, also eine App auf Rezept. Dazu gehören Business Model Canvas, Erstattungslogik über den GKV-Leistungskatalog, der Zulassungspfad beim BfArM und ein Finanzierungsmodell.',
    craft: [
      'Komponentenbasiertes Design-System in React 18 mit striktem TypeScript und Zustand-Stores.',
      'Zeitreihen für HRV, Schlaf und Basaltemperatur mit Recharts.',
      'Ein nach Severity sortierter Insight-Feed über kuratierte Anomalien in synthetischen Kohortendaten.',
      'Arzt-Export und eine rollengetrennte Partner-Ansicht mit reduziertem Datenumfang, Privacy by Design.',
    ],
    outcome: 'Vorgestellt im Juni 2026 beim Digital Health on Campus in Hamburg, im Juli 2026 mündlich verteidigt.',
    link: { label: 'Prototyp ansehen', href: 'https://mycycle.staatsprojekte.uk/welcome' },
  },
  {
    slug: 'lokale-inferenz',
    title: 'Lokale LLM-Inferenz',
    kicker: 'llama.cpp, CUDA, Benchmarking',
    years: 'seit 2026',
    role: 'Aufbau, Messung, Auswertung',
    stack: ['llama.cpp', 'CUDA', 'GGUF', 'NVML', 'SQLite'],
    summary: 'Große Sprachmodelle im Dauerbetrieb auf einer Grafikkarte mit 16 GB Speicher, gemessen statt geschätzt.',
    pipeline: [
      { label: 'GGUF', note: '27B dense, 35B MoE' },
      { label: 'Offload', note: '--n-cpu-moe' },
      { label: 'MTP', note: 'Entwurfstiefe 2' },
      { label: 'Telemetrie', note: '1 Hz' },
      { label: 'SQLite', note: 'ein Schema' },
    ],
    facts: [
      { value: '16 GB', label: 'VRAM' },
      { value: '2×', label: 'Durchsatz durch MTP bei 28k Kontext' },
      { value: '1 Hz', label: 'Telemetrie über NVML' },
    ],
    context:
      'Quantisierte 27B-Dense- und 35B-A3B-MoE-Modelle sollten auf einer Grafikkarte mit 16 GB laufen, ohne Cloud und ohne laufende Modellkosten.',
    idea:
      'GGUF-Inferenz unter llama.cpp mit CUDA-Backend, schichtweisem CPU-Offload und selektiver Auslagerung der Expertengewichte. Dazu Multi-Token-Prediction als spekulative Dekodierung mit Entwurfstiefe 2.',
    craft: [
      'Bei 28k Kontext verdoppelt MTP den Durchsatz, weil bei knappem VRAM die Speicherbandbreite limitiert und nicht die Rechenleistung.',
      'Derselbe Hebel bringt auf einer vollständig residenten 24-GB-Karte nur ein Drittel davon.',
      'Eigenes Telemetriesystem: 1-Hz-Sampling über NVML, psutil und Windows-Leistungsindikatoren, dazu der Prometheus-Endpunkt des Inferenzservers.',
      'Hardwaretelemetrie und Benchmarks landen in einem gemeinsamen SQLite-Schema und werden per Join ausgewertet.',
    ],
    outcome: 'Ein Modell mit 27 Milliarden Parametern läuft mit langem Kontext im Alltag auf einer handelsüblichen Grafikkarte. Die Messwerte habe ich im September 2026 auf LinkedIn veröffentlicht.',
    chart: {
      title: 'Durchsatz bei 28k Kontext, relativ zu ohne MTP',
      unit: '×',
      bars: [
        { label: 'ohne MTP', value: 1 },
        { label: 'MTP, 16 GB VRAM', value: 2 },
        { label: 'MTP, 24 GB VRAM', value: 1.33 },
      ],
      note: 'Auf 16 GB verdoppelt MTP den Durchsatz. Auf einer vollständig residenten 24-GB-Karte bringt derselbe Hebel nur ein Drittel davon.',
    },
  },
];

export const focus = [
  {
    title: 'Prozesse digitalisieren',
    text: 'Abläufe aufnehmen, passende Systeme auswählen und einführen, die Menschen mitnehmen, die damit arbeiten. Von CRM über Lernplattform bis Lieferantenkatalog.',
  },
  {
    title: 'Daten und Kennzahlen',
    text: 'Einheitliche Kennzahlendefinitionen, Datenpunkte direkt im Prozess und Auswertungen, die Entscheidungen stützen, statt nur Zahlen zu zeigen.',
  },
  {
    title: 'KI mit Leitplanken',
    text: 'Sprachmodelle dort einsetzen, wo sie Arbeit abnehmen: mit klaren Regeln für Rollen und Daten, und lokal auf eigener Hardware, wenn Daten das Haus nicht verlassen dürfen.',
  },
  {
    title: 'Workflow-Automatisierung',
    text: 'Wiederkehrende Aufgaben in Verwaltung und Kommunikation mit n8n automatisieren, nachvollziehbar dokumentiert und ohne Medienbrüche.',
  },
];

export const notes = [
  {
    date: '2026-09',
    title: 'Was ist gerade das beste KI-Setup?',
    text: 'Meine Antwort: kein einzelnes Modell, sondern drei Schichten. Ein günstiges Frontier-Modell per API, ein lokales Modell für Daten, die den Rechner nicht verlassen dürfen, und eine Arbeitsumgebung, die beide gleich behandelt. Belegt mit eigenen Messwerten zu Qwen 3.8 27B und Multi-Token-Prediction.',
  },
  {
    date: '2026-03',
    title: 'Drei Jahre W&S Technik',
    text: 'Vom CRM-Aufbau über SAP Ariba bis zum digitalen Schulungsmanagement. Aktuell zwei Schwerpunkte: ein belastbares KPI-Framework mit einheitlichen Definitionen und WUSGPT, eine interne KI-Plattform mit Leitplanken für Rollen, Prompts und sensible Daten.',
  },
  {
    date: '2025-03',
    title: 'SparMahl pausiert',
    text: 'Nach knapp zwei Jahren legen wir SparMahl vorerst auf Eis. Drei Lehren: Die beste Technologie nützt wenig, wenn sie nicht intuitiv ist. Ein neues Konzept muss zur Marktdynamik passen. Und auch ein starkes Produkt braucht gezielte Kommunikation, um zu wachsen.',
  },
];

export const legal = {
  address: ['Moritz Staat', 'Alter Mühlenweg 41', '44139 Dortmund', 'Deutschland'],
};

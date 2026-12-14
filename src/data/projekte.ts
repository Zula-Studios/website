export type ServiceType = 'migration' | 'shop' | 'entwicklung' | 'website';

export interface Projekt {
  slug: string;
  client: string;
  /** Kunde, falls abweichend von `client` (mehrere Projekte für denselben Kunden zählen als ein Kunde) */
  kunde?: string;
  clientKurz: string;
  industry: string;
  service: string;
  serviceType: ServiceType;
  jahr: string;
  tagline: string;
  description: string;
  /** Meta-Description, ca. 140–160 Zeichen, mit dem konkreten Ergebnis */
  seoDescription: string;
  challenge: string;
  solution: string;
  resultText: string;
  /** Schwerpunkte des Projekts (Leistungen, keine Frameworks) – sichtbar auf Detailseite und als Filter */
  schwerpunkte: string[];
  /** Konkrete Leistungen / was umgesetzt wurde */
  deliverables: string[];
  metrics: { value: string; label: string }[];
  tags: string[];
  testimonial?: { quote: string; name: string; role: string };
  url?: string;
  /** Kundenlogo für die Logo-Leiste (PNG, transparent, Originalmaße in px) */
  logo?: { src: string; width: number; height: number };
  featured: boolean;
  cardBg: string;
  cardAccent: string;
}

export const projekte: Projekt[] = [
  {
    slug: 'acos-paris-shopify-shop',
    client: 'Acos Paris',
    clientKurz: 'AP',
    industry: 'Friseur & Beauty B2B',
    service: 'Full-Service Shopify',
    serviceType: 'shop',
    jahr: '2024',
    tagline: 'Von null auf Vollgas: Shop-Design, Entwicklung, Google, Meta & TikTok Ads — komplett aus einer Hand.',
    description:
      'Acos Paris ist ein europäischer Anbieter von Friseurbedarf, Salonmöbeln und Haarpflegeprodukten. Der Shop läuft auf Shopify mit Liquid-Templates, Kollektionen für Endkunden und B2B sowie Tracking über GA4. Dazu kommen laufende Kampagnen auf Google Ads, Meta Ads und TikTok — Design, Entwicklung und Werbung aus einer Hand.',
    seoDescription:
      'Shopify-Case Acos Paris: Liquid, Google Ads, Meta Ads, TikTok und GA4. Design, Entwicklung und laufender Ads-Betrieb aus Hamburg.',
    challenge:
      'Acos Paris startete ohne Online-Shop und ohne bezahlte Acquisition. Für Endkunden und B2B-Salons fehlten sowohl ein verkaufsstarker Auftritt als auch eine skalierbare Kampagnenstruktur. Parallel mussten Sortiment, Kartonware und Markenwirkung in einem System funktionieren — ohne interne E-Commerce-Abteilung und ohne bestehende technische Basis.',
    solution:
      'Wir übernahmen Konzept, UI/UX und den kompletten Shopify-Aufbau inklusive Kollektionen und B2B-Struktur. Anschließend setupten wir Google Shopping & Search, Meta Ads und TikTok und steuerten den laufenden Betrieb. So entstand ein Full-Service-Setup: Shop live, Tracking sauber, Paid Channels von Tag eins auf Wachstum ausgerichtet.',
    resultText:
      'Der Shop ging als vollständiger Verkaufskanal live. Paid-Kampagnen brachten von Beginn an qualifizierten Traffic für Endkunden und Salons — Design, Technik und Ads greifen ineinander.',
    schwerpunkte: ['Shopify', 'Liquid', 'Google Ads', 'Meta Ads', 'TikTok', 'GA4'],
    deliverables: [
      'UI/UX-Konzept und Shop-Design',
      'Shopify-Shop mit Kollektionen und B2B-Karton-Kategorie',
      'Google Shopping- & Search-Kampagnen',
      'Meta Ads (Facebook & Instagram)',
      'TikTok Ads',
      'Laufender Ads-Betrieb für den EU-Markt',
    ],
    metrics: [
      { value: 'A–Z', label: 'Design bis Live-Betrieb' },
      { value: 'Google', label: 'Shopping & Search Ads' },
      { value: 'Meta', label: 'Facebook & Instagram Ads' },
      { value: 'TikTok', label: 'Ads eingebunden' },
    ],
    tags: ['Shopify', 'Full-Service', 'Google Ads', 'Meta Ads', 'TikTok', 'B2B'],
    url: 'https://acosparis.com',
    logo: { src: '/images/kunden/acos-paris.png', width: 229, height: 96 },
    featured: true,
    cardBg: 'linear-gradient(145deg, #2A1810 0%, #1A120C 55%, #12100E 100%)',
    cardAccent: '#C9A84C',
  },
  {
    slug: 'hochform-website',
    client: 'HOCHFORM GmbH',
    clientKurz: 'HF',
    industry: 'Gebäudereinigung',
    service: 'Website & SEO',
    serviceType: 'website',
    jahr: '2025',
    tagline: 'Professioneller Web-Auftritt für ISO-zertifiziertes Reinigungsunternehmen — mehr Anfragen, mehr Aufträge.',
    description:
      'HOCHFORM GmbH ist ein Reinigungsunternehmen in Hamburg und Norderstedt. Die neue Website bündelt zwölf Leistungsseiten, sichtbare ISO-Signale und ein Anfrageformular, das Anfragen direkt an HOCHFORM übermittelt. Lokale SEO für Hamburg und Norderstedt war von Anfang an Teil des Aufbaus.',
    seoDescription:
      'Website für HOCHFORM: 12 Leistungsseiten, ISO-Signale, direktes Anfrageformular und lokale SEO für Hamburg und Norderstedt. Case aus Hamburg.',
    challenge:
      'HOCHFORM hatte Qualität und ISO-Zertifizierungen — aber online wirkte das Angebot weder klar noch anfragefreundlich. Zwölf Leistungen, Zielgebiete Hamburg/Norderstedt und B2B-Entscheider brauchten eine Struktur, die Vertrauen aufbaut und den Weg zur Anfrage verkürzt. Eine generische Firmenwebsite hätte das Portfolio und die Qualitätsversprechen nicht transportiert.',
    solution:
      'Wir bauten eine Website mit eigenen Leistungsseiten, sichtbaren ISO-Signalen und einem direkten Anfrageformular. Lokale SEO für Hamburg und Norderstedt wurde von Anfang an mitgedacht. Design und Texte sprechen Gewerbekunden an: klar, seriös und conversion-orientiert statt Broschüren-Feeling.',
    resultText:
      'HOCHFORM tritt digital so auf, wie das Unternehmen arbeitet: professionell und anfragebereit. Leistungen, Zertifikate und Kontaktwege sind auf einen Blick erfassbar — mit Fokus auf Hamburg und Norderstedt.',
    schwerpunkte: ['Webdesign', 'Lokale SEO', 'Leadgenerierung', 'Formulare'],
    deliverables: [
      '12 Leistungsseiten (Büro, Gebäude, Glas, Industrie u. a.)',
      'ISO-Zertifikate als Vertrauenssignale',
      'Online-Anfrage- / Buchungsformular',
      'Lokale SEO für Hamburg & Norderstedt',
      'Mobile-first Design und Launch',
    ],
    metrics: [
      { value: '3', label: 'ISO-Zertifikate integriert' },
      { value: '12', label: 'Leistungsseiten' },
      { value: 'B2B', label: 'Fokus Gewerbe­kunden' },
      { value: 'lokal', label: 'SEO Hamburg & Norderstedt' },
    ],
    tags: ['Webdesign', 'SEO', 'B2B', 'Lokale SEO', 'Gebäudereinigung'],
    url: 'https://hochform-management.de',
    logo: { src: '/images/kunden/hochform.png', width: 139, height: 96 },
    featured: true,
    cardBg: 'linear-gradient(145deg, #0E3A52 0%, #123A4A 50%, #0F2A38 100%)',
    cardAccent: '#38BDF8',
  },
  {
    slug: 'easy-kfzgutachten-website',
    client: 'Easy Gutachten',
    clientKurz: 'EG',
    industry: 'KFZ-Gutachten',
    service: 'Website & Leadgenerierung',
    serviceType: 'website',
    jahr: '2025',
    tagline: 'Blitzschnelle Website für KFZ-Gutachter: perfekte Core Web Vitals, maximale Conversions.',
    description:
      'Easy Gutachten ist ein unabhängiger KFZ-Sachverständiger in Halstenbek. Die neue Website lädt in unter einer Sekunde und führt über ein mehrstufiges Schadenformular direkt zur Anfrage. Lokale SEO deckt Halstenbek, Pinneberg und Hamburg ab.',
    seoDescription:
      'Website für Easy Gutachten: Ladezeit unter 1 Sekunde, mehrstufiges Schadenformular und lokale SEO in Halstenbek, Pinneberg und Hamburg.',
    challenge:
      'Nach einem Unfall entscheiden Sekunden und Klarheit: Wer lokal sucht, erwartet eine Seite, die sofort lädt, Vertrauen schafft und zur Meldung führt. Langsame WordPress-Setups und unklare Formulare verlieren genau diese Anfragen. Easy Gutachten brauchte Performance, ein einfaches Schadenformular und Sichtbarkeit in Halstenbek, Pinneberg und Hamburg.',
    solution:
      'Anstelle des alten WordPress-Setups entstand eine extrem schnelle Website inkl. 3-stufigem Schadensmelde-Formular und Service-Unterseiten. Ein SEO-Blog beantwortet typische Fragen (Totalschaden, Rechte nach Unfall). Lokale SEO und Core Web Vitals waren Teil des Briefings — nicht Nacharbeit.',
    resultText:
      'Ladezeiten unter einer Sekunde und eine klare Lead-Strecke: Interessenten melden Schäden digital, ohne Umwege. Die Seite rankt lokal und konvertiert mobil.',
    schwerpunkte: ['Webdesign', 'Lokale SEO', 'Leadgenerierung', 'Formulare', 'Performance'],
    deliverables: [
      'Website mit Top Core Web Vitals',
      '3-stufiges Schadensmelde-Formular',
      'Service-Unterseiten für Gutachtenarten',
      'SEO-Blog (Totalschaden, Unfallrechte u. a.)',
      'Lokale SEO Halstenbek, Pinneberg, Hamburg',
    ],
    metrics: [
      { value: '100+', label: 'Gutachten erstellt' },
      { value: '<1s', label: 'Ladezeit' },
      { value: '100', label: 'PageSpeed Score' },
      { value: 'lokal', label: 'SEO Halstenbek & Hamburg' },
    ],
    tags: ['Performance', 'Leadgenerierung', 'Lokale SEO', 'Core Web Vitals'],
    url: 'https://easy-kfzgutachten.de',
    logo: { src: '/images/kunden/easy-gutachten.png', width: 295, height: 96 },
    featured: false,
    cardBg: 'linear-gradient(145deg, #0F3D2A 0%, #123528 55%, #0F1F18 100%)',
    cardAccent: '#34D399',
  },
  {
    slug: 'dnmz-engineering-website',
    client: 'DNMZ Engineering',
    clientKurz: 'DN',
    industry: 'KFZ-Gutachten & Ingenieurbüro',
    service: 'Website & Leadgenerierung',
    serviceType: 'website',
    jahr: '2025',
    tagline: 'Hochleistungswebsite für KFZ-Ingenieurbüro: technische Kompetenz trifft digitale Sichtbarkeit.',
    description:
      'DNMZ Engineering in Bergheim hat eine schnelle, mobil optimierte Website. Leistungsseiten für Gutachten, Bewertung und Analyse sitzen neben einem zweistufigen Schadenformular. Lokale SEO zielt auf Bergheim, Köln und das Umland.',
    seoDescription:
      'Website für DNMZ Engineering: Top-PageSpeed, zweistufiges Schadenformular und lokale SEO für Bergheim, Köln und Umland.',
    challenge:
      'Als Ingenieurbüro muss DNMZ technisch seriös wirken — und gleichzeitig mobil am Unfallort erreichbar sein. Eine langsame oder unklare Website kostet Anfragen im Rhein-Erft-Kreis und Umgebung. Gefragt war ein Auftritt, der Kompetenz zeigt, Leistungen trennt und Schadenmeldungen rund um die Uhr annimmt.',
    solution:
      'Wir setzten auf eine schnelle Website mit klarer Leistungsstruktur (Gutachten, Bewertung, Analyse), einem 2-stufigen Online-Formular und lokaler SEO für Bergheim, Köln und Umland. Mobile CTAs und PageSpeed standen im Zentrum — damit aus Suchanfragen konkrete Fälle werden.',
    resultText:
      'Top-PageSpeed, klare Leistungswege und qualifizierte Anfragen auch außerhalb der Bürozeiten. Die digitale Präsenz spiegelt die technische Expertise wider.',
    schwerpunkte: ['Webdesign', 'Lokale SEO', 'Leadgenerierung', 'Formulare', 'Performance'],
    deliverables: [
      'Website (Performance-first)',
      'Leistungsseiten (Gutachten, Bewertung, Analyse)',
      '2-stufiges Online-Schadenformular',
      'Lokale SEO für Bergheim, Köln und Umland',
      'Mobile-first CTAs',
    ],
    metrics: [
      { value: '65+', label: 'Gutachten erstellt' },
      { value: '<1s', label: 'Ladezeit' },
      { value: '100', label: 'PageSpeed Score' },
      { value: '10', label: 'Lokale SEO-Regionen' },
    ],
    tags: ['Performance', 'Lokale SEO', 'Leadgenerierung', 'Core Web Vitals'],
    url: 'https://dnmz-engineering.de',
    logo: { src: '/images/kunden/dnmz-engineering.png', width: 123, height: 96 },
    featured: false,
    cardBg: 'linear-gradient(145deg, #2A1F4A 0%, #1E1838 55%, #14121F 100%)',
    cardAccent: '#A78BFA',
  },
  {
    slug: 'kfzgutachter-alhajji-website',
    client: 'KFZ-Gutachter Al Hajji',
    clientKurz: 'AH',
    industry: 'KFZ-Gutachten',
    service: 'Website & Leadgenerierung',
    serviceType: 'website',
    jahr: '2025',
    tagline: 'Performance trifft Hamburger Lokalpräsenz: Von null auf Google-Seite-1 in allen Stadtteilen.',
    description:
      'Für den KFZ-Gutachter Al Hajji in Hamburg steht der erste professionelle Webauftritt mit kurzen Ladezeiten. Dazu ein zweistufiges Formular mit WhatsApp, eine Schadensgalerie und lokale SEO für neun Hamburger Bezirke.',
    seoDescription:
      'Website für KFZ-Gutachter Al Hajji: schnelle Ladezeiten, WhatsApp-Formular, Schadensgalerie und lokale SEO für neun Hamburger Bezirke.',
    challenge:
      'Trotz Erfahrung fehlte eine professionelle Online-Präsenz — in Google Hamburg praktisch unsichtbar. Ohne Website, ohne lokale Landing-Logik und ohne einfache Kontaktwege gingen Anfragen an Mitbewerber. Ziel: Sichtbarkeit in allen relevanten Bezirken und eine Conversion-Strecke, die auch unter Stress nach dem Unfall funktioniert.',
    solution:
      'Schnelle Website mit 2-stufigem Formular inkl. WhatsApp, echter Schadensgalerie und FAQ zur freien Gutachterwahl. Lokale SEO für neun Hamburger Bezirke wurde systematisch aufgebaut. Performance und klare CTAs sorgen dafür, dass Suchende sofort handeln können.',
    resultText:
      'Auffindbar in ganz Hamburg — mit Galerie, Formular und WhatsApp als kurzen Wegen zur Anfrage. Die digitale Basis passt zum lokalen Geschäftsmodell.',
    schwerpunkte: ['Webdesign', 'Lokale SEO', 'Leadgenerierung', 'Formulare', 'WhatsApp'],
    deliverables: [
      'Website mit Top-Ladezeiten',
      '2-stufiges Formular inkl. WhatsApp',
      'Echte Schadensgalerie',
      'Lokale SEO für 9 Hamburger Bezirke',
      'FAQ zur freien Gutachterwahl',
    ],
    metrics: [
      { value: '85+', label: 'Gutachten erstellt' },
      { value: '<1s', label: 'Ladezeit' },
      { value: '100', label: 'PageSpeed Score' },
      { value: '9', label: 'Hamburger Bezirke SEO' },
    ],
    tags: ['Performance', 'Lokale SEO', 'Hamburg', 'Leadgenerierung'],
    url: 'https://kfzgutachter-alhajji.de',
    logo: { src: '/images/kunden/kfzgutachter-alhajji.png', width: 105, height: 96 },
    featured: false,
    cardBg: 'linear-gradient(145deg, #4A1A1A 0%, #2A1212 55%, #1A1010 100%)',
    cardAccent: '#F87171',
  },
  {
    slug: 'kv-sofort-website',
    client: 'KV-Sofort',
    clientKurz: 'KV',
    industry: 'KFZ & Schadenservice',
    service: 'Backend & Online-Bezahlung',
    serviceType: 'entwicklung',
    jahr: '2025',
    tagline: 'Vollständiges Backend mit integrierter Bezahlfunktion — von der Anfrage bis zur Abrechnung automatisiert.',
    description:
      'Bei KV-Sofort führt ein eigenes Backend Anfrage, Auftrag, Online-Bezahlung und Buchhaltung in einem Ablauf zusammen. Rechnungen und E-Mails gehen automatisch raus, die Buchhaltung synct direkt nach Lexware.',
    seoDescription:
      'Backend für KV-Sofort: Auftragsmanagement, Online-Bezahlung, automatische Rechnungen und Lexware-Anbindung. Von der Anfrage bis zur Buchhaltung.',
    challenge:
      'Anfragen, Aufträge, Zahlung und Buchhaltung liefen über getrennte Tools und manuelle Schritte. Das kostete Zeit, erzeugte Fehlerquellen und verhinderte Skalierung. KV-Sofort brauchte einen durchgängigen digitalen Prozess: von der Kundenanfrage bis zur Lexware-Buchung — ohne Copy-Paste zwischen Systemen.',
    solution:
      'Wir entwickelten ein Backend mit Nutzerverwaltung, Auftragsmanagement und integrierter Bezahlfunktion. Rechnungen und E-Mails werden automatisch ausgelöst; die Lexware-Anbindung synct die Buchhaltung. So entsteht ein End-to-End-Workflow statt Stückwerk.',
    resultText:
      'Vollautomatisierte Abwicklung von Anfrage bis Buchhaltung. Weniger manuelle Arbeit, klarere Auftragsstände und eine stabile technische Basis für Wachstum.',
    schwerpunkte: ['Prozessdigitalisierung', 'Online-Bezahlung', 'Schnittstellen', 'Automatisierung'],
    deliverables: [
      'Backend mit Nutzerverwaltung',
      'Auftragsmanagement-System',
      'Integrierte Bezahlfunktion',
      'Automatische Rechnungen & E-Mails',
      'Automatischer Buchhaltungs-Sync mit Lexware',
    ],
    metrics: [
      { value: 'End-to-End', label: 'Digitaler Auftragsprozess' },
      { value: 'Payment', label: 'Bezahl­funktion integriert' },
      { value: 'Lexware', label: 'Buchhaltungs­anbindung' },
      { value: '100%', label: 'Vollautomatisierte Abwicklung' },
    ],
    tags: ['Backend', 'Bezahlfunktion', 'Lexware', 'Prozessdigitalisierung', 'Automatisierung'],
    url: 'https://kv-sofort.de',
    logo: { src: '/images/kunden/kv-sofort.png', width: 397, height: 96 },
    featured: false,
    cardBg: 'linear-gradient(145deg, #0F3D38 0%, #123530 55%, #0F1F1C 100%)',
    cardAccent: '#2DD4BF',
  },
  {
    slug: 'kfz-technik-nord-website',
    client: 'KFZ-Technik-Nord',
    clientKurz: 'KN',
    industry: 'KFZ-Werkstatt',
    service: 'Website & Terminbuchung',
    serviceType: 'website',
    jahr: '2025',
    tagline: 'Moderner Webauftritt für die Mercedes- & Smart-Werkstatt in Norderstedt — klar, mobil und terminbereit.',
    description:
      'Die Mercedes- und Smart-Werkstatt KFZ-Technik-Nord in Norderstedt hat einen mobilen Webauftritt mit direkten Terminwegen. Leistungen und Termininhalte pflegt die Werkstatt selbst, ergänzt um lokale SEO für Norderstedt.',
    seoDescription:
      'Website für KFZ-Technik-Nord: mobile-first Design, Terminbuchung und lokale SEO für die Mercedes- und Smart-Werkstatt in Norderstedt.',
    challenge:
      'Die Werkstatt beherrscht Mercedes und Smart — online fehlte ein Auftritt, der das auf den ersten Blick transportiert. Interessenten brauchten mobile Übersicht zu Leistungen und einen direkten Weg zu Kontakt oder Termin. Ohne klare lokale Signale und ohne moderne Seite gingen Potenziale in Norderstedt verloren.',
    solution:
      'Wir entwickelten eine mobile-first Website mit Leistungsübersicht, Markenfokus Mercedes & Smart und lokalen SEO-Grundlagen. Kontakt- und Terminwege stehen prominent — ohne unnötige Ablenkung. Inhalte kann die Werkstatt selbst pflegen, das Design bleibt schlank.',
    resultText:
      'Interessenten finden Leistungen und Terminwege ohne Umwege. Die Werkstatt wirkt online so spezialisiert wie vor Ort.',
    schwerpunkte: ['Webdesign', 'Lokale SEO', 'Terminbuchung'],
    deliverables: [
      'Mobile-first Website',
      'Leistungsübersicht Mercedes & Smart',
      'Direkte Kontakt- und Terminwege',
      'Lokale SEO-Grundlage Norderstedt',
      'Launch und technische Basis',
    ],
    metrics: [
      { value: 'Selbst', label: 'Inhalte pflegbar' },
      { value: 'Mobil', label: 'First Design' },
      { value: 'Lokal', label: 'SEO Norderstedt' },
      { value: 'Mercedes', label: '& Smart Fokus' },
    ],
    tags: ['Webdesign', 'Lokale SEO', 'Terminbuchung', 'Norderstedt', 'KFZ-Werkstatt'],
    url: 'https://kfz-technik-nord.de',
    logo: { src: '/images/kunden/kfz-technik-nord.png', width: 1417, height: 96 },
    featured: false,
    cardBg: 'linear-gradient(145deg, #2A3038 0%, #1C222A 55%, #14181E 100%)',
    cardAccent: '#94A3B8',
  },
  {
    slug: 'unfallpaten-website',
    client: 'Unfallpaten',
    clientKurz: 'UP',
    industry: 'Unfall & Schadenabwicklung',
    service: 'Website & Leadgenerierung',
    serviceType: 'website',
    jahr: '2025',
    tagline: 'Schnelle Plattform für Unfallgeschädigte — Gutachter, Anwalt, Werkstatt und Mietwagen aus einer Hand.',
    description:
      'Die Unfallpaten-Website bündelt vier Kernleistungen auf einer schnellen, mobilen Plattform. Leistungsseiten für Gutachter, Anwalt, Werkstatt und Mietwagen führen in kurze Lead-Formulare. Meta Pixel liefert die Tracking-Grundlage für Kampagnen.',
    seoDescription:
      'Website für Unfallpaten: schnelle Ladezeiten, Lead-Formulare und Meta Pixel für messbare Kampagnen. Gutachter, Anwalt, Werkstatt und Mietwagen.',
    challenge:
      'Nach dem Unfall sind Nutzer gestresst und brauchen Orientierung: Was zuerst? Wer hilft? Wohin mit der Meldung? Eine langsame oder unübersichtliche Seite verliert genau diese Kontakte. Unfallpaten brauchte eine Plattform, die vier Kernleistungen bündelt und mobil in Sekunden zur Anfrage führt — inklusive Tracking für Kampagnen.',
    solution:
      'So entstand eine performante Website mit klaren Leistungsseiten (Gutachter, Anwalt, Werkstatt, Mietwagen), Lead-Formularen und starken CTAs. Mobile-First und Core Web Vitals waren Pflicht. Meta Pixel und Tracking-Grundlage ermöglichen bezahlte Akquise ohne Blindflug.',
    resultText:
      'Schnelle mobile Website mit direktem Weg zur Anfrage. Leistungen sind verständlich, Formulare kurz, und Kampagnen lassen sich messbar steuern.',
    schwerpunkte: ['Webdesign', 'Leadgenerierung', 'Formulare', 'Tracking'],
    deliverables: [
      'Website (Performance & Core Web Vitals)',
      'Leistungsseiten: Gutachter, Anwalt, Werkstatt, Mietwagen',
      'Lead-Formulare und klare CTAs',
      'Mobile-First für Soforthilfe',
      'Tracking-Grundlage für Kampagnen',
    ],
    metrics: [
      { value: 'Mobil', label: 'First für Soforthilfe' },
      { value: '4', label: 'Kernleistungen' },
      { value: 'Lead', label: 'Formulare & CTAs' },
      { value: '<1s', label: 'Schnelle Ladezeiten' },
    ],
    tags: ['Performance', 'Leadgenerierung', 'Conversion', 'Core Web Vitals'],
    url: 'https://www.unfallpaten.de',
    logo: { src: '/images/kunden/unfallpaten.png', width: 473, height: 96 },
    featured: true,
    cardBg: 'linear-gradient(145deg, #4A1414 0%, #2A1010 55%, #1A0C0C 100%)',
    cardAccent: '#F87171',
  },
  {
    slug: 'unfallpaten-crm',
    client: 'Unfallpaten CRM',
    kunde: 'Unfallpaten',
    clientKurz: 'UC',
    industry: 'Unfall & Schadenabwicklung',
    service: 'CRM-System',
    serviceType: 'entwicklung',
    jahr: '2025',
    tagline: 'Individuelles CRM für Unfallpaten — Anfragen, Fälle und Partnerprozesse zentral gesteuert.',
    description:
      'Das Unfallpaten-CRM ist ein individuell entwickeltes System. Fallakten, Rollen und Partner für Gutachter und Werkstätten laufen an einem Ort zusammen. Formulare der Website landen automatisch im CRM, auch bei steigendem Anfragevolumen bleibt der Betrieb stabil.',
    seoDescription:
      'Individuelles CRM für Unfallpaten: Fallakten, Status-Workflows, Rollen und Partnerverwaltung. Website-Leads landen automatisch in einem System.',
    challenge:
      'Website-Leads, Partner und laufende Fälle verteilten sich über E-Mail, Tabellen und Einzeltools. Es fehlte ein zentrales System mit Rollen, Status und Nachvollziehbarkeit. Ohne CRM blieben Übergaben fehleranfällig und das Team arbeitete ohne gemeinsame Fallakte — trotz wachsender Anfragen über die Website.',
    solution:
      'Wir bauten ein individuelles CRM mit Rollen- und Rechteverwaltung, Fallakten inkl. Status-Workflows und Partnerverwaltung für Gutachter und Werkstätten. Website-Formulare landeten über eine Schnittstelle direkt im CRM. Eine saubere Datenstruktur hält den Betrieb stabil, wenn das Volumen steigt.',
    resultText:
      'Anfragen landen im CRM, Fälle sind teamfähig und nachvollziehbar. Website und Backend greifen ineinander — von Lead bis Abschluss.',
    schwerpunkte: ['CRM', 'Prozessdigitalisierung', 'Schnittstellen', 'Automatisierung'],
    deliverables: [
      'Individuelles CRM-System',
      'Rollen- und Rechteverwaltung',
      'Fallakten mit Status-Workflows',
      'Partnerverwaltung (Gutachter, Werkstätten)',
      'Automatische Übernahme der Website-Formulare',
    ],
    metrics: [
      { value: 'CRM', label: 'Zentrale Fallakte' },
      { value: 'Cases', label: 'Fall-Workflows' },
      { value: 'Rollen', label: '& Rechte' },
      { value: 'Auto', label: 'Website-Leads im CRM' },
    ],
    tags: ['CRM', 'Automatisierung', 'Workflows', 'Prozessdigitalisierung', 'Schnittstellen'],
    featured: true,
    cardBg: 'linear-gradient(145deg, #1A2A4A 0%, #142038 55%, #101828 100%)',
    cardAccent: '#38BDF8',
  },
  {
    slug: 'juright-website',
    client: 'Juright',
    clientKurz: 'JR',
    industry: 'Rechtsdienstleistung',
    service: 'Website & Leadgenerierung',
    serviceType: 'website',
    jahr: '2026',
    tagline: 'Eine Plattform für sieben Rechtsgebiete — vom Bußgeld bis zur Nebenkostenabrechnung in wenigen Klicks zur Anfrage.',
    description:
      'Juright ist eine Hamburger Rechtsdienstleisterin, die Verbraucherinnen und Verbrauchern hilft, ihre Ansprüche durchzusetzen. Die Website bündelt sieben Rechtsgebiete mit eigenen Leistungsseiten, einem Ratgeber-Bereich und einem geführten Einstieg „Was ist passiert?“, der direkt zur kostenlosen Anfrage führt.',
    seoDescription:
      'Website für Juright: 7 Rechtsgebiete, Ratgeber, geführter Einstieg und Rückruf-Anfrage. Schnelle Website für eine Rechtsdienstleisterin aus Hamburg.',
    challenge:
      'Bußgeld, Unfall, Kündigung, Flugverspätung, Datenschutz, Inkasso und Nebenkosten: Sieben sehr unterschiedliche Themen sollten unter einer Marke funktionieren, ohne dass Besucher sich verlaufen. Wer ein Rechtsproblem hat, ist verunsichert und will schnell wissen, ob ihm geholfen werden kann. Dazu kommen Fristen, die keine langen Umwege erlauben.',
    solution:
      'Wir haben eine klare Struktur aus Rechtsgebiet-Seiten, Ratgeber-Artikeln und einem dreistufigen Ablauf gebaut. Ein geführter Einstieg „Was ist passiert?“ bringt Besucher direkt zum passenden Thema, Rückruf und Telefon sind auf jeder Seite erreichbar. Sprache und Design übersetzen Juristendeutsch in einfache, vertrauenswürdige Schritte.',
    resultText:
      'Juright tritt mit einer einheitlichen Plattform für alle Rechtsgebiete auf. Besucher finden ihr Thema in Sekunden und landen ohne Umwege bei der kostenlosen Anfrage.',
    schwerpunkte: ['Webdesign', 'Leadgenerierung', 'SEO', 'Formulare', 'Performance'],
    deliverables: [
      'Website mit 7 Rechtsgebiet-Seiten',
      'Geführter Einstieg „Was ist passiert?“',
      'Ratgeber-Bereich mit SEO-Artikeln je Rechtsgebiet',
      'Anfrage- und Rückrufstrecke',
      'Über-uns-, FAQ- und Karriereseiten',
    ],
    metrics: [
      { value: '7', label: 'Rechtsgebiete' },
      { value: '7', label: 'Ratgeber-Artikel' },
      { value: '3', label: 'Schritte zur Anfrage' },
      { value: '0 €', label: 'Kostenlose Ersteinschätzung' },
    ],
    tags: ['Webdesign', 'Leadgenerierung', 'SEO', 'Legal Tech'],
    url: 'https://juright.de',
    logo: { src: '/images/kunden/juright.png', width: 384, height: 96 },
    featured: true,
    cardBg: 'linear-gradient(145deg, #241F5C 0%, #1A1745 55%, #110F2B 100%)',
    cardAccent: '#A5B4FC',
  },
  {
    slug: 'blitzerpaten-website',
    client: 'Blitzerpaten',
    kunde: 'Juright',
    clientKurz: 'BP',
    industry: 'Verkehrsrecht',
    service: 'Website & Upload-Strecke',
    serviceType: 'website',
    jahr: '2026',
    tagline: 'Geblitzt? Bescheid hochladen, kostenlos prüfen lassen — eine Website, die in drei Minuten zur Einspruchsprüfung führt.',
    description:
      'Blitzerpaten ist die Verkehrsrecht-Marke der Juright GmbH. Betroffene laden ihren Bußgeldbescheid oder Anhörungsbogen direkt vom Handy hoch und erhalten eine kostenlose Erstprüfung durch Partneranwälte. Dazu kommen ein umfangreicher Blog rund um Blitzer, Punkte und Fristen, ein Urteile-Bereich sowie Affiliate- und Weiterempfehlungsseiten.',
    seoDescription:
      'Website für Blitzerpaten: Bußgeldbescheid-Upload in 3 Minuten, kostenlose Erstprüfung, SEO-Blog und Consent-basiertes Tracking für Kampagnen.',
    challenge:
      'Wer geblitzt wurde, hat nur zwei Wochen für einen Einspruch. Die Seite musste deshalb sofort Vertrauen schaffen, den Upload auch mobil kinderleicht machen und die Frist klar kommunizieren. Gleichzeitig sollte die Marke über Suchmaschinen und bezahlte Kampagnen wachsen — mit sauberem, einwilligungsbasiertem Tracking.',
    solution:
      'Wir haben eine schnelle Website mit einer dreistufigen Upload-Strecke gebaut: Bescheid fotografieren, Kontaktdaten angeben, Rechtsschutz klären. Mehrere Dateien inklusive HEIC vom iPhone werden direkt angenommen. Ein Blog mit Ratgeber-Artikeln zu Toleranzabzug, Fahrverbot, Probezeit oder Verjährung holt Suchanfragen ab, ein Consent-Banner steuert GA4, Meta-, TikTok- und Microsoft-Tracking.',
    resultText:
      'Betroffene kommen in rund drei Minuten vom Blitzerfoto zur kostenlosen Erstprüfung. Blog, Urteile und Kampagnen-Tracking bilden die Basis für weiteres Wachstum.',
    schwerpunkte: ['Webdesign', 'Leadgenerierung', 'Formulare', 'SEO', 'Tracking'],
    deliverables: [
      'Website mit Upload-Strecke für Bußgeldbescheide',
      'Datei-Upload (PDF, JPG, PNG, HEIC) direkt vom Handy',
      'SEO-Blog mit Ratgeber-Artikeln und Urteile-Bereich',
      'Consent-Management mit GA4, Meta, TikTok und Microsoft Ads',
      'Affiliate- und Weiterempfehlungsseiten',
    ],
    metrics: [
      { value: '3 Min.', label: 'Bis zur Prüfanfrage' },
      { value: '19', label: 'Ratgeber-Artikel' },
      { value: '0 €', label: 'Kostenlose Erstprüfung' },
      { value: 'Mobil', label: 'Upload vom Handy' },
    ],
    tags: ['Webdesign', 'Leadgenerierung', 'Upload-Formular', 'SEO', 'Tracking'],
    url: 'https://blitzerpaten.de',
    logo: { src: '/images/kunden/blitzerpaten.png', width: 612, height: 96 },
    featured: false,
    cardBg: 'linear-gradient(145deg, #0B3A7A 0%, #0C2E5E 55%, #0A1C3A 100%)',
    cardAccent: '#60A5FA',
  },
  {
    slug: 'miro-personal-website',
    client: 'mi.ro Personalvermittlung',
    clientKurz: 'MR',
    industry: 'IT-Personalvermittlung',
    service: 'Website',
    serviceType: 'website',
    jahr: '2026',
    tagline: 'Persönlicher Webauftritt für eine IT-Personalvermittlung — klar getrennt für Unternehmen und IT-Experten.',
    description:
      'mi.ro ist eine Personalvermittlung für IT-Fach- und Führungskräfte mit Fokus auf SAP, Microsoft, Cloud sowie AI & Data Science. Die Website stellt Inhaber Michael Roth persönlich vor, erklärt den Vermittlungsprozess und spricht Unternehmen und Kandidaten jeweils mit eigenen Inhalten an.',
    seoDescription:
      'Website für mi.ro Personalvermittlung: persönlicher Auftritt, getrennte Wege für Unternehmen und IT-Experten, WhatsApp-Kontakt und klarer Prozess.',
    challenge:
      'Personalvermittlung lebt vom Vertrauen in die Person dahinter. Die Website musste zwei Zielgruppen gleichzeitig überzeugen: Unternehmen, die Schlüsselpositionen besetzen wollen, und erfahrene IT-Experten, die nach dem nächsten Karriereschritt suchen. Beide sollten schnell erkennen, worauf sich mi.ro spezialisiert hat und wie der Kontakt abläuft.',
    solution:
      'Wir haben einen ruhigen, persönlichen Auftritt gestaltet, der den Inhaber in den Mittelpunkt stellt. Services, Prozess und Vorteile sind für Unternehmen und IT-Experten getrennt aufbereitet. Kontakt per E-Mail, Telefon oder WhatsApp ist auf jeder Seite nur einen Klick entfernt.',
    resultText:
      'mi.ro tritt online so auf, wie die Vermittlung funktioniert: persönlich, fokussiert und direkt erreichbar. Beide Zielgruppen finden ihren eigenen Einstieg.',
    schwerpunkte: ['Webdesign', 'Leadgenerierung', 'WhatsApp'],
    deliverables: [
      'Website mit persönlicher Vorstellung des Inhabers',
      'Getrennte Bereiche für Unternehmen und IT-Experten',
      'Service-Übersicht nach Spezialisierung',
      'Prozessdarstellung in vier Schritten',
      'Kontakt per E-Mail, Telefon und WhatsApp',
    ],
    metrics: [
      { value: '2', label: 'Zielgruppen, eigene Wege' },
      { value: '4', label: 'Schritte im Prozess' },
      { value: 'WhatsApp', label: 'Direktkontakt' },
      { value: 'IT', label: 'Spezialisierte Vermittlung' },
    ],
    tags: ['Webdesign', 'Personalvermittlung', 'Recruiting', 'WhatsApp'],
    url: 'https://miro-personal.de',
    logo: { src: '/images/kunden/miro-personal.png', width: 347, height: 96 },
    featured: false,
    cardBg: 'linear-gradient(145deg, #0F3B44 0%, #0E2F36 55%, #0B1D22 100%)',
    cardAccent: '#22D3EE',
  },
];

/** Kennzahlen aus den Referenzen — aktualisieren sich mit jedem neuen Projekt automatisch */
export const PROJEKT_ANZAHL = projekte.length;
export const KUNDEN_ANZAHL = new Set(projekte.map(p => p.kunde ?? p.client)).size;

export const serviceBadge: Record<ServiceType, { label: string; bg: string; text: string }> = {
  migration: { label: 'Migration', bg: 'bg-accent-50', text: 'text-accent-600' },
  shop: { label: 'Shop erstellt', bg: 'bg-emerald-50', text: 'text-emerald-700' },
  entwicklung: { label: 'Individuelle Entwicklung', bg: 'bg-violet-50', text: 'text-violet-700' },
  website: { label: 'Website', bg: 'bg-sky-50', text: 'text-sky-700' },
};

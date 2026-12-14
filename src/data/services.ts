import { iso } from './visuals';

/**
 * Zentrale Quelle für alle Leistungen.
 *
 * Header (Desktop + Mobile), Footer, /leistungen und die Detailseiten lesen
 * von hier. Eine neue Leistung (z. B. ein KI-Service) = ein neuer Eintrag in
 * `services` — fertig.
 *
 * - Hat die Leistung eine eigene Seite unter `src/pages/leistungen/<slug>.astro`,
 *   reicht der Basiseintrag ohne `page`.
 * - Ohne eigene Seite: `page` ausfüllen — dann rendert
 *   `src/pages/leistungen/[slug].astro` die Detailseite automatisch im
 *   gleichen Design wie die bestehenden Leistungsseiten.
 * - `draft: true` blendet eine Leistung überall aus (Navigation, Übersicht,
 *   Detailseite, Sitemap), bis sie live gehen soll.
 */

export type ServiceCategoryId = 'shopify' | 'ki' | 'b2b';

export interface ServiceCategory {
  id: ServiceCategoryId;
  /** Kurzlabel für Navigation & Footer */
  label: string;
  /** Überschrift auf /leistungen */
  title: string;
  desc: string;
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'shopify',
    label: 'Shopify',
    title: 'Shopify',
    desc: 'Neue Shopify-Shops und sichere Migrationen von WooCommerce, Magento, Shopware & Co.',
  },
  {
    id: 'ki',
    label: 'KI',
    title: 'KI & Automatisierung',
    desc: 'KI-Beratung, Einführung und Assistenten, die Abläufe beschleunigen — integriert in Ihren Shop, Ihre Website und Ihre Tools.',
  },
  {
    id: 'b2b',
    label: 'ERP & CRM',
    title: 'ERP & CRM für B2B',
    desc: 'Individuell entwickelte ERP- und CRM-Systeme für B2B-Unternehmen — passgenau für Ihre Prozesse statt Standardsoftware von der Stange.',
  },
];

export interface ServicePage {
  /** <title> der Seite */
  metaTitle: string;
  metaDescription: string;
  /** schema.org serviceType, z. B. 'AI Chatbot Development' */
  serviceType: string;
  hero: {
    title: string;
    accent: string;
    text: string;
    /** Fallback: /images/heroes/hero-services.png */
    image?: string;
    imageWidth?: number;
    imageHeight?: number;
    /** Unsichtbarer SEO-Präfix für die H1 */
    seo?: string;
  };
  /** Einleitungsabsatz unter dem Hero (fetter Lead-in + Text) */
  intro?: { lead: string; text: string };
  useCases?: string[];
  benefits?: {
    label: string;
    title: string;
    items: { icon: string; title: string; desc: string }[];
  };
  included?: { label?: string; title: string; items: string[] };
  process?: {
    label?: string;
    title: string;
    text?: string;
    steps: { title: string; desc: string }[];
  };
  faqs?: { q: string; a: string }[];
  finalCta?: { title: string; text: string };
}

export interface Service {
  slug: string;
  category: ServiceCategoryId;
  title: string;
  /** Kürzerer Name in Header-Dropdown (Fallback: title) */
  navLabel?: string;
  /** Name im Footer (Fallback: navLabel → title) */
  footerLabel?: string;
  desc: string;
  image: string;
  cta: string;
  features: string[];
  /** Nur für Leistungen ohne eigene .astro-Seite */
  page?: ServicePage;
  draft?: boolean;
}

export const allServices: Service[] = [
  // ── Web & E-Commerce ──────────────────────────────────────────────
  {
    slug: 'shopify-shop-erstellen',
    category: 'shopify',
    title: 'Shopify Shop erstellen',
    desc: 'Von der Konzeption über das Custom Theme bis zum Launch. Performante Shops, die konvertieren.',
    image: iso.shopify,
    cta: 'Shop erstellen lassen',
    features: ['Custom Theme Entwicklung', 'Mobile-first Design', 'SEO-Volloptimierung', 'Zahlungsanbieter-Integration', 'Performance-Optimierung'],
  },
  {
    slug: 'shopify-migration',
    category: 'shopify',
    title: 'Shopify Migration',
    desc: 'Sicher & datenverlustfrei von WooCommerce, Magento, OXID, Shopware und anderen Systemen zu Shopify.',
    image: iso.migration,
    cta: 'Migration starten',
    features: ['Datenmigration (Produkte, Kunden, Bestellungen)', 'SEO URL-Redirects', 'Zero-Downtime Ansatz', 'QA & Testing', 'Post-Launch Support'],
  },

  // ── KI & Automatisierung ──────────────────────────────────────────
  {
    slug: 'ki-chatbots',
    category: 'ki',
    title: 'KI-Chatbots & Assistenten',
    navLabel: 'KI-Chatbots',
    desc: 'KI-Assistenten für Shop und Website — beantworten Produkt- und Supportfragen rund um die Uhr, auf Basis Ihrer eigenen Inhalte.',
    image: iso.talk,
    cta: 'Chatbot anfragen',
    features: ['Training auf eigenen Inhalten', 'Shopify- & Website-Integration', 'Übergabe an Ihr Support-Team', 'DSGVO-konformes Setup', 'Mehrsprachig', 'Auswertung & Optimierung'],
    page: {
      metaTitle: 'KI-Chatbots Hamburg – Assistenten für Shop & Website',
      metaDescription: 'KI-Chatbots aus Hamburg: Assistenten für Shopify und Websites, trainiert auf Ihren Inhalten, DSGVO-konform. Jetzt kostenloses Erstgespräch vereinbaren.',
      serviceType: 'AI Chatbot Development',
      hero: {
        title: 'KI-Chatbots,',
        accent: 'die wirklich helfen.',
        text: 'Wir bauen KI-Assistenten, die Ihre Kunden auf Basis Ihrer eigenen Inhalte beraten — integriert in Shop, Website und Support-Tools.',
        image: '/images/heroes/hero-ki-chatbots.png',
        imageWidth: 758,
        imageHeight: 760,
        seo: 'KI-Chatbots entwickeln in Hamburg — ',
      },
      intro: {
        lead: 'KI-Agentur in Hamburg, bundesweit remote:',
        text: 'Wir verbinden Sprachmodelle mit Ihren Produktdaten, FAQs und Dokumenten — für schnellere Antworten, weniger Support-Tickets und mehr Conversions.',
      },
      useCases: ['Produktberatung', 'Kundensupport', 'Bestellstatus', 'Lead-Qualifizierung', 'Interne Wissensdatenbank', 'Terminbuchung'],
      benefits: {
        label: 'Warum KI-Chatbots?',
        title: 'Antworten in Sekunden, rund um die Uhr',
        items: [
          { icon: iso.launch, title: '24/7 erreichbar', desc: 'Ihre Kunden bekommen sofort Antworten — auch nachts und am Wochenende.' },
          { icon: iso.ki, title: 'Auf Ihre Inhalte trainiert', desc: 'Antworten basieren auf Ihren Produkten, FAQs und Richtlinien.' },
          { icon: iso.shield, title: 'DSGVO-konform', desc: 'EU-Hosting-Optionen, klare Datenflüsse und transparente Einwilligung.' },
          { icon: iso.chart, title: 'Messbar', desc: 'Auswertung von Fragen, Lücken und Conversions für stetige Verbesserung.' },
        ],
      },
      included: {
        title: 'Alles für einen produktiven Assistenten',
        items: ['Use-Case-Workshop', 'Wissensbasis aus Ihren Inhalten', 'Chat-Widget im Markendesign', 'Shopify-/Website-Integration', 'Übergabe an Mensch', 'Analytics-Dashboard', 'DSGVO-Dokumentation', 'Launch & Schulung'],
      },
      process: {
        title: 'Vom Use Case zum Live-Assistenten',
        text: 'Klarer Ablauf, früh testbar — typischerweise live in 3–5 Wochen.',
        steps: [
          { title: 'Use Case & Ziele', desc: 'Welche Fragen soll der Assistent beantworten — und woran messen wir den Erfolg?' },
          { title: 'Datenbasis', desc: 'Produkte, FAQs und Dokumente aufbereiten und anbinden.' },
          { title: 'Prompting & Verhalten', desc: 'Tonalität, Grenzen und Übergaben an Ihr Team definieren.' },
          { title: 'Integration', desc: 'Widget in Shop oder Website einbinden, Tools wie CRM oder Ticketsystem anbinden.' },
          { title: 'Tests & Feinschliff', desc: 'Realistische Testfragen, Qualitätschecks und Optimierung.' },
          { title: 'Go-Live & Monitoring', desc: 'Launch, Auswertung und laufende Verbesserung.' },
        ],
      },
      faqs: [
        { q: 'Welche KI-Modelle setzt ihr ein?', a: 'Wir wählen das Modell passend zu Use Case, Datenschutz und Budget — und können es später wechseln, ohne den Chatbot neu zu bauen.' },
        { q: 'Ist das DSGVO-konform?', a: 'Ja, mit EU-Hosting-Optionen, Auftragsverarbeitung und transparenter Einwilligung. Wir dokumentieren die Datenflüsse für Ihre Datenschutzerklärung.' },
        { q: 'Funktioniert das mit Shopify?', a: 'Ja. Der Assistent kann Produktdaten, Verfügbarkeiten und Bestellstatus aus Shopify nutzen.' },
      ],
      finalCta: { title: 'KI-Assistent geplant?', text: 'Erzählen Sie uns von Ihrem Use Case — wir melden uns mit einem konkreten Vorschlag.' },
    },
  },
  {
    slug: 'ki-beratung',
    category: 'ki',
    title: 'KI-Beratung & Einführung für Unternehmen',
    navLabel: 'KI-Einführung für Unternehmen',
    footerLabel: 'KI-Beratung & Einführung',
    desc: 'Wir richten KI in Ihrem Unternehmen ein: von der Potenzialanalyse über ChatGPT, Claude oder Microsoft Copilot im Team bis zu Automatisierungen, KI-Richtlinie und Schulung nach EU AI Act.',
    image: iso.ki,
    cta: 'KI-Erstgespräch buchen',
    features: ['KI-Potenzialanalyse & Workshop', 'Einrichtung von ChatGPT, Claude oder Copilot', 'Interner Wissensassistent', 'Prozessautomatisierung (z. B. n8n, Make)', 'KI-Richtlinie & DSGVO', 'Mitarbeiterschulung (EU AI Act)'],
    page: {
      metaTitle: 'KI-Beratung Hamburg – KI im Unternehmen einführen',
      metaDescription: 'KI-Beratung aus Hamburg: Wir führen KI in Ihrem Unternehmen ein – Potenzialanalyse, ChatGPT/Copilot-Setup, Automatisierung, DSGVO und Schulung nach EU AI Act.',
      serviceType: 'AI Consulting and Implementation',
      hero: {
        title: 'KI im Unternehmen,',
        accent: 'richtig eingeführt.',
        text: 'Wir finden die Aufgaben, bei denen KI Ihrem Team wirklich Zeit spart, richten die passenden Tools sicher ein und schulen Ihre Mitarbeitenden — damit KI im Alltag genutzt wird und nicht in der Testphase stecken bleibt.',
        seo: 'KI-Beratung & Einführung in Hamburg — ',
        image: '/images/heroes/hero-ki-beratung.png',
        imageWidth: 760,
        imageHeight: 756,
      },
      intro: {
        lead: 'KI-Beratung für kleine und mittlere Unternehmen in Hamburg und bundesweit remote:',
        text: 'Wir begleiten die Einführung von künstlicher Intelligenz von der ersten Analyse bis zum produktiven Einsatz. Dazu gehören die Auswahl und Einrichtung von KI-Tools wie ChatGPT, Claude oder Microsoft Copilot, die Anbindung an Ihre Dokumente und Systeme, die Automatisierung wiederkehrender Abläufe sowie eine KI-Richtlinie und Schulungen, mit denen Sie die Pflicht zur KI-Kompetenz aus Art. 4 EU AI Act erfüllen.',
      },
      useCases: ['E-Mails & Angebote', 'Kundenservice', 'Interne Wissensdatenbank', 'Dokumente auswerten', 'Marketing & Content', 'Buchhaltung & Belege', 'Recruiting', 'Reporting'],
      benefits: {
        label: 'Warum mit uns?',
        title: 'Vom KI-Hype zum messbaren Nutzen',
        items: [
          { icon: iso.target, title: 'Use Cases mit Wirkung', desc: 'Wir starten bei Ihren Abläufen, nicht bei Tools — und priorisieren nach Zeitersparnis und Aufwand.' },
          { icon: iso.automation, title: 'Einrichtung statt Folien', desc: 'Wir konfigurieren Tools, Zugänge und Automatisierungen selbst und binden sie an Ihre Systeme an.' },
          { icon: iso.shield, title: 'DSGVO & EU AI Act', desc: 'Datenschutzfreundliche Anbieter, Auftragsverarbeitung, KI-Richtlinie und dokumentierte Schulungen.' },
          { icon: iso.talk, title: 'Team mitnehmen', desc: 'Praxisnahe Schulungen und Prompt-Vorlagen, damit Ihre Mitarbeitenden KI sicher und gern nutzen.' },
        ],
      },
      included: {
        title: 'Alles für einen sauberen KI-Start',
        items: ['Workshop & Prozessanalyse', 'Priorisierte Use-Case-Liste', 'Tool-Auswahl & Lizenzberatung', 'Einrichtung & Rechteverwaltung', 'Anbindung an Dokumente & Tools', 'Erste Automatisierungen', 'KI-Richtlinie für Mitarbeitende', 'Schulung & Prompt-Bibliothek'],
      },
      process: {
        title: 'In vier bis acht Wochen produktiv mit KI',
        text: 'Ein klarer Fahrplan mit schnellen ersten Ergebnissen — abhängig von Teamgröße und Anzahl der Use Cases.',
        steps: [
          { title: 'Erstgespräch', desc: 'Kostenlos und unverbindlich: Wo stehen Sie, was wollen Sie erreichen, welche Tools nutzen Sie bereits?' },
          { title: 'Workshop & Potenzialanalyse', desc: 'Wir gehen Ihre Abläufe mit dem Team durch und finden die Aufgaben mit dem größten Zeitgewinn.' },
          { title: 'Tool-Auswahl & Datenschutz', desc: 'Passende KI-Tools und Anbieter wählen, Auftragsverarbeitung prüfen, KI-Richtlinie aufsetzen.' },
          { title: 'Einrichtung & Integration', desc: 'Accounts, Rechte und Wissensbasis einrichten, Schnittstellen zu E-Mail, CRM, Shop oder Ablage bauen.' },
          { title: 'Schulung', desc: 'Praxis-Training mit Ihren echten Aufgaben, Prompt-Vorlagen und Nachweis für die KI-Kompetenzpflicht.' },
          { title: 'Begleitung & Ausbau', desc: 'Nutzung auswerten, nachschärfen und weitere Abläufe automatisieren.' },
        ],
      },
      faqs: [
        { q: 'Für welche Unternehmen lohnt sich eine KI-Einführung?', a: 'Für fast jedes Unternehmen mit wiederkehrender Büroarbeit: E-Mails, Angebote, Dokumente, Kundenanfragen oder Recherchen. Besonders profitieren kleine und mittlere Unternehmen ab etwa fünf Mitarbeitenden, weil sich die Zeitersparnis dort schnell summiert.' },
        { q: 'Welche KI-Tools richtet ihr ein?', a: 'Je nach Anforderung ChatGPT Business oder Enterprise, Claude for Work, Microsoft 365 Copilot oder Google Gemini für Workspace — und für Automatisierungen Werkzeuge wie n8n oder Make. Wir sind an keinen Anbieter gebunden und empfehlen, was zu Ihren Systemen, Ihrem Datenschutz und Ihrem Budget passt.' },
        { q: 'Ist der Einsatz von KI DSGVO-konform möglich?', a: 'Ja. Entscheidend sind Business-Tarife ohne Training auf Ihren Daten, ein Auftragsverarbeitungsvertrag, wo möglich Datenverarbeitung in der EU und klare Regeln, welche Daten in KI-Tools eingegeben werden dürfen. Das halten wir in einer KI-Richtlinie für Ihr Team fest.' },
        { q: 'Was verlangt der EU AI Act von meinem Unternehmen?', a: 'Seit dem 2. Februar 2025 müssen Unternehmen, die KI einsetzen, nach Art. 4 EU AI Act für ausreichende KI-Kompetenz ihrer Mitarbeitenden sorgen. Unsere Schulungen sind darauf ausgelegt und werden dokumentiert, sodass Sie die Maßnahmen nachweisen können.' },
        { q: 'Wie lange dauert die Einführung?', a: 'Ein Workshop mit Potenzialanalyse ist in ein bis zwei Wochen erledigt. Bis Tools eingerichtet, erste Automatisierungen live und das Team geschult ist, vergehen typischerweise vier bis acht Wochen.' },
        { q: 'Was kostet eine KI-Beratung?', a: 'Wir arbeiten mit Festpreisen pro Phase, damit Sie die Kosten vorher kennen. Das Erstgespräch ist kostenlos; danach erhalten Sie ein Angebot für Workshop, Einrichtung und Schulung, das sich nach Teamgröße und Anzahl der Use Cases richtet. Hinzu kommen die Lizenzkosten der KI-Tools.' },
        { q: 'Arbeitet ihr nur in Hamburg?', a: 'Workshops und Schulungen führen wir gern vor Ort in Hamburg und Umgebung durch. Für Unternehmen in ganz Deutschland arbeiten wir remote per Videocall.' },
      ],
      finalCta: { title: 'Bereit für KI im Team?', text: 'Erzählen Sie uns in zwei Minuten, wo Ihr Team Zeit verliert — wir melden uns mit konkreten Ideen, wo KI sich bei Ihnen lohnt.' },
    },
  },
  {
    slug: 'ki-kundenservice-shopify',
    category: 'ki',
    title: 'KI-Kundenservice für Shopify',
    navLabel: 'KI-Kundenservice für Shops',
    desc: 'Ein KI-Assistent für Ihren Shopify-Shop, der Fragen zu Bestellstatus, Versand, Retouren und Produkten automatisch beantwortet — und nur die kniffligen Fälle an Ihr Team gibt.',
    image: iso.talk,
    cta: 'KI-Kundenservice anfragen',
    features: ['Bestellstatus & Sendungsverfolgung', 'Retouren & Umtausch', 'Produktberatung aus Ihrem Katalog', 'Übergabe an Ihr Team', 'E-Mail- & Chat-Support', 'DSGVO-konform'],
    page: {
      metaTitle: 'KI-Kundenservice für Shopify – Support automatisieren',
      metaDescription: 'KI-Kundenservice für Shopify-Shops aus Hamburg: automatische Antworten zu Bestellstatus, Retouren und Produkten, DSGVO-konform. Kostenloses Erstgespräch.',
      serviceType: 'AI Customer Service for E-Commerce',
      hero: {
        title: 'KI-Kundenservice',
        accent: 'für Ihren Shop.',
        text: '„Wo ist meine Bestellung?“, „Wie funktioniert die Retoure?“, „Passt mir Größe M?“ — ein KI-Assistent beantwortet diese Fragen in Sekunden, direkt mit Daten aus Ihrem Shopify-Shop.',
        image: '/images/heroes/hero-ki-chatbots.png',
        imageWidth: 758,
        imageHeight: 760,
        seo: 'KI-Kundenservice für Shopify — ',
      },
      intro: {
        lead: 'Shopify und KI aus einer Hand:',
        text: 'Weil wir Shops bauen und KI einführen, verbinden wir den Assistenten direkt mit Bestellungen, Produkten und Versanddaten. So beantwortet er echte Kundenfragen — nicht nur allgemeine FAQs.',
      },
      useCases: ['Bestellstatus', 'Versand & Lieferzeit', 'Retouren & Umtausch', 'Größenberatung', 'Produktfragen', 'Support-E-Mails'],
      benefits: {
        label: 'Warum KI im Support?',
        title: 'Weniger Tickets, zufriedenere Kunden',
        items: [
          { icon: iso.launch, title: 'Sofort-Antworten', desc: 'Kunden bekommen rund um die Uhr eine Antwort — auch am Wochenende.' },
          { icon: iso.shopify, title: 'Mit Shopify-Daten', desc: 'Bestellstatus, Sendungsnummer und Produktinfos kommen live aus Ihrem Shop.' },
          { icon: iso.chart, title: 'Entlastet Ihr Team', desc: 'Wiederkehrende Fragen erledigt die KI, Ihr Team kümmert sich um die Sonderfälle.' },
          { icon: iso.shield, title: 'DSGVO-konform', desc: 'Klare Datenflüsse, Auftragsverarbeitung und EU-Hosting-Optionen.' },
        ],
      },
      included: {
        title: 'Alles für einen KI-Kundenservice',
        items: ['Analyse Ihrer häufigsten Kundenanfragen', 'Anbindung an Shopify', 'Wissensbasis aus FAQs & Richtlinien', 'Chat-Widget im Shop-Design', 'Optional: Antworten auf Support-E-Mails', 'Übergabe an Mensch', 'Auswertung der Anfragen', 'Launch & Einweisung'],
      },
      process: {
        title: 'In wenigen Wochen live',
        steps: [
          { title: 'Anfragen auswerten', desc: 'Welche Fragen kommen am häufigsten — und welche kann die KI sicher beantworten?' },
          { title: 'Anbindung', desc: 'Shopify-Daten, Versanddienstleister und Richtlinien verbinden.' },
          { title: 'Verhalten festlegen', desc: 'Tonalität, Grenzen und wann an Ihr Team übergeben wird.' },
          { title: 'Testen', desc: 'Mit echten Kundenfragen testen und nachschärfen.' },
          { title: 'Live & verbessern', desc: 'Launch im Shop, Auswertung und laufende Optimierung.' },
        ],
      },
      faqs: [
        { q: 'Kann die KI wirklich den Bestellstatus nennen?', a: 'Ja. Nach einer Prüfung von Bestellnummer und E-Mail-Adresse liest der Assistent den Status und die Sendungsverfolgung aus Shopify aus.' },
        { q: 'Was passiert bei Fragen, die die KI nicht beantworten kann?', a: 'Sie übergibt an Ihr Team — per E-Mail, Ticket oder Live-Chat, inklusive des bisherigen Gesprächsverlaufs.' },
        { q: 'Was ist der Unterschied zu euren KI-Chatbots?', a: 'Der KI-Kundenservice ist auf Shopify-Shops spezialisiert und direkt mit Bestellungen, Versand und Retouren verbunden. Für Websites und interne Assistenten gibt es unsere allgemeinen KI-Chatbots.' },
      ],
      finalCta: { title: 'Support entlasten?', text: 'Schicken Sie uns Ihre häufigsten Kundenfragen — wir zeigen, wie viele davon die KI übernehmen kann.' },
    },
  },
  {
    slug: 'shop-automatisierung',
    category: 'ki',
    title: 'Automatisierung für Shops',
    navLabel: 'Shop-Automatisierung',
    desc: 'Wiederkehrende Aufgaben im Shop laufen automatisch: Rechnungen, Lagerbestand, Bewertungsanfragen und Benachrichtigungen — mit n8n, Make oder Shopify Flow, abgerechnet pro Workflow.',
    image: iso.automation,
    cta: 'Automatisierung anfragen',
    features: ['Rechnungen & Buchhaltung', 'Lagerbestand & Nachbestellung', 'Bewertungsanfragen', 'Team-Benachrichtigungen', 'n8n, Make & Shopify Flow', 'Abrechnung pro Workflow'],
    page: {
      metaTitle: 'Shop-Automatisierung – Shopify Workflows mit n8n & Make',
      metaDescription: 'Shopify-Automatisierung aus Hamburg: Rechnungen, Lager, Bewertungen und Benachrichtigungen automatisch – mit n8n, Make oder Shopify Flow, pro Workflow.',
      serviceType: 'E-Commerce Process Automation',
      hero: {
        title: 'Ihr Shop,',
        accent: 'auf Autopilot.',
        text: 'Rechnungen schreiben, Bestände prüfen, Bewertungen anfragen, das Team informieren: Wir automatisieren die Handgriffe, die Ihnen jeden Tag Zeit kosten — Workflow für Workflow, zum Festpreis.',
        image: '/images/heroes/hero-ki-beratung.png',
        imageWidth: 760,
        imageHeight: 756,
        seo: 'Automatisierung für Shopify-Shops — ',
      },
      intro: {
        lead: 'Kleine Workflows, großer Effekt:',
        text: 'Jeder automatisierte Ablauf spart Ihnen jede Woche Zeit und vermeidet Fehler. Sie zahlen pro Workflow — und sehen vorher, was er kostet.',
      },
      useCases: ['Rechnungen an Buchhaltung', 'Bestandswarnungen', 'Nachbestellung beim Lieferanten', 'Bewertungsanfragen', 'Slack-/E-Mail-Benachrichtigungen', 'KI-Produkttexte'],
      benefits: {
        label: 'Warum automatisieren?',
        title: 'Weniger Handarbeit, weniger Fehler',
        items: [
          { icon: iso.automation, title: 'Läuft von allein', desc: 'Einmal eingerichtet, arbeitet der Workflow bei jeder Bestellung mit.' },
          { icon: iso.chart, title: 'Planbare Kosten', desc: 'Festpreis pro Workflow statt offener Stundenabrechnung.' },
          { icon: iso.ki, title: 'Mit KI, wo es hilft', desc: 'Texte, Kategorisierung oder Antworten übernimmt KI direkt im Workflow.' },
          { icon: iso.shield, title: 'Sauber dokumentiert', desc: 'Sie wissen jederzeit, was automatisch passiert.' },
        ],
      },
      included: {
        title: 'In jedem Workflow enthalten',
        items: ['Analyse des Ablaufs', 'Umsetzung mit n8n, Make oder Shopify Flow', 'Anbindung Ihrer Tools', 'Tests mit echten Daten', 'Fehler-Benachrichtigung', 'Kurze Dokumentation'],
      },
      process: {
        title: 'So entsteht ein Workflow',
        steps: [
          { title: 'Ablauf aufnehmen', desc: 'Welche Aufgabe kostet Zeit — und was soll automatisch passieren?' },
          { title: 'Festpreis', desc: 'Sie erhalten ein Angebot pro Workflow.' },
          { title: 'Umsetzung', desc: 'Wir bauen und verbinden den Workflow mit Ihren Tools.' },
          { title: 'Live', desc: 'Test mit echten Daten, Übergabe und Dokumentation.' },
        ],
      },
      faqs: [
        { q: 'Welche Tools könnt ihr verbinden?', a: 'Alles mit einer Schnittstelle: Shopify, Buchhaltung wie Lexware oder sevDesk, Versanddienstleister, Google Sheets, Slack, E-Mail und viele mehr.' },
        { q: 'Was kostet ein Workflow?', a: 'Das hängt vom Umfang ab. Sie erhalten vorab einen Festpreis pro Workflow; hinzu kommen gegebenenfalls Lizenzkosten für n8n oder Make.' },
        { q: 'Was passiert, wenn ein Workflow fehlschlägt?', a: 'Sie werden automatisch benachrichtigt. Mit Shopify-Care kümmern wir uns auch laufend um Ihre Workflows.' },
      ],
      finalCta: { title: 'Welche Aufgabe nervt am meisten?', text: 'Beschreiben Sie uns einen Ablauf — wir sagen Ihnen, ob und wie er sich automatisieren lässt.' },
    },
  },

  // ── ERP & CRM ─────────────────────────────────────────────────────
  {
    slug: 'erp-crm-entwicklung',
    category: 'b2b',
    title: 'ERP & CRM nach Maß für B2B',
    navLabel: 'ERP & CRM Entwicklung',
    footerLabel: 'ERP & CRM nach Maß',
    desc: 'Wir entwickeln individuelle ERP- und CRM-Systeme für B2B-Unternehmen: Kunden, Aufträge, Angebote, Lager und Abrechnung in einem System, das genau zu Ihren Abläufen passt.',
    image: iso.chart,
    cta: 'ERP/CRM-Projekt anfragen',
    features: ['Individuelles CRM', 'ERP für Aufträge, Lager & Abrechnung', 'Kunden- & Händlerportale', 'Schnittstellen zu Shop, Buchhaltung & Tools', 'Rollen & Rechte', 'KI-Funktionen & Automatisierung'],
    page: {
      metaTitle: 'ERP & CRM Entwicklung Hamburg – individuell für B2B',
      metaDescription: 'Individuelle ERP- und CRM-Systeme für B2B-Unternehmen aus Hamburg: Kunden, Aufträge, Lager und Abrechnung in einem System, passgenau entwickelt. Kostenloses Erstgespräch.',
      serviceType: 'Custom ERP and CRM Development',
      hero: {
        title: 'ERP & CRM,',
        accent: 'gebaut für Ihre Prozesse.',
        text: 'Statt Excel-Listen, Insellösungen und Standardsoftware, die nie ganz passt: Wir entwickeln Ihr eigenes ERP- oder CRM-System — genau so, wie Ihr Unternehmen arbeitet.',
        image: '/images/heroes/hero-project.png',
        imageWidth: 810,
        imageHeight: 724,
        seo: 'Individuelle ERP- & CRM-Entwicklung für B2B in Hamburg — ',
      },
      intro: {
        lead: 'Custom-made ERP und CRM für den Mittelstand:',
        text: 'Wir bilden Ihre Abläufe in einer Software ab, die Ihnen gehört — von der ersten Anfrage über Angebot und Auftrag bis zur Rechnung. Ohne Lizenzkosten pro Nutzer und ohne Kompromisse bei Ihren Prozessen.',
      },
      useCases: ['Kundenverwaltung (CRM)', 'Angebote & Aufträge', 'Lager & Warenwirtschaft', 'Abrechnung & Rechnungen', 'Kunden- & Händlerportal', 'Außendienst & Service'],
      benefits: {
        label: 'Warum eine eigene Lösung?',
        title: 'Software, die sich Ihnen anpasst',
        items: [
          { icon: iso.target, title: 'Passt genau', desc: 'Ihre Prozesse geben die Software vor — nicht umgekehrt.' },
          { icon: iso.automation, title: 'Alles verbunden', desc: 'Shop, Buchhaltung, E-Mail und Tools fließen in einem System zusammen.' },
          { icon: iso.chart, title: 'Volle Übersicht', desc: 'Kunden, Aufträge und Zahlen auf einen Blick — in Echtzeit.' },
          { icon: iso.shield, title: 'Gehört Ihnen', desc: 'Keine Lizenzgebühren pro Nutzer, sichere Rollen und Rechte, DSGVO-konform.' },
        ],
      },
      included: {
        title: 'Von der Analyse bis zum laufenden System',
        items: ['Prozessanalyse & Workshop', 'Konzept & Klick-Prototyp', 'Individuelle Entwicklung', 'Datenübernahme aus Altsystemen', 'Schnittstellen zu Shop & Buchhaltung', 'Rollen, Rechte & Sicherheit', 'Schulung Ihres Teams', 'Wartung & Weiterentwicklung'],
      },
      process: {
        title: 'Schritt für Schritt zu Ihrem System',
        text: 'Wir starten mit den wichtigsten Funktionen und bauen das System danach gezielt aus.',
        steps: [
          { title: 'Analyse', desc: 'Wie arbeitet Ihr Team heute, wo entstehen Doppelarbeit und Fehler?' },
          { title: 'Konzept & Prototyp', desc: 'Klickbarer Entwurf, damit Sie früh sehen und testen, wie das System funktioniert.' },
          { title: 'Erste Version', desc: 'Die Kernfunktionen gehen zuerst live — schneller Nutzen statt Großprojekt.' },
          { title: 'Datenübernahme & Schnittstellen', desc: 'Bestehende Daten übernehmen, Shop, Buchhaltung und Tools anbinden.' },
          { title: 'Schulung & Launch', desc: 'Team einweisen, Start begleiten.' },
          { title: 'Weiterentwicklung', desc: 'Neue Funktionen und Automatisierungen nach Bedarf.' },
        ],
      },
      faqs: [
        { q: 'Warum nicht einfach eine Standardsoftware?', a: 'Standardsoftware ist sinnvoll, wenn Ihre Abläufe zum Standard passen. Sobald Sie Workarounds, Excel-Listen oder mehrere Tools brauchen, ist eine eigene Lösung oft günstiger im Betrieb — und Sie zahlen keine Lizenz pro Nutzer.' },
        { q: 'Was kostet ein individuelles ERP oder CRM?', a: 'Das hängt vom Funktionsumfang ab. Wir starten mit den wichtigsten Funktionen zum Festpreis und erweitern danach Schritt für Schritt. Nach dem kostenlosen Erstgespräch erhalten Sie ein konkretes Angebot.' },
        { q: 'Können bestehende Daten übernommen werden?', a: 'Ja. Wir übernehmen Kunden, Artikel und Aufträge aus Excel, Altsystemen oder anderer Software.' },
        { q: 'Lässt sich das System mit unserem Shop verbinden?', a: 'Ja, zum Beispiel mit Shopify: Bestellungen, Kunden und Bestände werden automatisch abgeglichen.' },
      ],
      finalCta: { title: 'Ihr eigenes ERP oder CRM?', text: 'Erzählen Sie uns, wie Ihr Team heute arbeitet — wir zeigen Ihnen, wie ein passendes System aussehen kann.' },
    },
  },
];

/** Alle veröffentlichten Leistungen in Anzeige-Reihenfolge. */
export const services = allServices.filter(s => !s.draft);

export const serviceHref = (s: Service) => `/leistungen/${s.slug}`;
export const serviceNavLabel = (s: Service) => s.navLabel ?? s.title;
export const serviceFooterLabel = (s: Service) => s.footerLabel ?? s.navLabel ?? s.title;

/** Kategorien mit ihren (veröffentlichten) Leistungen — leere Kategorien entfallen. */
export const servicesByCategory = serviceCategories
  .map(category => ({ category, items: services.filter(s => s.category === category.id) }))
  .filter(group => group.items.length > 0);

/** Leistungen ohne eigene .astro-Seite, die über [slug].astro gerendert werden. */
export const generatedServicePages = services.filter(
  (s): s is Service & { page: ServicePage } => Boolean(s.page),
);

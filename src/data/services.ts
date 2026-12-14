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

export type ServiceCategoryId = 'web' | 'ki';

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
    id: 'web',
    label: 'Web & E-Commerce',
    title: 'Web & E-Commerce',
    desc: 'Shopify-Shops, Migrationen, Astro-Websites und individuelle Entwicklung.',
  },
  {
    id: 'ki',
    label: 'KI & Automatisierung',
    title: 'KI & Automatisierung',
    desc: 'KI-Beratung, Einführung und Assistenten, die Abläufe beschleunigen — integriert in Ihren Shop, Ihre Website und Ihre Tools.',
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
    category: 'web',
    title: 'Shopify Shop erstellen',
    desc: 'Von der Konzeption über das Custom Theme bis zum Launch. Performante Shops, die konvertieren.',
    image: iso.shopify,
    cta: 'Shop erstellen lassen',
    features: ['Custom Theme Entwicklung', 'Mobile-first Design', 'SEO-Volloptimierung', 'Zahlungsanbieter-Integration', 'Performance-Optimierung'],
  },
  {
    slug: 'shopify-migration',
    category: 'web',
    title: 'Shopify Migration',
    desc: 'Sicher & datenverlustfrei von WooCommerce, Magento, OXID, Shopware und anderen Systemen zu Shopify.',
    image: iso.migration,
    cta: 'Migration starten',
    features: ['Datenmigration (Produkte, Kunden, Bestellungen)', 'SEO URL-Redirects', 'Zero-Downtime Ansatz', 'QA & Testing', 'Post-Launch Support'],
  },
  {
    slug: 'landingpages',
    category: 'web',
    title: 'Landingpages',
    desc: 'Conversion-starke Landingpages mit Astro.js — schnell, mobil optimiert und perfekt für Ads, Produkt-Launches und Lead-Kampagnen.',
    image: iso.landing,
    cta: 'Landingpage anfragen',
    features: ['Astro.js Performance', 'Conversion-Design', 'Formulare & Lead-Capture', 'GA4 & Meta Pixel', 'Core Web Vitals optimiert', 'Launch in 2–3 Wochen'],
  },
  {
    slug: 'individuelle-entwicklung',
    category: 'web',
    title: 'Individuelle Entwicklung',
    footerLabel: 'Laravel & Astro.js Entwicklung',
    desc: 'Custom Apps, Liquid-Entwicklung und API-Integrationen — mit Astro.js, Next.js und Laravel dort, wo es technisch Sinn macht. Maßgeschneidert, wenn Standard nicht ausreicht.',
    image: iso.laravel,
    cta: 'Projekt besprechen',
    features: ['Custom Shopify Apps', 'Frontends: Astro.js & Next.js', 'Backends & APIs: Laravel', 'ERP / PIM / WMS Integration', 'Headless Commerce', 'Performance-Audits'],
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
          { icon: iso.target, title: 'Auf Ihre Inhalte trainiert', desc: 'Antworten basieren auf Ihren Produkten, FAQs und Richtlinien.' },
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
    image: iso.plan,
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
          { icon: iso.code, title: 'Einrichtung statt Folien', desc: 'Wir konfigurieren Tools, Zugänge und Automatisierungen selbst und binden sie an Ihre Systeme an.' },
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

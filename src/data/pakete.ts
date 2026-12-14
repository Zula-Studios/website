/**
 * Festpreis-Pakete: kleine Einstiegsangebote (Shopify & KI) und Branchenpakete.
 * Wird von /pakete, der Startseite, dem Projektformular und llms.txt genutzt.
 * Alle Preise netto.
 */
import { iso } from '@/data/visuals';

export type PaketGruppe = 'einstieg' | 'betreuung' | 'branche';

export interface Paket {
  slug: string;
  gruppe: PaketGruppe;
  title: string;
  /** Anzeigepreis, z. B. "990 €" oder "ab 69 €/Monat" */
  preis: string;
  /** Zahlenwert für Schema.org (netto, EUR); leer bei "auf Anfrage" */
  preisWert?: number;
  /** true = Preis pro Monat */
  monatlich?: boolean;
  /** true = Preis ist ein "ab"-Preis */
  abPreis?: boolean;
  kurz: string;
  desc: string;
  umfang: string[];
  ergebnis: string;
  image: string;
  /** Eigene Detailseite; sonst führt der CTA ins Projektformular */
  href?: string;
  cta: string;
}

export const pakete: Paket[] = [
  {
    slug: 'ki-quick-check',
    gruppe: 'einstieg',
    title: 'KI-Quick-Check',
    preis: '490 €',
    preisWert: 490,
    kurz: 'Wo spart KI in Ihrem Betrieb Zeit?',
    desc: 'Wir sehen uns Ihre Abläufe an und zeigen, wo KI konkret Zeit und Kosten spart — mit Aufwand, Tools und Reihenfolge.',
    umfang: [
      '90-Minuten-Gespräch mit Ihnen (remote oder in Hamburg)',
      'Analyse Ihrer wiederkehrenden Aufgaben',
      'Bewertung nach Zeitgewinn und Aufwand',
      'Passende Tools inkl. Datenschutz-Einschätzung',
    ],
    ergebnis: 'Schriftlicher Bericht mit priorisierten Use Cases und nächsten Schritten.',
    image: iso.ki,
    cta: 'Quick-Check anfragen',
  },
  {
    slug: 'ki-workshop',
    gruppe: 'einstieg',
    title: 'KI-Workshop',
    preis: '990 €',
    preisWert: 990,
    kurz: 'Ein halber Tag, danach nutzt Ihr Team KI sicher.',
    desc: 'Praxis-Workshop für Ihr Team: ChatGPT, Claude oder Copilot richtig einsetzen, mit Beispielen aus Ihrem Arbeitsalltag.',
    umfang: [
      '½ Tag vor Ort in Hamburg oder remote',
      'Grundlagen, Prompting und Praxisübungen',
      'Datenschutz, Grenzen und Risiken von KI',
      'Prompt-Vorlagen für Ihre Aufgaben',
    ],
    ergebnis: 'Schulungsnachweis nach EU AI Act (KI-Kompetenz, Art. 4) für alle Teilnehmenden.',
    image: iso.automation,
    cta: 'Workshop anfragen',
  },
  {
    slug: 'shopify-audit',
    gruppe: 'einstieg',
    title: 'Shopify-Audit',
    preis: '690 €',
    preisWert: 690,
    kurz: 'Warum verkauft Ihr Shop nicht mehr?',
    desc: 'Wir prüfen Ihren Shopify-Shop auf Geschwindigkeit, SEO und Conversion und sagen Ihnen genau, was Umsatz kostet.',
    umfang: [
      'Ladezeit & Core Web Vitals',
      'Technisches SEO & Produktseiten',
      'Conversion: Startseite, Produktseite, Warenkorb, Checkout',
      'Apps, Theme und Tracking',
    ],
    ergebnis: 'Priorisierte Maßnahmenliste mit Aufwand und erwarteter Wirkung.',
    image: iso.shopify,
    cta: 'Audit anfragen',
  },
  {
    slug: 'geo-check',
    gruppe: 'einstieg',
    title: 'GEO-Check: Sichtbar in ChatGPT',
    preis: '490 €',
    preisWert: 490,
    kurz: 'Empfiehlt ChatGPT Ihr Unternehmen?',
    desc: 'Immer mehr Kunden fragen ChatGPT, Perplexity oder Google-KI statt zu googeln. Wir prüfen, ob und wie KI-Suchmaschinen Sie finden und empfehlen.',
    umfang: [
      'Test typischer Kundenfragen in ChatGPT, Perplexity & Co.',
      'Vergleich mit Ihren Wettbewerbern',
      'Technische Prüfung: strukturierte Daten, llms.txt, Inhalte',
      'Konkrete Maßnahmen für Website oder Shop',
    ],
    ergebnis: 'Bericht mit Ihrer KI-Sichtbarkeit und einer priorisierten Maßnahmenliste.',
    image: iso.target,
    cta: 'GEO-Check anfragen',
  },
  {
    slug: 'shopify-care',
    gruppe: 'betreuung',
    title: 'Shopify-Care',
    preis: 'ab 149 €/Monat',
    preisWert: 149,
    monatlich: true,
    abPreis: true,
    kurz: 'Ihr Shop in guten Händen.',
    desc: 'Laufende Betreuung für Ihren Shopify-Shop: Wir halten Theme und Apps aktuell, überwachen den Shop und erledigen kleine Änderungen — ohne dass Sie jedes Mal ein Angebot einholen müssen.',
    umfang: [
      'Theme- & App-Updates',
      'Monitoring von Ladezeit und Fehlern',
      'Kleine Änderungen und Anpassungen',
      'Monatlicher Kurzbericht',
    ],
    ergebnis: 'Fester Ansprechpartner und planbare Kosten statt Feuerwehr-Einsätzen.',
    image: iso.shield,
    cta: 'Care anfragen',
  },
  {
    slug: 'shop-automatisierung',
    gruppe: 'betreuung',
    title: 'Shop-Automatisierung',
    preis: 'Festpreis je Workflow',
    kurz: 'Ein Workflow, jede Woche Zeit gespart.',
    desc: 'Rechnungen, Lagerbestand, Bewertungsanfragen und Benachrichtigungen laufen automatisch — mit n8n, Make oder Shopify Flow.',
    umfang: [
      'Rechnungen an Buchhaltung',
      'Bestandswarnungen & Nachbestellung',
      'Automatische Bewertungsanfragen',
      'Benachrichtigungen für Ihr Team',
    ],
    ergebnis: 'Festpreis pro Workflow, vorab bekannt.',
    image: iso.automation,
    href: '/leistungen/shop-automatisierung',
    cta: 'Mehr erfahren',
  },
  {
    slug: 'gutachter-website',
    gruppe: 'branche',
    title: 'Website für Kfz-Gutachter',
    preis: 'ab 99 €/Monat',
    preisWert: 99,
    monatlich: true,
    abPreis: true,
    kurz: 'Mehr Gutachten-Aufträge aus Ihrer Region.',
    desc: 'Fertige Website für Kfz-Sachverständige: lokal bei Google gefunden, mit Schadensmeldung und WhatsApp-Kontakt.',
    umfang: [
      'Website im eigenen Design',
      'Online-Schadensmeldung mit Foto-Upload',
      'Lokale SEO & Google-Unternehmensprofil',
      'Hosting, Updates und Pflege inklusive',
    ],
    ergebnis: 'Planbarer Monatspreis statt hoher Einmalkosten.',
    image: iso.pin,
    href: '/webseite-kfz-gutachter',
    cta: 'Paket ansehen',
  },
  {
    slug: 'barber-website',
    gruppe: 'branche',
    title: 'Website für Barbershops',
    preis: 'ab 69 €/Monat',
    preisWert: 69,
    monatlich: true,
    abPreis: true,
    kurz: 'Mehr Termine für Ihren Salon.',
    desc: 'Drei Pakete für Barbershops und Friseure — mit Online-Terminbuchung, Hosting und Betreuung.',
    umfang: [
      'Start, Wachstum oder Premium',
      'Online-Terminbuchung',
      'Lokale SEO',
      'Hosting & Wartung inklusive',
    ],
    ergebnis: 'Alle Pakete und Preise im Detail.',
    image: iso.style,
    href: '/barbershop-webseite',
    cta: 'Pakete ansehen',
  },
  {
    slug: 'gebaeudereinigung-website',
    gruppe: 'branche',
    title: 'Website für Gebäudereinigung',
    preis: 'Festpreis auf Anfrage',
    kurz: 'Mehr Anfragen von Gewerbekunden.',
    desc: 'Website für Reinigungsfirmen, die Gewerbekunden überzeugt — mit Leistungsübersicht und Angebotsanfrage.',
    umfang: [
      'Website im eigenen Design',
      'Leistungs- und Einsatzgebiet-Seiten',
      'Angebotsformular',
      'Lokale SEO',
    ],
    ergebnis: 'Festpreisangebot nach dem kostenlosen Erstgespräch.',
    image: iso.shield,
    href: '/gebaeudereinigung',
    cta: 'Paket ansehen',
  },
  {
    slug: 'branchen-website',
    gruppe: 'branche',
    title: 'Website für Ihre Branche',
    preis: 'Auf Anfrage',
    kurz: 'Ihre Branche ist nicht dabei?',
    desc: 'Handwerk, Praxis, Kanzlei oder Dienstleister: Wir schnüren ein Website-Paket, das auf die Abläufe Ihrer Branche passt.',
    umfang: [
      'Website im eigenen Design',
      'Anfrage- oder Buchungsfunktion für Ihre Branche',
      'Lokale SEO',
      'Als Monatspaket oder zum Festpreis',
    ],
    ergebnis: 'Individuelles Paketangebot nach dem kostenlosen Erstgespräch.',
    image: iso.plan,
    cta: 'Paket anfragen',
  },
];

export const einstiegsPakete = pakete.filter(p => p.gruppe === 'einstieg');
export const betreuungsPakete = pakete.filter(p => p.gruppe === 'betreuung');
export const branchenPakete = pakete.filter(p => p.gruppe === 'branche');

/** CTA-Ziel: eigene Seite oder Projektformular mit vorausgewähltem Paket */
export const paketHref = (p: Paket) => p.href ?? `/projekt-starten?paket=${p.slug}`;
export const getPaket = (slug: string) => pakete.find(p => p.slug === slug);

/** Stellenanzeigen — Übersicht + Detailseiten unter /karriere/[slug] */

export type CareerJob = {
  slug: string;
  title: string;
  /** Kürzerer Titel für Karten */
  cardTitle: string;
  tag: string;
  iconName: 'shop' | 'code';
  /** Teaser für Übersichtskarten */
  teaser: string;
  /** 3 kurze Punkte auf der Übersicht */
  highlights: [string, string, string];
  intro: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
  weOffer: string[];
  leistungHref: string;
  leistungLabel: string;
  /** false = Stelle ist nicht ausgeschrieben (Daten bleiben für später erhalten) */
  aktiv?: boolean;
};

export const CAREERS_DATE_POSTED = '2026-04-17';
export const CAREERS_VALID_THROUGH = '2027-04-17';

export const allCareerJobs: CareerJob[] = [
  {
    slug: 'shopify-entwickler',
    aktiv: false,
    title: 'Shopify Entwickler (m/w/d)',
    cardTitle: 'Shopify Entwickler',
    tag: 'E-Commerce · Themes · Apps',
    iconName: 'shop',
    teaser:
      'Von Theme & Liquid bis Apps und APIs — du machst Shopify-Projekte technisch rund.',
    highlights: [
      'Liquid, Storefront & Checkout',
      'Metafields, Functions, private Apps',
      'Theming, Performance, Code Reviews',
    ],
    intro:
      'Du bringst Shops zum Laufen: von Theme-Anpassungen und Sections über Shopify Functions bis zu privaten Apps und API-Integrationen. Bei uns arbeitest du an echten Kundenprojekten — ohne Agentur-Bingo, mit klarem Fokus auf Qualität.',
    responsibilities: [
      'Entwicklung und Pflege von Shopify Themes (Liquid, CSS/JS) und Section-Architekturen',
      'Umsetzung von Features mit Storefront API, Admin API, Metafields und Checkout-Erweiterungen',
      'Mitwirkung an privaten Apps oder Skripten (z. B. Node, serverless Functions) je nach Projekt',
      'Enge Zusammenarbeit mit Projektleitung und Design — technische Machbarkeit früh einbringen',
      'Qualitätssicherung: Reviews, Tests, dokumentierte Übergaben',
    ],
    requirements: [
      'Mehrjährige Erfahrung in der Shopify-Entwicklung (Liquid, Theme-Architektur, APIs)',
      'Sicherer Umgang mit HTML, CSS und JavaScript (modernes JS)',
      'Erfahrung mit Git und teamweitem Branching / Reviews',
      'Sehr gute Deutschkenntnisse in Wort und Schrift',
    ],
    niceToHave: [
      'Shopify Plus, Hydrogen / Headless oder App-Entwicklung (Remix, Node)',
      'Erfahrung mit CI/CD, Theme-Kit/CLI, automatisierten Deployments',
      'Grundverständnis für Conversion, Performance und SEO im Shop-Kontext',
    ],
    weOffer: [
      'Spannende Projekte mit echten Shop-Betreibern — kein reines „White-Label-Band“',
      'Arbeit remote in Deutschland mit flexiblen Kernzeiten',
      'Kleines Team, kurze Wege, ehrliches Feedback',
      'Moderner Stack, regelmäßiger Austausch zu Shopify-Updates und Best Practices',
    ],
    leistungHref: '/leistungen/shopify-shop-erstellen',
    leistungLabel: 'Shopify Shop erstellen',
  },
];

/** Aktuell ausgeschriebene Stellen */
export const careerJobs = allCareerJobs.filter((j) => j.aktiv !== false);

export function getCareerBySlug(slug: string): CareerJob | undefined {
  return careerJobs.find((j) => j.slug === slug);
}

/** Labels für das Bewerbungsformular (value → Anzeige / E-Mail). */
export function getStelleLabel(slug: string): string {
  if (slug === 'initiativ') return 'Initiativbewerbung';
  return getCareerBySlug(slug)?.title ?? slug;
}

export const bewerbungStelleOptions: { value: string; label: string }[] = [
  ...careerJobs.map((j) => ({ value: j.slug, label: j.title })),
  { value: 'initiativ', label: 'Initiativbewerbung' },
];

/**
 * Tracking-Helfer für Google Tag Manager.
 *
 * Ein abgeschicktes Formular wird als dataLayer-Event `generate_lead` gemeldet.
 * GTM macht daraus das GA4-Event (und damit die Google-Ads-Conversion).
 * Ob tatsächlich etwas gemessen wird, entscheidet der Consent Mode.
 *
 * Name und E-Mail für die Danke-Seite (Cal.com-Vorbelegung) laufen über
 * sessionStorage statt über die URL, damit keine personenbezogenen Daten in
 * Analytics landen (Google verbietet PII in Seiten-URLs).
 */

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

const PREFILL_KEY = 'zula-prefill';

/** Meldet ein erfolgreich abgeschicktes Formular und leitet auf /danke weiter. */
export function leadSubmitted(formName: string, prefill: { name?: string; email?: string } = {}) {
  try {
    sessionStorage.setItem(PREFILL_KEY, JSON.stringify({ name: prefill.name ?? '', email: prefill.email ?? '' }));
  } catch { /* ignore */ }

  let done = false;
  const go = () => {
    if (done) return;
    done = true;
    window.location.href = '/danke';
  };

  const w = window as DataLayerWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({
    event: 'generate_lead',
    form_name: formName,
    eventCallback: go,
    eventTimeout: 1500,
  });
  // Fallback, falls GTM blockiert ist (Adblocker) und eventCallback nie kommt
  setTimeout(go, 1800);
}

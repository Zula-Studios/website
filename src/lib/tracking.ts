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
 *
 * Erweiterte Conversions: Nur wenn der Besucher im Cookie-Banner zugestimmt
 * hat, wird die E-Mail-Adresse normalisiert und im Browser per SHA-256
 * gehasht als `user_data.sha256_email_address` mitgegeben. Die Klartext-
 * Adresse verlässt den Browser dabei nicht.
 */

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

const PREFILL_KEY = 'zula-prefill';
const CONSENT_KEY = 'zula-consent';

function hasConsent(): boolean {
  try {
    return localStorage.getItem(CONSENT_KEY) === 'accepted';
  } catch {
    return false;
  }
}

/** SHA-256 (hex) der normalisierten E-Mail, oder null wenn nicht möglich. */
async function hashEmail(email?: string): Promise<string | null> {
  const normalized = (email ?? '').trim().toLowerCase();
  if (!normalized || !normalized.includes('@') || !window.crypto?.subtle) return null;
  try {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(normalized));
    return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
  } catch {
    return null;
  }
}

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

  const push = (emailHash: string | null) => {
    const w = window as DataLayerWindow;
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({
      event: 'generate_lead',
      form_name: formName,
      ...(emailHash ? { user_data: { sha256_email_address: emailHash } } : {}),
      eventCallback: go,
      eventTimeout: 1500,
    });
  };

  // Fallback, falls GTM blockiert ist (Adblocker) und eventCallback nie kommt
  setTimeout(go, 1800);

  if (hasConsent()) {
    hashEmail(prefill.email).then(push, () => push(null));
  } else {
    push(null);
  }
}

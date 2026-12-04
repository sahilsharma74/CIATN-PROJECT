export const CIATN_WHATSAPP_NUMBER = '918669836365';

/**
 * Build WhatsApp chat URL and open it in a new tab (falls back gracefully if blocked).
 */
export function openWhatsAppEnquiry(message) {
  const url = `https://wa.me/${CIATN_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  const newTab = window.open(url, '_blank', 'noopener,noreferrer');
  if (!newTab) {
    window.location.href = url;
  }
  return { url, opened: Boolean(newTab) };
}

/**
 * Best-effort background persistence to /api/enquiries (never blocks WhatsApp redirect).
 */
export function syncEnquiryInBackground(payload) {
  fetch('/api/enquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }).catch((err) => console.warn('[Enquiry API sync]:', err));
}

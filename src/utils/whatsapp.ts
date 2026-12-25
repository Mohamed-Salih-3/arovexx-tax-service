import { COMPANY_CONFIG } from '../data/companyConfig.ts';

export interface WhatsAppEnquiryData {
  name: string;
  phone: string;
  email?: string;
  businessName?: string;
  service?: string;
  message?: string;
}

/**
 * Builds the official WhatsApp direct URL with a cleanly formatted, URL-encoded enquiry message.
 */
export function buildWhatsAppEnquiryUrl(data: WhatsAppEnquiryData): string {
  const lines: string[] = [
    'New Enquiry — Arovexx Tax Service',
    '',
    `Name: ${data.name.trim()}`,
    `Mobile: ${data.phone.trim()}`,
  ];

  if (data.email && data.email.trim()) {
    lines.push(`Email: ${data.email.trim()}`);
  }

  if (data.businessName && data.businessName.trim()) {
    lines.push(`Business Name: ${data.businessName.trim()}`);
  }

  if (data.service && data.service.trim()) {
    lines.push(`Service Required: ${data.service.trim()}`);
  }

  if (data.message && data.message.trim()) {
    lines.push(`Message: ${data.message.trim()}`);
  }

  lines.push('');
  lines.push('Source: Arovexx Tax Service Website');

  const formattedMessage = lines.join('\n');
  return `https://wa.me/${COMPANY_CONFIG.whatsappClean}?text=${encodeURIComponent(formattedMessage)}`;
}

/**
 * Attempts to open WhatsApp in a new tab/window, returning the constructed URL for fallback usage.
 */
export function openWhatsAppEnquiry(data: WhatsAppEnquiryData): { url: string; opened: boolean } {
  const url = buildWhatsAppEnquiryUrl(data);
  let opened = false;
  try {
    const win = window.open(url, '_blank', 'noopener,noreferrer');
    if (win && !win.closed) {
      opened = true;
    }
  } catch {
    opened = false;
  }
  return { url, opened };
}

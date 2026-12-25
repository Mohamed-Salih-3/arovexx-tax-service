/**
 * Client Commitment & Service Standards Data for Arovexx Tax Service
 * Official service pillars and client guarantees.
 */

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  clientRole: string;
  initials: string;
  accent: 'blue' | 'purple' | 'teal';
  theme: {
    topBorder: string;
    cardBorder: string;
    cardHoverBorder: string;
    bgGradient: string;
    avatarBg: string;
    quoteIcon: string;
    accentBadge: string;
    categoryTag: string;
  };
}

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'commitment-precision',
    quote: 'Disciplined calendar tracking across GST, TDS, and Income Tax returns ensures zero-penalty filings, verified reconciliations, and complete statutory peace of mind.',
    clientName: 'S. Arul, MD',
    clientRole: 'Managing Director & Lead Advisor',
    initials: 'SA',
    accent: 'blue',
    theme: {
      topBorder: 'border-t-4 border-t-blue-600',
      cardBorder: 'border-slate-200/90',
      cardHoverBorder: 'hover:border-blue-300',
      bgGradient: 'bg-gradient-to-b from-blue-50/40 via-white to-white',
      avatarBg: 'bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-blue-500/20',
      quoteIcon: 'text-blue-500/40',
      accentBadge: 'bg-blue-50 text-blue-700 border-blue-200/80',
      categoryTag: 'Statutory Precision',
    },
  },
  {
    id: 'commitment-security',
    quote: 'Bank-grade confidentiality for financial ledgers, PAN records, and government portal credentials under strict non-disclosure safeguards and zero data sharing.',
    clientName: 'Compliance & Security Desk',
    clientRole: 'Enterprise Data Safeguard Protocol',
    initials: 'DS',
    accent: 'purple',
    theme: {
      topBorder: 'border-t-4 border-t-purple-600',
      cardBorder: 'border-slate-200/90',
      cardHoverBorder: 'hover:border-purple-300',
      bgGradient: 'bg-gradient-to-b from-purple-50/40 via-white to-white',
      avatarBg: 'bg-gradient-to-br from-purple-600 to-indigo-800 text-white shadow-purple-500/20',
      quoteIcon: 'text-purple-500/40',
      accentBadge: 'bg-purple-50 text-purple-700 border-purple-200/80',
      categoryTag: 'Data Confidentiality',
    },
  },
  {
    id: 'commitment-advisory',
    quote: 'Direct coordinator accountability with rapid WhatsApp responsiveness, milestone updates, and clear statutory guidance tailored to your enterprise.',
    clientName: 'Client Engagement Desk',
    clientRole: 'Dedicated Support • Chennai Office',
    initials: 'CE',
    accent: 'teal',
    theme: {
      topBorder: 'border-t-4 border-t-teal-600',
      cardBorder: 'border-slate-200/90',
      cardHoverBorder: 'hover:border-teal-300',
      bgGradient: 'bg-gradient-to-b from-teal-50/40 via-white to-white',
      avatarBg: 'bg-gradient-to-br from-teal-600 to-emerald-700 text-white shadow-teal-500/20',
      quoteIcon: 'text-teal-500/40',
      accentBadge: 'bg-teal-50 text-teal-700 border-teal-200/80',
      categoryTag: 'Dedicated Advisory',
    },
  },
];

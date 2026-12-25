import { Logo } from './Logo.tsx';
import { COMPANY_CONFIG } from '../data/companyConfig.ts';
import { SERVICES_DATA } from '../data/servicesData.ts';
import { Phone, Mail, MapPin, Clock, MessageSquare, ArrowUpRight } from 'lucide-react';
import { useInView } from '../hooks/useInView.ts';
import type { PageId } from './Header.tsx';

interface FooterProps {
  onNavigate: (page: PageId, targetServiceId?: string) => void;
  onOpenPrivacyPolicy: () => void;
  onOpenServiceDetail: (serviceId: string) => void;
}

export function Footer({ onNavigate, onOpenPrivacyPolicy, onOpenServiceDetail }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const [footerRef, footerInView] = useInView<HTMLElement>({ threshold: 0.08 });

  const handlePageClick = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer 
      ref={footerRef}
      className={`bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800 transition-opacity duration-700 ${
        footerInView ? 'anim-fade-in-up' : 'opacity-0'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Grid: 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand & Bio (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Logo isLight={true} />
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {COMPANY_CONFIG.tagline}
            </p>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              Professional accounting, tax filings, company registrations, licencing, and compliance assistance designed to keep businesses lawful and audit-ready.
            </p>
            
            {/* Quick Action Badges */}
            <div className="pt-2 flex flex-wrap gap-2">
              <a
                href={`https://wa.me/${COMPANY_CONFIG.whatsappClean}?text=${encodeURIComponent(
                  'New Enquiry — Arovexx Tax Service\n\nMessage: Hello, I have an enquiry regarding tax compliance and filings.\n\nSource: Arovexx Tax Service Website'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/60 text-emerald-400 border border-emerald-800/60 text-xs font-medium hover:bg-emerald-900/60 transition"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp: {COMPANY_CONFIG.phone}</span>
              </a>
              <a
                href={`tel:${COMPANY_CONFIG.phoneRaw}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-950/60 text-blue-300 border border-blue-800/60 text-xs font-medium hover:bg-blue-900/60 transition"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call: {COMPANY_CONFIG.phone}</span>
              </a>
              <a
                href={`tel:${COMPANY_CONFIG.secondaryPhoneRaw}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 text-xs font-medium hover:bg-slate-700 transition"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Alt: {COMPANY_CONFIG.secondaryPhone}</span>
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white font-heading">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <button
                  onClick={() => handlePageClick('home')}
                  className="hover:text-amber-400 transition cursor-pointer text-left"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handlePageClick('about')}
                  className="hover:text-amber-400 transition cursor-pointer text-left"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => handlePageClick('services')}
                  className="hover:text-amber-400 transition cursor-pointer text-left"
                >
                  All Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => handlePageClick('resources')}
                  className="hover:text-amber-400 transition cursor-pointer text-left"
                >
                  Resources &amp; FAQs
                </button>
              </li>
              <li>
                <button
                  onClick={() => handlePageClick('contact')}
                  className="hover:text-amber-400 transition cursor-pointer text-left"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenPrivacyPolicy}
                  className="hover:text-amber-400 transition cursor-pointer text-left"
                >
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Services (10 Services in 2 columns inside 3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white font-heading">
              Our Services
            </h4>
            <ul className="space-y-2 text-xs">
              {SERVICES_DATA.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <button
                    onClick={() => onOpenServiceDetail(service.id)}
                    className="hover:text-blue-400 transition text-left cursor-pointer flex items-center justify-between group w-full"
                  >
                    <span className="truncate">{service.title}</span>
                    <ArrowUpRight className="w-3 h-3 text-slate-500 group-hover:text-blue-400 shrink-0 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                </li>
              ))}
              {SERVICES_DATA.slice(5, 10).map((service) => (
                <li key={service.id}>
                  <button
                    onClick={() => onOpenServiceDetail(service.id)}
                    className="hover:text-blue-400 transition text-left cursor-pointer flex items-center justify-between group w-full"
                  >
                    <span className="truncate">{service.title}</span>
                    <ArrowUpRight className="w-3 h-3 text-slate-500 group-hover:text-blue-400 shrink-0 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Working Hours (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white font-heading">
              Reach Our Office
            </h4>
            <div className="space-y-3 text-xs text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-slate-300">{COMPANY_CONFIG.address.full}</p>
                  <a
                    href={COMPANY_CONFIG.address.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] text-amber-400 hover:text-amber-300 mt-1 font-medium"
                  >
                    <span>View on Google Maps</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div className="flex flex-col gap-0.5">
                  <a href={`tel:${COMPANY_CONFIG.phoneRaw}`} className="hover:text-white transition">
                    Primary: {COMPANY_CONFIG.phone}
                  </a>
                  <a href={`tel:${COMPANY_CONFIG.secondaryPhoneRaw}`} className="hover:text-white transition text-slate-400">
                    Alt: {COMPANY_CONFIG.secondaryPhone}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <a href={`mailto:${COMPANY_CONFIG.email}`} className="hover:text-white transition">
                  {COMPANY_CONFIG.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{COMPANY_CONFIG.businessHours.weekdays}</span>
              </div>
            </div>

            <div className="pt-2 text-[11px] border-t border-slate-800">
              <p className="font-semibold text-slate-300">Management &amp; Leadership:</p>
              <p className="text-slate-400">{COMPANY_CONFIG.contactPerson} &middot; Chennai, Tamil Nadu</p>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Legal Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {currentYear} {COMPANY_CONFIG.name}. All rights reserved.
          </p>

          <p className="text-center md:text-right max-w-xl text-[11px] text-slate-500 leading-relaxed">
            <strong className="font-semibold text-slate-400">Regulatory Disclaimer:</strong> The information provided on this website is for general educational and informational purposes only. It does not constitute formal legal or certified accounting counsel. Actual eligibility, filing requirements, statutory fees, and government timelines are governed by respective authorities.
          </p>
        </div>
      </div>
    </footer>
  );
}

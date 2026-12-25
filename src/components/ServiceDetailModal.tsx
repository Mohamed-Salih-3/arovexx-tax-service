import { useEffect } from 'react';
import type { ServiceItem } from '../data/servicesData.ts';
import { COMPANY_CONFIG } from '../data/companyConfig.ts';
import { 
  X, 
  CheckCircle, 
  FileText, 
  Clock, 
  UserCheck, 
  AlertCircle, 
  MessageSquare, 
  ArrowRight 
} from 'lucide-react';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onEnquire: (serviceId: string) => void;
}

export function ServiceDetailModal({ service, onClose, onEnquire }: ServiceDetailModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (service) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  const whatsappUrl = `https://wa.me/${COMPANY_CONFIG.whatsappClean}?text=${encodeURIComponent(
    `New Enquiry — Arovexx Tax Service\n\nService Required: ${service.title}\nMessage: Hello, I would like to consult with your team regarding ${service.title}.\n\nSource: Arovexx Tax Service Website`
  )}`;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-service-title"
    >
      {/* Click outside backdrop */}
      <div 
        className="fixed inset-0" 
        onClick={onClose} 
        aria-hidden="true" 
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden z-10 max-h-[90vh] flex flex-col">
        
        {/* Top Header Banner */}
        <div className="p-6 sm:p-8 bg-slate-900 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition cursor-pointer"
            aria-label="Close service details"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
            <span>{service.categoryLabel}</span>
            <span>·</span>
            <span>Ref #{service.number}</span>
          </div>

          <h2 id="modal-service-title" className="text-xl sm:text-2xl font-bold font-heading text-white pr-8">
            {service.title}
          </h2>
          
          <div className="flex items-center gap-2 mt-3 text-xs text-slate-300">
            <Clock className="w-4 h-4 text-blue-400 shrink-0" />
            <span>Timeline: {service.processTimeline}</span>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 sm:p-8 space-y-6 overflow-y-auto text-slate-700 text-sm">
          
          {/* Detailed Overview */}
          <div>
            <h4 className="text-xs uppercase font-semibold text-slate-500 tracking-wider mb-2 font-heading">
              Service Overview
            </h4>
            <p className="text-slate-600 leading-relaxed">
              {service.fullDescription}
            </p>
          </div>

          {/* Who Needs It */}
          <div>
            <h4 className="text-xs uppercase font-semibold text-slate-500 tracking-wider mb-3 font-heading flex items-center gap-1.5">
              <UserCheck className="w-4 h-4 text-blue-600" />
              <span>Who Is This Service For?</span>
            </h4>
            <ul className="space-y-2">
              {service.whoNeedsIt.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-slate-600 text-xs sm:text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Deliverables */}
          <div>
            <h4 className="text-xs uppercase font-semibold text-slate-500 tracking-wider mb-3 font-heading flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>Key Deliverables &amp; Filings</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {service.keyDeliverables.map((deliv, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-700 flex items-start gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{deliv}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Required Documents Checklist */}
          <div>
            <h4 className="text-xs uppercase font-semibold text-slate-500 tracking-wider mb-3 font-heading flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-amber-600" />
              <span>Required Documents Checklist</span>
            </h4>
            <ul className="space-y-2 bg-amber-50/50 p-4 rounded-xl border border-amber-200/60">
              {service.documentsRequired.map((doc, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Regulatory Note / Disclaimer */}
          <div className="p-3.5 rounded-xl bg-slate-100 border border-slate-200/80 text-xs text-slate-600 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
            <p>
              <strong>Statutory Note:</strong> Actual eligibility, required documents, government filing fees, and processing turnaround depend on your business legal entity and the prevailing circulars from relevant tax authorities (ITD, GSTN, MCA, or municipal bodies).
            </p>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold transition shadow-sm"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Enquire on WhatsApp</span>
          </a>

          <div className="w-full sm:w-auto flex items-center gap-2">
            <button
              onClick={onClose}
              className="w-1/2 sm:w-auto px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs sm:text-sm font-medium transition cursor-pointer"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onEnquire(service.id);
              }}
              className="w-1/2 sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold transition shadow-sm cursor-pointer"
            >
              <span>Enquire Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

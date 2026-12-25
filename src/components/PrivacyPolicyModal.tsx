import { useEffect } from 'react';
import { X, ShieldCheck, Lock, EyeOff, FileText } from 'lucide-react';
import { COMPANY_CONFIG } from '../data/companyConfig.ts';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyPolicyModal({ isOpen, onClose }: PrivacyPolicyModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden z-10 max-h-[88vh] flex flex-col">
        
        {/* Header */}
        <div className="p-6 bg-slate-900 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition cursor-pointer"
            aria-label="Close privacy policy"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="text-xs uppercase font-semibold text-emerald-400 tracking-wider mb-1 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" />
            <span>Data Protection &amp; Confidentiality Notice</span>
          </div>
          <h2 id="privacy-modal-title" className="text-xl font-bold font-heading text-white">
            Privacy Policy &amp; Information Handling
          </h2>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 sm:p-8 space-y-5 overflow-y-auto text-xs sm:text-sm text-slate-600 leading-relaxed">
          <p>
            At <strong>{COMPANY_CONFIG.name}</strong>, we recognize the sensitive nature of financial statements, taxpayer identification credentials, and corporate statutory records. This policy describes how we collect, store, and utilize information submitted across our consultation channels.
          </p>

          <div className="space-y-4 pt-2">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-3">
              <Lock className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">1. Purpose of Data Collection</h4>
                <p>
                  Any personal or business details submitted via our contact or consultation forms (such as name, phone number, email, and turnover) are used solely to assess your compliance obligations, respond to your service enquiry, and formulate regulatory roadmaps.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-3">
              <EyeOff className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">2. Zero Third-Party Monetization</h4>
                <p>
                  We never sell, rent, or lease your taxpayer details, contact information, or business documents to third-party telemarketers or advertisers under any circumstances.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-3">
              <FileText className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">3. Document Retention &amp; Security</h4>
                <p>
                  When physical or electronic financial documents (PAN copies, bank statements, sales ledgers) are provided for tax filing or audit preparation, they are held in restricted directories accessible only by authorized compliance coordinators handling your case.
                </p>
              </div>
            </div>
          </div>

          <p className="pt-2 text-slate-500 text-xs">
            For questions regarding our privacy protocol or to request deletion of your enquiry records, contact our privacy desk at{' '}
            <a href={`mailto:${COMPANY_CONFIG.supportEmail}`} className="text-blue-600 underline">
              {COMPANY_CONFIG.supportEmail}
            </a>.
          </p>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition cursor-pointer"
          >
            I Understand
          </button>
        </div>

      </div>
    </div>
  );
}

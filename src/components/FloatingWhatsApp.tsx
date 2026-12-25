import { useState } from 'react';
import { MessageSquare, X } from 'lucide-react';
import { COMPANY_CONFIG } from '../data/companyConfig.ts';

export function FloatingWhatsApp() {
  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed) return null;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
      {/* Tooltip badge */}
      <div className="hidden sm:flex items-center gap-2 bg-white px-3 py-1.5 rounded-full shadow-md border border-slate-200 text-xs text-slate-700 animate-in fade-in slide-in-from-right-4 duration-300">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="font-medium">Need quick advice? Chat on WhatsApp</span>
        <button
          onClick={() => setIsDismissed(true)}
          className="text-slate-400 hover:text-slate-600 ml-1 p-0.5 rounded-full hover:bg-slate-100 transition cursor-pointer"
          title="Dismiss notification"
          aria-label="Dismiss WhatsApp quick chat prompt"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Floating Action Button */}
      <a
        href={`https://wa.me/${COMPANY_CONFIG.whatsappClean}?text=${encodeURIComponent(
          'New Enquiry — Arovexx Tax Service\n\nMessage: Hello, I would like to enquire about your tax and compliance services.\n\nSource: Arovexx Tax Service Website'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 focus:ring-emerald-300 cursor-pointer"
        aria-label="Open WhatsApp chat with Arovexx Tax Service"
        title="Chat with us on WhatsApp"
      >
        <MessageSquare className="w-6 h-6" />
      </a>
    </div>
  );
}

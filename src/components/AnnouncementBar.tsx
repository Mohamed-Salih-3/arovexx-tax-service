import { 
  Sparkles, 
  FileText, 
  Calculator, 
  Building2, 
  Award, 
  Scale, 
  HelpCircle,
  ArrowRight
} from 'lucide-react';

interface AnnouncementBarProps {
  onOpenConsultation?: (serviceId?: string) => void;
}

export function AnnouncementBar({ onOpenConsultation }: AnnouncementBarProps) {
  const announcements = [
    {
      id: 'brand',
      icon: Sparkles,
      content: (
        <span>
          <strong className="font-bold text-white tracking-wide">Arovexx Tax Service</strong>
          <span className="text-[#F4B942] mx-1.5 font-semibold">—</span>
          <span className="text-white/95">Your Partner in Taxation and Business Compliance</span>
        </span>
      ),
      clickable: false,
    },
    {
      id: 'gst',
      icon: FileText,
      content: (
        <span>
          <span className="text-white/95">Need help with GST Registration or GST Return Filing?</span>{' '}
          <span className="text-[#F4B942] font-semibold underline underline-offset-2 decoration-[#F4B942]/60 hover:text-amber-300">
            Contact Our Team
          </span>
        </span>
      ),
      clickable: true,
      serviceId: 'gst-firm-registrations',
    },
    {
      id: 'itr',
      icon: Calculator,
      content: (
        <span className="text-white/95">
          Income Tax Return, TDS Return and Tax Compliance Assistance.
        </span>
      ),
      clickable: false,
    },
    {
      id: 'incorporation',
      icon: Building2,
      content: (
        <span className="text-white/95">
          Company Incorporation, ROC Filing and Business Registration Support.
        </span>
      ),
      clickable: false,
    },
    {
      id: 'licences',
      icon: Award,
      content: (
        <span>
          <span className="text-white/95">Need FSSAI, Labour or Trade Licence Assistance?</span>{' '}
          <span className="text-[#F4B942] font-semibold underline underline-offset-2 decoration-[#F4B942]/60 hover:text-amber-300">
            Get in Touch
          </span>
        </span>
      ),
      clickable: true,
      serviceId: 'licences-fssai-labour-trade',
    },
    {
      id: 'audit',
      icon: Scale,
      content: (
        <span className="text-white/95">
          Tax Audit and Statutory Audit Support for Your Business.
        </span>
      ),
      clickable: false,
    },
    {
      id: 'consult',
      icon: HelpCircle,
      content: (
        <span className="inline-flex items-center gap-1">
          <span className="text-white/95">Have Questions?</span>{' '}
          <span className="text-[#F4B942] font-semibold underline underline-offset-2 decoration-[#F4B942]/60 hover:text-amber-300 inline-flex items-center gap-1">
            Contact Us Today for a Consultation <ArrowRight className="w-3 h-3 text-[#F4B942]" />
          </span>
        </span>
      ),
      clickable: true,
    },
  ];

  const renderAnnouncementSet = (keyPrefix: string) => (
    <div key={keyPrefix} className="flex items-center shrink-0">
      {announcements.map((item, idx) => {
        const Icon = item.icon;
        return (
          <div key={`${keyPrefix}-${idx}`} className="flex items-center shrink-0">
            <div
              onClick={() => {
                if (item.clickable && onOpenConsultation) {
                  onOpenConsultation(item.serviceId);
                }
              }}
              className={`inline-flex items-center gap-2 whitespace-nowrap text-xs sm:text-[13px] text-white py-1 transition-colors ${
                item.clickable ? 'cursor-pointer hover:opacity-90' : 'cursor-default'
              }`}
            >
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-white/10 text-[#F4B942] shrink-0 border border-white/15">
                <Icon className="w-3 h-3" />
              </span>
              <span>{item.content}</span>
            </div>

            {/* Subtle Golden Separator */}
            <span 
              aria-hidden="true" 
              className="mx-5 sm:mx-7 inline-flex items-center text-[#F4B942] opacity-75 text-xs select-none"
            >
              ✦
            </span>
          </div>
        );
      })}
    </div>
  );

  return (
    <div 
      className="relative z-30 w-full overflow-hidden border-b border-blue-400/20 shadow-xs"
      style={{

        background: 'linear-gradient(90deg, #142B52 0%, #1e40af 50%, #2563EB 100%)',
      }}
      role="region"
      aria-label="Service Announcements"
    >
      {/* Container: 36–42px on desktop and 38–46px on mobile */}
      <div className="flex items-center h-9 sm:h-10 overflow-hidden relative">
        {/* Subtle decorative glow accents on ends for edge fade */}
        <div 
          aria-hidden="true" 
          className="absolute left-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-r from-[#142B52] to-transparent z-10 pointer-events-none" 
        />
        <div 
          aria-hidden="true" 
          className="absolute right-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-l from-[#2563EB] to-transparent z-10 pointer-events-none" 
        />

        {/* Marquee Track: Duplicated twice for continuous seamless loop */}
        <div className="animate-marquee-scroll flex items-center select-none">
          {renderAnnouncementSet('set1')}
          {renderAnnouncementSet('set2')}
        </div>
      </div>
    </div>
  );
}

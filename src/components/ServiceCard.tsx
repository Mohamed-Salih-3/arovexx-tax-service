import type { ServiceItem } from '../data/servicesData.ts';
import { COMPANY_CONFIG } from '../data/companyConfig.ts';
import { 
  Building2, 
  FileText, 
  Calculator, 
  Receipt, 
  KeyRound, 
  FileCheck2, 
  ShieldAlert, 
  Award, 
  ClipboardList, 
  Scale,
  ArrowRight,
  MessageSquare
} from 'lucide-react';

interface ServiceCardProps {
  service: ServiceItem;
  onOpenDetail: (serviceId: string) => void;
  onEnquire: (serviceId: string) => void;
  isVisible?: boolean;
  staggerIndex?: number;
}

// 10 Distinct full-card gradient configurations
// Using smooth diagonal gradients from darker tone (top-left) to lighter tone (bottom-right)
const SERVICE_GRADIENTS: Record<string, { from: string; to: string; shadow: string }> = {
  'company-incorporations': {
    from: '#1D4ED8', // Deep Blue
    to: '#60A5FA',   // Royal Blue
    shadow: 'rgba(29, 78, 216, 0.25)',
  },
  'gst-firm-registrations': {
    from: '#EA580C', // Orange
    to: '#FBBF24',   // Golden Yellow
    shadow: 'rgba(234, 88, 12, 0.25)',
  },
  'income-tax-return-filings': {
    from: '#047857', // Emerald Green
    to: '#2DD4BF',   // Teal
    shadow: 'rgba(4, 120, 87, 0.25)',
  },
  'tds-return-filings': {
    from: '#0F766E', // Deep Teal
    to: '#5EEAD4',   // Aqua
    shadow: 'rgba(15, 118, 110, 0.25)',
  },
  'digital-signature-certificates': {
    from: '#6D28D9', // Purple
    to: '#C084FC',   // Violet
    shadow: 'rgba(109, 40, 217, 0.25)',
  },
  'tax-audits': {
    from: '#0369A1', // Deep Cyan
    to: '#38BDF8',   // Sky Blue
    shadow: 'rgba(3, 105, 161, 0.25)',
  },
  'company-roc-filings': {
    from: '#9F1239', // Burgundy
    to: '#FB7185',   // Rose
    shadow: 'rgba(159, 18, 57, 0.25)',
  },
  'licences-fssai-labour-trade': {
    from: '#4338CA', // Indigo
    to: '#A5B4FC',   // Lavender
    shadow: 'rgba(67, 56, 202, 0.25)',
  },
  'gst-return-filings': {
    from: '#BE185D', // Pink
    to: '#F472B6',   // Magenta
    shadow: 'rgba(190, 24, 93, 0.25)',
  },
  'statutory-audits': {
    from: '#334155', // Charcoal
    to: '#94A3B8',   // Slate
    shadow: 'rgba(51, 65, 85, 0.25)',
  },
};

export function ServiceCard({ 
  service, 
  onOpenDetail, 
  onEnquire, 
  isVisible = true, 
  staggerIndex = 0 
}: ServiceCardProps) {
  // Map icon name to Lucide component
  const renderIcon = () => {
    const iconProps = { className: "w-5 h-5 text-white transition-transform duration-300 ease-out" };
    switch (service.iconName) {
      case 'Building2': return <Building2 {...iconProps} />;
      case 'FileText': return <FileText {...iconProps} />;
      case 'Calculator': return <Calculator {...iconProps} />;
      case 'Receipt': return <Receipt {...iconProps} />;
      case 'KeyRound': return <KeyRound {...iconProps} />;
      case 'FileCheck2': return <FileCheck2 {...iconProps} />;
      case 'ShieldAlert': return <ShieldAlert {...iconProps} />;
      case 'Award': return <Award {...iconProps} />;
      case 'ClipboardList': return <ClipboardList {...iconProps} />;
      case 'Scale': return <Scale {...iconProps} />;
      default: return <FileText {...iconProps} />;
    }
  };

  const whatsappUrl = `https://wa.me/${COMPANY_CONFIG.whatsappClean}?text=${encodeURIComponent(
    `New Enquiry — Arovexx Tax Service\n\nService Required: ${service.title}\nMessage: Hello, I would like to enquire about ${service.title}.\n\nSource: Arovexx Tax Service Website`
  )}`;

  // Retrieve individual gradient configuration
  const gradient = SERVICE_GRADIENTS[service.id] || {
    from: '#1D4ED8',
    to: '#60A5FA',
    shadow: 'rgba(29, 78, 216, 0.25)',
  };

  // Stagger delay calculation (120ms stagger between sequential cards)
  const animStyle: React.CSSProperties = {
    background: `linear-gradient(135deg, ${gradient.from} 0%, ${gradient.to} 100%)`,
    ...(isVisible ? {
      animationDelay: `${staggerIndex * 120}ms`,
    } : {
      opacity: 0,
      visibility: 'hidden',
    }),
  };

  return (
    <div 
      style={animStyle}
      className={`group relative rounded-[20px] border border-white/20 shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 ease-out flex flex-col justify-between p-6 sm:p-7 overflow-hidden text-white select-none ${
        isVisible ? 'anim-card-entrance' : ''
      }`}
    >
      {/* Subtle diagonal glossy sheen overlay on hover */}
      <div 
        className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        aria-hidden="true" 
      />

      {/* Top Section */}
      <div className="relative z-10">
        
        {/* Header row: Translucent Icon Container & Numbering */}
        <div className="flex items-center justify-between mb-4">
          <div className="w-11 h-11 rounded-xl bg-white/20 backdrop-blur-xs border border-white/25 flex items-center justify-center shadow-xs group-hover:scale-105 group-hover:bg-white/25 transition-all duration-300 ease-out">
            {renderIcon()}
          </div>
          <span className="text-xs font-mono font-semibold text-white/70 group-hover:text-white transition-colors">
            {service.number}
          </span>
        </div>

        {/* Category quiet metadata */}
        <div className="text-[11px] font-semibold text-white/75 uppercase tracking-wider mb-2">
          {service.categoryLabel.split(' ')[0]} Compliance
        </div>

        {/* Service Title */}
        <h3 className="text-lg sm:text-xl font-bold text-white font-heading mb-2.5 leading-snug tracking-tight">
          {service.title}
        </h3>

        {/* Short Description with 90% opacity white text */}
        <p className="text-xs sm:text-sm text-white/90 leading-relaxed mb-6 font-normal">
          {service.shortDescription}
        </p>
      </div>

      {/* Action Buttons: Learn More & Direct Contact */}
      <div className="relative z-10 pt-4 border-t border-white/20 flex items-center justify-between gap-2">
        <button
          onClick={() => onOpenDetail(service.id)}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white hover:text-white/80 transition-all cursor-pointer group-hover:translate-x-0.5 duration-200"
          aria-label={`Learn more about ${service.title}`}
        >
          <span>Learn More</span>
          <ArrowRight className="w-4 h-4 text-white transition-transform duration-200 group-hover:translate-x-1" />
        </button>

        <div className="flex items-center gap-2">
          {/* WhatsApp icon button: Translucent white with white icon */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Direct WhatsApp Enquiry"
            className="p-2 rounded-xl text-white bg-white/20 hover:bg-white/30 border border-white/25 hover:scale-105 active:scale-95 transition-all duration-200 shadow-xs"
            aria-label={`Enquire via WhatsApp for ${service.title}`}
          >
            <MessageSquare className="w-4 h-4 text-white" />
          </a>
          
          {/* Enquire button: White background with dark blue text */}
          <button
            onClick={() => onEnquire(service.id)}
            className="px-3.5 py-1.5 text-xs font-bold text-[#0f2744] bg-white hover:bg-white/95 active:scale-95 rounded-xl shadow-xs transition-all duration-200 cursor-pointer"
          >
            Enquire
          </button>

        </div>
      </div>
    </div>
  );
}

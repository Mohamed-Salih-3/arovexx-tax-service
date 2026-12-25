import { useInView } from '../hooks/useInView.ts';
import { TESTIMONIALS_DATA } from '../data/testimonialsData.ts';
import { Quote, ShieldCheck, CheckCircle2 } from 'lucide-react';

export function TestimonialsSection() {
  const [sectionRef, inView] = useInView<HTMLElement>({ threshold: 0.12 });

  return (
    <section 
      ref={sectionRef}
      aria-labelledby="commitments-heading"
      className="py-14 sm:py-18 bg-gradient-to-b from-white via-slate-50/50 to-white border-b border-slate-200/70 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className={`max-w-3xl mx-auto text-center mb-10 sm:mb-12 space-y-3 ${inView ? 'anim-fade-in-up' : 'opacity-0'}`}>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-600 bg-blue-50/80 px-3 py-1 rounded-full border border-blue-200/60">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            <span>Trust &amp; Service Standards</span>
          </div>

          <h2 
            id="commitments-heading"
            className="text-2xl sm:text-4xl font-extrabold text-[#142B52] font-heading tracking-tight"
          >
            Our Commitment to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
              Clients
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Building confidence through dependable tax, accounting, and business compliance support.
          </p>
        </div>

        {/* 3 Compact Cards in 1 Row on Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS_DATA.map((item, idx) => (
            <div
              key={item.id}
              style={inView ? { animationDelay: `${idx * 140}ms` } : { opacity: 0 }}
              className={`relative flex flex-col justify-between p-6 sm:p-7 rounded-2xl border ${item.theme.topBorder} ${item.theme.cardBorder} ${item.theme.bgGradient} ${item.theme.cardHoverBorder} shadow-sm hover:shadow-lg hover:-translate-y-1.5 motion-reduce:transform-none motion-reduce:transition-none transition-all duration-300 ease-out group ${
                inView ? 'anim-card-entrance' : 'opacity-0'
              }`}
            >
              {/* Top Row: Category tag and subtle quote/pillar icon */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className={`inline-flex items-center text-[11px] font-semibold px-2.5 py-0.5 rounded-md border ${item.theme.accentBadge}`}>
                  {item.theme.categoryTag}
                </span>
                <Quote 
                  className={`w-7 h-7 ${item.theme.quoteIcon} shrink-0 transition-transform duration-300 group-hover:scale-110`} 
                  aria-hidden="true" 
                />
              </div>

              {/* Commitment Statement */}
              <div className="flex-1 mb-6">
                <blockquote className="text-sm sm:text-[15px] font-medium text-slate-700 leading-relaxed italic">
                  "{item.quote}"
                </blockquote>
              </div>

              {/* Executive / Department Authority Info with Initials Avatar */}
              <div className="pt-4 border-t border-slate-100 flex items-center gap-3.5">
                <div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs tracking-wider shrink-0 shadow-sm ${item.theme.avatarBg}`}
                  aria-hidden="true"
                >
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[#142B52] font-heading truncate">
                    {item.clientName}
                  </div>
                  <div className="text-xs text-slate-500 truncate">
                    {item.clientRole}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicators Strip */}
        <div 
          style={inView ? { animationDelay: '420ms' } : {}}
          className={`mt-10 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-slate-600 ${
            inView ? 'anim-fade-in-up' : 'opacity-0'
          }`}
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span className="font-semibold text-slate-700">100% Statutory Compliance Focus</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-blue-600" />
            <span className="font-semibold text-slate-700">Bank-Grade Data Confidentiality</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-purple-600" />
            <span className="font-semibold text-slate-700">Dedicated WhatsApp Escalation</span>
          </div>
        </div>

      </div>
    </section>
  );
}

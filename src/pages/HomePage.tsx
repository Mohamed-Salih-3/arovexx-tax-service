import { useEffect, useRef } from 'react';
import { FinancialHeroIllustration } from '../components/FinancialHeroIllustration.tsx';
import { TestimonialsSection } from '../components/TestimonialsSection.tsx';

import { ServiceCard } from '../components/ServiceCard.tsx';
import { SERVICES_DATA } from '../data/servicesData.ts';
import { COMPANY_CONFIG } from '../data/companyConfig.ts';
import { useInView } from '../hooks/useInView.ts';
import type { PageId } from '../components/Header.tsx';
import { 
  ShieldCheck, 
  Building, 
  FileSpreadsheet, 
  Scale, 
  ArrowRight, 
  CheckCircle2, 
  PhoneCall, 
  MessageSquare,
  Sparkles
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageId, targetServiceId?: string) => void;
  onOpenConsultation: (preselectedServiceId?: string) => void;
  onOpenServiceDetail: (serviceId: string) => void;
}

export function HomePage({ onNavigate, onOpenConsultation, onOpenServiceDetail }: HomePageProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Ensure reliable autoplay across all browsers
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.defaultMuted = true;
      video.muted = true;
      video.play().catch(() => {
        // Autoplay handled by browser
      });
    }
  }, []);

  // Scroll-triggered section observers
  const [servicesRef, servicesInView] = useInView<HTMLElement>({ threshold: 0.1 });
  const [whyChooseRef, whyChooseInView] = useInView<HTMLElement>({ threshold: 0.12 });
  const [howWeWorkRef, howWeWorkInView] = useInView<HTMLElement>({ threshold: 0.12 });
  const [ctaRef, ctaInView] = useInView<HTMLElement>({ threshold: 0.15 });

  // 4 Trust Highlights
  const trustHighlights = [
    {
      title: 'Tax & Compliance Support',
      desc: 'Accurate e-filing and proactive deduction alignment.',
      icon: ShieldCheck,
      color: 'bg-blue-50 text-blue-700 border-blue-200',
      iconBg: 'bg-blue-600',
    },
    {
      title: 'Business Registration Assistance',
      desc: 'Seamless entity incorporation, GSTIN & MSME approvals.',
      icon: Building,
      color: 'bg-amber-50 text-amber-800 border-amber-200',
      iconBg: 'bg-amber-500',
    },
    {
      title: 'Accounting & Filing Services',
      desc: 'Organized ledgers, purchase reconciliation & TDS statements.',
      icon: FileSpreadsheet,
      color: 'bg-teal-50 text-teal-800 border-teal-200',
      iconBg: 'bg-teal-600',
    },
    {
      title: 'Audit & Regulatory Support',
      desc: 'Independent reviews adhering to statutory MCA & IT statutes.',
      icon: Scale,
      color: 'bg-purple-50 text-purple-800 border-purple-200',
      iconBg: 'bg-purple-600',
    },
  ];

  return (
    <div className="space-y-16 sm:space-y-24">
      
      {/* 1. HERO SECTION (Initial Loading Staggered Animations & Video Background) */}
      <section className="relative pt-6 sm:pt-12 pb-12 sm:pb-20 overflow-hidden bg-slate-900/10">
        
        {/* Layer 1: Background Video (z-index: 0) */}
        <video
          ref={videoRef}
          className="hero-background-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source 
            src="https://res.cloudinary.com/ddeivqykl/video/upload/v1792748732/Tax_Video_lbvxd6.mp4" 
            type="video/mp4" 
          />
        </video>

        {/* Layer 2: Translucent Readability Overlay (z-index: 1) */}
        <div 
          aria-hidden="true" 
          className="absolute inset-0 z-[1] bg-gradient-to-r from-white/80 via-white/55 to-white/30 pointer-events-none" 
        />

        {/* Subtle decorative gold ambient glow at corner */}
        <div 
          aria-hidden="true" 
          className="absolute top-1/2 -right-12 w-72 h-72 rounded-full bg-amber-100/25 blur-3xl z-[1] pointer-events-none" 
        />

        {/* Layer 3: Hero Content, Illustration & CTAs (z-index: 2) */}
        <div className="relative z-[2] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">


            
            {/* Left Column: Headline & Value Proposition (Staggered upward fade-ins) */}
            <div className="lg:col-span-7 space-y-6 text-left">
              
              {/* Badge: animates first */}
              <div 
                style={{ animationDelay: '100ms' }}
                className="anim-fade-in-up inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold tracking-wide"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Professional Corporate Tax &amp; Advisory</span>
              </div>

              {/* Heading: animates with slight upward movement */}
              <h1 
                style={{ animationDelay: '200ms' }}
                className="anim-fade-in-up text-3xl sm:text-5xl lg:text-5xl font-extrabold text-slate-900 font-heading tracking-tight leading-[1.15] text-balance"
              >
                Simplifying Tax.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-600 to-teal-600">
                  Strengthening Your Business.
                </span>
              </h1>

              {/* Description: appears shortly after the heading */}
              <p 
                style={{ animationDelay: '350ms' }}
                className="anim-fade-in-up text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl"
              >
                Reliable accounting, tax compliance, business registration, and audit services to help your business stay compliant and grow with confidence.
              </p>

              {/* CTA Action Buttons: fade in with gentle upward motion */}
              <div 
                style={{ animationDelay: '480ms' }}
                className="anim-fade-in-up pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
              >
                <button
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onOpenConsultation()}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-slate-300 hover:border-slate-400 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4 text-blue-600" />
                  <span>Contact Our Experts</span>
                </button>
              </div>

              {/* Quick WhatsApp reassurance link */}
              <div 
                style={{ animationDelay: '600ms' }}
                className="anim-fade-in-up pt-1 flex items-center gap-2 text-xs text-slate-500"
              >
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-500" />
                <span>Have an immediate question?</span>
                <a
                  href={`https://wa.me/${COMPANY_CONFIG.whatsappClean}?text=${encodeURIComponent(
                    'New Enquiry — Arovexx Tax Service\n\nMessage: Hello, I have an enquiry regarding tax compliance and filings.\n\nSource: Arovexx Tax Service Website'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-emerald-600 hover:text-emerald-700 underline inline-flex items-center gap-1 transition-colors"
                >
                  Chat with us on WhatsApp <ArrowRight className="w-3 h-3" />
                </a>
              </div>

            </div>

            {/* Right Column: Financial Illustration (Slides in smoothly from right) */}
            <div 
              style={{ animationDelay: '250ms' }}
              className="anim-slide-in-right lg:col-span-5 flex justify-center"
            >
              <FinancialHeroIllustration />
            </div>

          </div>
        </div>
      </section>

      {/* 2. TRUST HIGHLIGHTS STRIP (Sequential scale and fade effect) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {trustHighlights.map((hl, idx) => {
            const Icon = hl.icon;
            return (
              <div
                key={idx}
                style={{ animationDelay: `${450 + idx * 120}ms` }}
                className="anim-scale-fade-in p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md hover:-translate-y-1 hover:border-blue-200 transition-all duration-250 ease-out flex items-start gap-3.5"
              >
                <div className={`w-10 h-10 rounded-xl ${hl.iconBg} text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5 transition-transform duration-250 group-hover:scale-105`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 font-heading">
                    {hl.title}
                  </h4>
                  <p className="text-xs text-slate-600 mt-1 leading-snug">
                    {hl.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. OUR SERVICES SECTION (Sequential Left-to-Right Animated Cards Grid) */}
      <section 
        ref={servicesRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className={`text-center max-w-3xl mx-auto mb-12 space-y-3 ${servicesInView ? 'anim-fade-in-up' : 'opacity-0'}`}>
          <div className="text-xs uppercase font-semibold text-blue-600 tracking-wider">
            Tailored Statutory Solutions
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-heading">
            Comprehensive Tax &amp; Compliance Services
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            From seamless incorporations and licensing to ongoing monthly return filings and statutory audits, we provide disciplined support at every phase of your enterprise.
          </p>
        </div>

        {/* 10 Service Cards Grid: Left-to-Right Row-by-Row Staggered Animation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service, idx) => (
            <ServiceCard
              key={service.id}
              service={service}
              onOpenDetail={onOpenServiceDetail}
              onEnquire={onOpenConsultation}
              isVisible={servicesInView}
              staggerIndex={idx}
            />
          ))}
        </div>

        {/* CTA to Services Page */}
        <div 
          style={servicesInView ? { animationDelay: '1200ms' } : {}}
          className={`mt-10 text-center ${servicesInView ? 'anim-fade-in-up' : 'opacity-0'}`}
        >
          <button
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer shadow-sm"
          >
            <span>View Full Service Matrix &amp; Documentation Guides</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 4. WHY CHOOSE AROVEXX? (Scroll-Triggered Staggered Commitments) */}
      <section 
        ref={whyChooseRef}
        className="relative overflow-hidden py-16 sm:py-20 border-y border-slate-200/80 bg-slate-50"
        style={{
          backgroundImage: `url('https://res.cloudinary.com/ddeivqykl/image/upload/v1792801364/Untitled_design_28_urpbam.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Translucent overlay for optimal text contrast and readability */}
        <div 
          className="absolute inset-0 bg-white/85 sm:bg-white/80 pointer-events-none" 
          aria-hidden="true" 
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`max-w-3xl mx-auto text-center mb-12 space-y-3 ${whyChooseInView ? 'anim-fade-in-up' : 'opacity-0'}`}>
            <div className="text-xs uppercase font-semibold text-amber-700 tracking-wider">
              Our Professional Standards
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-heading">
              Why Choose Arovexx?
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              We approach every engagement as a long-term compliance partner, grounding our work in five foundational service commitments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMPANY_CONFIG.commitments.map((item, idx) => (
              <div
                key={idx}
                style={whyChooseInView ? { animationDelay: `${idx * 120}ms` } : { opacity: 0 }}
                className={`bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-250 ease-out ${
                  whyChooseInView ? 'anim-card-entrance' : 'opacity-0'
                }`}
              >
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm mb-4 transition-colors group-hover:bg-blue-100">
                  0{idx + 1}
                </div>
                <h3 className="text-base font-bold text-slate-900 font-heading mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}

            {/* Reassurance Callout Card */}
            <div 
              style={whyChooseInView ? { animationDelay: '600ms' } : { opacity: 0 }}
              className={`bg-gradient-to-br from-blue-900 to-slate-900 text-white p-6 rounded-2xl border border-slate-800 shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-250 ease-out flex flex-col justify-between ${
                whyChooseInView ? 'anim-card-entrance' : 'opacity-0'
              }`}
            >
              <div>
                <span className="text-amber-400 text-xs font-semibold uppercase tracking-wider">
                  Partner Promise
                </span>
                <h3 className="text-lg font-bold font-heading text-white mt-2 mb-2">
                  Built on Clarity &amp; Precision
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  No hidden clauses, no ambiguity. We guide you clearly through every filing requirement so you stay ahead of deadlines.
                </p>
              </div>
              <div className="pt-4">
                <button
                  onClick={() => onOpenConsultation()}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300 hover:translate-x-0.5 transition-all cursor-pointer"
                >
                  <span>Request a Callback</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. OUR COMMITMENT TO CLIENTS (Trust & Service Standards) */}
      <TestimonialsSection />

      {/* 6. HOW WE WORK (Scroll-Triggered Sequential Steps) */}
      <section 
        ref={howWeWorkRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className={`max-w-3xl mx-auto text-center mb-12 space-y-3 ${howWeWorkInView ? 'anim-fade-in-up' : 'opacity-0'}`}>
          <div className="text-xs uppercase font-semibold text-teal-600 tracking-wider">
            Structured Workflow
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-heading">
            How We Work
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            A transparent four-step process designed to eliminate stress and streamline statutory compliance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {COMPANY_CONFIG.workProcess.map((step, idx) => (
            <div
              key={idx}
              style={howWeWorkInView ? { animationDelay: `${idx * 140}ms` } : { opacity: 0 }}
              className={`relative bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-250 ease-out flex flex-col justify-between ${
                howWeWorkInView ? 'anim-card-entrance' : 'opacity-0'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-mono font-extrabold text-blue-600">
                    {step.step}
                  </span>
                  <div className="w-7 h-7 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center text-xs font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  </div>
                </div>
                <h3 className="text-base font-bold text-slate-900 font-heading mb-2">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. CALL TO ACTION BANNER (Scroll-Triggered Fade-In & Slide-Up) */}
      <section 
        ref={ctaRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12"
      >
        <div className={`relative rounded-3xl bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white p-8 sm:p-14 overflow-hidden shadow-xl border border-slate-800 transition-all duration-300 ${
          ctaInView ? 'anim-fade-in-up' : 'opacity-0'
        }`}>
          {/* Subtle gold accent light */}
          <div 
            aria-hidden="true" 
            className="absolute top-0 right-0 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" 
          />

          <div className="relative z-10 max-w-3xl space-y-4">
            <span className="inline-block text-xs uppercase font-semibold text-amber-400 tracking-wider">
              Take Control of Your Compliance
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
              Need Help With Tax or Business Compliance?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Connect with our advisory coordinators today. We will review your upcoming filings, identify documentation gaps, and ensure total peace of mind.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                onClick={() => onOpenConsultation()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                <span>Talk to Our Team</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`https://wa.me/${COMPANY_CONFIG.whatsappClean}?text=${encodeURIComponent(
                  'New Enquiry — Arovexx Tax Service\n\nMessage: Hello, I would like to discuss our compliance and tax filing needs.\n\nSource: Arovexx Tax Service Website'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-semibold text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Instant WhatsApp Query</span>
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

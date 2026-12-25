import { COMPANY_CONFIG } from '../data/companyConfig.ts';
import type { PageId } from '../components/Header.tsx';
import { 
  ShieldCheck, 
  Target, 
  Compass, 
  CheckCircle2, 
  Clock, 
  Lock, 
  Sparkles, 
  ArrowRight,
  FileCheck2,
  Users2,
  Building2,
  FileSpreadsheet
} from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: () => void;
}

export function AboutPage({ onNavigate, onOpenConsultation }: AboutPageProps) {
  const coreValues = [
    {
      title: 'Transparency',
      description: 'Clear fee disclosures, straightforward statutory procedures, and no surprise add-ons. We communicate the complete regulatory scope upfront.',
      icon: ShieldCheck,
      color: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      title: 'Accuracy',
      description: 'Meticulous cross-verification of tax ledgers, AIS records, and statutory forms to ensure defect-free electronic portal submissions.',
      icon: CheckCircle2,
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      title: 'Professionalism',
      description: 'Strict confidentiality of financial records, adherence to professional accounting ethics, and diligent follow-through on every client case.',
      icon: Lock,
      color: 'bg-amber-50 text-amber-800 border-amber-200',
    },
    {
      title: 'Timely Communication',
      description: 'Proactive advance alerts before quarterly and annual deadlines, eliminating last-minute panic and avoidable late filing penalties.',
      icon: Clock,
      color: 'bg-teal-50 text-teal-800 border-teal-200',
    },
  ];

  return (
    <div className="space-y-16 sm:space-y-24 py-8">
      
      {/* 1. HERO BANNER */}
      <section className="relative overflow-hidden py-12 sm:py-16 bg-gradient-to-b from-blue-50/80 via-white to-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-blue-200 text-blue-700 text-xs font-semibold shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>About Arovexx Tax Service</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 font-heading tracking-tight max-w-3xl mx-auto">
            Your Partner in Tax and Business Compliance
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Arovexx Tax Service is committed to helping businesses and professionals navigate the complex landscape of accounting, taxation, company incorporation, and statutory audits.
          </p>
        </div>
      </section>

      {/* 2. COMPANY INTRODUCTION & VISUAL SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="text-xs uppercase font-semibold text-blue-600 tracking-wider">
              Who We Are
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
              Dedicated to Practical, Reliable Compliance Management
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              <p>
                Founded to bridge the gap between rapidly evolving statutory portals and the everyday reality of running an enterprise, <strong>Arovexx Tax Service</strong> focuses on end-to-end accounting support, timely tax returns, legal company incorporations, and audit facilitation.
              </p>
              <p>
                Whether you are a solo entrepreneur setting up your first proprietorship, a scaling LLP managing multi-state GST filings, or a corporate board preparing for annual ROC disclosures, our structured advisory model ensures your filings remain compliant, accurate, and completely documented.
              </p>
              <p>
                We do not believe in one-size-fits-all checklists. Instead, we take the time to understand your transactional structure, recommend the most tax-efficient lawful path, and manage compliance obligations with consistent accountability.
              </p>
            </div>

            {/* Leadership & Office Profile */}
            <div className="p-5 rounded-2xl bg-blue-50/80 border border-blue-200 text-xs text-slate-700 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-blue-900 text-sm">
                <Users2 className="w-4 h-4 text-blue-700" />
                <span>Leadership &amp; Office Presence</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Led by <strong className="text-slate-900">{COMPANY_CONFIG.contactPerson}</strong>, Arovexx Tax Service operates from Velachery, Chennai, catering to clients locally and across India with personalized taxation, compliance, and corporate registration advisory.
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-600 text-[11px]">
                <span><strong>Office:</strong> {COMPANY_CONFIG.address.full}</span>
                <span>&bull;</span>
                <span><strong>Phone:</strong> <a href={`tel:${COMPANY_CONFIG.phoneRaw}`} className="text-blue-700 hover:underline">{COMPANY_CONFIG.phone}</a></span>
              </div>
            </div>
          </div>

          {/* Right Visual: Business & Financial Planning Illustration Box */}
          <div className="lg:col-span-5">
            <div className="relative bg-gradient-to-br from-slate-900 to-blue-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-slate-800 space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
                    <FileCheck2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-sm text-white">Compliance Blueprint</h3>
                    <p className="text-[11px] text-slate-400">Structured Governance</p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-800">
                  Organized
                </span>
              </div>

              {/* Pillars list */}
              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3 text-xs">
                  <Building2 className="w-4 h-4 text-blue-400 shrink-0" />
                  <div>
                    <div className="font-semibold text-white">Entity Incorporation &amp; Licensing</div>
                    <div className="text-slate-400 text-[11px]">SPICe+, GST, DSC, and FSSAI registrations</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3 text-xs">
                  <FileSpreadsheet className="w-4 h-4 text-teal-400 shrink-0" />
                  <div>
                    <div className="font-semibold text-white">Periodic Return Filings</div>
                    <div className="text-slate-400 text-[11px]">ITR, monthly GSTR-1/3B, and quarterly TDS</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3 text-xs">
                  <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                  <div>
                    <div className="font-semibold text-white">Statutory &amp; Tax Audits</div>
                    <div className="text-slate-400 text-[11px]">Section 44AB and MCA annual compliance</div>
                  </div>
                </div>
              </div>

              <div className="pt-2 text-center text-xs text-slate-400">
                <span>Committed to transparent advisory since inception</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. MISSION AND VISION */}
      <section className="bg-slate-50 py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Mission */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-heading text-slate-900">
                Our Mission
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To simplify accounting, taxation, and statutory requirements for enterprises of all scales, providing accessible, accurate, and dependable compliance support so entrepreneurs can focus squarely on building thriving businesses.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-heading text-slate-900">
                Our Vision
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To be recognized as a premier, trustworthy compliance consultancy known for transparency, zero-defect filing protocols, and genuine client empathy throughout the business growth cycle.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. OUR APPROACH TO CLIENT SERVICE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 space-y-3">
          <div className="text-xs uppercase font-semibold text-teal-600 tracking-wider">
            Client-Centered Model
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
            Our Approach to Client Service
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            We operate through a proactive engagement methodology that eliminates the fear and ambiguity commonly associated with tax filings.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
            <span className="text-sm font-bold text-blue-600 font-mono">01. Discovery</span>
            <h4 className="text-base font-bold text-slate-900 font-heading">Thorough Diagnostic Review</h4>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              We begin by assessing your current business records, previous years’ return acknowledgments, and pending portal alerts to build a clean baseline.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
            <span className="text-sm font-bold text-amber-600 font-mono">02. Execution</span>
            <h4 className="text-base font-bold text-slate-900 font-heading">Systematic Filing &amp; Verification</h4>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Every figure is reconciled with official government data repositories (26AS, AIS, TIS, GSTR-2B) before portal upload to avoid mismatches.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
            <span className="text-sm font-bold text-teal-600 font-mono">03. Stewardship</span>
            <h4 className="text-base font-bold text-slate-900 font-heading">Ongoing Compliance Calendar</h4>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              We provide you with clear calendar reminders ahead of future due dates, ensuring your registrations and return cycles remain in good standing.
            </p>
          </div>
        </div>
      </section>

      {/* 5. CORE VALUES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 space-y-3">
          <div className="text-xs uppercase font-semibold text-blue-600 tracking-wider">
            Our Moral Foundation
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
            Our Core Values
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Four guiding principles that steer every client conversation, document audit, and filing submission.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreValues.map((val, idx) => {
            const Icon = val.icon;
            return (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-3"
              >
                <div className={`w-11 h-11 rounded-xl ${val.color} flex items-center justify-center font-bold`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="text-base font-bold text-slate-900 font-heading">
                  {val.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {val.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. CTA SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="rounded-3xl bg-slate-900 text-white p-8 sm:p-12 text-center max-w-4xl mx-auto space-y-4 shadow-xl border border-slate-800">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
            Discuss Your Requirements
          </h2>
          <p className="text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
            Whether you need a quick tax filing estimate or comprehensive business incorporation advisory, our compliance desk is ready to assist.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={onOpenConsultation}
              className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-md transition cursor-pointer"
            >
              Get a Free Consultation
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 rounded-xl border border-slate-700 hover:bg-slate-800 text-slate-200 font-semibold text-sm transition cursor-pointer"
            >
              View Office &amp; Contact Info
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}

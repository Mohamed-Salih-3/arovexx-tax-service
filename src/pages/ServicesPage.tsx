import { useState } from 'react';
import { SERVICES_DATA, SERVICE_CATEGORIES, type ServiceItem } from '../data/servicesData.ts';
import { ServiceCard } from '../components/ServiceCard.tsx';
import { COMPANY_CONFIG } from '../data/companyConfig.ts';
import { 
  Search, 
  HelpCircle, 
  AlertCircle, 
  PhoneCall, 
  MessageSquare, 
  Sparkles,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import type { PageId } from '../components/Header.tsx';

interface ServicesPageProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: (serviceId?: string) => void;
  onOpenServiceDetail: (serviceId: string) => void;
}

export function ServicesPage({ onNavigate, onOpenConsultation, onOpenServiceDetail }: ServicesPageProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filtering
  const filteredServices = SERVICES_DATA.filter((srv) => {
    const matchesCategory = activeCategory === 'all' || srv.category === activeCategory;
    const matchesQuery = 
      srv.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      srv.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      srv.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  // Common Services FAQs
  const serviceFAQs = [
    {
      q: 'How do I know which entity structure (Pvt Ltd, LLP, or Proprietorship) is best for me?',
      a: 'The ideal legal structure depends on your business capital needs, liability preferences, number of promoters, and whether you plan to raise venture investment. Our consultants analyze these factors during the initial discovery call.',
    },
    {
      q: 'Can Arovexx handle retroactive or overdue returns from previous years?',
      a: 'Yes. We assist with filing belated income tax returns (subject to statutory limits), clearing GSTR-3B backlog with amnesty benefits where applicable, and filing ROC condonation forms.',
    },
    {
      q: 'Are your consultation and filing fees fixed or variable?',
      a: 'Our professional advisory fees are transparent and communicated upfront based on your turnover tier and scope of ledgers. Government statutory filing fees and stamp duties are billed at actual portal rates.',
    },
  ];

  return (
    <div className="space-y-16 py-8">
      
      {/* 1. HERO BANNER */}
      <section className="relative overflow-hidden py-12 sm:py-16 bg-gradient-to-b from-blue-50/80 via-white to-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-blue-200 text-blue-700 text-xs font-semibold shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Complete Statutory Practice Catalog</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 font-heading tracking-tight max-w-3xl mx-auto">
            Accounting, Taxation &amp; Compliance Services
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Explore our ten primary practice areas covering corporate registrations, periodic return filings, digital security certificates, and statutory audit mandates.
          </p>
        </div>
      </section>

      {/* 2. CATEGORY TABS & SEARCH CONTROLS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          
          {/* Category Filter Buttons (Functional filter control) */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl transition whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search services (e.g. GST, DSC, Audit)..."
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-white rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

        </div>
      </section>

      {/* 3. SERVICES GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Regulatory Banner */}
        <div className="mb-8 p-4 rounded-2xl bg-blue-50/70 border border-blue-200 text-xs sm:text-sm text-blue-900 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
          <div>
            <strong>Compliance Notice:</strong> Actual eligibility criteria, required supporting documents, government challan fees, and portal turnaround times vary based on the specific service and applicable statutory regulations.
          </div>
        </div>

        {filteredServices.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 space-y-3">
            <p className="text-base font-semibold text-slate-700">No services match your search.</p>
            <p className="text-xs text-slate-500">Try adjusting your keyword or reset the category filter.</p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 text-xs font-semibold text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onOpenDetail={onOpenServiceDetail}
                onEnquire={onOpenConsultation}
              />
            ))}
          </div>
        )}
      </section>

      {/* 4. FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-slate-50 py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-10 space-y-2">
            <div className="text-xs uppercase font-semibold text-blue-600 tracking-wider">
              Common Questions
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
              Service &amp; Filing Queries
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Quick insights into our engagement and filing workflows.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {serviceFAQs.map((faq, idx) => (
              <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
                <h4 className="text-sm font-bold text-slate-900 font-heading flex items-start gap-2">
                  <HelpCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span>{faq.q}</span>
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 pl-6 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}

            <div className="text-center pt-4">
              <button
                onClick={() => onNavigate('resources')}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-blue-600 hover:text-blue-800 transition cursor-pointer"
              >
                <span>Browse our full Resources &amp; FAQ knowledgebase</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CONSULTATION CALLOUT BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="rounded-3xl bg-gradient-to-r from-blue-900 to-slate-900 text-white p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl border border-slate-800">
          <div className="space-y-3 max-w-xl">
            <span className="text-xs uppercase font-semibold text-amber-400 tracking-wider">
              Personalized Guidance
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white">
              Not sure which statutory filings your business requires?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Schedule a preliminary assessment with our compliance team. We review your entity type, revenue volume, and transaction types to draft your compliance calendar.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <button
              onClick={() => onOpenConsultation()}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm shadow-md transition cursor-pointer whitespace-nowrap"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Get Free Assessment</span>
            </button>
            <a
              href={`https://wa.me/${COMPANY_CONFIG.whatsappClean}?text=Hello%20Arovexx%20Tax%20Service,%20I%20need%20clarity%20on%20my%20filing%20requirements.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm shadow-md transition whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Chat via WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}

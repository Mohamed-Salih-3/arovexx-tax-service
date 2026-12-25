import { useState } from 'react';
import { FAQ_CATEGORIES, DOCUMENT_CHECKLIST_DATA, COMPLIANCE_TIPS } from '../data/faqData.ts';
import { 
  ChevronDown, 
  ChevronUp, 
  CheckSquare, 
  Square, 
  RotateCcw, 
  Lightbulb, 
  AlertTriangle, 
  Search, 
  FileText, 
  Sparkles,
  ShieldAlert
} from 'lucide-react';
import type { PageId } from '../components/Header.tsx';

interface ResourcesPageProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: () => void;
}

export function ResourcesPage({ onNavigate, onOpenConsultation }: ResourcesPageProps) {
  // Accordion state: map of expanded question keys
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    'gst-0': true, // Open first by default
    'income-tax-0': true,
  });

  const [activeFaqTab, setActiveFaqTab] = useState<string>('all');
  const [faqSearch, setFaqSearch] = useState('');

  // Interactive Checklist state
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});

  const toggleAccordion = (key: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const toggleChecklistDoc = (docId: string) => {
    setCheckedDocs((prev) => ({
      ...prev,
      [docId]: !prev[docId],
    }));
  };

  const resetChecklist = () => {
    setCheckedDocs({});
  };

  // Filter FAQs
  const filteredCategories = FAQ_CATEGORIES.map((cat) => {
    if (activeFaqTab !== 'all' && cat.id !== activeFaqTab) {
      return null;
    }
    const filteredItems = cat.items.filter(
      (item) =>
        item.question.toLowerCase().includes(faqSearch.toLowerCase()) ||
        item.answer.toLowerCase().includes(faqSearch.toLowerCase())
    );
    if (filteredItems.length === 0) return null;
    return {
      ...cat,
      items: filteredItems,
    };
  }).filter(Boolean);

  const totalChecklistItems = DOCUMENT_CHECKLIST_DATA.reduce(
    (acc, cat) => acc + cat.items.length, 
    0
  );
  const completedChecklistItems = Object.values(checkedDocs).filter(Boolean).length;
  const progressPercent = Math.round((completedChecklistItems / totalChecklistItems) * 100);

  return (
    <div className="space-y-16 py-8">
      
      {/* 1. HERO BANNER */}
      <section className="relative overflow-hidden py-12 sm:py-16 bg-gradient-to-b from-blue-50/80 via-white to-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-blue-200 text-blue-700 text-xs font-semibold shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Knowledge Base &amp; Tax Guidance</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 font-heading tracking-tight max-w-3xl mx-auto">
            Resources, FAQs &amp; Compliance Checklists
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Essential information, document preparation checklists, and verified regulatory answers to help you stay ahead of your statutory obligations.
          </p>
        </div>
      </section>

      {/* 2. STATUTORY DISCLAIMER CALLOUT (Mandatory requirement) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-5 sm:p-6 rounded-3xl bg-amber-50/80 border border-amber-200/90 shadow-xs flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-sm font-bold text-amber-950 font-heading">
              Important Regulatory Information &amp; Legal Disclaimer
            </h3>
            <p className="text-xs sm:text-sm text-amber-900/90 leading-relaxed">
              Website content and FAQ materials are provided for general educational and informational orientation only. They do not constitute personalized professional accounting, chartered tax advice, or formal legal opinions. Statutory deadlines, threshold slabs, and official fees are governed by the Income Tax Department, GST Council, MCA, and municipal authorities. Verify all critical timelines against official government notifications before taking statutory actions.
            </p>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE DOCUMENT PREPARATION CHECKLIST */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-8">
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <div className="text-xs uppercase font-semibold text-blue-600 tracking-wider">
                Filing Readiness Tool
              </div>
              <h2 className="text-2xl font-bold font-heading text-slate-900 mt-1">
                Document Preparation Checklist
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Check off your available records before submitting your consultation or filing enquiry.
              </p>
            </div>

            {/* Progress counter & Reset */}
            <div className="flex items-center gap-4 bg-slate-50 px-4 py-2.5 rounded-2xl border border-slate-200 shrink-0">
              <div className="text-left">
                <span className="text-[11px] font-semibold uppercase text-slate-500 block">Readiness</span>
                <span className="text-sm font-bold text-blue-600">
                  {completedChecklistItems} of {totalChecklistItems} items ({progressPercent}%)
                </span>
              </div>
              {completedChecklistItems > 0 && (
                <button
                  onClick={resetChecklist}
                  className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 transition cursor-pointer"
                  title="Reset checklist"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* Checklist Categories */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {DOCUMENT_CHECKLIST_DATA.map((cat, catIdx) => (
              <div key={catIdx} className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 font-heading border-b border-slate-100 pb-2 flex items-center justify-between">
                  <span>{cat.category}</span>
                  <span className="text-[11px] font-mono text-slate-400 font-normal">{cat.items.length} items</span>
                </h3>

                <div className="space-y-3">
                  {cat.items.map((doc) => {
                    const isChecked = !!checkedDocs[doc.id];
                    return (
                      <div
                        key={doc.id}
                        onClick={() => toggleChecklistDoc(doc.id)}
                        className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all duration-150 select-none ${
                          isChecked
                            ? 'bg-blue-50/70 border-blue-200 text-blue-950 shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <div className="mt-0.5 shrink-0">
                            {isChecked ? (
                              <CheckSquare className="w-4 h-4 text-blue-600" />
                            ) : (
                              <Square className="w-4 h-4 text-slate-400" />
                            )}
                          </div>
                          <div>
                            <div className="text-xs sm:text-sm font-semibold flex items-center gap-1.5">
                              <span className={isChecked ? 'line-through text-slate-500' : ''}>
                                {doc.label}
                              </span>
                              {doc.required && (
                                <span className="text-[10px] text-rose-500 font-bold">*Mandatory</span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-500 mt-0.5">
                              {doc.note}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-500">
              Missing any documents? Our coordinators can advise you on allowable substitute proofs and NOC formats.
            </p>
            <button
              onClick={onOpenConsultation}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition cursor-pointer shrink-0"
            >
              Get Document Review Assistance
            </button>
          </div>

        </div>
      </section>

      {/* 4. USEFUL TAX & COMPLIANCE TIPS */}
      <section className="bg-slate-50 py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12 space-y-3">
            <div className="text-xs uppercase font-semibold text-emerald-600 tracking-wider">
              Practitioner Guidance
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
              Useful Tax &amp; Compliance Tips
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Proactive habits to prevent avoidable late fees, interest penalties, and scrutiny notices.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMPLIANCE_TIPS.map((tip, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 text-[11px] font-semibold border border-emerald-200 mb-3">
                    <Lightbulb className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{tip.tag}</span>
                  </div>
                  <h4 className="text-base font-bold text-slate-900 font-heading mb-2">
                    {tip.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {tip.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. EXPANDABLE FAQ ACCORDIONS (ALL REQUIRED CATEGORIES) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-10 space-y-3">
          <div className="text-xs uppercase font-semibold text-blue-600 tracking-wider">
            Detailed Knowledge Base
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-heading">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Clear, practical answers covering all statutory areas from GST and ITR to ROC, Licences, and Audits.
          </p>
        </div>

        {/* Tab & Search Filter for FAQs */}
        <div className="max-w-4xl mx-auto space-y-4 mb-8">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={faqSearch}
              onChange={(e) => setFaqSearch(e.target.value)}
              placeholder="Filter FAQs by keyword (e.g. late fee, GSTR-2B, Class 3 DSC, Section 44AB)..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-xs transition"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
            <button
              onClick={() => setActiveFaqTab('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition whitespace-nowrap shrink-0 cursor-pointer ${
                activeFaqTab === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              All Topics
            </button>
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFaqTab(cat.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition whitespace-nowrap shrink-0 cursor-pointer ${
                  activeFaqTab === cat.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Accordions Grouped by Category */}
        <div className="max-w-4xl mx-auto space-y-8">
          {filteredCategories.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
              <p className="text-sm font-semibold text-slate-700">No FAQs match your search query.</p>
              <button
                onClick={() => {
                  setFaqSearch('');
                  setActiveFaqTab('all');
                }}
                className="mt-2 text-xs text-blue-600 font-semibold underline"
              >
                Clear FAQ Search
              </button>
            </div>
          ) : (
            filteredCategories.map((category) => {
              if (!category) return null;
              return (
                <div key={category.id} className="space-y-3">
                  <div className="border-b border-slate-200 pb-2">
                    <h3 className="text-lg font-bold text-slate-900 font-heading">
                      {category.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {category.description}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    {category.items.map((item, idx) => {
                      const itemKey = `${category.id}-${idx}`;
                      const isOpen = !!openItems[itemKey];

                      return (
                        <div
                          key={itemKey}
                          className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs transition-colors"
                        >
                          <button
                            onClick={() => toggleAccordion(itemKey)}
                            className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/80 transition cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                            aria-expanded={isOpen}
                          >
                            <span className="text-xs sm:text-sm font-bold text-slate-900 font-heading">
                              {item.question}
                            </span>
                            <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center shrink-0 text-slate-500">
                              {isOpen ? (
                                <ChevronUp className="w-4 h-4 text-blue-600" />
                              ) : (
                                <ChevronDown className="w-4 h-4" />
                              )}
                            </div>
                          </button>

                          {isOpen && (
                            <div className="px-4 sm:px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/40">
                              {item.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* 6. BOTTOM BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 text-white text-center max-w-4xl mx-auto space-y-4 shadow-xl border border-slate-800">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
            Have a Specific Regulatory Scenario?
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
            Every business situation has nuanced regulatory considerations. Contact our coordinators to get personalized clarity for your financial accounts.
          </p>
          <div className="pt-2 flex justify-center">
            <button
              onClick={onOpenConsultation}
              className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm shadow-md transition cursor-pointer"
            >
              Consult With Our Coordinator
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}

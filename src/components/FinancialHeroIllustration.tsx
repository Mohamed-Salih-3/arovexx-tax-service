import { FileText, Calculator, CheckCircle2, TrendingUp, ShieldCheck, DollarSign } from 'lucide-react';

export function FinancialHeroIllustration() {
  return (
    <div className="relative w-full max-w-lg mx-auto lg:max-w-none aspect-[4/3] sm:aspect-[16/11] flex items-center justify-center p-3 sm:p-6">
      {/* Subtle blue-and-gold ambient gradient glow behind */}
      <div 
        aria-hidden="true" 
        className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 via-amber-400/10 to-teal-500/10 rounded-3xl blur-2xl transform -rotate-1 pointer-events-none"
      />

      {/* Decorative backdrop shapes */}
      <div 
        aria-hidden="true" 
        className="absolute top-4 right-6 w-24 h-24 rounded-full border-2 border-amber-300/30 border-dashed pointer-events-none"
      />
      <div 
        aria-hidden="true" 
        className="absolute bottom-6 left-6 w-16 h-16 rounded-2xl bg-teal-500/5 rotate-12 pointer-events-none"
      />

      {/* Main Composite Financial Card */}
      <div className="relative w-full max-w-md bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200/90 shadow-xl p-5 sm:p-6 z-10 transition-transform duration-300 hover:shadow-2xl">
        
        {/* Card Header: Tax Compliance Overview */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-sm">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Compliance Dashboard</p>
              <h4 className="text-sm font-bold text-slate-900 font-heading">Statutory &amp; Filing Tracker</h4>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-medium border border-emerald-200/60">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Filing Ready</span>
          </div>
        </div>

        {/* Financial Flow & Chart Visualization */}
        <div className="py-4">
          <div className="flex justify-between items-baseline mb-2">
            <span className="text-xs text-slate-500">Tax Year Compliance Reconciliation</span>
            <span className="text-xs font-semibold text-blue-600 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> 100% Reconciled
            </span>
          </div>

          {/* Bar Chart Representation */}
          <div className="flex items-end gap-3 h-28 pt-4 pb-1 px-2 bg-slate-50 rounded-xl border border-slate-100">
            <div className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
              <div className="w-full bg-blue-200 rounded-t-md transition-all duration-500 hover:bg-blue-300" style={{ height: '55%' }} />
              <span className="text-[10px] font-medium text-slate-600">Q1</span>
            </div>
            <div className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
              <div className="w-full bg-blue-400 rounded-t-md transition-all duration-500 hover:bg-blue-500" style={{ height: '75%' }} />
              <span className="text-[10px] font-medium text-slate-600">Q2</span>
            </div>
            <div className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
              <div className="w-full bg-teal-500 rounded-t-md transition-all duration-500 hover:bg-teal-600" style={{ height: '88%' }} />
              <span className="text-[10px] font-medium text-slate-600">Q3</span>
            </div>
            <div className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
              <div className="w-full bg-blue-700 rounded-t-md transition-all duration-500 hover:bg-blue-800" style={{ height: '95%' }} />
              <span className="text-[10px] font-medium text-slate-600">Q4</span>
            </div>
            <div className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
              <div className="w-full bg-amber-500 rounded-t-md transition-all duration-500 hover:bg-amber-600" style={{ height: '100%' }} />
              <span className="text-[10px] font-bold text-amber-700">Audit</span>
            </div>
          </div>
        </div>

        {/* Verification Checklist Items */}
        <div className="space-y-2 pt-1 border-t border-slate-100">
          <div className="flex items-center justify-between text-xs py-1.5 px-3 rounded-lg bg-slate-50/80">
            <div className="flex items-center gap-2">
              <FileText className="w-3.5 h-3.5 text-blue-600" />
              <span className="font-medium text-slate-700">GSTR-2B vs Books Reconciliation</span>
            </div>
            <span className="text-emerald-700 font-semibold text-[11px]">Matched</span>
          </div>
          <div className="flex items-center justify-between text-xs py-1.5 px-3 rounded-lg bg-slate-50/80">
            <div className="flex items-center gap-2">
              <Calculator className="w-3.5 h-3.5 text-amber-600" />
              <span className="font-medium text-slate-700">Advance Tax &amp; TDS Offset Calculation</span>
            </div>
            <span className="text-blue-700 font-semibold text-[11px]">Verified</span>
          </div>
        </div>
      </div>

      {/* Floating Mini Badge 1: Document Filing Success */}
      <div className="absolute -bottom-2 -left-2 sm:bottom-4 sm:-left-6 bg-white rounded-xl p-3 shadow-lg hover:shadow-xl border border-slate-100 z-20 flex items-center gap-3 transition-transform duration-300 hover:-translate-y-1">

        <div className="w-9 h-9 rounded-lg bg-amber-500 text-white flex items-center justify-center font-bold">
          <DollarSign className="w-5 h-5" />
        </div>
        <div>
          <p className="text-[10px] uppercase font-semibold text-slate-600">Tax Optimization</p>
          <p className="text-xs font-bold text-slate-900">Lawful Tax Credits Secured</p>
        </div>
      </div>

      {/* Floating Mini Badge 2: Quick E-Filing */}
      <div className="absolute -top-3 -right-2 sm:top-2 sm:-right-4 bg-white rounded-xl p-3 shadow-lg border border-slate-100 z-20 flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-teal-500 text-white flex items-center justify-center">
          <CheckCircle2 className="w-4 h-4" />
        </div>
        <div>
          <p className="text-[10px] uppercase font-semibold text-slate-600">MCA &amp; IT Portal</p>
          <p className="text-xs font-bold text-slate-900">100% Timely Filing</p>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { COMPANY_CONFIG } from '../data/companyConfig.ts';
import { SERVICES_DATA } from '../data/servicesData.ts';
import { openWhatsAppEnquiry } from '../utils/whatsapp.ts';
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageSquare, 
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Building2,
  Clock
} from 'lucide-react';

interface ContactPageProps {
  onOpenPrivacyPolicy: () => void;
  initialServiceId?: string;
}

export function ContactPage({ onOpenPrivacyPolicy, initialServiceId }: ContactPageProps) {
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [serviceRequired, setServiceRequired] = useState(initialServiceId || SERVICES_DATA[0].id);
  const [businessName, setBusinessName] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!fullName.trim()) errs.fullName = 'Full name is required';
    if (!mobileNumber.trim()) {
      errs.mobileNumber = 'Mobile number is required';
    } else if (!/^\+?[0-9\s\-()]{7,15}$/.test(mobileNumber.trim())) {
      errs.mobileNumber = 'Please enter a valid mobile number (7–15 digits)';
    }
    if (!email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Please enter a valid email address';
    }
    if (!message.trim()) {
      errs.message = 'Please provide details of your tax or compliance requirement';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const selectedServiceObj = SERVICES_DATA.find((s) => s.id === serviceRequired) || SERVICES_DATA[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Directly open WhatsApp with official structured enquiry
    const result = openWhatsAppEnquiry({
      name: fullName,
      phone: mobileNumber,
      email: email,
      businessName: businessName,
      service: selectedServiceObj.title,
      message: message,
    });

    setFallbackUrl(result.url);
  };

  return (
    <div className="space-y-16 py-8">
      
      {/* 1. HERO BANNER */}
      <section className="relative overflow-hidden py-12 sm:py-16 bg-gradient-to-b from-blue-50/80 via-white to-white border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-blue-200 text-blue-700 text-xs font-semibold shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Dedicated Client Engagement Desk</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 font-heading tracking-tight max-w-3xl mx-auto">
            Let's Discuss Your Tax and Business Requirements
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Reach our advisory team via our online enquiry channel, direct telephone lines, or immediate WhatsApp communication. We are ready to assist with your filings.
          </p>
        </div>
      </section>

      {/* 2. CONTACT INFORMATION CARDS (4 Cards: Phone, WhatsApp, Email, Office) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: Phone Numbers (Primary & Alternate) */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-blue-300 transition-colors flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                <Phone className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 font-heading">
                Telephone Enquiries
              </h3>
              <p className="text-xs text-slate-500">
                Contact Person: <strong className="text-slate-700 font-semibold">{COMPANY_CONFIG.contactPerson}</strong>
              </p>
            </div>
            <div className="space-y-2 pt-1 border-t border-slate-100">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-blue-600 block">Primary Number</span>
                <a
                  href={`tel:${COMPANY_CONFIG.phoneRaw}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 hover:text-blue-600 transition"
                  title="Call Primary Phone"
                >
                  <Phone className="w-3.5 h-3.5 text-blue-600" />
                  <span>{COMPANY_CONFIG.phone}</span>
                </a>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block">Alternate Number</span>
                <a
                  href={`tel:${COMPANY_CONFIG.secondaryPhoneRaw}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-blue-600 transition"
                  title="Call Alternate Phone"
                >
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <span>{COMPANY_CONFIG.secondaryPhone}</span>
                </a>
              </div>
              <p className="text-[11px] text-slate-400 pt-0.5">{COMPANY_CONFIG.businessHours.weekdays}</p>
            </div>
          </div>

          {/* Card 2: WhatsApp */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-emerald-300 transition-colors flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 font-heading">
                WhatsApp Messaging
              </h3>
              <p className="text-xs text-slate-500">
                Direct chat with <strong className="text-slate-700 font-semibold">{COMPANY_CONFIG.contactPerson}</strong> for instant checklists &amp; queries.
              </p>
            </div>
            <div className="space-y-1.5 pt-1 border-t border-slate-100">
              <a
                href={`https://wa.me/${COMPANY_CONFIG.whatsappClean}?text=${encodeURIComponent(
                  'New Enquiry — Arovexx Tax Service\n\nMessage: Hello, I have an enquiry regarding tax compliance and advisory.\n\nSource: Arovexx Tax Service Website'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-600 hover:text-emerald-800 transition"
                title="Chat on WhatsApp"
              >
                <span>{COMPANY_CONFIG.phone}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <p className="text-[11px] text-slate-400">Available on WhatsApp Daily</p>
            </div>
          </div>

          {/* Card 3: Email */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-teal-300 transition-colors flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center font-bold">
                <Mail className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 font-heading">
                Official Email
              </h3>
              <p className="text-xs text-slate-500">
                Send formal notices, financial statements, or accounting requests directly.
              </p>
            </div>
            <div className="pt-1 border-t border-slate-100">
              <a
                href={`mailto:${COMPANY_CONFIG.email}`}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-teal-700 hover:text-teal-900 transition break-all"
                title="Send Email"
              >
                <span>{COMPANY_CONFIG.email}</span>
              </a>
              <p className="text-[11px] text-slate-400 mt-1">Replies within 1 business day</p>
            </div>
          </div>

          {/* Card 4: Office Address */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-amber-300 transition-colors flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 font-heading">
                Office Location
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                {COMPANY_CONFIG.address.full}
              </p>
            </div>
            <div className="pt-1 border-t border-slate-100">
              <a
                href={COMPANY_CONFIG.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 transition"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <p className="text-[11px] text-slate-400 mt-0.5">Chennai, Tamil Nadu</p>
            </div>
          </div>

        </div>
      </section>


      {/* 3. MAIN SECTION: FORM + LOCATION & BUSINESS HOURS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Validated Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10">
            <div className="mb-6">
              <div className="text-xs uppercase font-semibold text-blue-600 tracking-wider">
                Direct Enquiry
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-heading text-slate-900 mt-1">
                Send Us a Service Request
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Fill in the details below. All fields marked with an asterisk (<span className="text-rose-500">*</span>) are required.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition ${
                    errors.fullName ? 'border-rose-400 bg-rose-50/30' : 'border-slate-300'
                  }`}
                />
                {errors.fullName && <p className="text-[11px] text-rose-600 mt-1">{errors.fullName}</p>}
              </div>

              {/* Mobile & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Mobile Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="8807736779"
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition ${
                      errors.mobileNumber ? 'border-rose-400 bg-rose-50/30' : 'border-slate-300'
                    }`}
                  />
                  {errors.mobileNumber && <p className="text-[11px] text-rose-600 mt-1">{errors.mobileNumber}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@business.com"
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition ${
                      errors.email ? 'border-rose-400 bg-rose-50/30' : 'border-slate-300'
                    }`}
                  />
                  {errors.email && <p className="text-[11px] text-rose-600 mt-1">{errors.email}</p>}
                </div>
              </div>

              {/* Service Required & Business Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Service Required <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={serviceRequired}
                    onChange={(e) => setServiceRequired(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
                  >
                    {SERVICES_DATA.map((srv) => (
                      <option key={srv.id} value={srv.id}>
                        {srv.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Business Name <span className="text-slate-400">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Apex Tech Solutions"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Message / Compliance Notes <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Briefly describe your requirements, timeline, or any specific notices received..."
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition ${
                    errors.message ? 'border-rose-400 bg-rose-50/30' : 'border-slate-300'
                  }`}
                />
                {errors.message && <p className="text-[11px] text-rose-600 mt-1">{errors.message}</p>}
              </div>

              {/* Fallback button if popup was blocked */}
              {fallbackUrl && (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 space-y-2 animate-in fade-in duration-200">
                  <div className="flex items-center gap-2 font-bold text-emerald-900">
                    <MessageSquare className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Enquiry Formatted for WhatsApp</span>
                  </div>
                  <p className="text-emerald-800 text-xs">
                    If WhatsApp didn't open automatically in a new tab, please click below to continue directly to WhatsApp:
                  </p>
                  <a
                    href={fallbackUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-xs transition"
                  >
                    <span>Open WhatsApp Directly</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              {/* Submit Button */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-semibold text-sm shadow-md hover:shadow-lg transition cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Continue to WhatsApp</span>
                </button>

                <p className="text-[11px] text-slate-500">
                  Submits via official WhatsApp at <strong>+91 8807736779</strong>
                </p>
              </div>

              {/* Privacy Link */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                  <span>Your data is governed strictly by our confidentiality standard.</span>
                </div>
                <button
                  type="button"
                  onClick={onOpenPrivacyPolicy}
                  className="text-blue-600 hover:underline font-medium cursor-pointer"
                >
                  Read Privacy Policy
                </button>
              </div>

            </form>
          </div>

          {/* Right Column: Office Location Map & Business Hours */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Interactive Location Map */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold uppercase text-slate-500 tracking-wider">Office Map</span>
                  <h3 className="text-base font-bold font-heading text-slate-900">
                    Find Our Physical Office
                  </h3>
                </div>
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Building2 className="w-4 h-4" />
                </div>
              </div>

              {/* Styled Vector Map Representation */}
              <div className="relative w-full aspect-[16/10] bg-slate-100 rounded-2xl border border-slate-200 overflow-hidden flex flex-col items-center justify-center p-4 text-center">
                {/* Stylized grid street lines */}
                <div className="absolute inset-0 bg-grid-pattern opacity-60" />
                
                {/* Diagonal avenue lines */}
                <svg className="absolute inset-0 w-full h-full stroke-slate-300" strokeWidth="2">
                  <line x1="0" y1="30" x2="100%" y2="80%" />
                  <line x1="20%" y1="0" x2="80%" y2="100%" />
                  <line x1="70%" y1="0" x2="10%" y2="100%" />
                </svg>

                <div className="relative z-10 bg-white/95 backdrop-blur-sm p-4 rounded-xl border border-slate-200 shadow-md max-w-xs space-y-1">
                  <div className="flex items-center justify-center gap-1.5 text-blue-600 font-bold text-xs">
                    <MapPin className="w-4 h-4 text-rose-500 fill-rose-500" />
                    <span>Arovexx Tax Service — Chennai</span>
                  </div>
                  <p className="text-xs text-slate-800 font-semibold leading-tight">
                    {COMPANY_CONFIG.address.full}
                  </p>
                  <p className="text-[11px] text-slate-500 pt-0.5">
                    Contact: {COMPANY_CONFIG.contactPerson}
                  </p>
                </div>
              </div>

              <div className="pt-1">
                <a
                  href={COMPANY_CONFIG.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Open Address in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>


            {/* Business Hours Card */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold font-heading text-slate-900">
                    Operating &amp; Consultation Hours
                  </h3>
                  <p className="text-xs text-slate-500">Scheduled in Indian Standard Time (IST)</p>
                </div>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between py-1.5 border-b border-slate-50">
                  <span className="font-semibold text-slate-700">Weekdays (Mon–Fri)</span>
                  <span className="text-slate-600">9:30 AM – 6:30 PM</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-50">
                  <span className="font-semibold text-slate-700">Saturdays</span>
                  <span className="text-slate-600">10:00 AM – 4:00 PM</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="font-semibold text-slate-700">Sundays &amp; National Holidays</span>
                  <span className="text-rose-600 font-medium">Closed (Urgent WhatsApp Only)</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}

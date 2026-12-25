export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: 'formation' | 'taxation' | 'auditing' | 'licences';
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  accentColor: {
    bgLight: string;
    badgeBg: string;
    text: string;
    border: string;
    iconBg: string;
    accent: string;
  };
  iconName: string;
  whoNeedsIt: string[];
  keyDeliverables: string[];
  documentsRequired: string[];
  processTimeline: string;
}

export const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All Services' },
  { id: 'formation', label: 'Business Formation & Registrations' },
  { id: 'taxation', label: 'Taxation & Return Filings' },
  { id: 'auditing', label: 'Auditing & Compliance' },
  { id: 'licences', label: 'Licences & Digital Services' },
] as const;

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'company-incorporations',
    number: '01',
    title: 'Company Incorporations',
    category: 'formation',
    categoryLabel: 'Business Formation and Registrations',
    shortDescription: 'End-to-end guidance for Private Limited, LLP, OPC, and Partnership firm incorporations with name approval and incorporation documents.',
    fullDescription: 'Structuring the right legal entity is the foundational step of every scalable business. We guide founders and directors through entity selection, DIN (Director Identification Number) acquisition, name reservation on the MCA portal, preparation of Memorandum (MoA) & Articles of Association (AoA), SPICe+ form submissions, and securing your Certificate of Incorporation along with PAN and TAN.',
    accentColor: {
      bgLight: 'bg-blue-50/60',
      badgeBg: 'bg-blue-100',
      text: 'text-blue-700',
      border: 'border-blue-200',
      iconBg: 'bg-blue-600',
      accent: 'text-blue-600',
    },
    iconName: 'Building2',
    whoNeedsIt: [
      'Entrepreneurs starting new commercial ventures',
      'Proprietors converting to Private Limited or LLP',
      'Foreign entities establishing subsidiaries or branch offices',
    ],
    keyDeliverables: [
      'Name Approval Reservation (RUN / SPICe+ Part A)',
      'Digital Signature Certificates for Directors',
      'Drafting of MoA and AoA / LLP Agreement',
      'Certificate of Incorporation with PAN & TAN allotment',
    ],
    documentsRequired: [
      'PAN Card and Identity Proof (Passport / Voter ID / Driving Licence) of all directors',
      'Address proof of directors (Bank Statement / Electricity Bill not older than 2 months)',
      'Registered office utility bill and Rent Agreement with landlord NOC',
      'Passport-size photographs and specimen signatures',
    ],
    processTimeline: 'Typically 7–12 working days subject to MCA portal approvals',
  },
  {
    id: 'gst-firm-registrations',
    number: '02',
    title: 'GST and Firm Registrations',
    category: 'formation',
    categoryLabel: 'Business Formation and Registrations',
    shortDescription: 'Smooth registration support for Goods & Services Tax (GST), Partnership Deeds, MSME / Udyam, and Sole Proprietorship establishments.',
    fullDescription: 'Obtaining your GSTIN and formal firm registration allows your enterprise to conduct interstate trade, supply via e-commerce, claim input tax credits, and establish official banking accounts. We assist with application preparation, jurisdictional verification, principal place of business verification, and clearing Clarification Notices (REG-03) from tax officers.',
    accentColor: {
      bgLight: 'bg-amber-50/60',
      badgeBg: 'bg-amber-100',
      text: 'text-amber-800',
      border: 'border-amber-200',
      iconBg: 'bg-amber-500',
      accent: 'text-amber-600',
    },
    iconName: 'FileText',
    whoNeedsIt: [
      'Traders and service providers crossing statutory turnover thresholds',
      'Businesses initiating interstate supply or online marketplace sales',
      'Firms seeking MSME / Udyam benefits and priority sector support',
    ],
    keyDeliverables: [
      'Preparation of REG-01 application on the GST Portal',
      'Aadhaar Authentication or biometric assistance coordination',
      'Filing clarifications against Department show-cause notices if raised',
      'Issuance of formal GST Registration Certificate (Form GST REG-06)',
    ],
    documentsRequired: [
      'PAN of the entity and authorized signatory',
      'Constitution documents (Partnership Deed, Incorporation Certificate)',
      'Bank account proof (Cancelled cheque or latest bank statement)',
      'Ownership document or registered rental agreement with electricity bill',
    ],
    processTimeline: 'Typically 3–7 working days upon Aadhaar authentication completion',
  },
  {
    id: 'income-tax-return-filings',
    number: '03',
    title: 'Income Tax Return Filings',
    category: 'taxation',
    categoryLabel: 'Taxation and Return Filings',
    shortDescription: 'Comprehensive ITR preparation and e-filing for individuals, salaried professionals, proprietorships, partnerships, and corporate bodies.',
    fullDescription: 'Accurate tax filing avoids penalties, scrutiny notices, and unabsorbed loss forfeiture. We conduct detailed reconciliation of Form 26AS, Annual Information Statement (AIS), and Taxpayer Information Summary (TIS) with your books of accounts to claim legitimate deductions, correctly report capital gains/business turnover, and file the appropriate ITR forms (ITR-1 through ITR-7).',
    accentColor: {
      bgLight: 'bg-emerald-50/60',
      badgeBg: 'bg-emerald-100',
      text: 'text-emerald-800',
      border: 'border-emerald-200',
      iconBg: 'bg-emerald-600',
      accent: 'text-emerald-600',
    },
    iconName: 'Calculator',
    whoNeedsIt: [
      'Salaried individuals with multiple sources of income or capital gains',
      'Professionals, freelancers, and small business owners under presumptive schemes',
      'Companies, LLPs, and trusts with mandatory annual filing requirements',
    ],
    keyDeliverables: [
      'Comprehensive AIS, TIS, and 26AS tax credit reconciliation',
      'Computation of Total Income and allowable deduction advisory',
      'E-filing of the applicable ITR on the e-Filing Income Tax Portal',
      'ITR-V acknowledgment receipt generation and e-verification guidance',
    ],
    documentsRequired: [
      'Form 16 / Form 16A from employers or deductors',
      'Bank statements of all active accounts for the financial year',
      'Investment receipts (80C, 80D, NPS, home loan interest certificates)',
      'Capital gain statement / Trading summaries from brokers (if applicable)',
    ],
    processTimeline: 'Usually 2–4 working days after receipt of full documentation',
  },
  {
    id: 'tds-return-filings',
    number: '04',
    title: 'TDS Return Filings',
    category: 'taxation',
    categoryLabel: 'Taxation and Return Filings',
    shortDescription: 'Quarterly TDS statement compilation, challan reconciliation, Form 24Q, 26Q, 27Q filings, and Form 16/16A generation.',
    fullDescription: 'Tax Deducted at Source (TDS) regulations require timely withholding, government challan remittance, and quarterly statement submissions to the TRACES system. We compute withholding liability on salaries, contractor fees, professional charges, rent, and commission; validate PAN records; generate FVU files; and assist with correction statements for mismatches.',
    accentColor: {
      bgLight: 'bg-teal-50/60',
      badgeBg: 'bg-teal-100',
      text: 'text-teal-800',
      border: 'border-teal-200',
      iconBg: 'bg-teal-600',
      accent: 'text-teal-600',
    },
    iconName: 'Receipt',
    whoNeedsIt: [
      'Commercial entities paying salaries, professional fees, or contractual dues',
      'Tenants deducting TDS on high-value commercial or residential rent',
      'Deductors seeking correction of defaults or processing justification reports',
    ],
    keyDeliverables: [
      'Quarterly preparation of Form 24Q (Salary) & Form 26Q (Non-Salary)',
      'Validation of OLTAS tax challans via TRACES utilities',
      'Generation and delivery of digitally signed Form 16 & Form 16A',
      'Filing of TDS Correction Statements to eliminate late fee defaults',
    ],
    documentsRequired: [
      'Deductor TAN and PAN details',
      'Challan details (BSR code, challan date, challan serial number)',
      'Deductee payment register with verified PANs and deduction sections',
    ],
    processTimeline: 'Quarterly compliance cycle (due within 31 days post quarter end)',
  },
  {
    id: 'digital-signature-certificates',
    number: '05',
    title: 'Digital Signature Certificates (DSC)',
    category: 'licences',
    categoryLabel: 'Licences and Digital Services',
    shortDescription: 'Class 3 paperless DSC issuance for MCA filing, Income Tax, GST, e-Tendering, and foreign trade with secure cryptographic USB tokens.',
    fullDescription: 'In today’s digital regulatory ecosystem, statutory filings, e-tenders, and official document authentications mandate high-assurance Class 3 Digital Signature Certificates. We assist with Aadhaar eKYC / PAN paperless verification, video recording instructions, and procurement of Certifying Authority-approved cryptographic hardware tokens.',
    accentColor: {
      bgLight: 'bg-indigo-50/60',
      badgeBg: 'bg-indigo-100',
      text: 'text-indigo-800',
      border: 'border-indigo-200',
      iconBg: 'bg-indigo-600',
      accent: 'text-indigo-600',
    },
    iconName: 'KeyRound',
    whoNeedsIt: [
      'Company Directors and LLP designated partners for MCA statutory filings',
      'Contractors and vendors submitting bids on Central / State e-Procurement portals',
      'Authorized signatories for GST, Income Tax, and Customs icegate portals',
    ],
    keyDeliverables: [
      'Class 3 Digital Signature (Signing + Encryption options)',
      '1, 2, or 3-year validity issuance by licensed Certifying Authority',
      'High-security FIPS-compliant USB crypto token (ePass / Watchdata)',
      'Token driver installation and portal integration support',
    ],
    documentsRequired: [
      'Applicant PAN Card & Aadhaar Card (linked with mobile for OTP)',
      'Passport size photograph and active email address',
      'For organization DSC: Board resolution and entity registration proof',
    ],
    processTimeline: 'Same-day issuance (2–4 hours upon video KYC completion)',
  },
  {
    id: 'tax-audits',
    number: '06',
    title: 'Tax Audits',
    category: 'auditing',
    categoryLabel: 'Auditing and Compliance',
    shortDescription: 'Independent examination of books of accounts under Section 44AB of the Income Tax Act, Form 3CA/3CB and Form 3CD reporting.',
    fullDescription: 'Businesses and professionals exceeding turnover thresholds prescribed by the tax department must undergo systematic tax audit scrutiny. We coordinate independent audits, verify quantitative stock records, check disallowances under Section 40A, scrutinize depreciation schedules, and compile comprehensive Form 3CD disclosures before the statutory deadline.',
    accentColor: {
      bgLight: 'bg-cyan-50/60',
      badgeBg: 'bg-cyan-100',
      text: 'text-cyan-800',
      border: 'border-cyan-200',
      iconBg: 'bg-cyan-600',
      accent: 'text-cyan-600',
    },
    iconName: 'FileCheck2',
    whoNeedsIt: [
      'Businesses with annual turnover exceeding statutory thresholds (e.g. ₹1 Cr / ₹10 Cr under specific conditions)',
      'Professionals with gross receipts exceeding prescribed thresholds (e.g. ₹50 Lakhs / ₹75 Lakhs)',
      'Businesses declaring profits lower than presumptive taxation limits',
    ],
    keyDeliverables: [
      'Detailed audit of ledger accounts, journal entries, and bank statements',
      'Preparation of Statement of Particulars in Form 3CD',
      'Issuance of formal Tax Audit Report (Form 3CA or 3CB)',
      'Assistance in filing audit reports on the e-filing income tax portal',
    ],
    documentsRequired: [
      'Trial balance, Profit & Loss statement, and Balance Sheet',
      'Bank account statements, loan accounts, and interest certificates',
      'Fixed asset register, depreciation schedules, and tax payment receipts',
      'Prior year ITR and tax audit reports',
    ],
    processTimeline: 'Usually 7–15 working days depending on ledger volume',
  },
  {
    id: 'company-roc-filings',
    number: '07',
    title: 'Company ROC Filings',
    category: 'formation',
    categoryLabel: 'Business Formation and Registrations',
    shortDescription: 'Annual compliance filings with the Registrar of Companies (ROC), AOC-4 financial statements, MGT-7 returns, DIR-3 KYC, and event-based forms.',
    fullDescription: 'Every incorporated company and LLP is required by the Companies Act to maintain statutory registers, pass board resolutions, and submit annual filings to the Ministry of Corporate Affairs (MCA). We provide structured compliance management for Annual Accounts (AOC-4), Annual Returns (MGT-7/7A), Director KYC (DIR-3 KYC), Auditor Appointments (ADT-1), and changes in directorship or share capital.',
    accentColor: {
      bgLight: 'bg-purple-50/60',
      badgeBg: 'bg-purple-100',
      text: 'text-purple-800',
      border: 'border-purple-200',
      iconBg: 'bg-purple-600',
      accent: 'text-purple-600',
    },
    iconName: 'ShieldAlert',
    whoNeedsIt: [
      'Private Limited Companies, OPCs, and Public Limited entities',
      'Limited Liability Partnerships (LLP Form 11 & Form 8 compliance)',
      'Companies undergoing change of directors, registered office, or authorized capital',
    ],
    keyDeliverables: [
      'Preparation and e-filing of AOC-4 (Financial Statements) & MGT-7',
      'Annual Director KYC filing (DIR-3 KYC Web / e-Form)',
      'Drafting of Board Resolutions, Notice, and Directors’ Report',
      'Maintenance of Minutes Books and Statutory Registers advice',
    ],
    documentsRequired: [
      'Audited Financial Statements (Balance Sheet, P&L, Notes to Accounts)',
      'Auditor’s Report and Directors’ Report',
      'Shareholding pattern and list of shareholders as on AGM date',
      'Active DSC of managing director / authorized director and professional',
    ],
    processTimeline: 'Annual calendar alignment (typically filed within 30–60 days of AGM)',
  },
  {
    id: 'licences-fssai-labour-trade',
    number: '08',
    title: 'Licences — FSSAI, Labour and Trade',
    category: 'licences',
    categoryLabel: 'Licences and Digital Services',
    shortDescription: 'Statutory business licensing assistance covering FSSAI Food Safety permits, Shop & Establishment / Labour compliance, and Municipal Trade Licences.',
    fullDescription: 'Operating a lawful commercial establishment requires permissions from local municipal bodies and specialized regulators. We streamline applications for FSSAI Food Safety registrations and state licences, state Shops & Commercial Establishment Acts, Labour Welfare Fund compliance, and Municipal Trade Licences to ensure uninterrupted business operations.',
    accentColor: {
      bgLight: 'bg-orange-50/60',
      badgeBg: 'bg-orange-100',
      text: 'text-orange-800',
      border: 'border-orange-200',
      iconBg: 'bg-orange-600',
      accent: 'text-orange-600',
    },
    iconName: 'Award',
    whoNeedsIt: [
      'Food manufacturers, restaurants, cloud kitchens, and food distribution units (FSSAI)',
      'Retail shops, commercial offices, IT firms, and service setups (Shop & Est.)',
      'Commercial trades operating within municipal boundaries (Trade Licence)',
    ],
    keyDeliverables: [
      'FSSAI Basic Registration, State Licence, or Central Licence filing',
      'Shop & Commercial Establishment registration certificate',
      'Municipal Trade Licence documentation and department submission',
      'Timely renewal alerts to avoid administrative penalties',
    ],
    documentsRequired: [
      'Proof of business premises (Rent agreement + Electricity bill / Property tax receipt)',
      'Applicant identity & address proof (PAN, Aadhaar)',
      'Layout plan / list of food categories (for FSSAI)',
      'Fire NOC / Health trade certificate (where mandated by local civic bodies)',
    ],
    processTimeline: '7–20 working days depending on state municipal inspection rules',
  },
  {
    id: 'gst-return-filings',
    number: '09',
    title: 'GST Return Filings',
    category: 'taxation',
    categoryLabel: 'Taxation and Return Filings',
    shortDescription: 'Monthly and quarterly GSTR-1 outward supply reporting, GSTR-3B tax payment, GSTR-2B purchase reconciliation, and annual GSTR-9 returns.',
    fullDescription: 'Consistent GST compliance demands precise reconciliation between your sales registers, purchase invoices, and government portal auto-drafted records (GSTR-2B). We compile monthly/quarterly GSTR-1, compute net tax payable in GSTR-3B after optimizing eligible Input Tax Credit (ITC), reverse ineligible credits, and prepare Annual Return Form GSTR-9.',
    accentColor: {
      bgLight: 'bg-sky-50/60',
      badgeBg: 'bg-sky-100',
      text: 'text-sky-800',
      border: 'border-sky-200',
      iconBg: 'bg-sky-600',
      accent: 'text-sky-600',
    },
    iconName: 'ClipboardList',
    whoNeedsIt: [
      'Active GST-registered taxpayers under regular scheme (Monthly / QRMP)',
      'Composition scheme dealers filing quarterly CMP-08 and annual GSTR-4',
      'Firms facing ITC discrepancies, blocked credits, or GSTR-2A/2B notices',
    ],
    keyDeliverables: [
      'Outward sales validation and GSTR-1 upload',
      'Comprehensive Purchase Register vs. GSTR-2B reconciliation',
      'Form GSTR-3B preparation and electronic cash/credit ledger offsetting',
      'Annual Return GSTR-9 preparation and reconciliation advice',
    ],
    documentsRequired: [
      'Sales register with invoice numbers, HSN codes, and taxable values',
      'Purchase register with vendor GSTINs and invoice copies',
      'Bank statements reflecting tax payments and refunds',
    ],
    processTimeline: 'Monthly (11th & 20th) or quarterly regulatory schedules',
  },
  {
    id: 'statutory-audits',
    number: '10',
    title: 'Statutory Audits',
    category: 'auditing',
    categoryLabel: 'Auditing and Compliance',
    shortDescription: 'Rigorous examination of financial statements under the Companies Act to ensure true and fair view presentation for stakeholders and regulators.',
    fullDescription: 'The Companies Act mandates that every incorporated company must have its financial statements audited by an independent chartered accountant. We assist management in organizing ledger schedules, internal financial control (IFC) documentation, fixed asset physical verifications, and compliance with applicable Accounting Standards (AS / Ind AS) for a seamless statutory audit process.',
    accentColor: {
      bgLight: 'bg-rose-50/60',
      badgeBg: 'bg-rose-100',
      text: 'text-rose-800',
      border: 'border-rose-200',
      iconBg: 'bg-rose-600',
      accent: 'text-rose-600',
    },
    iconName: 'Scale',
    whoNeedsIt: [
      'All Private and Public Limited Companies registered in India',
      'Entities preparing for bank loan approvals, venture capital, or external audit',
      'Shareholders requiring independent assurance of financial health',
    ],
    keyDeliverables: [
      'Independent examination of financial books and internal controls',
      'Verification of balance sheet, profit and loss statement, and cash flow',
      'Preparation of Independent Auditor’s Report with CARO clauses if applicable',
      'Assistance in board presentation and regulatory documentation',
    ],
    documentsRequired: [
      'Complete trial balance and general ledgers for the fiscal year',
      'Bank reconciliation statements, fixed deposit receipts, and loan agreements',
      'Statutory compliance records (GST, TDS, PF, ESI payment challans)',
      'Prior year audited financial reports and management representation letters',
    ],
    processTimeline: 'Typically 10–25 working days depending on company size',
  },
];

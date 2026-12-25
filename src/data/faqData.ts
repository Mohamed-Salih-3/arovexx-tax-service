export interface FAQCategory {
  id: string;
  name: string;
  description: string;
  items: {
    question: string;
    answer: string;
  }[];
}

export const FAQ_CATEGORIES: FAQCategory[] = [
  {
    id: 'gst',
    name: 'GST Registration & Returns',
    description: 'Guidelines on GST registration requirements, return filing cycles, and Input Tax Credit.',
    items: [
      {
        question: 'Who is required to obtain GST registration?',
        answer: 'GST registration is mandatory for businesses exceeding the statutory annual aggregate turnover threshold (generally ₹40 lakhs for goods and ₹20 lakhs for services, with lower limits in special category states). It is also mandatory irrespective of turnover for interstate suppliers, e-commerce operators and sellers, non-resident taxable persons, and those liable to pay tax under Reverse Charge Mechanism (RCM).',
      },
      {
        question: 'What is the difference between GSTR-1 and GSTR-3B?',
        answer: 'GSTR-1 is a statement of outward supplies (sales) made during the month or quarter, detailing invoice-level transactions, debit/credit notes, and HSN summaries. GSTR-3B is a monthly summary return where you declare total sales value, eligible Input Tax Credit (ITC), reverse charge liability, and discharge the net tax payable through the electronic cash or credit ledger.',
      },
      {
        question: 'What is Input Tax Credit (ITC) reconciliation with GSTR-2B?',
        answer: 'GSTR-2B is an auto-drafted, static ITC statement generated on the GST portal based on the sales returns filed by your suppliers. Under GST rules, taxpayers are strictly permitted to claim ITC only if the invoice is reflected in their GSTR-2B statement and the physical tax has been remitted to the government by the supplier.',
      },
      {
        question: 'What happens if a GST return is filed after the due date?',
        answer: 'Late filing attracts a statutory late fee under the CGST and SGST Acts (typically ₹50 per day for normal returns and ₹20 per day for nil returns, subject to prescribed maximum caps), along with interest at 18% per annum on the unpaid tax liability computed from the day following the due date.',
      },
    ],
  },
  {
    id: 'income-tax',
    name: 'Income Tax Return (ITR) Filing',
    description: 'Guidance on choosing the right ITR form, reconciliation with AIS/TIS, and e-verification.',
    items: [
      {
        question: 'Why is it important to file an Income Tax Return even if tax has been deducted as TDS?',
        answer: 'TDS is merely advance tax withholding by payers. Filing your ITR is the only official mechanism to declare your total income across all heads, compute applicable deductions (under Chapter VI-A), reconcile taxes paid, and claim refunds for excess deductions or carry forward business and capital losses to future assessment years.',
      },
      {
        question: 'What are AIS (Annual Information Statement) and TIS (Taxpayer Information Summary)?',
        answer: 'AIS is a comprehensive report maintained by the Income Tax Department that aggregates high-value financial transactions including bank interest, dividends, mutual fund purchases/redemptions, stock trades, foreign remittances, and property deals. TIS is a distilled summary derived from AIS. Reconciling your books with AIS before filing is vital to avoid departmental discrepancy notices.',
      },
      {
        question: 'Which ITR form should a business proprietor or freelancer file?',
        answer: 'Freelancers and professionals opting for presumptive taxation under Section 44ADA typically file Form ITR-4 (Sugam). Small business traders opting for Section 44AD also use ITR-4. If maintaining regular books of accounts with audited accounts or claiming non-presumptive expenses, Form ITR-3 is required.',
      },
      {
        question: 'How do I e-verify my Income Tax Return after submission?',
        answer: 'Submitting your ITR online is incomplete without verification within the statutory timeframe (currently 30 days). E-verification can be completed seamlessly using Aadhaar OTP, Net Banking login, Pre-validated Bank Account EVC, or Demat Account EVC. Alternatively, a signed physical ITR-V can be sent to CPC Bengaluru.',
      },
    ],
  },
  {
    id: 'tds',
    name: 'TDS Return Filings',
    description: 'Withholding rules, quarterly deposit requirements, and TRACES compliance.',
    items: [
      {
        question: 'What is TAN and who is required to obtain it?',
        answer: 'TAN (Tax Deduction and Collection Account Number) is a unique 10-digit alphanumeric code mandatory for all persons and entities responsible for deducting or collecting tax at source (TDS/TCS). It must be quoted on all TDS challans, returns, and Form 16/16A certificates issued to deductees.',
      },
      {
        question: 'What are the main quarterly TDS return forms?',
        answer: 'The primary forms are: Form 24Q for salaries paid to employees; Form 26Q for non-salary domestic payments (such as contractor charges u/s 194C, professional fees u/s 194J, rent u/s 194I, commission u/s 194H); Form 27Q for payments made to non-residents; and Form 27EQ for Tax Collected at Source (TCS).',
      },
      {
        question: 'What is the penalty for late filing of TDS quarterly statements?',
        answer: 'Late filing of a TDS statement attracts a mandatory fee of ₹200 per day under Section 234E for every day the default continues, capped at the total tax deductible for that quarter. In addition, an assessing officer may levy penalties under Section 271H ranging from ₹10,000 to ₹1,00,000.',
      },
    ],
  },
  {
    id: 'incorporation-roc',
    name: 'Company Incorporation & ROC Filings',
    description: 'Corporate structures, SPICe+ filing, annual compliance, and Director KYC.',
    items: [
      {
        question: 'What are the minimum requirements to incorporate a Private Limited Company?',
        answer: 'A Private Limited Company requires a minimum of two directors and two shareholders (a director can also be a shareholder). At least one director must be a resident of India. The company must also have a registered office address within India with valid utility proof and landlord consent.',
      },
      {
        question: 'What are the mandatory annual filings for an incorporated company with the ROC?',
        answer: 'Every active company must file Form AOC-4 (audited balance sheet and profit & loss statement) within 30 days of its Annual General Meeting (AGM) and Form MGT-7 or MGT-7A (Annual Return) within 60 days of the AGM. In addition, all directors must file DIR-3 KYC annually on or before September 30th to keep their DIN active.',
      },
      {
        question: 'Can an inactive company be kept open without filing ROC forms?',
        answer: 'No. Non-filing of ROC returns attracts severe daily penalties (₹100 per day per form without an upper ceiling) and risks director disqualification for up to 5 years under Section 164(2). If a company has no business operations, it should either apply for Dormant status under Section 455 or file for strike-off via Form STK-2.',
      },
    ],
  },
  {
    id: 'dsc',
    name: 'Digital Signature Certificates (DSC)',
    description: 'Class 3 tokens, validity periods, e-token hardware, and portal signing.',
    items: [
      {
        question: 'What is a Class 3 Digital Signature Certificate?',
        answer: 'A Class 3 DSC is the highest assurance digital identity issued by Certifying Authorities (CAs) licensed by the Controller of Certifying Authorities (CCA). It incorporates cryptographic key pairs stored on a tamper-resistant USB cryptographic token (such as ePass2003 or Watchdata ProxKey) and is mandatory for MCA, GST, e-Tendering, and trademark portals.',
      },
      {
        question: 'What is the difference between Signing-only and Combo (Signing + Encryption) DSC?',
        answer: 'A "Signing-only" DSC is used to authenticate identity and sign electronic PDF documents, forms, and portal returns. A "Signing + Encryption" combo DSC includes a second certificate used to encrypt confidential tender bid documents on e-procurement portals so that bid contents remain sealed until official opening.',
      },
      {
        question: 'How long is a DSC valid, and can it be renewed?',
        answer: 'DSCs are typically issued with 1-year, 2-year, or 3-year validity. Once expired, the certificate cannot be extended; a new certificate must be generated following updated KYC verification and downloaded onto an existing or new compliant USB token.',
      },
    ],
  },
  {
    id: 'licences',
    name: 'FSSAI, Labour & Trade Licences',
    description: 'Food safety approvals, Shop & Establishment registrations, and Municipal Trade Permits.',
    items: [
      {
        question: 'What are the different types of FSSAI Food Licences?',
        answer: 'FSSAI categorizes food business operators (FBOs) into three tiers: 1) Basic FSSAI Registration for small food businesses with turnover up to ₹12 lakhs; 2) State FSSAI Licence for mid-sized manufacturers, restaurants, and traders with turnover between ₹12 lakhs and ₹20 crores; and 3) Central FSSAI Licence for large manufacturers, importers, 100% EOUs, and multi-state operators.',
      },
      {
        question: 'What is a Shop & Commercial Establishment Certificate?',
        answer: 'This is a mandatory state-level registration under the respective State Shops and Establishments Act. It regulates operating hours, employee leaves, holidays, working conditions, and wage payments. It serves as essential primary proof of commercial existence for opening current bank accounts.',
      },
      {
        question: 'Who needs a Municipal Trade Licence?',
        answer: 'A Trade Licence is permission granted by the local municipal corporation or urban local council permitting a business to carry on specific commercial trades within designated geographic areas, ensuring safety, health standards, and fire regulation adherence.',
      },
    ],
  },
  {
    id: 'audits',
    name: 'Tax Audit & Statutory Audit',
    description: 'Section 44AB threshold requirements, Form 3CD disclosures, and corporate audit obligations.',
    items: [
      {
        question: 'What is the primary difference between a Tax Audit and a Statutory Audit?',
        answer: 'A Statutory Audit is mandated by the Companies Act, 2013 for all companies to ensure financial statements provide a true and fair view to shareholders and the public. A Tax Audit is mandated by Section 44AB of the Income Tax Act, 1961 for businesses or professionals exceeding prescribed gross turnover thresholds to verify taxable income and deductions reported to the tax authority.',
      },
      {
        question: 'What documents and schedules are reported in Form 3CD for a Tax Audit?',
        answer: 'Form 3CD is a detailed 44-clause statement disclosing accounting methods, valuation of closing stock, depreciation claims, payments to related parties under Section 40A(2)(b), cash payments exceeding ₹10,000 under Section 40A(3), TDS deduction compliance, and prior period adjustments.',
      },
    ],
  },
];

export const DOCUMENT_CHECKLIST_DATA = [
  {
    category: 'Identity & Address Proofs',
    items: [
      { id: 'pan', label: 'PAN Card of Applicant / Business Entity', required: true, note: 'Mandatory for all statutory registrations and returns' },
      { id: 'aadhaar', label: 'Aadhaar Card (linked to mobile for OTP verification)', required: true, note: 'Required for eKYC and instant e-verification' },
      { id: 'voter-pp', label: 'Passport / Voter ID / Driving Licence (Directors/Partners)', required: false, note: 'Required as secondary identity proof for MCA incorporation' },
      { id: 'photo', label: 'Passport Size Photograph (Recent color photograph)', required: true, note: 'For KYC files and licence applications' },
    ],
  },
  {
    category: 'Business Premises & Registered Office',
    items: [
      { id: 'utility', label: 'Recent Electricity / Water Bill (not older than 2 months)', required: true, note: 'Must clearly show full premise address' },
      { id: 'rent-agree', label: 'Registered Rent Agreement / Lease Deed', required: true, note: 'If premise is rented or leased' },
      { id: 'noc', label: 'Landlord No-Objection Certificate (NOC)', required: true, note: 'Signed consent permitting commercial use' },
      { id: 'prop-tax', label: 'Property Tax Receipt / Ownership Title Deed', required: false, note: 'Required if premises are self-owned' },
    ],
  },
  {
    category: 'Financial & Banking Records',
    items: [
      { id: 'bank-stmt', label: 'Bank Statements for the entire financial period', required: true, note: 'PDF with narration or bank branch stamp' },
      { id: 'cancel-chq', label: 'Cancelled Cheque Leaf with printed account holder name', required: true, note: 'For bank account verification in GST & MSME' },
      { id: 'sales-reg', label: 'Sales Invoices / Sales Register (with HSN codes & GST rates)', required: true, note: 'For monthly GST returns and ITR books' },
      { id: 'purch-reg', label: 'Purchase Invoices / Purchase Register', required: true, note: 'For input credit reconciliation with GSTR-2B' },
      { id: 'prior-itr', label: 'Prior Year Audited Financials & ITR Acknowledgments', required: false, note: 'Useful for carry forward losses and opening balances' },
    ],
  },
];

export const COMPLIANCE_TIPS = [
  {
    title: 'Reconcile Purchase Books with GSTR-2B Monthly',
    description: 'Ensure every supplier has uploaded their invoice and filed GSTR-1 before claiming Input Tax Credit. Ineligible claims can attract interest and department scrutiny.',
    tag: 'GST Best Practice',
  },
  {
    title: 'Cross-Check Income with AIS & Form 26AS',
    description: 'Never file your ITR based solely on Form 16. Verify bank interest, dividend payouts, and mutual fund gains recorded in your AIS on the tax portal.',
    tag: 'Income Tax',
  },
  {
    title: 'Deposit TDS by the 7th of Every Following Month',
    description: 'TDS deducted during any calendar month must be remitted via government challans by the 7th of the subsequent month (30th April for March deductions) to avoid interest.',
    tag: 'TDS Filing',
  },
  {
    title: 'Complete Annual Director KYC (DIR-3 KYC) by September',
    description: 'Directors must complete web or e-form KYC annually. Failing to do so deactivates the Director Identification Number (DIN) with a late penalty.',
    tag: 'MCA Compliance',
  },
  {
    title: 'Maintain Organized Digital Copies of Invoices & Vouchers',
    description: 'Retain physical and scanned tax records for at least 6–8 financial years as mandated by tax and corporate statutes to support audit queries.',
    tag: 'Record Keeping',
  },
];

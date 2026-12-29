export interface Service {
  slug: string;
  name: string;
  short: string;
  summary: string;
  intro: string;
  items: string[];
  icon: string;
  guide?: string;
}

export const services: Service[] = [
  {
    slug: 'business-setup',
    name: 'Business Setup',
    short: 'RJSC incorporation, Trade Licence, TIN & BIN',
    summary: 'Launch properly from day one with RJSC incorporation, MoA/AoA drafting, trade licence, e-TIN, VAT/BIN and corporate bank account support.',
    intro: 'End-to-end registration support so your company launches legally, quickly, and with the right licences in place from day one.',
    items: [
      'RJSC name clearance & Private Limited Company incorporation',
      'Memorandum & Articles of Association (MoA / AoA) drafting support',
      'City Corporation Trade Licence, e-TIN & VAT/BIN registration',
      'Corporate bank account documentation & opening coordination',
      'BIDA / IRC / ERC guidance where applicable for commercial operations',
    ],
    icon: '<path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"/>',
    guide: 'company-setup-checklist',
  },
  {
    slug: 'accounting',
    name: 'Client Accounting Services',
    short: 'Bookkeeping, reconciliation & MIS reports',
    summary: 'Monthly bookkeeping, bank reconciliations, AP/AR tracking, management reports and clean year-end financial statement preparation.',
    intro: 'Reliable, day-to-day bookkeeping and clear financial reporting that gives founders an accurate picture of cash flow and profitability.',
    items: [
      'Monthly transaction recording & chart of accounts setup',
      'Bank, mobile-wallet & credit-card reconciliations',
      'Accounts payable (AP) & accounts receivable (AR) tracking',
      'Monthly MIS, profit & loss, and balance sheet reporting',
      'Clean year-end financial statement compilation (non-audit)',
    ],
    icon: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h4"/>',
  },
  {
    slug: 'tax',
    name: 'Tax Compliance & Advisory',
    short: 'Corporate & personal returns, TDS/VDS',
    summary: 'Company and personal income tax returns, monthly TDS/VDS withholding, tax planning, DTAA guidance and NBR assessment representation.',
    intro: 'Practical direct-tax compliance and planning under Bangladesh income tax law so you claim eligible deductions and avoid penalties.',
    items: [
      'Company & individual annual income tax return preparation & filing',
      'e-TIN registration & profile updates on NBR portals',
      'Monthly withholding tax (TDS / VDS) calculation & deposit tracking',
      'Practical tax planning & cross-border DTAA guidance',
      'NBR notice replies, assessment representation & appeals support',
    ],
    icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M9 15l2 2 4-4"/>',
    guide: 'withholding-tax-basics',
  },
  {
    slug: 'vat',
    name: 'VAT Compliance & Advisory',
    short: 'BIN registration, Mushak-9.1 & registers',
    summary: 'VAT/BIN registration, monthly Mushak-9.1 submissions, statutory Mushak registers, input-output optimization and adjustment claims.',
    intro: 'Structured monthly VAT filing and Mushak record-keeping designed to keep your input credits protected and submissions on time.',
    items: [
      'VAT / BIN registration & business activity updates',
      'Monthly Mushak-9.1 return preparation & online submission',
      'Statutory Mushak registers (6.1, 6.2, 6.3, 6.6 & related books)',
      'Input-output tax review & credit optimization',
      'VAT refund, adjustment claims & NBR compliance review assistance',
    ],
    icon: '<path d="M4 2v20l3-2 2 2 3-2 3 2 2-2 3 2V2l-3 2-2-2-3 2-3-2-2 2-3-2Z"/><path d="M8 9h8M8 13h6"/>',
    guide: 'monthly-vat-essentials',
  },
  {
    slug: 'financial-advisory',
    name: 'Financial Advisory',
    short: 'Budgeting, forecasting & cash-flow planning',
    summary: 'Budgeting, rolling cash-flow forecasts, profitability analysis, bank/investor business plans and practical expansion advisory.',
    intro: 'Forward-looking financial analysis for business owners preparing to grow, raise funds, or improve margins.',
    items: [
      'Annual budgeting & rolling 12-month cash-flow forecasting',
      'Unit economics, pricing & profitability reviews',
      'Financial projections for banks, partners, or investors',
      'Working-capital & expense discipline recommendations',
      'Expansion, entity-structuring & break-even advisory',
    ],
    icon: '<path d="m3 17 6-6 4 4 8-8"/><path d="M17 7h4v4"/>',
  },
  {
    slug: 'payroll',
    name: 'Employment & Payroll',
    short: 'Payroll, Labour Act, HR & EOR support',
    summary: 'Salary sheets, payroll tax deductions, appointment letters, HR files, PF/gratuity guidance and Bangladesh Labour Act compliance.',
    intro: 'Accurate monthly payroll and compliant HR documentation for local teams and remote employers hiring in Bangladesh.',
    items: [
      'Monthly payroll processing, payslips & salary-sheet preparation',
      'Employee salary tax (TDS) calculation & compliance',
      'Appointment letters, NDAs & core HR policy documentation',
      'Provident Fund (PF), gratuity & Bangladesh Labour Act guidance',
      'Remote-team onboarding & ongoing employer compliance support',
    ],
    icon: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3.1-6 7-6s7 2.5 7 6M16 11h6M19 8v6"/>',
    guide: 'payroll-file-checklist',
  },
  {
    slug: 'corporate-secretarial',
    name: 'Corporate Secretarial',
    short: 'Annual filings, minutes & share changes',
    summary: 'RJSC annual returns, board resolutions and meeting minutes, share transfers, director changes and statutory register upkeep.',
    intro: 'Keep your statutory records current with RJSC as shareholders, directors, or paid-up capital evolve.',
    items: [
      'RJSC annual return filings (Schedule X & AGM documentation)',
      'Board resolutions, minutes & statutory register maintenance',
      'Share transfers, allotments & director appointment/resignation filings',
      'Registered address or company-name change amendments',
      'Annual licence renewal calendar & deadline reminders',
    ],
    icon: '<path d="M12 3 4 7v5c0 5 3.4 8.5 8 9 4.6-.5 8-4 8-9V7l-8-4Z"/><path d="M9 12h6"/>',
  },
  {
    slug: 'virtual-office',
    name: 'Virtual Office',
    short: 'Dhaka address, mail & record handling',
    summary: 'A credible Dhaka business address with mail handling, registered-office support, document archiving and meeting coordination.',
    intro: 'A professional Dhaka business address and document-handling desk for lean startups and remote teams.',
    items: [
      'Credible Dhaka business & correspondence address (Middle Badda)',
      'Official mail, courier & government notice reception + alerts',
      'Registered-office correspondence support',
      'Organized physical storage for statutory books & Mushak files',
      'On-request meeting room & local coordination support',
    ],
    icon: '<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/>',
  },
];

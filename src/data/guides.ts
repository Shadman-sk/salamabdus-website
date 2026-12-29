export interface Guide {
  slug: string;
  tag: string;
  title: string;
  summary: string;
  intro: string;
  ordered: boolean;
  items: string[];
  service: string;
}

export const guides: Guide[] = [
  {
    slug: 'company-setup-checklist',
    tag: 'Business Setup',
    title: 'Company setup checklist in Bangladesh: RJSC to bank account',
    summary: 'Name clearance, MoA/AoA drafting, incorporation, trade licence, e-TIN, VAT/BIN registration and opening your corporate bank account.',
    intro: 'Typical sequence for incorporating a Private Limited Company in Dhaka, from name clearance through operational readiness.',
    ordered: true,
    items: [
      'Reserve your company name via RJSC Name Clearance',
      'Prepare the MoA, AoA, director NID/passport copies & capital details',
      'Submit incorporation & receive the Certificate of Incorporation',
      'Obtain the Trade Licence, company e-TIN & VAT/BIN registration',
      'Open a corporate bank account & activate your monthly compliance calendar',
    ],
    service: 'business-setup',
  },
  {
    slug: 'monthly-vat-essentials',
    tag: 'VAT & BIN',
    title: 'Monthly VAT & Mushak-9.1 filing essentials for SMEs',
    summary: 'Key invoice rules, Mushak registers to maintain, and how to avoid late-filing penalties.',
    intro: 'Simple monthly habits that keep VAT-registered SMEs compliant with NBR deadlines.',
    ordered: false,
    items: [
      'Issue compliant Mushak-6.3 tax invoices on every taxable supply',
      'Keep purchase (Mushak-6.1) and sales (Mushak-6.2) registers reconciled weekly',
      'Track VDS (Mushak-6.6) certificates issued to and received from clients and vendors',
      'Review input-tax credit eligibility before finalizing your return',
      'File Mushak-9.1 on time every month (even nil returns) to avoid penalties',
    ],
    service: 'vat',
  },
  {
    slug: 'withholding-tax-basics',
    tag: 'Income Tax',
    title: 'TDS & withholding tax basics every founder should know',
    summary: 'When to deduct tax at source on vendor bills, rent and salaries, and what to keep on file.',
    intro: 'Key reminders for businesses paying vendors, landlords, contractors and salaried employees in Bangladesh.',
    ordered: false,
    items: [
      'Verify applicable deduction rates before releasing supplier or service payments',
      'Deduct monthly salary tax on taxable employees under current Finance Act slabs',
      'Deposit withheld amounts via treasury challan / e-payment on schedule',
      'Collect and preserve vendor TIN / PSR proofs to prevent disallowances',
      'File periodic withholding tax returns accurately with NBR',
    ],
    service: 'tax',
  },
  {
    slug: 'payroll-file-checklist',
    tag: 'HR & Payroll',
    title: 'Bangladesh Labour Act payroll & HR file checklist',
    summary: 'Appointment letters, monthly salary sheets, tax deductions, and statutory leave/PF records.',
    intro: 'Core records growing teams should keep in place to stay aligned with Bangladesh Labour Act rules.',
    ordered: false,
    items: [
      'Signed appointment letters & clear job descriptions for every employee',
      'Attendance, leave registers & transparent monthly salary sheets',
      'Itemized payslips showing gross pay, allowances, deductions & net salary',
      'Written HR policy covering working hours, leave, notice & gratuity/PF rules',
      'Annual employee income tax statements & festival bonus schedules',
    ],
    service: 'payroll',
  },
];

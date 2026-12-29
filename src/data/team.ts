import type { ImageMetadata } from 'astro';
import nihal from '../assets/photos/founder.jpg';
import akber from '../assets/photos/cofounder.jpg';
import tanvir from '../assets/photos/director.jpg';
import taseen from '../assets/photos/senior-consultant.jpg';

export const team: { name: string; role: string; photo: ImageMetadata; bio: string }[] = [
  {
    name: 'Abdus Salam Nihal',
    role: 'Founder',
    photo: nihal,
    bio: 'Leads client relationships, accounting operations, tax and VAT compliance delivery, and day-to-day founder support.',
  },
  {
    name: 'Md. Akber Hossain Khan, FCA',
    role: 'Consultant',
    photo: akber,
    bio: 'Fellow Chartered Accountant (Bangladesh) and NUS alumnus experienced in FDI, cross-border BPO, taxation and corporate advisory.',
  },
  {
    name: 'Md. Tanvir Ahmed',
    role: 'Consultant',
    photo: tanvir,
    bio: 'Oversees business setup workflows, regulatory filings, client onboarding and operational execution.',
  },
  {
    name: 'Taseen Srejon',
    role: 'Consultant',
    photo: taseen,
    bio: 'Supports bookkeeping, monthly tax and VAT reconciliations, payroll coordination and statutory documentation.',
  },
];

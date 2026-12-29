export const site = {
  name: 'SALAMABDUS',
  url: 'https://salamabdus.com',
  title: 'SALAMABDUS | Accounting, Tax, VAT, HR & Business Consultancy in Bangladesh',
  description:
    'Plain-language accounting, bookkeeping, income tax, VAT/Mushak, payroll, RJSC business setup, corporate secretarial, financial advisory and virtual office consultancy in Bangladesh.',
  // Change the email here once a mailbox such as info@salamabdus.com is active.
  email: 'nihal.aiub@gmail.com',
  phone: '+8801680007513',
  phoneLabel: '+880 1680-007513',
  whatsapp: '8801680007513',
  address: 'Venus Complex, 2nd Floor, Kha-199/3-4, Pragati Sarani, Middle Badda, Badda PS, Dhaka-1212, Bangladesh',
  maps: 'https://maps.google.com/?q=Venus+Complex+Pragati+Sarani+Middle+Badda+Dhaka+1212',
};

export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { label: 'Who We Are', href: '/#about' },
  { label: 'How It Works', href: '/#how' },
  { label: 'Guides', href: '/#guides' },
  { label: 'Team', href: '/#team' },
  { label: 'Contact', href: '/#contact' },
];

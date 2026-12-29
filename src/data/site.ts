export const site = {
  name: 'SALAMABDUS',
  url: 'https://salamabdus.com',
  // Change the email here once a mailbox such as info@salamabdus.com is active.
  email: 'nihal.aiub@gmail.com',
  phone: '+8801680007513',
  phoneLabel: '+880 1680-007513',
  whatsapp: '8801680007513',
  maps: 'https://maps.google.com/?q=Venus+Complex+Pragati+Sarani+Middle+Badda+Dhaka+1212',
};

export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

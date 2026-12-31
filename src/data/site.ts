// Site-wide facts for a fictional company. Replace these with your own.

// Phone numbers to tel:/WhatsApp links.
export const tel = (n: string) => `tel:${n.replace(/\s/g, '')}`;
export const whatsapp = (n: string) => `https://wa.me/234${n.replace(/\s/g, '').replace(/^0/, '')}`;

export const site = {
  name: 'Sunbird Health',
  shortName: 'Sunbird HMO',
  tagline: 'Good cover, close by',
  url: 'https://hmo.example.com',
  // false hides every page from search engines (robots meta tag and robots.txt).
  searchEngines: false,
  description:
    'Sunbird Health is a fictional Nigerian HMO used to demonstrate this website: health plans for organisations and students, with a searchable provider directory.',
  phones: {
    primary: '0800 000 0000',
    support: ['0800 000 0001', '0800 000 0002', '0800 000 0003'],
    whatsapp: '0800 000 0001',
  },
  email: 'hello@example.com' as string | null,
  careersEmail: 'careers@example.com',
  departments: [
    { name: 'Underwriting', text: 'Plans, benefits and cover for your organisation', email: 'underwriting@example.com', phones: ['0800 000 0004'] },
    { name: 'Client Services', text: 'New business, proposals and help with your account', email: 'clients@example.com', phones: ['0800 000 0005'] },
  ],
  callCentreEmail: 'authorisations@example.com',
  callCentreHours: '24 hours a day, 7 days a week',
  hours: [
    { days: 'Monday to Friday', time: '9:00am – 5:00pm' },
    { days: 'Saturday and Sunday', time: 'Closed' },
  ],
  headOffice: {
    name: 'Head Office',
    lines: ['1 Sample Street', 'Abuja'],
    phones: ['0800 000 0000', '0800 000 0001'],
  },
};

export type NavItem = { label: string; href: string; children?: NavItem[] };

export const nav: NavItem[] = [
  {
    label: 'About',
    href: '/about/',
    children: [
      { label: 'About Sunbird', href: '/about/' },
      { label: 'Board of Directors', href: '/about/board/' },
      { label: 'Management team', href: '/about/team/' },
      { label: 'Our staff', href: '/about/staff/' },
    ],
  },
  { label: 'Health plans', href: '/plans/' },
  { label: 'Services', href: '/services/' },
  { label: 'Find a provider', href: '/providers/' },
  { label: 'News', href: '/news/' },
  { label: 'Careers', href: '/careers/' },
  { label: 'Contact', href: '/contact/' },
];

// Regions without an office (address: null) show the region name and phone numbers only.
export type Office = { name: string; address: string | null; phones: string[] };

export const offices: Office[] = [
  { name: 'Head Office and call centre, Abuja', address: '1 Sample Street, Abuja', phones: ['0800 000 0000', '0800 000 0001'] },
  { name: 'Lagos Zonal Office', address: '2 Sample Road, Lagos', phones: ['0800 000 0006'] },
  { name: 'Kano Zonal Office', address: '3 Sample Close, Kano', phones: ['0800 000 0007'] },
  { name: 'Enugu', address: null, phones: ['0800 000 0008'] },
];

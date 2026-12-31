// Home page content (sample).

export const hero = {
  title: 'Health cover your staff will use.',
  lead: 'Health plans for organisations and their staff, with a network of healthcare providers across Nigeria.',
};

// Audience "doors" – where each type of visitor should go first.
export const audiences = [
  { title: 'For employers', text: 'Group cover for your staff and their families, with six plans to choose from.', href: '/plans/#corporate', action: 'See corporate plans' },
  { title: 'Already a member', text: 'Find a provider in our network, or reach our team for help with your cover.', href: '/providers/', action: 'Find a provider' },
  { title: 'For students', text: 'Cover under the Tertiary Institutions Social Health Insurance Programme (TISHIP).', href: '/plans/#tiship', action: 'About TISHIP' },
];

export const stats = [
  { value: '10,000+', label: 'enrollees (sample figure)' },
  { value: '500+', label: 'healthcare providers (sample figure)' },
  { value: '24/7', label: 'call centre' },
];

export const about = {
  title: 'Cover that is easy to understand',
  body: [
    'Sunbird Health is a fictional company. Its people, prices and providers are invented so that this website can be shown in public.',
    'The pages, layouts and tools are real and ready to be filled with your own content.',
  ],
  person: { name: 'Sample Person One', role: 'Managing Director/CEO' },
};

// Services list lives in services.ts.
export { servicesList as services } from './services';

export const reasons = [
  { title: 'Cover that fits your organisation', text: 'Six plans with clear yearly premiums.' },
  { title: 'A wide provider network', text: 'Providers across the country, so you can get care wherever you are.' },
  { title: 'No waiting period', text: 'Staff can use their cover as soon as they are registered.' },
  { title: 'Help at any hour', text: 'A call centre that is open day and night.' },
];

// Enrolment steps live in plans.ts (enrolSteps).
export { enrolSteps as steps } from './plans';

export const plans = [
  { id: 'corporate', title: 'Corporate', text: 'For organisations, associations and groups, including small businesses: six plans covering your people, their spouses and children.' },
  { id: 'tiship', title: 'TISHIP', text: 'The Tertiary Institutions Social Health Insurance Programme provides health cover for students in Nigerian tertiary institutions.' },
];

export const testimonials = [
  { quote: 'This is a sample testimonial. Replace it with a real one, with the person’s permission.', name: 'Sample member', image: 'person-8' },
  { quote: 'A second sample testimonial, shown without a photo.', name: 'Sample enrollee', image: null },
];

export const faqs = [
  { q: 'What types of health plans do you offer?', a: 'Six corporate plans for organisations, associations and groups, and TISHIP cover for students.' },
  { q: 'How do I find a provider in your network?', a: 'Use the Find a provider page, or call our support team and we will help you find one near you.' },
  { q: 'How long does it take for my cover to start?', a: 'There is no waiting period. You can use your cover as soon as you are registered.' },
  { q: 'What do I show when I visit a provider?', a: 'Show your enrollee ID card or give your policy number.' },
  { q: 'Can I change my provider?', a: 'Yes. You choose a primary provider when you register, and can ask to switch later.' },
  { q: 'What should I do in an emergency?', a: 'Go to the nearest hospital or health facility, even if it isn’t in our network, then call our call centre.' },
];

// Home page logo carousel. `url` is optional.
export const partners: { name: string; file: string; url?: string }[] = [
  { name: 'Sample Bank', file: 'partner-1' },
  { name: 'Sample University', file: 'partner-2' },
  { name: 'Sample Foods', file: 'partner-3' },
  { name: 'Sample Energy', file: 'partner-4' },
  { name: 'Sample Logistics', file: 'partner-5' },
  { name: 'Sample Farms', file: 'partner-6' },
];

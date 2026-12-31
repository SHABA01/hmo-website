// Services page content, grouped by when a member meets each service.
// `short` is the one-line version used on the home page.

export type Service = { id: string; title: string; short: string; text: string; image: string };

export const servicesIntro =
  'We go beyond traditional health insurance. Your health deserves more than cover: it deserves care that counts.';

export const stayingWell = {
  title: 'Helping your staff stay well',
  lead: 'We bring health checks and health talks to our client companies, so problems are caught early and staff know how to look after themselves.',
  services: [
    {
      id: 'screenings',
      title: 'Health screenings',
      short: 'Regular check-ups and screenings for a range of health conditions, including medical checks we run at our client companies.',
      text: 'Regular check-ups and screenings for a range of health conditions. We run medical checks at our client companies at intervals, and every client is entitled to an annual medical check. What it covers depends on your plan.',
      image: 'health-check-1',
    },
    {
      id: 'education',
      title: 'Health education',
      short: 'Health talks and sensitisation programmes at our client companies that promote healthy lifestyles and prevent disease.',
      text: 'Health talks and sensitisation programmes at our client companies and TISHIP institutions that promote healthy lifestyles and prevent disease.',
      image: 'health-talk',
    },
    {
      id: 'wellness',
      title: 'Wellness programmes',
      short: 'Initiatives that promote healthy living and prevent illness.',
      text: 'Initiatives that promote healthy living and prevent illness. Our provider network includes gyms as well as clinics.',
      image: 'health-check-2',
    },
  ] as Service[],
};

export const gettingCare = {
  title: 'Care when you need it',
  services: [
    {
      id: 'network',
      title: 'A nationwide provider network',
      short: 'Managing a nationwide network of healthcare providers.',
      text: 'Hospitals and clinics, eye and dental clinics, diagnostic centres, gyms and more. Use your primary provider or any other in your plan’s bands, and switch whenever you need to.',
      image: 'provider-network',
    },
    {
      id: 'diagnostics',
      title: 'Diagnostic services',
      short: 'Laboratory investigations, imaging and other diagnostic tests.',
      text: 'Laboratory investigations, imaging and other diagnostic tests, at providers and diagnostic centres in our network.',
      image: 'lab',
    },
    {
      id: 'disease-management',
      title: 'Disease management',
      short: 'Programmes that help members manage chronic conditions.',
      text: 'Programmes that help members manage chronic conditions.',
      image: 'disease-management',
    },
  ] as Service[],
  callCentre: {
    title: 'A call centre that never closes',
    text: 'Call or WhatsApp us any time, day or night, for questions, complaints or an emergency. You can also email us.',
  },
};

export const behindTheScenes = {
  title: 'Behind the scenes',
  lead: 'Two things your staff never see, but rely on every time they visit a provider.',
  network: {
    id: 'network-management',
    title: 'Provider network management',
    short: 'Managing a nationwide network of healthcare providers.',
    text: 'Our Provider Management team checks every provider before it joins, and keeps checking after.',
    checks: [
      { title: 'Credentials', text: 'Registration, facility and professional licences, staff qualifications and services offered.' },
      { title: 'Facility assessment', text: 'An inspection of infrastructure, patient safety, infection prevention, record keeping and emergency response.' },
      { title: 'Agreed tariffs', text: 'Charges for consultations, investigations, medicines, procedures and admissions are agreed in a signed provider agreement.' },
      { title: 'Ongoing review', text: 'We monitor service delivery, complaints, claims quality and compliance, and review providers periodically.' },
    ],
  },
  claims: {
    id: 'claims',
    title: 'Claims processing',
    short: 'Processing and payment of our providers’ claims, with a four-week turnaround.',
    figure: '4 weeks',
    text: 'Providers send their claims straight to us. We check each one against the treatment given and any authorisation code, then pay it.',
  },
};

// Flat list for the home page "More than cover" section (keeps its original order and images).
const [screenings, education, wellness] = stayingWell.services;
const [, diagnostics, diseaseManagement] = gettingCare.services;
export const servicesList = [
  { title: screenings.title, text: screenings.short, image: screenings.image },
  { title: education.title, text: education.short, image: education.image },
  { title: diagnostics.title, text: diagnostics.short, image: diagnostics.image },
  { title: behindTheScenes.claims.title, text: behindTheScenes.claims.short, image: 'claims' },
  { title: behindTheScenes.network.title, text: behindTheScenes.network.short, image: 'provider-network' },
  { title: diseaseManagement.title, text: diseaseManagement.short, image: diseaseManagement.image },
  { title: wellness.title, text: wellness.short, image: wellness.image },
];

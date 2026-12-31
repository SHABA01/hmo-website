// Careers page content (sample).
//
// HOW TO MANAGE VACANCIES:
// - A vacancy shows on the Careers page while `open: true`.
// - Vacancies do NOT disappear by themselves after the closing date. Set `open: false` when a role is filled.
// - `images` are file names in src/assets/photos/ (without the extension); they fade from one to the next.

export const careers = {
  title: 'Build your career with Sunbird Health',
  intro: 'Sample introduction: say what it is like to work here and who you are looking for.',
  body: ['We help people learn, share ideas and take on new challenges.', 'Join a team that cares about making healthcare simpler.'],
  values: ['Clarity', 'Kindness', 'Honesty', 'Good service'],
  email: 'careers@example.com',
};

export type Job = {
  id: string;
  open: boolean;
  title: string;
  location: string;
  type?: string; // e.g. Full-time
  closes?: string; // ISO date, shown as the closing date
  subject?: string; // email subject the applicant must use; default "Application: <title>"
  images: string[];
  summary: string;
  sections: { title: string; items: string[] }[];
  apply: string;
};

export const jobs: Job[] = [
  {
    id: 'claims-officer',
    open: true,
    title: 'Claims Officer (sample)',
    location: 'Abuja',
    type: 'Full-time',
    closes: '2030-01-31',
    images: ['job-1', 'job-2', 'job-3'],
    summary: 'A sample vacancy that shows how a role is laid out.',
    sections: [
      { title: 'About the role', items: ['Check claims from healthcare providers.', 'Answer questions about payments.'] },
      { title: 'What we’re looking for', items: ['Good attention to detail.', 'Clear written English.'] },
    ],
    apply: 'Send your CV to careers@example.com. This is not a real vacancy.',
  },
  {
    id: 'client-services-officer',
    open: true,
    title: 'Client Services Officer (sample)',
    location: 'Lagos',
    type: 'Full-time',
    images: ['job-2', 'job-3'],
    summary: 'A second sample vacancy, without a closing date.',
    sections: [{ title: 'About the role', items: ['Help client organisations with their accounts.'] }],
    apply: 'Send your CV to careers@example.com. This is not a real vacancy.',
  },
];

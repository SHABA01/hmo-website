// Management team, Board of Directors and staff. Every person here is invented.

export type Link = { label: 'LinkedIn' | string; url: string };

export type Person = {
  name: string;
  role: string;
  image: string; // file name in src/assets/people/ (without extension)
  bio: string;
  links: Link[]; // e.g. { label: 'LinkedIn', url: 'https://www.linkedin.com/in/…' }
  phones?: string[];
  email?: string;
};

export const management: Person[] = [
  { name: 'Sample Person One', role: 'Managing Director/CEO', image: 'person-1', bio: 'Sample description. Say what this person is responsible for, in one or two sentences.', links: [] },
  { name: 'Sample Person Two', role: 'Head, Finance and Accounts', image: 'person-2', bio: 'Sample description. Say what this person is responsible for, in one or two sentences.', links: [] },
  { name: 'Sample Person Three', role: 'Head, Underwriting', image: 'person-3', bio: 'Sample description. Say what this person is responsible for, in one or two sentences.', links: [] },
  { name: 'Sample Person Four', role: 'Head, Technology', image: 'person-4', bio: 'Sample description. Say what this person is responsible for, in one or two sentences.', links: [] },
];

export const board: Person[] = [
  { name: 'Sample Person Five', role: 'Chairman', image: 'person-5', bio: 'Sample description. Say what this person is responsible for, in one or two sentences.', links: [] },
  { name: 'Sample Person Six', role: 'Director', image: 'person-6', bio: 'Sample description. Say what this person is responsible for, in one or two sentences.', links: [] },
  { name: 'Sample Person One', role: 'Director', image: 'person-1', bio: 'Sample description. Say what this person is responsible for, in one or two sentences.', links: [] },
];

// Staff page (/about/staff/), grouped by department.
// A department with no people yet shows a "profiles coming soon" placeholder on the page.
export type Department = { name: string; id: string; people: Person[] };

export const departments: Department[] = [
  { name: 'Health Services and Claims', id: 'health-services', people: [
  { name: 'Sample Person Seven', role: 'Head, Call Centre', image: 'person-7', bio: 'Sample description. Say what this person is responsible for, in one or two sentences.', links: [] },
  { name: 'Sample Person Eight', role: 'Claims Officer', image: 'person-8', bio: 'Sample description. Say what this person is responsible for, in one or two sentences.', links: [] },
  { name: 'Sample Person Nine', role: 'Regional Representative, Lagos', image: 'person-1', bio: 'Sample description. Say what this person is responsible for, in one or two sentences.', links: [], phones: ['0800 000 0006'], email: 'lagos@example.com' },
  ] },
  { name: 'Underwriting', id: 'underwriting', people: [
  { name: 'Sample Person Ten', role: 'Underwriting Officer', image: 'person-2', bio: 'Sample description. Say what this person is responsible for, in one or two sentences.', links: [] },
  ] },
  { name: 'Support Services', id: 'support-services', people: [] },
];

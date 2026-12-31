// Health plans page content. All plans, prices and limits are invented; see benefits.json.
import data from './benefits.json';

export const intro =
  'Health cover for organisations, associations and groups and their people, and for students under TISHIP.';

export const corporate = {
  title: 'Corporate plans',
  audience: 'For organisations, associations and groups, including small businesses',
  // null = show the photo placeholder.
  image: null as string | null,
  imageAlt: 'Members of the Sunbird Health team',
  text: [
    'Your organisation or association signs an agreement with us and chooses one or more of our six plans for its people. We register them, and each person can use their cover as soon as they are registered.',
    'Each plan has a set yearly premium, shown below. Discounts are possible depending on the number of enrollees, and our pricing is flexible: talk to us and we’ll put together the plan and premium that best suit your organisation.',
  ],
  facts: [
    'Six plans, from Standard Lite to Executive',
    'Individual or family cover: principal, spouse and up to four biological or legally adopted children',
    'At least 5 to 15 principals to activate a plan, depending on the plan',
    'No waiting period: cover starts as soon as you are registered',
  ],
};

export const tiers = data.plans as unknown as readonly ['Standard Lite', 'Standard Mini', 'Standard', 'Classic', 'Classic Plus', 'Executive'];

/** Yearly premium per plan (₦): one person, and a family (principal, spouse and up to four children). */
export const premiums = data.premiums as { individual: number[]; family: number[] };
/** Principals needed to activate each plan. */
export const minPrincipals = data.minPrincipals as number[];
/** Provider bands each plan can use, e.g. "C, B, A". A+ (Executive) is on special request. */
export const bands = data.bands as string[];
export const bandsNote = 'A+ providers are available on special request.';
export const naira = (n: number) => '₦' + n.toLocaleString('en-NG');

// true = covered, false = not covered, string = covered, with the note or limit shown.
type Cell = boolean | string;
export type BenefitRow = { label: string; cells: Cell[] };
export type BenefitGroup = { title: string; note?: string; rows: BenefitRow[] };

type RawGroup = { title: string; note?: string; limits?: (string | null)[]; rows: BenefitRow[] };
const raw = data.groups as RawGroup[];

/** The full benefit table: the provider bands first.
 *  A limit given for a whole group (all dental care, surgeries, obstetrics, cancer care) is the group's first row. */
export const benefits: BenefitGroup[] = [
  { title: 'Hospital categories', note: bandsNote, rows: [{ label: 'Provider bands you can use', cells: bands.map((b) => `Band ${b.replace(/, (?=[^,]*$)/, ' & ')}`) }] },
  ...raw.map((g) => ({
    title: g.title,
    note: g.note || undefined,
    rows: [
      ...(g.limits ? [{ label: `Limit for all ${g.title.replace(/\s*\(.*\)$/, '').toLowerCase()}`, cells: g.limits.map((l, k) => l ?? (g.rows.every((r) => r.cells[k] === false) ? false : 'Limits per item, below')) }] : []),
      ...g.rows,
    ],
  })),
];

export const benefitsNote =
  'From our corporate benefit package. Your organisation’s agreement sets out the final cover for your plan.';

// Policy conditions.
export const conditions = [
  'Family cover is for a principal, a spouse and up to four children.',
  'Discounts depend on the number of enrollees.',
  'You choose a primary provider when you register and can use any provider within your plan’s bands.',
  'This is sample content for a fictional company.',
];

// List of exclusions.
export const exclusions: string[] = data.exclusions;

export const tiship = {
  title: 'TISHIP',
  audience: 'For students',
  image: 'students',
  imageAlt: 'Sample illustration of a group of students',
  text: [
    'The Tertiary Institutions Social Health Insurance Programme (TISHIP) provides health insurance cover for students in tertiary institutions in Nigeria.',
    'Every student we cover gets the benefit package below.',
  ],
  benefitsTitle: 'TISHIP benefit package',
  benefits: ['Outpatient care', 'Prescribed drugs', 'Diagnostic tests', 'Hospital admission', 'Basic eye and dental care', 'Emergency care', 'Health education and counselling'],
  benefitsNote: 'Additional services can be provided at the request of the institution.',
};

// How an organisation enrols.
export const enrolSteps = [
  { title: 'Agreement', text: 'Your organisation signs an agreement with us and chooses its plan or plans.' },
  { title: 'Registration', text: 'You send us the details of the staff to be enrolled, and we register them on our system.' },
  { title: 'Biodata', text: 'Each enrollee completes their biodata on our portal.' },
  { title: 'Policy number', text: 'Policy numbers are generated automatically and sent to each enrollee.' },
  { title: 'Access to care', text: 'Enrollees can use their cover as soon as they are registered. There is no waiting period.' },
];

// ---- Plan cards: each plan's premium, bands and headline benefits. ----
// Built from `benefits`, so the cards and the full table can never disagree.
const allRows = benefits.flatMap((g) => g.rows);
const findRow = (label: string) => {
  const r = allRows.find((x) => x.label === label);
  if (!r) throw new Error(`Plan cards: no benefit row "${label}"`);
  return r;
};
/** Headline benefits on each card: [what the card calls it, the row in the benefit table]. */
const highlights: [string, string][] = [
  ['Specialist consultation (after due referral), per specialist', 'Obstetrician'],
  ['Admissions and accommodation', 'Admissions and accommodation'],
  ['Hospital ward care', 'Hospital Ward Care'],
  ['ICU and ICU-related care', 'ICU and ICU-related Care'],
  ['CT scan', 'CT Scan'],
  ['MRI', 'MRI'],
  ['Minor, intermediate and major surgeries', 'Limit for all surgeries'],
  ['Antenatal care and delivery (family plans)', 'Limit for all obstetrics care'],
  ['Cancer care', 'Limit for all cancer care'],
  ['Chronic disease drugs (diabetes, sickle cell, hypertension)', 'Routine Drugs delivery and pick up at partner pharmacies'],
  ['Dental care', 'Limit for all dental care'],
  ['Lenses and frames (once every 18 months)', 'Lenses and Frames (Including Contact lenses) (Once every 18 months)'],
  ['Physiotherapy', 'Number of Sessions Covered'],
  ['Gym (principal and spouse)', 'Access to gyms for regular exercise(Principal and Spouse only)'],
  ['Ambulance', 'Movement of patients to and fro Hospital'],
];
export type PlanCard = {
  name: string; bands: string; minPrincipals: number; individual: number; family: number;
  items: { label: string; value: Cell }[];
};
/** Benefit groups every plan covers in full. */
export const coreBenefits: string[] = benefits.slice(1).filter((g) => g.rows.every((r) => r.cells.every(Boolean))).map((g) => g.title);
export const planCards: PlanCard[] = tiers.map((name, i) => ({
  name,
  bands: bands[i],
  minPrincipals: minPrincipals[i],
  individual: premiums.individual[i],
  family: premiums.family[i],
  items: highlights.map(([label, row]) => {
    const c = findRow(row).cells[i];
    // Eye care on Standard Lite and Mini: lenses come out of the overall eye care limit.
    return { label, value: c === true && row.startsWith('Lenses') ? `Within the ${findRow('Limit for all eye/optical care').cells[i]} eye care limit`.replace('Within the Up to', 'Within the') : c };
  }),
}));

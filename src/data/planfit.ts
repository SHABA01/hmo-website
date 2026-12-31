// PlanFit (/plans/planfit/): the visitor chooses the cover they need in each area; PlanFit shows the lowest
// plan that meets every choice, with its premium. Every option comes from the benefit table
// (plans.ts <- benefits.json), so PlanFit can never disagree with it.
import { benefits, bands, tiers, premiums, minPrincipals, bandsNote } from './plans';

const rows = benefits.flatMap((g) => g.rows);
const row = (label: string) => {
  const r = rows.find((x) => x.label === label);
  if (!r) throw new Error(`PlanFit: no benefit row "${label}"`);
  return r.cells;
};

type Area = { id: string; name: string; group: string; values: (string | false)[] };
/** Each area: the level each of the six plans gives, in plan order (false = not covered). */
const area = (id: string, name: string, group: string, cells: (string | boolean)[]): Area => ({
  id, name, group, values: cells.map((c) => (c === true ? 'Covered' : c)),
});

const eye = row('Limit for all eye/optical care');
const lenses = row('Lenses and Frames (Including Contact lenses) (Once every 18 months)').map((c, i) =>
  c === true ? `${eye[i]} (all eye care)` : c,
);

export const areas: Area[] = [
  area('bands', 'Providers you can use', 'Providers', bands.map((b) => `Band ${b.replace(/, (?=[^,]*$)/, ' & ')}`)),
  area('spec', 'Specialist consultation, per specialist', 'Seeing a doctor', row('Obstetrician')),
  area('chronic', 'Drugs for diabetes, sickle cell and hypertension', 'Seeing a doctor', row('Routine Drugs delivery and pick up at partner pharmacies')),
  area('psych', 'Mental illness care (outpatient)', 'Seeing a doctor', row('Mental illness care with certified psychiatrists (Outpatient Care Only)')),
  area('ct', 'CT scan', 'Tests and scans', row('CT Scan')),
  area('mri', 'MRI', 'Tests and scans', row('MRI')),
  area('echo', 'Echocardiography', 'Tests and scans', row('Echocardiography')),
  area('scope', 'Endoscopy and other scopes', 'Tests and scans', row('Upper GI Endoscopy')),
  area('adm', 'Admissions and accommodation', 'Hospital and surgery', row('Admissions and accommodation')),
  area('ward', 'Hospital ward', 'Hospital and surgery', row('Hospital Ward Care')),
  area('icu', 'Intensive care (ICU)', 'Hospital and surgery', row('ICU and ICU-related Care')),
  area('surg', 'Minor, intermediate and major surgeries', 'Hospital and surgery', row('Limit for all surgeries')),
  area('physio', 'Physiotherapy', 'Hospital and surgery', row('Number of Sessions Covered')),
  area('dialysis', 'Dialysis', 'Hospital and surgery', row('Dialysis and all related care')),
  area('cancer', 'Cancer care', 'Hospital and surgery', row('Limit for all cancer care')),
  area('mat', 'Antenatal care and delivery (family plans)', 'Mothers and babies', row('Limit for all obstetrics care')),
  area('baby', 'Neonatal / special baby care unit', 'Mothers and babies', row('Neonatal / Special Baby Care Unit')),
  area('dental', 'Dental care', 'Eyes, teeth and wellbeing', row('Limit for all dental care')),
  area('lenses', 'Lenses and frames (once every 18 months)', 'Eyes, teeth and wellbeing', lenses),
  area('gym', 'Gym (principal and spouse)', 'Eyes, teeth and wellbeing', row('Access to gyms for regular exercise(Principal and Spouse only)')),
  area('amb', 'Ambulance', 'Eyes, teeth and wellbeing', row('Movement of patients to and fro Hospital')),
];

/** The choices for one area: each distinct level, with the first plan that gives it. */
export const options = (a: Area) => {
  const seen: { label: string; from: number }[] = [];
  a.values.forEach((v, i) => {
    if (v && !seen.some((o) => o.label === v)) seen.push({ label: v, from: i });
  });
  return seen;
};

export const plans = tiers.map((name, i) => ({
  name, individual: premiums.individual[i], family: premiums.family[i], minPrincipals: minPrincipals[i], bands: bands[i],
}));
export { bandsNote };

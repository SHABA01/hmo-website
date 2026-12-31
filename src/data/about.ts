// About page content (sample).

export const about = {
  intro:
    'Sunbird Health is a fictional health maintenance organisation (HMO). It exists only to demonstrate this website.',

  welcome: {
    title: 'Welcome message from our Managing Director',
    paragraphs: ['Welcome to Sunbird Health. This letter is sample text that shows how a message from a managing director looks on this page.'],
    commitmentsIntro: 'A list of commitments can go here:',
    commitments: ['answer every call quickly and kindly', 'explain cover in plain language', 'pay providers on time', 'protect members’ information.'],
    closing: ['Thank you for looking around.'],
    name: 'Sample Person One',
    role: 'Managing Director/CEO',
  },

  mission: 'To make good healthcare easy to reach and easy to understand.',
  vision: 'A country where a health problem is never made worse by the cost of treating it.',

  values: ['Clarity', 'Kindness', 'Honesty', 'Good service'],

  accreditation: { body: 'sample regulator', category: 'Sample HMO', number: '000' },

  story: {
    intro: 'A sample timeline of a company’s history.',
    milestones: [
      { year: '2001', text: 'The company is founded.' },
      { year: '2010', text: 'A second office opens.' },
      { year: '2020', text: 'Members can enrol online.' },
    ],
    closing: 'Add as many milestones as you need in src/data/about.ts.',
  } as { intro: string; milestones: { year: string; text: string }[]; closing: string } | null,
};

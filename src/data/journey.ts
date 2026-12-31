// "Your path to care": the member journey shown on the home page.
// Illustrations: src/assets/journey/<art>.svg (flat, brand colours, no facial detail).

export type Scene = { n: number; title: string; text: string; art: string };

export const journey = {
  title: 'Your path to care',
  lead: 'From the day your organisation signs up to the day you get treated, in seven steps.',
  groups: [
    {
      id: 'covered',
      title: 'Getting covered',
      scenes: [
        { n: 1, title: 'Your organisation signs up', text: 'Your employer signs an agreement with Sunbird and chooses a plan for its staff.', art: 'scene-1' },
        { n: 2, title: 'We register you', text: 'Your organisation sends us your details, and we register you on our system.', art: 'scene-2' },
        { n: 3, title: 'Complete your biodata', text: 'Fill in your details on our enrollee portal, on your phone or computer.', art: 'scene-3' },
        { n: 4, title: 'Your policy number arrives', text: 'It’s sent to you automatically. There is no waiting period: your cover starts now.', art: 'scene-4' },
      ] as Scene[],
    },
    {
      id: 'using',
      title: 'Using your cover',
      scenes: [
        { n: 5, title: 'Visit a provider in our network', text: 'Go to your primary provider, or any other in your plan’s bands. At the front desk, show your enrollee ID card or give your policy number.', art: 'scene-5' },
        { n: 6, title: 'Behind the scenes', text: 'The provider confirms your cover and, if your treatment needs it, gets a pre-authorisation code from us.', art: 'scene-6' },
        { n: 7, title: 'Get treated. We settle the bill.', text: 'You receive your care. The provider sends its claim straight to us, and we settle it.', art: 'scene-7' },
      ] as Scene[],
    },
  ],
  emergency: {
    title: 'In an emergency?',
    text: 'Go straight to the nearest hospital or health facility, even if it isn’t in our network, then call our call centre on 0800 000 0000 so we can take it from there. Accident and emergency care is covered on every plan.',
    art: 'emergency',
  },
};

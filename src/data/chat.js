import { packages, faqs, contact } from './site.js';

/* The guided chat's whole conversation. Prices, features and answers come from
   site.js, so the chat can't drift from what the page says.

   A step is a function of the answers so far, returning:
     say      lines Serena sends
     options  replies to tap: { label, next, set? }  (set merges into answers)
     input    a free-text reply instead: { name, label, next, skip }
     send     show the WhatsApp / email buttons, built from the answers */

const priceOf = (p) => (p.priceNote ? `${p.price} ${p.priceNote}` : `from ${p.price.replace('+', '')}`);
// Lowercases first letters only, so "Basic SEO setup" keeps its SEO.
const list = (items) => {
  const words = items.map((t) => t[0].toLowerCase() + t.slice(1));
  return `${words.slice(0, -1).join(', ')} and ${words.at(-1)}`;
};
const packageNamed = (name) => packages.find((p) => p.name === name);
const byId = (id) => packages.find((p) => p.id === id).name;

const pickPackage = (label, id) => ({ label, next: 'fit', set: { pkg: byId(id) } });
const restart = { label: 'Something else', next: 'menu' };

const menu = [
  { label: 'I need something made', next: 'need' },
  { label: 'What does it cost?', next: 'prices' },
  { label: 'I have a question', next: 'questions' },
  { label: 'Talk to a person', next: 'person' },
];

const questions = [
  ...faqs,
  {
    q: 'How soon will you reply?',
    a: 'Within 48 hours, Monday to Saturday.',
  },
];
const askable = (except) => [
  ...questions
    .filter((f) => f.q !== except)
    .map((f) => ({ label: f.q, next: 'answer', set: { question: f.q } })),
  restart,
];

export const steps = {
  start: () => ({
    say: ["Hi, I'm Serena, the Serenyx chat assistant. What can I help you with?"],
    options: menu,
  }),
  menu: () => ({ say: ['Sure. What would you like to do?'], options: menu }),

  need: () => ({
    say: ['What do you need?'],
    options: [
      { label: 'A website', next: 'size', set: { need: 'a website' } },
      { label: 'An online shop', next: 'fit', set: { need: 'an online shop', pkg: byId('commerce') } },
      { label: 'Custom software', next: 'quote', set: { need: 'custom software' } },
      { label: 'Video editing', next: 'quote', set: { need: 'video editing' } },
      { label: 'Posters or banners', next: 'quote', set: { need: 'posters or banners' } },
    ],
  }),
  size: () => ({
    say: ['How big does it need to be?'],
    options: [
      pickPackage('One page', 'lite'),
      pickPackage('Up to 5 pages', 'pro'),
      pickPackage('Up to 8 pages', 'brand'),
      { label: 'Not sure yet', next: 'when' },
    ],
  }),
  fit: ({ pkg }) => {
    const p = packageNamed(pkg);
    return {
      say: [
        `${p.name} fits that. The price is ${priceOf(p)}, and it includes ${list(p.features)}.`,
        'When do you need it?',
      ],
      options: whenOptions,
    };
  },
  quote: () => ({
    say: ['We can do that. We will give you a price once we know a little more.', 'When do you need it?'],
    options: whenOptions,
  }),
  when: () => ({
    say: ['No problem, we can work that out together. When do you need it?'],
    options: whenOptions,
  }),
  note: () => ({
    say: ['Last one: anything else we should know?'],
    input: { name: 'note', label: 'Your message', next: 'done', skip: 'Skip this' },
  }),
  done: () => ({
    say: ['That is everything. Send it to us and we will reply within 48 hours, Monday to Saturday.'],
    send: true,
    options: [{ label: 'Start again', next: 'menu' }],
  }),

  prices: () => ({
    say: ['These are our website packages. Which looks closest?'],
    options: [
      ...packages.map((p) => ({
        label: `${p.name}, ${priceOf(p)}`,
        next: 'fit',
        set: { pkg: p.name, need: p.id === 'commerce' ? 'an online shop' : 'a website' },
      })),
      { label: 'I need something other than a website', next: 'need' },
    ],
  }),

  questions: () => ({ say: ['What would you like to know?'], options: askable() }),
  answer: ({ question }) => ({
    say: [questions.find((f) => f.q === question).a],
    options: askable(question),
  }),

  person: () => ({
    say: [`Message us on WhatsApp, or call ${contact.phone}. We reply within 48 hours, Monday to Saturday.`],
    send: true,
    options: [restart],
  }),
};

const whenOptions = ['Within a month', 'In 1 to 3 months', 'No rush'].map((label) => ({
  label,
  next: 'note',
  set: { when: label.toLowerCase() },
}));

/** The visitor's side of the handoff, ready to send. */
export function handoff({ need, pkg, when, note }) {
  const text = [
    need ? `Hi Serenyx, I need ${need}.` : 'Hi Serenyx, I have a question.',
    pkg && `Package: ${pkg}`,
    when && `When: ${when}`,
    note && `Details: ${note}`,
  ]
    .filter(Boolean)
    .join('\n');
  return {
    text,
    whatsapp: `${contact.whatsapp}?text=${encodeURIComponent(text)}`,
    email: `mailto:${contact.email}?subject=${encodeURIComponent('Website inquiry')}&body=${encodeURIComponent(text)}`,
  };
}

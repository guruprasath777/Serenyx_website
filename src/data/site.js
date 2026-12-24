// The portfolio is hidden for now. Set to true to bring back the section and its links.
export const showWork = false;

export const navLinks = [
  { href: '#services', label: 'Services' },
  ...(showWork ? [{ href: '#works', label: 'Work' }] : []),
  { href: '#pricing', label: 'Pricing' },
  { href: '#questions', label: 'Questions' },
];

export const services = [
  {
    id: 'web',
    title: 'Web Development',
    body: 'Fast sites that search engines can read and that turn visitors into customers, on any screen.',
  },
  {
    id: 'software',
    title: 'Software Solutions',
    body: 'Custom tools, automated workflows and internal dashboards, built around how your business already runs.',
  },
  {
    id: 'video',
    title: 'Video Editing',
    body: 'Editing for social media, ads and company presentations.',
  },
  {
    id: 'design',
    title: 'Posters & Banners',
    body: 'Social posts, banners and print-ready posters that match your site and your identity.',
  },
];

export const packages = [
  {
    id: 'lite',
    name: 'Launch Lite',
    price: '₹1,500',
    priceNote: 'to ₹3,000',
    features: ['Single-page layout', 'Mobile responsive', 'Basic SEO setup'],
    featured: false,
  },
  {
    id: 'pro',
    name: 'Pro Vision',
    price: '₹5,000',
    priceNote: 'to ₹9,000',
    features: ['Up to 5 custom pages', 'Premium layout', 'Content management'],
    featured: true,
  },
  {
    id: 'brand',
    name: 'Brand Builder',
    price: '₹9,000',
    priceNote: 'to ₹15,000',
    features: ['Up to 8 tailored pages', 'Dynamic animations', 'Database integration'],
    featured: false,
  },
  {
    id: 'commerce',
    name: 'Commerce',
    price: '₹18,000+',
    priceNote: null,
    features: ['E-shop & cart', 'Payment gateway', 'Inventory panel'],
    featured: false,
  },
];

export const works = [
  {
    id: 'rr',
    title: 'RR Enterprises',
    chip: 'Business Website',
    body: 'A site for a Chennai security systems provider, covering its CCTV services, products and brand partners.',
    href: 'https://guruprasath777.github.io/rrenterprises.github.io/index.html',
  },
  {
    id: 'stem',
    title: 'Stem Society – ANC',
    chip: 'Community Site',
    body: 'A home for the society\'s ANC chapter, with its events, activities and members.',
    // Was https://guruprasath777.github.io/STEMSOCIETY1/index.html, which returns 404.
    // Put the new address here and the link comes back.
    href: null,
  },
  {
    id: 'naturals',
    title: 'Naturals',
    chip: 'Graphic Design',
    body: 'Promotional posters and social creatives, designed for in-store and online.',
    href: null,
  },
];

export const faqs = [
  {
    q: 'Will my website be mobile-friendly?',
    a: 'Yes. We design for phones first, then tablets and desktops.',
  },
  {
    q: 'Do you provide maintenance?',
    a: 'Yes. Pro Vision and Brand Builder include 3 months of free technical support.',
  },
];

export const contact = {
  email: 'contact.serenyx@gmail.com',
  phone: '+91 73058 83633',
  phoneHref: 'tel:+917305883633',
  whatsapp: 'https://wa.me/917305883633',
  location: 'Remote, India',
};

// Derived so the contact form always matches the pricing cards.
export const packageOptions = packages.map((p) => p.name);

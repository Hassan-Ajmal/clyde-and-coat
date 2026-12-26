/*
  ============================================================
  EDIT THIS FILE FIRST — all client text lives here.
  Re-skinning for a new client = edit this file + colors in
  src/index.css + title/meta in index.html. Nothing else.
  Never invent client facts or prices: replace placeholders
  with real info from the client, or leave them clearly marked.
  ============================================================
*/

export const business = {
  name: 'Atlas Home Services',
  shortName: 'Atlas',
  tagline: 'Repairs, maintenance & small renovations — done properly.',
  phone: '+1 (555) 014-2200',
  phoneHref: 'tel:+15550142200',
  email: 'hello@atlashomeservices.example',
  address: '214 Mercer Street, Springfield',
  hours: [
    { days: 'Mon – Fri', time: '8:00 AM – 6:00 PM' },
    { days: 'Saturday', time: '9:00 AM – 2:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
  serviceArea: 'Serving Springfield and nearby suburbs',
}

export const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Why us', href: '#why-us' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
]

export const hero = {
  eyebrow: business.serviceArea,
  heading: 'A home that works, without the runaround.',
  sub: 'One call for repairs, maintenance and small renovations. Clear quotes before we start, tidy work while we are there, and a guarantee when we leave.',
  primaryCta: { label: 'Get a free quote', href: '#contact' },
  secondaryCta: { label: 'See services', href: '#services' },
  points: ['Licensed & insured', 'Upfront fixed pricing', '12-month workmanship guarantee'],
  // Swap for a real client photo: put the file in /public and set e.g. '/hero.jpg'
  image: null,
  imageAlt: 'Atlas technician repairing a kitchen fixture',
}

export const features = {
  id: 'why-us',
  eyebrow: 'Why Atlas',
  heading: 'Straightforward from first call to final walkthrough',
  items: [
    {
      icon: 'ShieldCheck',
      title: 'Licensed & insured',
      text: 'Every technician is vetted, licensed and covered, so you never carry the risk.',
    },
    {
      icon: 'ReceiptText',
      title: 'Fixed price, in writing',
      text: 'You approve the exact price before work begins. No hourly meters, no surprises.',
    },
    {
      icon: 'Clock',
      title: 'On time, every time',
      text: 'Two-hour arrival windows with a text when we are on the way. If we are late, the call-out is free.',
    },
    {
      icon: 'Sparkles',
      title: 'Left cleaner than we found it',
      text: 'Drop sheets down, debris out, surfaces wiped. It is part of the job, not an extra.',
    },
  ],
}

export const services = {
  id: 'services',
  eyebrow: 'What we do',
  heading: 'Services',
  sub: 'The jobs we handle every week. Not sure if yours fits? Ask — if we cannot do it well, we will point you to someone who can.',
  items: [
    { icon: 'Wrench', title: 'General repairs', text: 'Doors, locks, drywall, fixtures and the long list of small things that never get done.', price: 'From $95' },
    { icon: 'Droplets', title: 'Plumbing fixes', text: 'Leaks, taps, toilets and water heaters repaired or replaced with quality parts.', price: 'From $120' },
    { icon: 'Zap', title: 'Electrical', text: 'Lighting, outlets, ceiling fans and panel upgrades by licensed electricians.', price: 'From $110' },
    { icon: 'PaintRoller', title: 'Painting', text: 'Interior rooms and exteriors with proper prep, so the finish lasts.', price: 'From $350 / room' },
    { icon: 'Hammer', title: 'Small renovations', text: 'Bathroom refreshes, kitchen updates and flooring, managed end to end.', price: 'Quoted per project' },
    { icon: 'Leaf', title: 'Seasonal maintenance', text: 'Gutters, pressure washing and pre-winter checks on a simple schedule.', price: 'From $149 / visit' },
  ],
}

export const pricing = {
  id: 'pricing',
  eyebrow: 'Pricing',
  heading: 'Simple packages, no fine print',
  sub: 'Every job starts with a free, fixed quote. These packages cover the most common requests.',
  plans: [
    {
      name: 'Essential Visit',
      price: '$95',
      unit: 'per visit',
      blurb: 'For the small stuff that keeps piling up.',
      features: ['Up to 2 hours of handyman work', 'Minor repairs & adjustments', 'Parts at cost, no markup', 'Same-week appointments'],
      featured: false,
      cta: 'Book a visit',
    },
    {
      name: 'Home Care Plan',
      price: '$59',
      unit: 'per month',
      blurb: 'Ongoing maintenance so small issues never become big ones.',
      features: ['Quarterly maintenance visit', 'Priority booking, incl. Saturdays', '15% off all repairs', 'Annual home health report'],
      featured: true,
      cta: 'Start the plan',
    },
    {
      name: 'Renovation Project',
      price: 'Custom',
      unit: 'fixed quote',
      blurb: 'Bathrooms, kitchens and flooring, scoped properly.',
      features: ['Free on-site consultation', 'Itemised fixed-price quote', 'Dedicated project lead', '12-month workmanship guarantee'],
      featured: false,
      cta: 'Request a quote',
    },
  ],
}

export const testimonials = {
  id: 'reviews',
  eyebrow: 'Reviews',
  heading: 'What neighbours say',
  items: [
    {
      quote: 'They fixed in one visit what two other companies quoted separately. Price matched the quote to the dollar.',
      name: 'Maria G.',
      detail: 'Kitchen repairs, Elm District',
    },
    {
      quote: 'Booked Tuesday, done Thursday. The bathroom looks new and they left the place spotless.',
      name: 'Daniel K.',
      detail: 'Bathroom refresh, North Hills',
    },
    {
      quote: 'The maintenance plan caught a slow leak before it became a ceiling replacement. Worth every cent.',
      name: 'Priya S.',
      detail: 'Home Care Plan member',
    },
  ],
}

export const faq = {
  id: 'faq',
  eyebrow: 'FAQ',
  heading: 'Common questions',
  items: [
    {
      q: 'How much will my job cost?',
      a: 'You get a fixed price in writing before we start. Small jobs use the package prices above; anything larger gets a free on-site quote. The price only changes if you ask for extra work.',
    },
    {
      q: 'Are you licensed and insured?',
      a: 'Yes. All technicians are licensed for their trade and covered by liability insurance. Certificates are available on request.',
    },
    {
      q: 'How fast can you come?',
      a: 'Most repairs are booked within the same week. Home Care Plan members get priority slots, including Saturdays. Emergencies like active leaks jump the queue.',
    },
    {
      q: 'What if something goes wrong after?',
      a: 'All work carries a 12-month workmanship guarantee. If our work fails within that period, we return and fix it free.',
    },
    {
      q: 'Do I need to buy materials?',
      a: 'No. We supply quality parts at cost with receipts shown. If you have already bought fixtures you like, we are happy to install those instead.',
    },
  ],
}

export const cta = {
  heading: 'Have a job in mind?',
  text: 'Tell us what needs doing and we will reply with next steps and a fixed price — usually within one business day.',
  button: { label: 'Get a free quote', href: '#contact' },
}

export const contact = {
  id: 'contact',
  eyebrow: 'Contact',
  heading: 'Request a quote',
  sub: 'Prefer to talk? Call us — a person answers during opening hours.',
  // Front-end only form. Wire to Formspree / Netlify Forms / your backend when deploying.
  formAction: '',
  services: ['General repairs', 'Plumbing', 'Electrical', 'Painting', 'Renovation', 'Maintenance plan', 'Something else'],
}

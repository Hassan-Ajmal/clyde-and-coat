import heroImage from './assets/images/hero-glasgow-door.jpg'
import marqueeImage from './assets/images/marquee-decorating.jpg'

/*
  ============================================================
  EDIT THIS FILE FIRST — all Clyde & Coat copy lives here.
  Re-skinning for a client = edit this file + colors in
  src/index.css + title/meta in index.html. Nothing else.
  Never invent client facts or prices: replace placeholders
  with real info from the client, or leave them clearly marked.
  ============================================================
*/

export const business = {
  name: 'Clyde & Coat',
  shortName: 'Clyde & Coat',
  tagline: 'Painting & decorating for Glasgow homes and spaces.',
  phone: '0141 000 0000', // DUMMY — replace with the real number before launch
  phoneHref: 'tel:01410000000', // DUMMY — matches the dummy number above
  email: 'hello@example.com', // DUMMY — replace with the real email before launch
  address: 'Glasgow — full address to be confirmed', // TODO: placeholder, add real address
  hours: [
    // TODO: placeholder — replace with real opening hours
    { days: 'Opening hours', time: 'To be confirmed' },
  ],
  serviceArea: 'Serving Glasgow and nearby areas',
}

export const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Areas', href: '#areas' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#quote' },
]

export const quoteCta = { label: 'Get a free quote', href: '#quote' }

export const mobileBar = {
  call: 'Call',
  email: 'Email',
  quote: 'Quote',
}

export const hero = {
  eyebrow: 'Clyde & Coat · Glasgow',
  heading: 'Trusted painters & decorators in Glasgow',
  headingItalic: '& decorators',
  sub: 'From a single bay-window room to a full tenement flat or shopfront. Careful preparation, tidy dust sheets, and a written quote before any work begins.',
  trustLine: 'Written quotes · Full surface prep · Interior & exterior',
  primaryCta: { label: 'Get a free quote', href: '#quote' },
  secondaryCta: { label: 'Call', href: business.phoneHref },
  exploreCta: { label: 'Explore our recent work', href: '#work' },
  points: ['Written quotes', 'Full surface prep', 'Interior & exterior'],
  // Imported from src/assets/images so Vite bundles and hashes it safely
  image: heroImage,
  imageAlt: 'Glasgow sandstone tenement street, freshly painted deep teal front door, black iron railings, overcast Scottish light',
  imagePlaceholder: {
    label: 'Glasgow sandstone tenement street, freshly painted deep teal front door, black iron railings, overcast Scottish light',
  },
}

export const photoMarquee = {
  label: 'Decorating services',
  image: marqueeImage,
  imageAlt:
    'Freshly decorated Glasgow sandstone tenement bay-window room with deep teal woodwork, warm sand walls, ornate cornicing, canvas dust sheets and wooden stepladder',
  items: [
    'Exterior decorating',
    'Wallpaper hanging',
    'Interior painting',
    'Floor sanding',
    'Commercial decorating',
  ],
}

export const about = {
  id: 'about',
  eyebrow: 'Our company',
  heading: 'Quiet, methodical craftsmanship across the city',
  headingItalic: 'craftsmanship',
  text: 'We decorate homes, offices, cafes and listed interiors across Glasgow. Every job starts with the surfaces: proper filling, sanding and priming before a brush or roller goes near the finish coat.',
  readMoreLabel: 'Read more',
  readLessLabel: 'Read less',
  moreText:
    'Furniture is moved and sheeted down before any dust is made, and woodwork, cornicing and walls are prepared in sequence so finish coats sit evenly under changing Scottish light. When a room needs plastering, joinery or small repairs first, we coordinate those trades alongside the decorating.',
  imageAlt:
    'Decorator skimming a tall wall with a plastering trowel inside a Glasgow sandstone tenement bay-window room with ornate cornicing, wooden shutters and canvas dust sheets',
  stats: [
    { value: 9, label: 'Decorating & trade services' },
    { value: 10, label: 'Glasgow areas covered' },
    { value: null, display: 'Written quote', label: 'Before any work begins' },
  ],
}

export const bentoServices = {
  id: 'services',
  eyebrow: 'What we do',
  heading: 'Painting, decorating',
  headingItalic: 'and the trades around it',
  sub: 'Five core jobs we take on most often across Glasgow. Every project starts with a written quote and a clear plan for the space.',
  allServicesLabel: 'All services',
  hideServicesLabel: 'Hide full list',
  readMoreLabel: 'Read more',
  mapCard: {
    eyebrow: 'Service coverage',
    title: 'Areas we cover',
    text: 'Ten Glasgow neighbourhoods and surrounding towns, quoted in writing.',
    ctaLabel: 'View all 10 areas',
    ctaHref: '#areas',
    pins: [
      { label: 'Milngavie', x: 38, y: 18 },
      { label: 'Bearsden', x: 32, y: 31 },
      { label: 'West End', x: 34, y: 49 },
      { label: 'Glasgow', x: 52, y: 52, primary: true },
      { label: 'Paisley', x: 18, y: 66 },
      { label: 'Shawlands', x: 50, y: 74 },
    ],
  },
  cards: [
    {
      index: '01',
      icon: 'PaintRoller',
      title: 'Interior Painting',
      text: 'Walls, ceilings, woodwork and radiators prepped properly and finished in the colour you choose.',
      href: '#quote',
      image: marqueeImage,
      imageAlt:
        'Freshly painted Glasgow sandstone tenement bay-window room with protected floor sheets',
    },
    {
      index: '02',
      icon: 'ShieldCheck',
      title: 'Exterior Painting',
      text: 'Render, stonework, fascia, doors and window frames cleaned back and coated for Glasgow weather.',
      href: '#quote',
      image: heroImage,
      imageAlt:
        'Glasgow sandstone tenement front door and iron railings in overcast daylight',
    },
    {
      index: '03',
      icon: 'Sparkles',
      title: 'Commercial Decorating',
      text: 'Offices, cafes and shopfronts painted around opening hours with low-odour finishes where needed.',
      href: '#quote',
      image: null,
      placeholderNote: 'Photo slot — commercial interior',
    },
    {
      index: '04',
      icon: 'Hammer',
      title: 'Floor Sanding & Trades',
      text: 'Timber floor sanding and sealing alongside plastering, joinery and related trades.',
      href: '#quote',
      image: null,
      placeholderNote: 'Photo slot — floor sanding',
    },
    {
      index: '05',
      icon: 'Wrench',
      title: 'Stone Cleaning & Plastering',
      text: 'Gentle masonry cleaning, skimming and surface repairs before finish coats go on.',
      href: '#quote',
      image: null,
      placeholderNote: 'Photo slot — stonework & plastering',
    },
  ],
}

export const spaces = {
  id: 'spaces',
  readMoreLabel: 'Read more',
  readLessLabel: 'Read less',
  rows: [
    {
      id: 'interiors',
      eyebrow: 'Interiors',
      heading: 'Calm, lasting interiors',
      headingItalic: 'interiors',
      text: 'Walls, ceilings, woodwork and radiators prepped properly and finished in the colour you choose.',
      moreText:
        'From single bay-window rooms to full tenement flats, every surface is filled, sanded and primed before finish coats go on so sheen and tone stay even in changing light.',
      imageAlt:
        'Decorator sanding traditional timber floorboards inside a bright Glasgow tenement room with tall sash window and ornate cornicing',
    },
    {
      id: 'exteriors',
      eyebrow: 'Exteriors',
      heading: 'Weather-ready exteriors',
      headingItalic: 'exteriors',
      text: 'Render, stonework, fascia, doors and window frames cleaned back and coated to stand up to Glasgow weather.',
      moreText:
        'We check timber and masonry joints first, repair loose areas, and apply breathable primer and weather-resistant finish coats suited to Scottish rain and wind.',
      imageAlt:
        'Freshly painted Glasgow sandstone tenement entrance door with black iron railings in overcast daylight',
    },
  ],
  portals: [
    {
      eyebrow: 'Homes & flats',
      title: 'Domestic Decorating',
      text: 'Single rooms, bay-window lounges, full tenement flats and exteriors quoted in writing.',
      href: '#quote',
    },
    {
      eyebrow: 'Business spaces',
      title: 'Commercial Decorating',
      text: 'Offices, cafes and shopfronts painted around your opening hours with low-odour finishes.',
      href: '#quote',
    },
  ],
}

export const featuredServices = {
  id: 'featured-services',
  eyebrow: 'What we do',
  heading: 'Painting, decorating and the trades around it',
  sub: 'Four of the jobs we take on most often. Each one starts with a written quote and a clear plan for the space.',
  items: [
    {
      title: 'Interior Painting',
      heading: 'Calm, even interiors built to last',
      text: 'Walls, ceilings, woodwork and radiators prepped properly and finished in the colour you choose.',
      photo: null,
      photoDescription:
        'Placeholder photo — a calm, freshly painted living room with a bay window and dust sheets folded away.',
      imageAlt: 'Placeholder photo — freshly painted interior room',
    },
    {
      title: 'Exterior Painting',
      heading: 'Weatherproof masonry & woodwork',
      text: 'Render, stonework, fascia, doors and window frames cleaned back and coated to stand up to Glasgow weather.',
      photo: null,
      photoDescription:
        'Placeholder photo — a tenement exterior with fresh woodwork paint and scaffolding at the edge of frame.',
      imageAlt: 'Placeholder photo — exterior masonry and painted woodwork',
    },
    {
      title: 'Commercial Decorating',
      text: 'Offices, cafes and shopfronts painted around your opening hours with low-odour finishes where needed.',
      photo: null,
      photoDescription:
        'Placeholder photo — a cafe interior being painted before opening, counter covered with protective sheets.',
      imageAlt: 'Placeholder photo — commercial space being decorated',
    },
    {
      title: 'Floor Sanding & Trades',
      text: 'Floor sanding and sealing alongside plastering, joinery and other trades so one team handles the sequence.',
      photo: null,
      photoDescription:
        'Placeholder photo — timber floor mid-sanding with a floor sander and extraction hose in a bright room.',
      imageAlt: 'Placeholder photo — timber floor being sanded',
    },
  ],
}

export const services = {
  id: 'services',
  eyebrow: 'Full service list',
  heading: 'Services',
  sub: 'Painting and decorating is the core of what we do, with the trades that usually sit alongside it. Ask if your job needs something not listed here.',
  // No prices invented: each job is covered by a written quote.
  items: [
    { icon: 'PaintRoller', title: 'Domestic Painters', text: 'Interior and exterior painting for flats, tenements and houses.' },
    { icon: 'Sparkles', title: 'Commercial Painters', text: 'Decorating for offices, shops, cafes and other working spaces.' },
    { icon: 'Hammer', title: 'Floor Sanding', text: 'Sanding, gap filling and sealing for timber floors.' },
    { icon: 'Wrench', title: 'Tiling & Scaffolding', text: 'Wall and floor tiling, plus scaffolding arranged for taller work.' },
    { icon: 'Sparkles', title: 'Stone Cleaning', text: 'Gentle cleaning of stonework and masonry to lift built-up grime.' },
    { icon: 'Hammer', title: 'Plastering', text: 'Patching, skimming and repair work to give paint a sound surface.' },
    { icon: 'Wrench', title: 'Joinery', text: 'Doors, skirting, shelving and trim fitted or repaired before painting.' },
    { icon: 'Zap', title: 'Electricians', text: 'Lighting and fittings checked or fitted by a qualified electrician.' },
    { icon: 'Droplets', title: 'Plumbing', text: 'Small plumbing repairs sorted before decorating starts.' },
  ],
}

export const process = {
  id: 'process',
  eyebrow: 'How we work',
  heading: 'From colour to finish',
  headingItalic: 'finish',
  sub: 'Every project follows a calm, predictable sequence so you always know what happens next and when the space will be ready.',
  ctaLabel: 'Get a free quote',
  ctaHref: '#quote',
  marqueeWord: 'CLYDE & COAT',
  accordion: [
    {
      number: '01',
      title: 'Colour consultation',
      text: 'We talk through sheen levels, undertones and natural light in each room, and bring sample pots so you can test finishes on your own walls before committing.',
    },
    {
      number: '02',
      title: 'Surface preparation',
      text: 'Cracks are raked and filled, woodwork is rubbed down, and bare patches are primed properly so finish coats go onto a sound, even base.',
    },
    {
      number: '03',
      title: 'Protecting your home',
      text: 'Smaller items are moved aside, furniture is wrapped, and clean canvas dust sheets cover floors, stairs and fittings throughout the job.',
    },
    {
      number: '04',
      title: 'Final walkthrough',
      text: 'Once the last coat dries, tools and sheets are cleared away, rooms are left tidy, and we walk through every surface together before signing off.',
    },
  ],
  items: [
    {
      number: '01',
      title: 'Choose your colours',
      text: 'Finishes and sample pots matched to your room and light.',
    },
    {
      number: '02',
      title: 'Prepare the surfaces',
      text: 'Furniture covered, surfaces filled, sanded and primed.',
    },
    {
      number: '03',
      title: 'Paint and finish',
      text: 'Even coats, daily tidy-up and a final walkthrough.',
    },
  ],
}

export const features = {
  id: 'why-us',
  eyebrow: 'Why Clyde & Coat',
  heading: 'What you can expect',
  headingItalic: 'expect',
  ctaLabel: 'Get in touch',
  ctaHref: '#quote',
  items: [
    {
      icon: 'ReceiptText',
      title: 'A written quote',
      text: 'Clear, itemised pricing agreed before any brush touches the wall.',
    },
    {
      icon: 'ShieldCheck',
      title: 'Care for your property',
      text: 'Furniture masked, floors protected, and rooms left tidy at the end of each day.',
    },
    {
      icon: 'Sparkles',
      title: 'Help choosing finishes',
      text: 'Practical advice on sheen levels, period colours, and durable primers for Glasgow homes.',
    },
    {
      icon: 'PaintRoller',
      title: 'More than painting',
      text: 'Plastering, skimming, sash woodwork, and floor sanding handled by one team.',
    },
  ],
}

export const recentWork = {
  id: 'work',
  eyebrow: 'Recent work',
  heading: 'Rooms across Glasgow',
  headingItalic: 'Glasgow',
  sub: 'Drag the handle to compare preparation work against a finished interior, then browse six decorating examples from across the city.',
  comparison: {
    ariaLabel: 'Compare skim-coat wall preparation and finished interior decorating',
    beforeLabel: 'Before · Prep',
    afterLabel: 'After · Finish',
    beforeAlt:
      'Decorator skimming a Glasgow tenement wall with fresh plaster during surface preparation',
    afterAlt:
      'Freshly decorated Glasgow sandstone tenement bay-window room with finished walls, painted woodwork and canvas dust sheets',
  },
  items: [
    {
      number: '01',
      title: 'Sitting room',
      area: 'West End',
      imageKey: 'marquee',
      objectPosition: 'object-center',
      imageAlt: 'Glasgow tenement bay-window sitting room freshly decorated with ornate cornicing',
    },
    {
      number: '02',
      title: 'Shopfront woodwork',
      area: 'Shawlands',
      imageKey: 'commercial',
      objectPosition: 'object-center',
      imageAlt: 'Decorator painting a deep burgundy timber shopfront on a Glasgow sandstone street',
    },
    {
      number: '03',
      title: 'Floor restoration',
      area: 'Dennistoun',
      imageKey: 'floor',
      objectPosition: 'object-center',
      imageAlt: 'Timber floorboards being sanded inside a bright Glasgow flat with tall sash windows',
    },
    {
      number: '04',
      title: 'Exterior door',
      area: 'Hyndland',
      imageKey: 'door',
      objectPosition: 'object-center',
      imageAlt: 'Freshly painted Glasgow sandstone tenement front door with wrought iron railings',
    },
    {
      number: '05',
      title: 'Wall skim & prep',
      area: 'Bearsden',
      imageKey: 'plaster',
      objectPosition: 'object-center',
      imageAlt: 'Plasterer skimming a tall bay-window wall before priming and painting',
    },
    {
      number: '06',
      title: 'Bay window shutters',
      area: 'Partick',
      imageKey: 'marquee',
      objectPosition: 'object-right',
      imageAlt: 'Painted timber window shutters and deep architrave around a Glasgow bay window',
    },
  ],
}

export const areas = {
  id: 'areas',
  eyebrow: 'Areas we cover',
  heading: 'Glasgow and the surrounding towns',
  sub: 'If you are nearby and do not see your area listed, get in touch and we will let you know.',
  items: [
    'West End',
    'Dennistoun',
    'Shawlands',
    'Hyndland',
    'Partick',
    'Bearsden',
    'Milngavie',
    'Newton Mearns',
    'Bishopbriggs',
    'Paisley',
  ],
}

/*
  Pricing was not supplied for Clyde & Coat. Do not invent rates —
  add real prices or packages here once the client provides them.
*/
export const pricing = {
  id: 'pricing',
  eyebrow: 'Pricing',
  heading: 'Every job is quoted in writing',
  sub: 'Pricing details to be supplied. Call or send a request for a free written quote.',
  plans: [],
}

/*
  SAMPLE PLACEHOLDERS ONLY — not real reviews. Replace with genuine,
  attributed client feedback before launch. No star ratings or review counts.
*/
export const testimonials = {
  id: 'reviews',
  eyebrow: 'Sample feedback (placeholder)',
  heading: 'Sample testimonials (placeholder)',
  items: [
    {
      quote:
        'Sample placeholder — thorough filling and sanding before any paint went on, and every room was left clean each evening.',
      name: 'Sample placeholder A',
      detail: 'Preparation & interior finish · Replace before launch',
    },
    {
      quote:
        'Sample placeholder — the written quote laid out every surface clearly with no surprises when the work finished.',
      name: 'Sample placeholder B',
      detail: 'Written quote & clarity · Replace before launch',
    },
    {
      quote:
        'Sample placeholder — dust sheets went down straight away and the woodwork finish looks crisp in both morning and evening light.',
      name: 'Sample placeholder C',
      detail: 'Tidy finish · Replace before launch',
    },
  ],
}

export const faq = {
  id: 'faq',
  eyebrow: 'Planning a project',
  heading: 'Frequently asked questions',
  headingItalic: 'questions',
  imageAlt:
    'Freshly decorated Glasgow sandstone tenement bay-window room with ornate cornicing, painted woodwork and protective canvas dust sheets',
  items: [
    {
      q: 'Do you offer free written quotes?',
      a: 'Yes. We visit the space, talk through the work and send an itemised written quote with no obligation before any work begins.',
    },
    {
      q: 'Can you paint just one room?',
      a: 'Yes. Single rooms are a normal job for us, from a bay-window bedroom or sitting room to a hallway.',
    },
    {
      q: 'How do you protect furniture and floors?',
      a: 'Smaller items are moved aside, furniture is covered, and clean dust sheets protect floors, stairs and fittings throughout.',
    },
    {
      q: 'Do you work in commercial premises?',
      a: 'Yes. We decorate offices, cafes and shopfronts, planned around opening hours with low-odour finishes where needed.',
    },
    {
      q: 'Do you plaster or repair walls before painting?',
      a: 'Yes. Patching, skimming, filling and sanding can be handled first so the finish coat goes onto a sound, even surface.',
    },
  ],
}

export const cta = {
  heading: 'Have a room, flat or shopfront in mind?',
  text: 'Tell us what needs painting or decorating and we will arrange a visit and a written quote.',
  button: { label: 'Get a free quote', href: '#quote' },
}

export const contact = {
  id: 'quote',
  eyebrow: 'Contact',
  heading: 'Request a free quote',
  sub: 'Tell us about the space and the work needed. We will follow up with a clear written quote before anything begins.',
  talkLabel: 'Prefer to talk?',
  // Front-end only form. Opens pre-filled mailto to dummy email on submit.
  formAction: '',
  services: [
    'Domestic Painters',
    'Commercial Painters',
    'Floor Sanding',
    'Tiling & Scaffolding',
    'Stone Cleaning',
    'Plastering',
    'Joinery',
    'Electricians',
    'Plumbing',
    'Something else',
  ],
}

export const footer = {
  location: 'Glasgow, Scotland',
  copyright: '© 2026 Clyde & Coat · Fictional test site',
  wordmark: 'GLASGOW',
}

import heroImage from './assets/images/hero-glasgow-door.jpg'
import marqueeImage from './assets/images/marquee-decorating.jpg'
import commercialPainting from './assets/images/commercial-painting.jpg'
import floorSanding from './assets/images/floor-sanding.jpg'
import plasteringSkimming from './assets/images/plastering-skimming.jpg'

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
  { label: 'Services', href: '#/services' },
  { label: 'Work', href: '#/work' },
  { label: 'Areas', href: '#/areas' },
  { label: 'FAQ', href: '#/faq' },
  { label: 'Contact', href: '#/contact' },
]

export const accessibilityLabels = {
  skipToMain: 'Skip to main content',
}

export const quoteCta = { label: 'Get a free quote', href: '#/contact' }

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
  pauseLabel: 'Pause moving services',
  resumeLabel: 'Resume moving services',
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
      href: '#/services/domestic-painters',
      image: marqueeImage,
      imageAlt:
        'Freshly painted Glasgow sandstone tenement bay-window room with protected floor sheets',
    },
    {
      index: '02',
      icon: 'ShieldCheck',
      title: 'Exterior Painting',
      text: 'Render, stonework, fascia, doors and window frames cleaned back and coated for Glasgow weather.',
      href: '#/services/stone-cleaning',
      image: heroImage,
      imageAlt:
        'Glasgow sandstone tenement front door and iron railings in overcast daylight',
    },
    {
      index: '03',
      icon: 'Sparkles',
      title: 'Commercial Decorating',
      text: 'Offices, cafes and shopfronts painted around opening hours with low-odour finishes where needed.',
      href: '#/services/commercial-painters',
      image: commercialPainting,
      imageAlt: 'Painter brushing deep red paint onto a traditional Glasgow shopfront',
    },
    {
      index: '04',
      icon: 'Hammer',
      title: 'Floor Sanding & Trades',
      text: 'Timber floor sanding and sealing alongside plastering, joinery and related trades.',
      href: '#/services/floor-sanding',
      image: floorSanding,
      imageAlt: 'Floor sander working across a stripped pine floor in a bright tenement room',
    },
    {
      index: '05',
      icon: 'Wrench',
      title: 'Stone Cleaning & Plastering',
      text: 'Gentle masonry cleaning, skimming and surface repairs before finish coats go on.',
      href: '#/services/plastering',
      image: plasteringSkimming,
      imageAlt: 'Plasterer skimming a wall with a trowel beside a bay window in a tenement flat',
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
      href: '#/services/domestic-painters',
    },
    {
      eyebrow: 'Business spaces',
      title: 'Commercial Decorating',
      text: 'Offices, cafes and shopfronts painted around your opening hours with low-odour finishes.',
      href: '#/services/commercial-painters',
    },
  ],
}

export const services = {
  id: 'services', eyebrow: 'Full service list', heading: 'Services',
  sub: 'Painting and decorating, with related trades that can sit alongside the work.',
  items: [
    { slug: 'domestic-painters', icon: 'PaintRoller', title: 'Domestic Painters', text: 'Interior and exterior painting for flats, tenements and houses.', summary: 'Interior and exterior painting for flats, tenements and houses.', deliverables: ['Walls, ceilings and woodwork prepared for painting.', 'Interior and exterior surfaces finished in chosen colours.', 'Furniture and floors protected during the work.'], faq: [{ q: 'Which homes do you work in?', a: 'We take on flats, tenements and houses, from single rooms to larger projects.' }] },
    { slug: 'commercial-painters', icon: 'PaintRoller', title: 'Commercial Painters', text: 'Decorating for offices, shops, cafes and other working spaces.', summary: 'Decorating for offices, shops, cafes and other working spaces.', deliverables: ['Walls, ceilings, woodwork and shopfronts decorated.', 'Work planned around the needs of the space.', 'Low-odour finishes considered where needed.'], faq: [{ q: 'Can work be planned around opening hours?', a: 'Yes. Commercial work can be planned around opening hours.' }] },
    { slug: 'floor-sanding', icon: 'PaintRoller', title: 'Floor Sanding', text: 'Sanding, gap filling and sealing for timber floors.', summary: 'Sanding, gap filling and sealing for timber floors.', deliverables: ['Timber floors sanded back.', 'Gaps filled where appropriate.', 'Floors sealed after preparation.'], faq: [{ q: 'Can floor sanding be combined with decorating?', a: 'Yes. It can be planned alongside related decorating work.' }] },
    { slug: 'tiling-and-scaffolding', icon: 'PaintRoller', title: 'Tiling & Scaffolding', text: 'Wall and floor tiling, plus scaffolding arranged for taller work.', summary: 'Wall and floor tiling, plus scaffolding arranged for taller work.', deliverables: ['Wall and floor tiling.', 'Scaffolding arranged for taller work.', 'Work coordinated with the surrounding project.'], faq: [{ q: 'Can this be coordinated with painting?', a: 'Yes. Related work can be planned alongside decorating.' }] },
    { slug: 'stone-cleaning', icon: 'PaintRoller', title: 'Stone Cleaning', text: 'Gentle cleaning of stonework and masonry to lift built-up grime.', summary: 'Gentle cleaning of stonework and masonry to lift built-up grime.', deliverables: ['Stonework and masonry assessed.', 'Gentle cleaning to lift built-up grime.', 'Surfaces prepared for any agreed follow-on work.'], faq: [{ q: 'Do you clean masonry before exterior painting?', a: 'Stone cleaning can be arranged as part of a wider exterior project.' }] },
    { slug: 'plastering', icon: 'PaintRoller', title: 'Plastering', text: 'Patching, skimming and repair work to give paint a sound surface.', summary: 'Patching, skimming and repair work to give paint a sound surface.', deliverables: ['Small plaster repairs and patching.', 'Skimming where a smoother surface is needed.', 'Preparation before priming and painting.'], faq: [{ q: 'Can plastering be done before painting?', a: 'Yes. Plastering and surface repairs can be scheduled before decorating.' }] },
    { slug: 'joinery', icon: 'PaintRoller', title: 'Joinery', text: 'Doors, skirting, shelving and trim fitted or repaired before painting.', summary: 'Doors, skirting, shelving and trim fitted or repaired before painting.', deliverables: ['Doors and trim fitted or repaired.', 'Skirting and shelving work.', 'Joinery prepared for a decorating finish.'], faq: [{ q: 'Can joinery be included in a decorating project?', a: 'Yes. Related joinery can be coordinated with decorating work.' }] },
    { slug: 'electricians', icon: 'PaintRoller', title: 'Electricians', text: 'Lighting and fittings checked or fitted by a qualified electrician.', summary: 'Lighting and fittings checked or fitted by a qualified electrician.', deliverables: ['Lighting and fittings checked.', 'Fittings installed by a qualified electrician.', 'Work coordinated with room preparation.'], faq: [{ q: 'Can electrical work be arranged before decorating?', a: 'Yes. It can be coordinated before finish coats are applied.' }] },
    { slug: 'plumbing', icon: 'PaintRoller', title: 'Plumbing', text: 'Small plumbing repairs sorted before decorating starts.', summary: 'Small plumbing repairs sorted before decorating starts.', deliverables: ['Small plumbing repairs.', 'Work coordinated before decorating where practical.', 'Clear discussion of the requested scope before quoting.'], faq: [{ q: 'Can small plumbing repairs be included?', a: 'Small plumbing repairs can be discussed as part of the project scope.' }] },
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
  mergedLabel: 'Your finished space',
  mergedLabelItalic: 'space',
  marqueeWord: 'CLYDE & COAT',
  pauseMarqueeLabel: 'Pause moving wordmark',
  resumeMarqueeLabel: 'Resume moving wordmark',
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
  id: 'areas', eyebrow: 'Areas we cover', heading: 'Glasgow and the surrounding towns',
  pauseMarqueeLabel: 'Pause moving areas',
  resumeMarqueeLabel: 'Resume moving areas',
  sub: 'If you are nearby and do not see your area listed, get in touch and we will let you know.',
  items: [
    { slug: 'west-end', name: 'West End', summary: 'Painting and decorating for West End homes and working spaces.' },
    { slug: 'dennistoun', name: 'Dennistoun', summary: 'Painting and decorating for homes and spaces in Dennistoun.' },
    { slug: 'shawlands', name: 'Shawlands', summary: 'Painting and decorating for homes and businesses in Shawlands.' },
    { slug: 'hyndland', name: 'Hyndland', summary: 'Painting and decorating for homes and properties in Hyndland.' },
    { slug: 'partick', name: 'Partick', summary: 'Painting and decorating for homes and working spaces in Partick.' },
    { slug: 'bearsden', name: 'Bearsden', summary: 'Painting and decorating services available in Bearsden.' },
    { slug: 'milngavie', name: 'Milngavie', summary: 'Painting and decorating services available in Milngavie.' },
    { slug: 'newton-mearns', name: 'Newton Mearns', summary: 'Painting and decorating services available in Newton Mearns.' },
    { slug: 'bishopbriggs', name: 'Bishopbriggs', summary: 'Painting and decorating services available in Bishopbriggs.' },
    { slug: 'paisley', name: 'Paisley', summary: 'Painting and decorating services available in Paisley.' },
  ],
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

export const contact = {
  id: 'quote',
  eyebrow: 'Contact',
  heading: 'Request a free quote',
  sub: 'Tell us about the space and the work needed. We will follow up with a clear written quote before anything begins.',
  talkLabel: 'Prefer to talk?',
  // Front-end only form. Opens pre-filled mailto to dummy email on submit.
  formAction: '',
  validation: {
    name: 'Enter a name between 2 and 80 characters.',
    phone: 'Enter a valid phone number with 7 to 15 digits.',
    email: 'Enter a valid email address or leave the field blank.',
    message: 'Enter a message between 10 and 1000 characters.',
  },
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

export const notFound = {
  eyebrow: 'Page not found',
  heading: "We couldn't find that page.",
  sub: 'Browse our services or return home.',
  homeLabel: 'Home',
  servicesLabel: 'Services',
}

export const footer = {
  location: 'Glasgow, Scotland',
  copyright: '© 2026 Clyde & Coat · Fictional test site',
  wordmark: 'GLASGOW',
}


export const imageSlotPrompts = {
  overview: {
    services: 'Painter preparing an interior wall in a Glasgow sandstone tenement, freshly painted woodwork nearby, canvas dust sheets and soft overcast Scottish daylight, no text or logos.',
    areas: 'Glasgow sandstone tenement street with freshly painted timber doors and window frames, quiet residential street and soft overcast Scottish daylight, no readable signs, text or logos.',
    faq: 'Freshly decorated Glasgow sandstone tenement bay-window room with crisp painted woodwork, ornate cornicing and soft overcast Scottish daylight, no text or logos.',
    contact: "Painter's neatly prepared workspace inside a Glasgow sandstone tenement, canvas dust sheets and freshly painted woodwork in soft overcast Scottish daylight, no people, text or logos.",
  },
  services: {
    'domestic-painters': 'Glasgow sandstone tenement front door with freshly painted timber woodwork, tidy entry and overcast Scottish daylight, editorial property photography, no people, no text or logos.',
    'commercial-painters': 'Traditional Glasgow sandstone shopfront with carefully prepared and freshly painted timber fascia and door, overcast Scottish daylight, realistic decorating project photography, no text or logos.',
    'floor-sanding': 'Timber floorboards being professionally sanded in a bright Glasgow tenement room, tall sash window and soft overcast Scottish daylight, realistic painting and decorating photography, no text or logos.',
    'tiling-and-scaffolding': 'Glasgow home renovation showing neatly installed wall tiles and safe exterior scaffolding beside sandstone masonry, soft overcast Scottish daylight, realistic trade photography, no people, no text or logos.',
    'stone-cleaning': 'Close view of Glasgow sandstone masonry during gentle stone cleaning, visible natural stone texture and careful surface treatment, overcast Scottish daylight, no text or logos.',
    plastering: 'Plasterer carefully skimming a Glasgow sandstone tenement interior wall before paint preparation, bay window and soft overcast Scottish daylight, realistic project photography, no text or logos.',
    joinery: 'Joiner fitting clean timber skirting and door trim inside a Glasgow sandstone tenement room before painting, protected floor and overcast Scottish daylight, no text or logos.',
    electricians: 'Electrician fitting a simple ceiling light in a freshly prepared Glasgow tenement room, tidy tools and protected surfaces, soft overcast Scottish daylight, no text or logos.',
    plumbing: 'Plumber making a small pipe repair in a tidy Glasgow home before decorating, close editorial view of careful workmanship, soft overcast Scottish daylight, no text or logos.',
  },
  area: (name) => `Distinctive ${name} Glasgow streetscape with sandstone tenements and a freshly painted front door or window woodwork, soft overcast Scottish daylight, realistic local painting and decorating photography, no signs, text or logos.`,
  work: {
    'sitting-room': 'Finished West End Glasgow sandstone tenement sitting room with freshly painted walls and woodwork, ornate cornicing and soft overcast Scottish daylight, no text or logos.',
    'shopfront-woodwork': 'Shawlands Glasgow sandstone shopfront with carefully prepared and freshly painted timber woodwork, overcast Scottish daylight, no readable signs, text or logos.',
    'floor-restoration': 'Restored timber floorboards in a bright Dennistoun Glasgow flat, freshly sanded and sealed with tall sash windows and overcast Scottish daylight, no text or logos.',
    'exterior-door': 'Hyndland Glasgow sandstone tenement entrance with a freshly painted timber door and clean iron railings, soft overcast Scottish daylight, no text or logos.',
    'wall-skim-prep': 'Wall skimming and surface preparation in a Bearsden home, smooth plaster beside a window before painting, soft overcast Scottish daylight, no text or logos.',
    'bay-window-shutters': 'Freshly painted timber shutters and crisp architrave around a Partick Glasgow tenement bay window, soft overcast Scottish daylight, no text or logos.',
  },
}

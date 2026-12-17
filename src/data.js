export const services = [
  {
    icon: 'site',
    title: 'Operational websites',
    text: 'Not a brochure. A site your customers and staff use every day, designed, built, hosted and maintained for you.',
    items: [
      'Fast, mobile‑first marketing pages written to convert',
      'Online booking, quote requests and intake forms',
      'Customer portals, payments and invoicing',
      'Admin back office for your team',
      'Search visibility, analytics and hosting set up properly',
    ],
  },
  {
    icon: 'chart',
    title: 'Analysis and dashboards',
    text: 'We pull the data you already have into one place and turn it into answers you can act on.',
    items: [
      'Live dashboards for sales, operations and finance',
      'Connections to the tools you already use (POS, CRM, accounting, spreadsheets)',
      'Automated weekly and monthly reports',
      'One‑off analysis: pricing, customers, costs, forecasting',
      'Plain‑English summaries, not just charts',
    ],
  },
  {
    icon: 'search',
    title: 'Marketing and SEO',
    text: 'Get found by the people already searching for what you sell, and keep them coming back.',
    items: [
      'On‑page SEO built into every site we make',
      'Google Business Profile, Analytics and Search Console setup',
      'Local SEO and review management',
      'Content and email campaigns',
      'A monthly report tied to leads and sales, not vanity metrics',
    ],
  },
  {
    icon: 'chat',
    title: 'AI and chatbots',
    text: 'Put AI to work on the repetitive parts of your day, trained on your own business and handing off to a person when it matters.',
    items: [
      'Website chatbots that answer customer questions 24/7',
      'Bots that book appointments, take quote requests and capture leads',
      'Trained on your own services, prices, policies and FAQs',
      'AI help for your team: drafting replies, summarising reviews and reports',
      'Hand‑off to a real person, with every conversation logged',
    ],
  },
];

export const restaurantStats = [
  { label: 'Sales today', value: '$6,840', pct: 72 },
  { label: 'Food cost', value: '29%', pct: 58, accent: true },
  { label: 'Labour vs. sales', value: '27%', pct: 54 },
  { label: 'Pour cost', value: '19%', pct: 38, accent: true },
  { label: 'Covers booked', value: '184', pct: 80 },
  { label: 'New reviews', value: '4.7 ★', pct: 94 },
];

export const industries = [
  ['Restaurants and bars', 'Sales by item and hour, food, labour and pour cost, reservations and reviews in one dashboard.'],
  ['Salons, spas and gyms', 'Online booking and memberships, no‑show reminders, and retention by client and stylist or trainer.'],
  ['Clinics and health practices', 'Appointment booking and intake forms, plus utilisation and revenue by provider.'],
  ['Auto and home services', 'Quote requests, job scheduling and invoicing, with job profitability and lead source tracking.'],
  ['Retail and e‑commerce', 'Online store, inventory and sales dashboards, and best‑seller and reorder reports.'],
  ['Real estate', 'Listing pages and lead capture, with pipeline and days‑on‑market reporting.'],
  ['Professional services', 'Client portals and intake, with utilisation, billing and pipeline dashboards.'],
  ['Logistics and industrial', 'Partner intake, order and shipment tracking, and operations dashboards.'],
  ['Nonprofits', 'Donation and volunteer sign‑up, with donor and program impact reporting.'],
];

export const steps = [
  ['Discovery call', '30 minutes on how your business runs, what is slowing you down and what you want to measure.'],
  ['Plan and quote', 'A written scope, timeline and fixed price within a few days. No surprises later.'],
  ['Design and build', 'Weekly previews you can click through, so you see progress and steer as we go.'],
  ['Launch and care', 'We go live and train your team. An optional monthly plan covers hosting and keeps everything running after that.'],
];

export const projects = [
  {
    shot: 'aki',
    kind: 'Client project · Industrial',
    title: 'AKI Battery Recycling',
    text: 'Website for a First Nations‑led lithium‑ion battery recycler in Ontario: a clear story of the company, its impact and its collect‑process‑refine model, with a path for partners to recycle with them.',
    chips: ['Brand website', 'Process storytelling', 'Partner intake'],
    url: 'https://akirecycling.com/',
  },
  {
    shot: 'book',
    kind: 'Example build · Home services',
    title: 'Booking and quoting system',
    text: 'A contractor site where customers pick a time and request a quote online, and the owner sees every job, quote and payment in one admin view.',
    chips: ['Online booking', 'Quote requests', 'Admin dashboard'],
  },
  {
    shot: 'dash',
    kind: 'Example build · Restaurant and bar',
    title: 'Restaurant performance dashboard',
    text: 'A live dashboard that joins point‑of‑sale, inventory, scheduling and reservation data: sales by item and hour, food and pour cost, labour against sales, and a weekly report emailed to the owners.',
    chips: ['POS integration', 'Cost tracking', 'Automated reports'],
  },
];

export const oneTime = [
  {
    name: 'Launch',
    price: '$2.5k–$5k',
    text: 'A professional site that brings in leads, live in 2 to 4 weeks.',
    items: ['Up to 8 custom pages', 'Contact and quote request forms', 'Search and analytics setup', 'Domain setup and launch on our hosting'],
  },
  {
    name: 'Insight',
    price: '$3k–$8k',
    text: 'Dashboards and analysis on the data you already have. Pairs with any site.',
    items: ['Data audit and clean‑up', 'Up to 3 live dashboards', 'Connections to your existing tools', 'Automated monthly report', 'Findings walkthrough with your team'],
  },
  {
    name: 'Operate',
    price: '$6k–$15k',
    text: 'Your website plus the tools that run the business, live in 4 to 8 weeks.',
    items: ['Everything in Launch', 'Booking, payments or customer portal', 'Admin back office for your team', 'One live dashboard on your key numbers'],
  },
];

export const monthly = [
  {
    name: 'Maintenance',
    price: 'Custom quote',
    text: 'Hosting plus everything that keeps your site running as expected after launch. Priced on how much your site needs, and entirely optional.',
    items: ['Fast, secure hosting', 'Uptime monitoring', 'Daily backups', 'Security and software updates', 'Small content edits'],
  },
  {
    name: 'Growth',
    price: '$300–$1.5k',
    unit: '/ month',
    text: 'Ongoing marketing to bring in more customers, after a one‑time SEO setup.',
    items: ['Local SEO and Google Business Profile', 'Review requests and replies', 'Monthly content and email campaigns', 'Monthly report on traffic, leads and sales'],
  },
];

export const packageOptions = ['Not sure yet', ...oneTime.map((p) => p.name), ...monthly.map((p) => p.name)];

export const faqs = [
  ['Do I own the website and the data?', 'Yes. The code, content, domain and data are yours. If you ever move on, we hand everything over.'],
  ['We already have a website. Can you work with it?', 'Often, yes. We can add booking, portals or dashboards to what you have, or rebuild it if that is the better value. We will tell you which on the first call.'],
  ['Our data is spread across spreadsheets and different apps. Is that a problem?', 'That is the normal starting point. Part of every Insight project is gathering and cleaning the data so the dashboards stay accurate.'],
  ['How soon will marketing and SEO show results?', 'Setup work like your Google Business Profile helps within weeks, but search rankings usually take 3 to 6 months to move. Nobody can honestly guarantee a #1 ranking, so we report on what matters to you: calls, bookings and sales.'],
  ['How do payments work?', 'Typically 40% to start, 40% at the design and build review, and 20% at launch. Monthly plans, including hosting, are billed monthly and can be cancelled any time.'],
];

export const heroBars = [38, 44, 41, 52, 49, 58, 63, 61, 72, 79];

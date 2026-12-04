import { BarChart3, Layout, PenTool, Megaphone, ArrowUpRight } from 'lucide-react';
import { Service } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Digital Marketing',
    description: 'Advertising built around calls, with numbers you can check yourself.',
    icon: Megaphone,
  },
  {
    id: '2',
    title: 'Brand Strategy',
    description: 'Refining your voice to speak with authority, elegance, and clarity.',
    icon: PenTool,
  },
  {
    id: '3',
    title: 'Web Development',
    description: 'High-performance digital experiences built on modern, scalable architecture.',
    icon: Layout,
  },
  {
    id: '4',
    title: 'Lead Generation',
    description: 'Systems that convert traffic into qualified opportunities automatically.',
    icon: BarChart3,
  }
];

export const WORK_CATEGORIES = [
  { id: 'all', label: 'All work' },
  { id: 'everything', label: 'We run several parts' },
  { id: 'site-brand', label: 'Site and brand' },
  { id: 'ads-search', label: 'Ads and search' }
];

export interface CaseStudy {
  id: string;
  client: string;
  industry: string;
  location: string;
  year: string;
  /*
    Числа необязательны. Кейс, у которого есть живой сайт и понятно, что мы
    делали, честнее кейса с выдуманной метрикой — а подтверждённых цифр у
    части проектов просто нет.
  */
  metric?: string;
  metricLabel?: string;
  secondaryMetric?: string;
  secondaryLabel?: string;
  /* Снимок сайта клиента. Есть не у всех: сток мы убрали. */
  image?: string;
  video?: string;
  description: string;
  services: string[];
  color: string;
  category: 'everything' | 'site-brand' | 'ads-search';
  challenge?: string;
  solution?: string;
  results?: { label: string; value: string; growth: string }[];
  keyFeatures?: string[];
  testimonial?: { quote: string; author: string; role: string };
  /*
    Что именно на обложке. Без этого поля обложка подписывалась «сайт, который
    мы построили», и макет или бренд выдавался бы за готовый сайт.
    site   — живой сайт, который построили мы
    design — макет сайта, который ещё не запущен
    brand  — фирменный стиль (логотип, машина, форма, вывеска)
  */
  cover?: 'site' | 'design' | 'brand';
  /* Где проект сейчас, если он не закончен. Видно на карточке и в кейсе. */
  status?: string;
  /* Кадры с подписями. wide — во всю ширину и без обрезки, whole — в паре, но целиком. */
  gallery?: { src: string; caption: string; wide?: boolean; whole?: boolean }[];
  logo?: string;
  logoSvg?: string;
  brandGuidelines?: string;
  website?: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  /*
    Порядок кейсов с 4 декабря 2026: сначала клиенты, у которых мы ведём сразу
    несколько частей, потом отдельные работы. Владелец: «добавить кейсы
    комплексной работы». Картинки взяты из гайдлайнов, которые мы сделали, и
    с живых сайтов. Wash Lab сюда не добавляем: это концепт, он не запущен.

    Правило прежнее: ни одного числа результата без подтверждения. Машины,
    форма и вывески показаны на макетах, поэтому подписаны как дизайн.
  */
  {
    id: '01',
    client: 'Roman Service',
    image: '/cases/roman-site.webp',
    cover: 'site',
    industry: 'HVAC Services',
    location: 'North Port, Florida',
    year: '2024',
    description: 'Took an HVAC company off a single lead source and onto its own brand, its own site, Google and Meta, with a system that catches every request.',
    services: ['Brand', 'Website', 'Google Ads', 'Meta Ads', 'CRM'],
    color: '#089662',
    category: 'everything',
    challenge: "Roman Service relied entirely on Angie's List for leads, making the business dependent on a single, unpredictable source. The owner was skeptical about digital advertising after previous failures.",
    solution: "We started small: one test campaign on Meta Ads, so the risk was a few hundred dollars and not a season. It brought calls, so we built the site it deserved and put a CRM behind it, and now every request lands somewhere instead of in a phone that was busy. The brand came along with it: one logo, one set of colours, the same on a card, a sign and a screen.",
    keyFeatures: ['Logo and brand guideline', 'Website with online booking', 'Google and Meta ads', 'Calls, forms and messages in one place'],
    gallery: [
      { src: '/cases/roman-sign.webp', caption: 'Sign design from the brand guideline' },
      { src: '/cases/roman-cards.webp', caption: 'Business card from the brand guideline' }
    ],
    testimonial: {
      quote: "I honestly didn't expect it to work so fast. I was always skeptical about advertising because before it just ate up the budget with no result. But here I see real calls, requests, people who leave contacts and really need HVAC system installation.",
      author: "Roman",
      role: "Owner, Roman Service LLC"
    },
    logo: "/Roman's Service - Brand Guidelines 2 copy/01_Logos/Primary_Logo/FullColor/Roman_Primary_Logo_FullColor.png",
    logoSvg: "/Roman's Service - Brand Guidelines 2 copy/01_Logos/Primary_Logo/FullColor/Roman_Primary_Logo_FullColor.svg",
    brandGuidelines: "/Roman's_Brand_Guideline copy.pdf",
    website: 'https://www.acromanservice.com/'
  },
  {
    id: '12',
    client: 'A Plus Heating & Air',
    image: '/cases/aplus-site.webp',
    cover: 'site',
    industry: 'HVAC Services',
    location: 'Citrus Heights, California',
    year: '2026',
    description: 'Gave a Sacramento heating and air company a face people remember: a superhero in a suit who lives on the site, the vans and the cards.',
    services: ['Brand', 'Mascot', 'Website', 'Van design'],
    color: '#1F6FB2',
    category: 'everything',
    challenge: 'Most HVAC vans in one city look alike: a flame, a snowflake and a phone number. A homeowner who saw yours yesterday cannot tell it from the next one.',
    solution: 'We drew a character and built everything around him. The same hero opens his jacket on the van, flies across the first screen of the site and stands next to the phone number, so the truck in the driveway and the page on the phone are clearly one company.',
    keyFeatures: ['Logo and brand guideline', 'A mascot of their own', 'Van wrap and signs', 'Website for Greater Sacramento'],
    gallery: [
      { src: '/cases/aplus-van.webp', caption: 'Van wrap design, all four sides', wide: true },
      { src: '/cases/aplus-mascot.webp', caption: 'The character, drawn for this company only', whole: true },
      { src: '/cases/aplus-sign.webp', caption: 'Sign design' },
      { src: '/cases/aplus-cards.webp', caption: 'Business cards' }
    ],
    website: 'https://aplusheatingair.com/'
  },
  {
    id: '13',
    client: 'IKYB HVAC Services',
    image: '/cases/ikyb-site.webp',
    cover: 'site',
    industry: 'HVAC Services',
    location: 'Los Angeles, California',
    year: '2026',
    description: 'I Know You are the Best: one bold name turned into a brand, a van, a uniform and a site where a homeowner can call or book.',
    services: ['Brand', 'Website', 'Print', 'Mosco'],
    color: '#1A2BD8',
    category: 'everything',
    challenge: 'The name is long and unusual. Left alone it gets shortened, misspelled and forgotten.',
    solution: 'We packed the name into a cube you can read from across the street and gave it one strong blue. Then we carried it everywhere the company meets a customer: the van, the cap, the yard sign after a job, the printed pieces and the website. Calls and bookings from the site go into Mosco.',
    keyFeatures: ['Brand guideline, 98 pages', 'Van, uniform and yard sign', 'Website with online booking', 'Calls and bookings in Mosco'],
    gallery: [
      { src: '/cases/ikyb-van.webp', caption: 'Van design, shown on a mockup' },
      { src: '/cases/ikyb-yard-sign.webp', caption: 'Yard sign design, shown on a mockup' },
      { src: '/cases/ikyb-merch.webp', caption: 'Uniform and everyday pieces, shown on a mockup' },
      { src: '/cases/ikyb-cap.webp', caption: 'Cap design, shown on a mockup' }
    ],
    website: 'https://ikybhvacservices.com/'
  },
  {
    id: '07',
    client: 'Royal Remodeling & Design',
    image: '/cases/royal-site.webp',
    cover: 'site',
    industry: 'Construction',
    location: 'Sarasota, Florida',
    year: '2026',
    description: 'Built a site that looks like the homes this company remodels, with a chat and online booking that bring the request straight to the team.',
    services: ['Website', 'Online booking', 'Mosco'],
    color: '#B08D3E',
    category: 'everything',
    challenge: 'A full home or condo remodel is a big decision. People look at the work first and call only the company that already looks right for their house.',
    solution: 'We let the projects do the talking and kept the page quiet around them. A visitor books a consultation online or writes in the chat, and both land in Mosco. The team adds new projects to the site without waiting for us.',
    keyFeatures: ['Website with a project portfolio', 'The team can add projects on their own', 'Chat and online booking'],
    website: 'https://www.remodelwithroyal.com/'
  },
  {
    id: '04',
    client: 'Appliance Repair Clinic',
    image: '/cases/clinic-site.webp',
    cover: 'site',
    industry: 'Home Services',
    location: 'Los Angeles, California',
    year: '2026',
    description: 'One robot doctor, two companies: appliance repair and HVAC under one family look, each with its own site and its own booking.',
    services: ['Brand', 'Mascot', 'Website', 'Mosco'],
    color: '#2F6DB5',
    category: 'everything',
    challenge: 'The same owner fixes refrigerators and air conditioners. One mixed site confuses people, and two unrelated brands cost twice as much to build and to remember.',
    solution: 'We made a robot doctor and put him in both companies. Appliance Repair Clinic got the yellow badge and Cool Doc got the blue one. A visitor picks the broken appliance, picks a time, and the request lands in one place for the office.',
    keyFeatures: ['Logobook for two brands', 'A mascot they share', 'Booking by appliance on the first screen', 'Signs, badges and cards'],
    gallery: [
      { src: '/cases/clinic-cover.webp', caption: 'The logobook for both companies', wide: true },
      { src: '/cases/clinic-signs.webp', caption: 'Sign design for both brands' },
      { src: '/cases/clinic-badges.webp', caption: 'Badges for the technicians' }
    ],
    website: 'https://appliancerepairclinic.net/'
  },
  {
    id: '03',
    client: 'Detailed Exotics Portland',
    image: '/cases/detailed-site.webp',
    cover: 'design',
    status: 'New site is ready, launch is next',
    industry: 'Automotive',
    location: 'Vancouver, Washington and Portland, Oregon',
    year: '2026',
    description: 'A studio for exotic cars gets a brand to match them, and a site where you turn a 3D car and see which panels the film covers and what it costs.',
    services: ['Brand', 'Website', '3D price builder', 'Google Ads', 'Local search'],
    color: '#F5C400',
    category: 'everything',
    challenge: 'Nobody can picture protection film. People ask for a price, get a list of package names and go quiet.',
    solution: 'We drew the packages on a car. You pick one, the film rolls over the panels it covers, and the price sits next to it. Around that we built the brand, from the mark to the cards and the uniform, and every page of the new site.',
    keyFeatures: ['Logo and brand guideline', 'New site, designed and built', '3D car with packages and prices', 'Cards, uniform and packaging'],
    gallery: [
      { src: '/cases/detailed-3d.webp', caption: 'The price builder: turn the car, pick a package', wide: true },
      { src: '/cases/detailed-cards.webp', caption: 'Business cards from the brand guideline' },
      { src: '/cases/detailed-pattern.webp', caption: 'The mark and the brand pattern' },
      { src: '/cases/detailed-merch.webp', caption: 'Packaging design', wide: true }
    ]
  },
  {
    id: '14',
    client: 'HP Tinting',
    image: '/cases/hp-new-site.webp',
    cover: 'design',
    status: 'New site is designed, build is next',
    industry: 'Automotive',
    location: 'Vancouver, Washington and Portland, Oregon',
    year: '2026',
    description: 'Put online booking and a chat on the site a tint shop already had, then designed the new one around the question every driver asks: how much.',
    services: ['Online booking', 'Ads', 'New site design', 'Mosco'],
    color: '#313ADD',
    category: 'everything',
    challenge: 'A driver who wants tint asks two things: how much, and when can I come in. Both should have an answer before anyone picks up a phone.',
    solution: 'We did not make the shop wait for a new site. Booking and chat went onto the current one first, so requests arrive with a service and a time. Then we designed the new site: prices up front, real cars from the shop, and the same booking one tap away.',
    keyFeatures: ['Online booking by service and time', 'Chat on the current site', 'Design of the new site, desktop and phone']
  },
  {
    id: '15',
    client: 'Rejuvenation Nation Medspa',
    image: '/cases/rejuvenation-site.webp',
    cover: 'design',
    status: 'In progress',
    industry: 'Medspa',
    location: 'Northern California',
    year: '2026',
    description: 'Five clinics, one site: a new home for a Northern California medspa where a visitor picks the treatment, the clinic and the time in one place.',
    services: ['Website', 'Online booking'],
    color: '#C05A68',
    category: 'site-brand',
    challenge: 'Five locations mean five sets of hours, staff and openings. A visitor should not have to work out which clinic to call.',
    solution: 'We are building one site where the clinic is a choice inside the booking and not a maze before it. It is being finished now, so there is no public link yet.',
    keyFeatures: ['One site for five clinics', 'Booking built into the site']
  },
  {
    id: '05',
    client: 'Cool Doc HVAC',
    image: '/cases/cooldoc-site.webp',
    cover: 'site',
    industry: 'HVAC Services',
    location: 'Los Angeles, California',
    year: '2026',
    description: 'The HVAC half of the robot doctor family: its own site for the Valley, with the phone and the estimate form on the first screen.',
    services: ['Brand', 'Website', 'Mosco'],
    color: '#D7141A',
    category: 'everything',
    challenge: 'When the air conditioner dies in July, nobody reads. They look for a phone number and a sign that someone can come today.',
    solution: 'The first screen answers that and nothing else: what we fix, where, the number, and a short form for an estimate. The look comes from the same family as Appliance Repair Clinic, so the two companies help each other.',
    keyFeatures: ['Website for the San Fernando Valley', 'Estimate form on the first screen', 'Shared mascot and brand family'],
    gallery: [
      { src: '/cases/clinic-cards.webp', caption: 'Cards for both companies', wide: true }
    ],
    website: 'https://cool-doc.com/'
  },
  {
    id: '16',
    client: 'Karp Construction',
    image: '/cases/karp-van.webp',
    cover: 'brand',
    industry: 'Construction',
    location: 'Elk Grove, California',
    year: '2026',
    description: 'A full brand for a construction company: the mark, the rules and every file a printer, a sign shop or a wrap shop asks for.',
    services: ['Brand', 'Van design', 'Uniform', 'Signs'],
    color: '#1B2A4A',
    category: 'site-brand',
    challenge: 'A builder is judged before the estimate: by the truck, the shirt and the piece of paper left on the table.',
    solution: 'We drew a mark made of a roof and a letter K and put it through everything a crew actually uses. The company got the guideline and a pack of ready files, so the next van or sign does not start from zero.',
    keyFeatures: ['Logo and brand guideline', 'Van, uniform and sign design', 'Pack of ready files for print'],
    gallery: [
      { src: '/cases/karp-uniform.webp', caption: 'Work jacket design' },
      { src: '/cases/karp-sign.webp', caption: 'Sign design' },
      { src: '/cases/karp-cards.webp', caption: 'Business cards' },
      { src: '/cases/karp-cover.webp', caption: 'Cover of the brand guideline' }
    ]
  },
  {
    id: '06',
    client: 'United HVAC',
    image: '/cases/united-sign.webp',
    cover: 'brand',
    industry: 'HVAC Services',
    location: 'San Diego / Sarasota / Tampa',
    year: '2024',
    description: 'One brand and one way to handle requests for an HVAC company that works in three cities at once.',
    services: ['Brand', 'Local search', 'Ads by city', 'CRM'],
    color: '#D3222A',
    category: 'everything',
    challenge: 'Three cities, two coasts and different seasons, with one company name on all of it.',
    solution: 'We made one logobook for every city, separate pages and ads for each one, and a single CRM that sends a request to the right location.',
    keyFeatures: ['Logobook', 'Pages and ads for each city', 'Requests sorted by location'],
    gallery: [
      { src: '/cases/united-cover.webp', caption: 'Cover of the logobook' },
      { src: '/cases/united-cards.webp', caption: 'Business cards' }
    ]
  },
  {
    /*
      Кейс без чисел: подтверждённых метрик по этому проекту у нас нет, а
      выдумывать их мы перестали. Подтверждение — живой сайт, его видно и
      проверяемо. Данные взяты из карточки Web-Development в Monday
      (клиент, город) и проверены запросом 22 августа 2026.
    */
    id: '11',
    client: 'Five Star Comfort',
    industry: 'Heating and Air Conditioning',
    location: 'Bothell, Washington',
    year: '2024',
    description:
      'Built the website for a heating and air conditioning company in the Seattle area: service pages, quote request and a phone number that works from any screen.',
    services: ['Web Development'],
    color: '#089662',
    category: 'site-brand',
    website: 'https://fivestarcomfort.com/',
  },
  {
    id: '02',
    client: 'Drive Car Studio',
    industry: 'Automotive',
    location: 'Los Angeles, California',
    year: '2024',
    video: '',
    description: 'Built the brand and the visual content for a luxury automotive service in Los Angeles and strategic social media marketing.',
    services: ['Brand Strategy', 'Web Design', 'Social Media'],
    color: '#3B82F6',
    category: 'site-brand',
    challenge: "Drive Car Studio needed to establish themselves as a premium provider in the competitive LA automotive services market, competing against established players.",
    solution: "We created a luxury brand identity with high-end photography, a sophisticated website, and targeted Instagram campaigns showcasing before/after transformations.",
    keyFeatures: ['Premium Brand Identity', 'Visual Content Strategy', 'Instagram Marketing']
  },
  {
    id: '08',
    client: 'Radix Flooring',
    industry: 'Home Services',
    location: 'Various',
    year: '2024',
    video: '',
    description: 'Built a digital presence for Radix Flooring: premium flooring options and qualified leads through SEO and paid advertising.',
    services: ['SEO', 'Google Ads', 'Web Design'],
    color: '#2563EB',
    category: 'ads-search',
    challenge: "Radix Flooring needed to compete with big-box retailers and establish themselves as a premium flooring installation service.",
    solution: "We developed a content-rich website showcasing premium flooring options, implemented local SEO strategies, and created targeted Google Ads campaigns for high-intent flooring searches.",
    keyFeatures: ['Premium Portfolio Gallery', 'Local SEO Optimization', 'Material-Focused Content']
  },
  {
    id: '09',
    client: 'Star Dental Implants',
    industry: 'Healthcare',
    location: 'Various',
    year: '2024',
    video: '',
    description: 'Established Star Dental Implants as a trusted provider in a competitive market through educational content, patient stories, and paid advertising.',
    services: ['Content Marketing', 'Google Ads', 'Reputation Management'],
    color: '#10B981',
    category: 'ads-search',
    challenge: "Star Dental Implants needed to build trust in a sensitive medical procedure market where patients research extensively before making decisions.",
    solution: "We created educational content about dental implants, showcased patient success stories, and implemented a sophisticated remarketing strategy for high-intent prospects.",
    keyFeatures: ['Educational Content Hub', 'Patient Success Stories', 'Trust-Building Campaigns']
  },
  {
    id: '10',
    client: 'Design by Nova',
    industry: 'HVAC Services',
    location: 'New York, NY',
    year: '2024',
    video: '',
    description: 'Established Design by Nova as a leading HVAC and mini-split installer in New York, growing market share through local SEO, content, and government program promotion.',
    services: ['Local SEO', 'Content Marketing', 'Google Ads'],
    color: '#8B5CF6',
    category: 'ads-search',
    challenge: "Design by Nova needed to stand out in the competitive New York HVAC market while helping customers access government assistance programs like HEAP Cooling Assistance.",
    solution: "We developed content about HVAC systems and government programs, optimized for local SEO targeting Manhattan, Brooklyn, Staten Island, and Queens, and created educational resources about mini-split systems.",
    keyFeatures: ['Government Program Integration', 'Educational HVAC Content', 'Multi-Borough SEO Strategy']
  }
];

/**
 * Сайты, которые построили МЫ. Не «сайты наших клиентов»: у клиента по
 * рекламе тоже есть сайт, и он не наш.
 *
 * Условие попадания в список ровно одно и проверяется руками: в Monday у
 * клиента есть карточка Web-Development, и адрес отвечает 200.
 *
 * Проверено 22 августа 2026:
 *   Roman Service      — acromanservice.com, 200, North Port FL, совпадает
 *   Five Star Comfort  — fivestarcomfort.com, 200, адрес в Bothell под Сиэтлом,
 *                        совпадает с городом клиента в Monday
 *
 * Не попали и почему:
 *   Design by Nova     — design-by-nova.com отдаёт 404, сайт не работает
 *   ChiefHVAC          — в Monday домен с опечаткой (cheifhvac.com, не отвечает),
 *                        chiefhvac.com показывает заглушку
 *   HP Tinting         — hptinting.com строили не мы, у нас там чат и запись
 *   United HVAC        — unitedhvac.com принадлежит другой компании, не клиенту
 *   Detailed Exotics, HVAC & Appliance Repair Clinic, Hawaii Amazonian,
 *   Seattle InFlow     — адреса неизвестны, спрошены у владельца
 *
 * 4 декабря 2026 добавлены A Plus, IKYB, Royal, Appliance Repair Clinic и
 * Cool Doc: сайты строили мы, все пять открылись и сняты в этот день.
 *
 * НЕ добавлять сюда memaso.com, wedohvacus.com, fusefl.com, fusepsl.com и
 * aaabrothers.com: это клиенты по рекламе, сайты строили не мы. Увидеть свой
 * сайт в чужом портфолио — то, за что клиент перестаёт быть клиентом.
 */
export const BUILT_SITES = [
  { client: 'Roman Service', industry: 'HVAC', location: 'North Port, Florida', website: 'https://www.acromanservice.com/' },
  { client: 'A Plus Heating & Air', industry: 'HVAC', location: 'Citrus Heights, California', website: 'https://aplusheatingair.com/' },
  { client: 'IKYB HVAC Services', industry: 'HVAC', location: 'Los Angeles, California', website: 'https://ikybhvacservices.com/' },
  { client: 'Royal Remodeling & Design', industry: 'Remodeling', location: 'Sarasota, Florida', website: 'https://www.remodelwithroyal.com/' },
  { client: 'Appliance Repair Clinic', industry: 'Appliance repair', location: 'Los Angeles, California', website: 'https://appliancerepairclinic.net/' },
  { client: 'Cool Doc HVAC', industry: 'HVAC', location: 'Los Angeles, California', website: 'https://cool-doc.com/' },
  { client: 'Five Star Comfort', industry: 'Heating and air conditioning', location: 'Bothell, Washington', website: 'https://fivestarcomfort.com/' },
];

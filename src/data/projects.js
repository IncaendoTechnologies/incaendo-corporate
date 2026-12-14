import tomoImage from '../assets/projects/tomo.webp'
import zeeMediaImage from '../assets/projects/zee-media.webp'
import activateStudioImage from '../assets/projects/activate-studio.webp'
import dominosImage from '../assets/projects/dominos.webp'
import jubilantFoodworksImage from '../assets/projects/jubilant-foodworks.webp'
import goodMorningItaliaImage from '../assets/projects/good-morning-italia.webp'
import spritzImage from '../assets/projects/spritz.webp'
import theSeamImage from '../assets/projects/the-seam.webp'
import spiceXpressImage from '../assets/projects/spice-express.webp'
import fliplearnImage from '../assets/projects/fliplearn.webp'
import vansiImage from '../assets/projects/vansi.webp'
import wagonexImage from '../assets/projects/wagonex.webp'
import theSmashImage from '../assets/projects/the-smash.webp'
import sChandImage from '../assets/projects/s-chand.webp'
import policyBazaarImage from '../assets/projects/policybazaar.webp'
import hrmPlatformImage from '../assets/projects/hrm-platform.webp'
import admottImage from '../assets/projects/admott.webp'

// Case studies, written from the approved Company content (design system,
// November 2026) and the company's Project Portfolio document. Every entry follows the same fields, in this order, and
// leaves a field out rather than leaving it blank:
//   client, sector, location, description (what we did, in "we"),
//   features (what the product does, from the portfolio document),
//   outcome (our project's measured result, an approved number),
//   impact (where there is no measured outcome: what the project delivered,
//   drawn only from the approved facts above, never a new claim),
//   technologies, platforms, launched, note.
// Rules: describe what Incaendo built, never the client's own marketing
// copy; never use a client's revenue, staff or outlet counts as our proof;
// international number format; no hype words.
// A project without a screenshot has no `image`; the page shows a name cover.
// `category` drives the Projects page filter; `overview` is the shorter
// line on the home page carousel.
export const projects = [
  {
    name: 'TOMO',
    client: 'TOMO',
    sector: 'Health and wellbeing',
    location: 'London, UK',
    category: 'Digital products',
    image: tomoImage,
    alt: 'TOMO iOS app screens for daily habit suggestions and progress tracking',
    description:
      'We built a conversational iOS app that helps people build healthy daily habits, with personalised suggestions and progress tracking.',
    overview:
      'A conversational iOS app that helps people build healthy daily habits, with personalised suggestions and progress tracking. Live on the UK App Store.',
    technologies: ['React Native', 'Python', 'OrientDB'],
    impact: 'Live on the UK App Store since 2018.',
    platforms: 'iOS (live on the UK App Store)',
    launched: '2018',
  },
  {
    name: 'Zee Media',
    client: 'Zee Media Corporation Limited',
    sector: 'Media and news broadcasting',
    location: 'Mumbai, India',
    category: 'Media & publishing',
    image: zeeMediaImage,
    alt: 'Zee Media news website screens',
    description:
      'We delivered web development for Zee Media, one of India’s leading news broadcasters.',
    overview:
      'Web development for Zee Media, one of India’s leading news broadcasters.',
    technologies: ['PHP'],
    impact: 'A PHP web platform for one of India’s leading news broadcasters.',
    platforms: 'Web',
  },
  {
    name: 'Activate Studio',
    client: 'Activate Studio, our business partner',
    sector: 'Startups',
    location: 'London, UK',
    category: 'Digital products',
    image: activateStudioImage,
    alt: 'Activate Studio curated-content social media website screens',
    description:
      'A framework of separate components that talk to each other through REST APIs, developed and used to build dynamic social media websites with custom requirements around curated content.',
    overview:
      'A framework of separate components connected by REST APIs, used to develop dynamic social media websites with custom requirements around curated content.',
    technologies: ['React', 'Node.js', 'React Native', 'MongoDB'],
    impact:
      'One framework, used to develop dynamic social media websites around curated content.',
    platforms: 'Web',
  },
  {
    name: 'Domino’s',
    client: 'Jubilant FoodWorks Limited',
    sector: 'Food service',
    location: 'India and Indonesia',
    category: 'Food & commerce',
    image: dominosImage,
    alt: 'Domino’s online ordering portal screens',
    description:
      'We built a scalable, secure online ordering platform for Domino’s, hosted across three data centres. The work covered development, quality assurance, deployment and production support, with integrations for payments, point of sale and food delivery aggregators.',
    features: [
      'Online ordering platform',
      'Internal operational web services',
      'Point-of-sale software components',
      'Payment gateway integrations',
      'REST APIs for aggregators',
      'Release management and support',
    ],
    overview:
      'A scalable, secure online ordering portal for Domino’s, hosted across three data centres, with REST APIs for food delivery aggregators. It handled 50,000 transactions in a single day.',
    outcome: 'Handled 50,000 transactions in a single day.',
    technologies: ['PHP'],
    platforms: 'Web, iOS, Android',
    note: 'Delivered for Jubilant FoodWorks, which runs Domino’s Pizza in India and Indonesia.',
  },
  {
    name: 'Jubilant FoodWorks',
    client:
      'Jubilant FoodWorks Limited, which runs Domino’s Pizza in India and Indonesia and Dunkin’ in India',
    sector: 'Food service',
    location: 'India',
    category: 'Food & commerce',
    image: jubilantFoodworksImage,
    alt: 'Jubilant FoodWorks website screens',
    description:
      'We designed and developed the corporate website for Jubilant FoodWorks, presenting its food brands in one experience. The work focused on brand presentation, corporate communication, customer engagement, mobile use and a content structure that can grow.',
    features: [
      'Corporate website platform',
      'Multi-brand experience',
      'Responsive design',
      'Content management integration',
      'Performance optimisation',
    ],
    overview: 'The corporate website for Jubilant FoodWorks.',
    technologies: ['PHP'],
    impact:
      'The corporate website for the company behind Domino’s Pizza and Dunkin’ in India.',
    platforms: 'Web',
    note: 'Jubilant FoodWorks runs Domino’s Pizza in India and Indonesia and Dunkin’ in India.',
  },
  {
    name: 'VANSi',
    client: 'VANSi',
    sector: 'Fintech',
    location: 'USA',
    category: 'Financial platforms',
    image: vansiImage,
    alt: 'VANSi mobile financial wellness app screens',
    description:
      'We built a mobile-first financial wellness app that combines money education and motivation with access to interest-free cash advances. It gives people a clear view of income, spending and cash flow, and helps them manage payments and transfers.',
    features: [
      'AI-powered financial dashboard',
      'Bank account connectivity',
      'Income and expense insights',
      'Payments, transfers and rescheduling',
      'Membership and subscriptions',
      'Interest-free cash advances',
    ],
    overview:
      'A financial wellness app with money education, AI-driven insights, bank connectivity and interest-free cash advances. 12,000 active users.',
    outcome: '12,000 active users.',
    technologies: ['React Native', 'Node.js', 'Next.js'],
    platforms: 'iOS, Android, Web',
    launched: 'September 2023',
  },
  {
    name: 'Good Morning Italia',
    client: 'Good Morning Italia',
    sector: 'Digital news',
    location: 'Italy',
    category: 'Media & publishing',
    image: goodMorningItaliaImage,
    alt: 'Good Morning Italia daily news briefing on web and mobile',
    description:
      'We developed the publishing and subscriber platform behind a concise daily news briefing for Italian professionals. One editorial workflow delivers it by email, web and app, with subscriptions, paywall and payments, and AI-assisted tools for the newsroom.',
    features: [
      'Scheduled multi-channel delivery',
      'Trial, monthly, annual and lifetime plans',
      'Premium publisher articles',
      'Newsroom content management',
      'Corporate briefing distribution',
      'Reader accounts and preferences',
    ],
    overview:
      'A news platform that delivers a daily briefing on the web, in an app and by email.',
    impact: 'One daily briefing, delivered on the web, in an app and by email.',
    platforms: 'Web, app and email',
  },
  {
    name: 'Spritz',
    client: 'Spritz',
    sector: 'AI and productivity',
    location: 'London, UK',
    category: 'AI & automation',
    image: spritzImage,
    alt: 'Spritz workspace for setting up and working with AI agents',
    description:
      'We built an orchestration platform that runs multiple AI agents from one place. It selects the right agent for each task, runs and tracks the job, and gives teams scheduling and operational control through a central dashboard.',
    features: [
      'Multi-agent orchestration',
      'Intelligent agent routing',
      'Real-time job monitoring',
      'Abort and retry running jobs',
      'Scheduled and recurring workflows',
      'Execution dashboard',
    ],
    overview:
      'A platform that lets people and businesses set up and work with AI agents for specific tasks.',
    technologies: ['Node.js', 'Next.js', 'MongoDB', 'TypeScript'],
    impact:
      'Launched on the web in July 2023 for people and businesses working with AI agents.',
    platforms: 'Web',
    launched: 'July 2023',
  },
  {
    name: 'The Seam',
    client: 'The Seam',
    sector: 'Fashion and sustainability',
    location: 'London, UK',
    category: 'Operations',
    image: theSeamImage,
    alt: 'The Seam garment care and repair platform screens',
    description:
      'We built the platform that lets brands offer garment care and repair at scale, connecting customers with specialist makers. Booking, payments, communication and day-to-day operations are handled in one place, helping clothes stay in use for longer.',
    features: [
      'Marketplace architecture',
      'Online booking system',
      'Payment integration',
      'Notifications and reminders',
      'Admin dashboard',
      'Service provider dashboard',
    ],
    overview:
      'The platform that lets brands offer garment care and repair at scale, helping them reduce returns and keep clothes in use for longer. 15,000+ users.',
    outcome: '15,000+ users.',
    technologies: ['Next.js', 'Node.js'],
    platforms: 'Web',
    launched: '2019',
  },
  {
    name: 'SpiceXpress',
    client: 'SpiceXpress, the cargo division of SpiceJet',
    sector: 'Logistics and air cargo',
    location: 'India',
    category: 'Operations',
    image: spiceXpressImage,
    alt: 'SpiceXpress cargo booking and management platform screens',
    description:
      'We built the cargo booking and management platform for SpiceJet’s cargo business.',
    overview:
      'The cargo booking and management platform for SpiceJet’s cargo business, serving 1,800+ business clients.',
    outcome:
      'Serves 1,800+ business clients across pharma, telecoms, automotive and e-commerce.',
    technologies: ['PHP'],
    platforms: 'Web',
    launched: 'September 2018',
  },
  {
    name: 'Fliplearn',
    client: 'Fliplearn (built for Educomp)',
    sector: 'Education technology',
    location: 'India',
    category: 'Learning',
    image: fliplearnImage,
    alt: 'Fliplearn online and mobile learning platform screens',
    description:
      'We built a personalised online and mobile learning platform for schools, students, teachers and parents.',
    overview:
      'A personalised online and mobile learning platform for schools, students, teachers and parents, used by 400,000+ students and 400+ schools.',
    outcome:
      '400,000+ students and 400+ schools across more than 26 Indian states.',
    platforms: 'Web and mobile',
    launched: 'November 2015',
  },
  {
    name: 'Wagonex',
    client: 'Wagonex',
    sector: 'Automotive and leasing',
    location: 'UK',
    category: 'Operations',
    image: wagonexImage,
    alt: 'Wagonex vehicle leasing website screens',
    description:
      'We engineered an end-to-end dealer management platform for flexible car subscriptions. It connects dealers with customers and brings inventory, pricing, subscriptions, delivery, payments and customer operations into one system.',
    features: [
      'Multi-dealer management',
      'Vehicle inventory and pricing',
      'Subscription lifecycle workflows',
      'Driver and delivery coordination',
      'Payment and billing integrations',
      'Campaign and lead management',
    ],
    overview:
      'We engineered a dealer management platform for vehicle subscriptions: inventory, pricing, delivery and payments.',
    impact:
      'Customers, logistics and payments connected in one subscription platform.',
    technologies: ['PHP', 'Next.js'],
    platforms: 'Web',
  },
  {
    name: 'Admott',
    client: 'Admott',
    sector: 'AI and advertising',
    category: 'AI & automation',
    image: admottImage,
    alt: 'Admott website for AI-powered in-video advertising',
    description:
      'We built a machine learning platform that places advertising inside video instead of interrupting it. The engine analyses each scene, finds space where an advert fits naturally and inserts a matching product or brand asset, so viewers keep watching.',
    features: [
      'Automated scene analysis',
      'Advert space detection',
      'Context-aware product matching',
      'In-video insertion and rendering',
      'Brand asset and campaign management',
      'Placement performance reporting',
    ],
    overview:
      'We built a machine learning engine that finds space inside video scenes and places matching adverts without pausing playback.',
    impact:
      'Scene analysis, space detection and advert matching, all automated.',
    platforms: 'Web app',
  },
  {
    name: 'HRM Platform',
    client: 'HRM Platform',
    sector: 'Human resources',
    category: 'Operations',
    image: hrmPlatformImage,
    alt: 'Nitipulse HR platform landing page',
    description:
      'We designed and developed an HR system that covers the whole employee lifecycle, replacing spreadsheets and separate tools. Employees, managers and HR teams each get their own view, with self-service for requests, records and payslips.',
    features: [
      'Employee records and onboarding',
      'Documents with expiry reminders',
      'Leave policies and approvals',
      'Attendance, shifts and timesheets',
      'Payroll and payslips',
      'Role-based dashboards and reports',
    ],
    overview:
      'We designed and developed an HR system covering employee records, leave, attendance, timesheets and payroll.',
    impact:
      'One system of record, with role-based views for employees, managers and HR.',
    technologies: ['React', 'Next.js', 'Node.js', 'JavaScript'],
    platforms: 'Web app',
  },
  {
    name: 'S. Chand Group',
    client: 'S. Chand Group',
    sector: 'Education technology',
    location: 'India',
    category: 'Learning',
    image: sChandImage,
    alt: 'S. Chand PRISM learning platform showing the Teacher Hub and Student Hub',
    description:
      'We developed PRISM, a large learning management system for S. Chand, one of India’s leading educational publishers. It supports digital education for students, teachers, administrators and content teams, turning traditional course material into an online learning service.',
    features: [
      'Student, teacher and admin portals',
      'Course and content management',
      'Assessments and quizzes',
      'Progress tracking and analytics',
      'Subscription and access control',
      'Cloud-ready architecture',
    ],
    overview:
      'A learning management system for S. Chand with course content, assessments, progress tracking and subscriptions, for web, mobile, desktop and offline use.',
    technologies: ['Flutter', 'Dart', 'Node.js', 'TypeScript'],
    impact:
      'Portals for students, teachers and administrators on a cloud-ready platform.',
    platforms:
      'Web, mobile app, Windows, Linux, Mac, LAN build (online and offline)',
  },
  /* Hidden until we have a screenshot of Daiquiri: remove the comment
     marks to show it again.
  {
    name: 'Daiquiri',
    client: 'Daiquiri',
    sector: 'AI and content',
    category: 'AI & automation',
    description:
      'We developed a context-aware AI chatbot platform that collects information through adaptive questions and turns it into written content. It has been used for chef profiles, film synopses and structured content for onboarding and submissions.',
    features: [
      'Context-aware conversations',
      'Adaptive follow-up questions',
      'Structured data collection',
      'AI-written profiles and summaries',
      'Synopsis and content generation',
      'Reusable across products',
    ],
    overview:
      'We developed a context-aware AI chatbot that asks follow-up questions and writes profiles, summaries and synopses.',
    impact:
      'One reusable chatbot engine, integrated into several applications.',
  },
  */
  /* Hidden until we have a screenshot of Olobox: remove the comment
     marks to show it again.
  {
    name: 'Olobox',
    client: 'Olobox',
    sector: 'Restaurant operations',
    category: 'Food & commerce',
    description:
      'We developed a desktop kitchen operations system for restaurants and food businesses. It receives orders from several online ordering channels and shows them in the kitchen in real time, so staff can manage preparation and track timings.',
    features: [
      'Real-time order display',
      'Multi-channel order sync',
      'Preparation time tracking',
      'Order status management',
      'Kitchen workflow monitoring',
      'Operational reporting',
    ],
    overview:
      'We developed a desktop kitchen display system that shows orders from online ordering channels in real time.',
    technologies: ['Electron', 'Node.js', 'PostgreSQL', 'AWS'],
    impact: 'Preparation status and timings tracked on one kitchen screen.',
    platforms: 'Desktop',
  },
  */
  {
    name: 'The Smash',
    client: 'The Smash',
    sector: 'Film and media',
    category: 'Media & publishing',
    image: theSmashImage,
    alt: 'The Smash film collaboration platform home page',
    description:
      'We designed and developed a collaboration platform for filmmakers, writers, producers and directors. Creators present their projects and screenplays, receive professional feedback, discover opportunities and find collaborators from development through to production.',
    features: [
      'Project and screenplay submission',
      'Creator and industry profiles',
      'Feedback and review workflows',
      'Collaboration and networking tools',
      'Media and document management',
      'Discovery and matching',
    ],
    overview:
      'We designed and developed a platform where filmmakers present projects, get professional feedback and find collaborators.',
    impact:
      'Project submission, professional profiles, reviews and discovery in one place.',
    platforms: 'Web',
  },
  /* Hidden until we have a screenshot of Twio: remove the comment
     marks to show it again.
  {
    name: 'Twio',
    client: 'Twio',
    sector: 'Crowdfunding',
    category: 'Digital products',
    description:
      'We developed a crowdfunding and donation platform where individuals and organisations create fundraising campaigns and accept contributions online. We also built a Shopify plugin that adds donations and tipping to a store’s checkout.',
    features: [
      'Campaign creation and management',
      'Secure online donations',
      'Donor and contribution tracking',
      'Shopify plugin',
      'Checkout donations and tipping',
      'Admin and reporting dashboards',
    ],
    overview:
      'We developed a crowdfunding platform with secure donations, plus a Shopify plugin for giving and tipping at checkout.',
    impact: 'Fundraising campaigns online and donations inside Shopify stores.',
    platforms: 'Web, Shopify plugin',
  },
  */
  /* Hidden until we have a screenshot of Playerstate: remove the comment
     marks to show it again.
  {
    name: 'Playerstate',
    client: 'Playerstate',
    sector: 'Gaming',
    category: 'Digital products',
    description:
      'We built a platform that lets game studios and independent developers invite community creators to contribute music, artwork, backgrounds, weapons and other game content through contests and collaborative submissions.',
    features: [
      'Contest and challenge creation',
      'Asset submission and review',
      'Community participation',
      'Reward and winner management',
      'Creator profiles and portfolios',
      'Project collaboration tools',
    ],
    overview:
      'We built a platform where game studios run contests and community creators submit art, music and other game assets.',
    impact: 'Contests, asset review and rewards managed in one platform.',
  },
  */
  /* Hidden until we have a screenshot of Gorb: remove the comment
     marks to show it again.
  {
    name: 'Gorb',
    client: 'Gorb',
    sector: 'Cloud kitchen and logistics',
    category: 'Food & commerce',
    description:
      'We developed a cloud kitchen and food logistics platform for businesses that run distributed kitchens. It manages vendors, menus and orders, coordinates pickup and delivery, tracks orders live and handles payments and settlements.',
    features: [
      'Vendor onboarding and management',
      'Menu and order management',
      'Delivery coordination',
      'Real-time order tracking',
      'Payment and settlement flows',
      'Kitchen and admin dashboards',
    ],
    overview:
      'We developed vendor, order and delivery modules for a cloud kitchen business, with live tracking and settlements.',
    impact:
      'Kitchen and admin dashboards covering orders, delivery and payments.',
  },
  */
  {
    name: 'PolicyBazaar',
    client: 'PolicyBazaar',
    sector: 'Insurance',
    category: 'Financial platforms',
    image: policyBazaarImage,
    alt: 'PolicyBazaar website showing insurance plans',
    description:
      'We contributed to the engineering of a large insurance comparison and policy management platform. Our focus was performance, scalability and smoother customer journeys across the web platform and the services behind it.',
    features: [
      'Web platform components',
      'API integrations',
      'Customer workflow improvements',
      'Backend services',
      'Performance improvements',
    ],
    overview:
      'We contributed to a large insurance comparison and policy platform: web components, backend services and API integrations.',
    impact:
      'Engineering work focused on performance and smoother customer journeys.',
    platforms: 'Web',
  },
]

export const projectCategories = [
  'All projects',
  'Digital products',
  'Media & publishing',
  'Food & commerce',
  'Financial platforms',
  'AI & automation',
  'Operations',
  'Learning',
]

// Portfolio order shared by the Projects page and the Home "Selected
// projects" carousel: these lead, in this order; then case studies with a
// measured outcome, then the rest as in the list above. Across the page
// break (10 cards to a page) the HR platform closes page 1 and Domino’s
// opens page 2.
const leadingProjects = [
  'VANSi',
  'S. Chand Group',
  'Wagonex',
  'The Seam',
  'The Smash',
  'Good Morning Italia',
  'Admott',
  'Spritz',
  'Activate Studio',
]

export const portfolioProjects = (() => {
  const rank = (project) => {
    const position = leadingProjects.indexOf(project.name)
    if (position !== -1) return position
    return leadingProjects.length + (project.outcome ? 0 : 1)
  }
  const ordered = [...projects].sort((a, b) => rank(a) - rank(b))
  const pageBreak = ['HRM Platform', 'Domino’s'].map((name) =>
    ordered.splice(
      ordered.findIndex((project) => project.name === name),
      1,
    ),
  )
  ordered.splice(9, 0, ...pageBreak.flat())
  return ordered
})()

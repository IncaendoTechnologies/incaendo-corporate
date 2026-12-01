import tomoImage from '../assets/projects/tomo.png'
import zeeMediaImage from '../assets/projects/zee-media.png'
import activateStudioImage from '../assets/projects/activate-studio.png'
import dominosImage from '../assets/projects/dominos.png'
import jubilantFoodworksImage from '../assets/projects/jubilant-foodworks.png'
import creditConveyImage from '../assets/projects/credit-convey.png'
import goodMorningItaliaImage from '../assets/projects/good-morning-italia.png'
import spritzImage from '../assets/projects/spritz.png'
import theSeamImage from '../assets/projects/the-seam.png'
import spiceXpressImage from '../assets/projects/spice-express.png'
import fliplearnImage from '../assets/projects/fliplearn.png'

// Case studies, written from the approved Company content (design system,
// November 2026). Every entry follows the same fields, in this order, and
// leaves a field out rather than leaving it blank:
//   client, sector, location, description (what we did, in "we"),
//   outcome (our project's measured result, an approved number),
//   impact (where there is no measured outcome: what the project delivered,
//   drawn only from the approved facts above, never a new claim),
//   technologies, platforms, launched, note.
// Rules: describe what Incaendo built, never the client's own marketing
// copy; never use a client's revenue, staff or outlet counts as our proof;
// international number format; no hype words.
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
    client: 'Activate Studio, a startup studio',
    sector: 'Startups',
    location: 'London, UK',
    category: 'Digital products',
    image: activateStudioImage,
    alt: 'Activate Studio curated-content social platform screens',
    description:
      'We built a reusable framework of components connected by REST APIs, used to launch curated-content social platforms for the studio’s startups.',
    overview:
      'A reusable framework of components connected by REST APIs, used to launch curated-content social platforms for a London startup studio.',
    technologies: ['React', 'Node.js', 'React Native', 'MongoDB'],
    impact:
      'One reusable framework, used to launch curated-content social platforms for the studio’s startups.',
    platforms: 'Web, iOS, Android',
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
      'We built a scalable, secure online ordering portal for Domino’s, hosted across three data centres, with REST APIs so food delivery aggregators can connect to it.',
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
    description: 'We designed the Jubilant FoodWorks website.',
    overview: 'The corporate website for Jubilant FoodWorks.',
    technologies: ['PHP'],
    impact:
      'The corporate website for the company behind Domino’s Pizza and Dunkin’ in India.',
    platforms: 'Web',
    note: 'Jubilant FoodWorks runs Domino’s Pizza in India and Indonesia and Dunkin’ in India.',
  },
  {
    name: 'Credit Convey',
    client: 'Credit Convey',
    sector: 'Fintech',
    location: 'USA',
    category: 'Financial platforms',
    image: creditConveyImage,
    alt: 'Credit Convey financial wellbeing app screens',
    description:
      'We built a financial wellbeing app that combines money education and motivation with access to interest-free cash advances.',
    overview:
      'A financial wellbeing app that combines money education and motivation with access to interest-free cash advances. 12,000 active users.',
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
      'We worked on a news platform that delivers a daily briefing on the web, in an app and by email.',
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
      'We built a platform that lets people and businesses set up and work with AI agents for specific tasks.',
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
      'We built the platform that lets brands offer garment care and repair at scale, helping them reduce returns and keep clothes in use for longer.',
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

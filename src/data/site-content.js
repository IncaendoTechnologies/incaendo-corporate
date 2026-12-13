import {
  Bot,
  Building2,
  Cloud,
  Code2,
  Compass,
  Globe,
  Smartphone,
} from 'lucide-react'

export const navigation = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/ai-technology', label: 'AI' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/teams', label: 'Teams' },
  { href: '/insights', label: 'Insights' },
]

export const services = [
  {
    number: '01',
    title: 'Software development',
    description:
      'Thoughtful software engineering shaped around the needs, constraints, and ambitions of your business.',
    href: '/services#software-development',
    icon: Code2,
    detail:
      'Full-cycle development from requirements through deployment, covering web apps, APIs, databases and DevOps.',
  },
  {
    number: '02',
    title: 'AI technology',
    description:
      'A considered path from an emerging idea to a useful, responsible application of artificial intelligence.',
    href: '/ai-technology',
    icon: Bot,
    detail:
      'AI agents, workflow automation, document processing, data extraction, and integrations with business systems.',
  },
  {
    number: '03',
    title: 'Technology direction',
    description:
      'Clear technical decisions that help teams make progress with confidence and build for what comes next.',
    href: '/services#technology-direction',
    icon: Compass,
    detail:
      'CTO-as-a-service, architecture reviews, tech-stack selection and hands-on guidance for engineering teams.',
  },
]

export const homepageServices = [
  {
    number: '01',
    id: 'ai-automation',
    title: 'AI & automation',
    description:
      "Use AI to handle repetitive tasks, save your team's time, and make everyday business work easier. We can connect workflows to your business data and keep people involved where review matters.",
    points: [
      'Automate repetitive office tasks',
      'Get quick answers from your business data',
      'Reduce manual data entry and errors',
      'Let AI assist your team with everyday work',
    ],
    href: '/ai-technology',
    icon: Bot,
  },
  {
    number: '02',
    id: 'custom-software-development',
    title: 'Custom software development',
    description:
      'Build purpose-fit products and systems, including product development for startups from first version to launch. We can bring requirements, interfaces, APIs and testing together around how your business works.',
    points: [
      'Product development for startups',
      'API & third-party integrations',
      'Scalable architecture design',
      'Quality assurance & testing',
    ],
    href: '/services#custom-software-development',
    icon: Code2,
  },
  {
    number: '03',
    id: 'web-application-development',
    title: 'Web application development',
    description:
      'Design and develop websites and secure, responsive web applications for customers, staff and business partners. We shape each experience for its users and optimise it across screen sizes.',
    points: [
      'Website design & development',
      'Responsive product interfaces',
      'Progressive web apps',
      'Performance optimisation',
    ],
    href: '/services#web-application-development',
    icon: Globe,
  },
  {
    number: '04',
    id: 'mobile-app-development',
    title: 'Mobile app development',
    description:
      'Bring essential digital experiences to mobile with fast, intuitive apps for iOS, Android and cross-platform. We choose an approach around your product, users and the devices they rely on.',
    points: [
      'iOS & Android apps',
      'Cross-platform experiences',
      'App store deployment',
      'Push notifications & analytics',
    ],
    href: '/services#mobile-app-development',
    icon: Smartphone,
  },
  {
    number: '05',
    id: 'enterprise-solutions',
    title: 'Enterprise solutions',
    description:
      'Connect teams and operations with scalable platforms designed for complex business environments. We can link existing systems and workflows to support the way your teams work day to day.',
    points: [
      'Enterprise integrations',
      'Modernisation & workflows',
      'HRM & CRM systems',
      'High-volume transactional platforms',
    ],
    href: '/services#enterprise-solutions',
    icon: Building2,
  },
  {
    number: '06',
    id: 'cloud-data',
    title: 'Cloud & data',
    description:
      'Build a reliable cloud foundation and turn well-governed data into clearer operational insight. We plan cloud architecture, migrations, data pipelines and DevOps around how your product is run.',
    points: [
      'Cloud architecture',
      'Data pipelines & analytics',
      'Cloud migration & DevOps',
      'Data governance & security',
    ],
    href: '/services#cloud-data',
    icon: Cloud,
  },
]

export const faqs = [
  {
    question: 'What services does your company offer?',
    answer:
      'We specialise in mobile app development, web application development, UI/UX design, cross-platform development, and app maintenance & support.',
  },
  {
    question: 'Do you develop both Android and iOS applications?',
    answer:
      'Yes, we develop native and cross-platform applications for both Android and iOS using the latest technologies.',
  },
  {
    question: 'What technologies do you use for app development?',
    answer:
      'We use technologies like Flutter, React Native, Swift, Kotlin, Node.js, React.js, and more, depending on the project requirements.',
  },
  {
    question:
      'Can you build custom applications tailored to our business needs?',
    answer:
      'Yes. We provide fully customised app solutions that align with your business goals and user expectations.',
  },
  {
    question: 'Do you offer app maintenance and post-launch support?',
    answer:
      'Yes, we provide ongoing app maintenance, updates, bug fixes, and feature enhancements to ensure smooth performance.',
  },
  {
    question: 'How much does app development cost?',
    answer:
      'The cost varies based on factors like app complexity, features, design, and platform. Contact us for a customised quote.',
  },
  {
    question: 'Do you provide UI/UX design services?',
    answer:
      'Yes, our expert designers create intuitive, user-friendly, and visually appealing interfaces to enhance user experience.',
  },
  {
    question: 'How do you ensure the security of our application?',
    answer:
      'We follow industry best practices, including data encryption, secure authentication, and regular security audits, to protect your app and user data.',
  },
]

export const pages = {
  home: {
    title: 'Incaendo | Custom Software, AI & App Development Company',
    description:
      'Incaendo is a Noida-based software development company, building custom software, web and mobile apps, AI solutions and cloud platforms since 2012.',
  },
  ai: {
    title: 'AI & Applied Solutions | Incaendo',
    description:
      'Practical AI applications and integrations from Incaendo that connect your business data, existing systems and everyday workflows to useful outcomes.',
  },
  services: {
    title: 'Software, AI & Technology Services | Incaendo',
    description:
      'Explore Incaendo’s AI, software, web, mobile, enterprise, and cloud technology services, and how they can address practical business needs.',
  },
  teams: {
    title: 'Our Team & Expertise | Incaendo',
    description:
      'Meet the people behind Incaendo across leadership, software engineering, architecture, quality assurance, finance and HR.',
  },
  projects: {
    title: 'Projects & Digital Portfolio | Incaendo Technologies',
    description:
      'Explore a selection of Incaendo project work across digital products, media, commerce, financial platforms, operations, and learning.',
  },
  insights: {
    title: 'Technology Insights & Engineering Ideas | Incaendo',
    description:
      'Articles and case studies from Incaendo on choosing a software partner, custom software, tech stacks, AI, web development, cloud and data.',
  },
  contact: {
    title: 'Discuss a Project | Contact Incaendo',
    description:
      'Tell us about your software, web, mobile or AI project. Send an enquiry to the Incaendo team in Noida or email info@incaendo.com.',
  },
  careers: {
    title: 'Careers & Opportunities | Incaendo',
    description:
      'Careers at Incaendo, a software development company in Noida. No openings are listed right now; roles will be published here when ready.',
  },
  faq: {
    title: 'Frequently Asked Questions | Incaendo',
    description:
      'Frequently asked questions about Incaendo mobile app development, web applications, UI/UX design, and technology solutions.',
  },
  privacy: {
    title: 'Privacy Policy | Incaendo',
    description:
      "Read Incaendo's Privacy Policy to understand how we collect, use, protect, and manage your personal information while you use our website and services.",
  },
  terms: {
    title: 'Terms & Conditions | Incaendo',
    description:
      "Read Incaendo's Terms & Conditions governing access to and use of our website, products, and technology services.",
  },
  about: {
    title: 'About Incaendo | Our Story, Values & Journey',
    description:
      'Learn about Incaendo Technologies — a Noida-based software company building custom software, AI solutions and cloud platforms since 2012.',
  },
}

// Technology stack, grouped as in the approved Company content (design
// system, November 2026). In lists and filters, show it as Badges by
// category. Approved exception: the Careers hero shows the original logos
// of technologies we use (React, MongoDB, Python, AWS, PHP), taken from
// Devicon (MIT licence) in public/assets/tech-logos/. `about` is a one-line
// description of where the group sits in a product.
export const techStack = [
  {
    group: 'Front end',
    about: 'Interfaces people use in the browser.',
    items: ['React', 'Next.js', 'Angular', 'TypeScript'],
  },
  {
    group: 'Mobile',
    about: 'Apps for iOS and Android, native or cross-platform.',
    items: ['React Native', 'Flutter', 'iOS', 'Android'],
  },
  {
    group: 'Back end',
    about: 'APIs, business logic and integrations behind the product.',
    items: ['Node.js', 'hapi', 'PHP', 'Laravel', 'Python'],
  },
  {
    group: 'CMS and e-commerce',
    about: 'Content-managed websites and online stores.',
    items: ['WordPress', 'Magento'],
  },
  {
    group: 'Data',
    about: 'The databases that hold a product’s records.',
    items: ['MySQL', 'MongoDB'],
  },
  {
    group: 'Cloud',
    about: 'Hosting and infrastructure for live products.',
    items: ['AWS'],
  },
  {
    group: 'Also supported',
    about: 'Frameworks we maintain and extend on existing products.',
    items: ['CodeIgniter', 'Drupal', 'OrientDB'],
  },
]

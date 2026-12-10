// Everything about you that appears on more than one page lives here.
// Any value that still starts with "TODO" is shown highlighted on the site
// and listed by `npm run todos`.

export const site = {
  name: 'Ethan Wiley',
  // One line under your name.
  role: 'IT Application Support Administrator, building test automation with Playwright',
  // Two or three sentences for the top of the home page.
  intro:
    'I support and test the web applications that a home builder’s sales and land teams use. Since February 2024 I have led the construction of an automated monitoring and test framework that runs 1,600+ checks across 4 applications. Outside of work I run a home lab with its own backups, monitoring and a self-hosted AI agent.',
  // Used for the page description that shows in link previews.
  description:
    'Ethan Wiley: test automation with Playwright, deployment pipelines, application support and a home lab.',

  // The numbers shown in a row on the home page. Keep them exactly as measured.
  highlights: [
    { value: '1,600+', label: 'automated checks running' },
    { value: '4', label: 'applications covered' },
    { value: '98%', label: 'less full-regression time' },
    { value: '~196', label: 'hours saved a year' },
  ],

  // Contact. Leave a value as an empty string to hide that link.
  email: 'ewiley0303@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ethan-wiley',
  github: 'https://github.com/eeethann',

  // Longer text for the About page, one string per paragraph.
  about: [
    'I am an IT Application Support Administrator at Fischer Homes, a home builder, where I have worked since February 2024. My work is split between test automation, deployment pipelines, and tier-two and tier-three support for the internal applications the sales and land teams use.',
    'On the support side I isolate failures to the layer they start in (DNS resolution, network requests, authentication or the back-end response), so that an infrastructure outage and an application defect each go to the right team. I use SQL queries and stored procedures to find and correct data issues behind tickets, take a turn on the weekend on-call rotation, and present issues and solutions to executives.',
    'I graduated from Northern Kentucky University in December 2025 with a B.S. in Computer Information Technology on the Network and System Administration track, and a minor in Information Systems.',
    'I live in Alexandria, Kentucky.',
  ],
};

export const isTodo = (value: string) => value.trim().toUpperCase().startsWith('TODO');

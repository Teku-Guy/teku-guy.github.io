// Every project shown on the home page: my public GitHub repositories that hold
// real code (no forks, empty repositories or starter templates).
//   date    last push to GitHub
//   blurb   one line, from the repository's description
//   what    what the project is            } written from each README: say
//   solves  what it is for / what it fixes } nothing here that the README does not
//   live    a running copy. Only where the address answers: every Heroku demo is gone
//   image   a screenshot from the repository, with its size in pixels, so that
//           rendering the page never waits on, or fails with, a request to the host
//   clip    an animated demo; it plays in the project's details only
//   reel    shown in the home page reel (keep it to six)

export type Kind = 'Embedded' | 'Web' | 'Other';

export interface Project {
  id: string;
  name: string;
  /** The code. */
  url: string;
  /** A running copy, when there is one. */
  live?: string;
  /** Last push, YYYY-MM-DD. */
  date: string;
  kind: Kind;
  lang: string;
  blurb: string;
  what: string;
  solves?: string;
  stack: string[];
  status?: string;
  /** Shown in the home page reel. */
  reel?: boolean;
  /** A screenshot. Without one a cover is drawn from the project's name. */
  image?: Picture;
  /** An animated demo (a GIF). */
  clip?: string;
}

export interface Picture {
  src: string;
  width: number;
  height: number;
}

const gh = (repo: string) => `https://github.com/Teku-Guy/${repo}`;
const demo = (repo: string) => `https://muratalla.me/${repo}/`;
const raw = (repo: string, path: string) => `https://raw.githubusercontent.com/Teku-Guy/${repo}/main/${path}`;
const shot = (file: string) => raw('portfolio-app', `src/assets/images/${file}`);
const pic = (src: string, width: number, height: number): Picture => ({ src, width, height });
const BOOTCAMP = 'UCLA Extension bootcamp';

const list: Omit<Project, 'id'>[] = [
  {
    name: 'SideThing', url: gh('SideThing'), date: '2026-12-26', kind: 'Embedded', lang: 'Rust', reel: true,
    blurb: 'Custom software for the Spotify Car Thing: a desk companion and programmable control deck.',
    what: 'Software that turns a Spotify Car Thing into a desk companion and control deck with a dial: decks of actions, now playing, a Pomodoro timer and PC stats, with a small animated companion on screen.',
    solves: 'The Car Thing runs on its own. Small agents on Windows PCs add media control, stats and actions while those PCs are on: a cheaper Stream Deck with a dial.',
    stack: ['Rust', 'JavaScript', 'Slint', 'WebSocket'], status: 'In progress',
    image: pic(raw('SideThing', 'docs/img/screen-deck.png'), 800, 480),
  },
  {
    name: 'familyhub', url: gh('familyhub'), date: '2026-09-14', kind: 'Embedded', lang: 'Yocto', reel: true,
    blurb: 'Custom embedded Linux image for a Raspberry Pi 5 family calendar hub.',
    what: 'A custom embedded Linux image, built with Yocto and kas, for a Raspberry Pi 5 family calendar hub with a 13.3-inch touchscreen and light, temperature and presence sensors.',
    solves: 'The goal is a calendar that starts straight into a full-screen kiosk. Milestone 1 is done: the image boots from NVMe with SSH and sensor debug tools. The display, kiosk and calendar sync come next.',
    stack: ['Yocto', 'BitBake', 'kas', 'Raspberry Pi 5'], status: 'In progress',
  },
  {
    name: 'RC-Car', url: gh('RC-Car'), date: '2026-02-26', kind: 'Embedded', lang: 'C++', reel: true,
    blurb: 'ESP32 RC car using ESP-NOW for low-latency wireless control, on three boards.',
    what: 'An RC car built on three ESP32 boards that talk over ESP-NOW: a hand-held joystick transmitter, a receiver on the car driving an L298N motor driver, and a touchscreen telemetry display.',
    solves: 'Board-to-board control with no router, and a car that stops by itself: a 200 ms packet timeout and a FreeRTOS watchdog timer cut the motors if the link drops or the main loop hangs.',
    stack: ['C++', 'Arduino-ESP32', 'PlatformIO', 'FreeRTOS', 'ESP-NOW'], status: 'Telemetry display in progress',
  },
  {
    name: 'muratalla.me', url: gh('teku-guy.github.io'), live: 'https://muratalla.me/', date: '2025-10-10', kind: 'Web', lang: 'Astro',
    blurb: 'This website.',
    what: 'This website: my portfolio, being rebuilt with Astro and Tailwind CSS in a Liquid Glass style.',
    stack: ['Astro', 'Tailwind CSS', 'TypeScript'],
  },
  {
    name: 'Social Network App', url: gh('Social-Network-App'), date: '2025-08-20', kind: 'Web', lang: 'JavaScript', reel: true,
    blurb: 'Social network app on the MERN stack, built on the Social Network API.',
    what: 'A social network app on the MERN stack, built on top of my Social Network API.',
    solves: 'A project to understand how a social media app works from end to end. Still under development.',
    stack: ['React', 'MongoDB', 'Mongoose', 'Express', 'Node.js', 'Semantic UI'], status: 'Under development',
  },
  {
    name: 'Weather Dashboard', url: gh('Weather-Dashboard'), live: demo('Weather-Dashboard'), date: '2022-05-14', kind: 'Web', lang: 'JavaScript',
    blurb: 'Weather forecast using the OpenWeather API.',
    what: 'Looks up the weather forecast for any city through the OpenWeather API, in plain HTML, CSS and JavaScript.',
    solves: 'Shows the week ahead for the city you search for. It taught me how to query an API from vanilla JavaScript and put the response on the page.',
    stack: ['JavaScript', 'HTML', 'CSS', 'OpenWeather API'],
    image: pic(raw('Weather-Dashboard', 'assets/img/prev.png'), 1903, 1144),
  },
  {
    name: 'portfolio-app', url: gh('portfolio-app'), live: demo('portfolio-app'), date: '2022-04-18', kind: 'Web', lang: 'React',
    blurb: 'A simple portfolio template created using React.',
    what: 'A portfolio template in React with Home, About, Work and Contact pages.',
    solves: 'A starting point for a portfolio that is meant to be easy to update.',
    stack: ['React', 'SCSS'],
    image: pic(shot('portfolio-app.png'), 2505, 1288),
  },
  {
    name: 'Budget Tracker', url: gh('Budget-Tracker'), date: '2022-04-18', kind: 'Web', lang: 'JavaScript', reel: true,
    blurb: 'A budget tracker app with offline functionality.',
    what: 'A progressive web app for recording deposits and withdrawals, with a chart of the total over time.',
    solves: 'Tracks spending with or without an internet connection, so the balance stays right while travelling.',
    stack: ['JavaScript', 'Progressive Web App'],
    image: pic(shot('budget.png'), 1000, 600),
  },
  {
    name: 'Social Network API', url: gh('Social-Network-API'), date: '2022-02-25', kind: 'Web', lang: 'JavaScript',
    blurb: 'Social network API using MongoDB.',
    what: 'A REST API for a social media app, built with Express, Mongoose and MongoDB.',
    solves: 'Gives a social network a NoSQL back end that can take large amounts of unstructured data.',
    stack: ['Express', 'Mongoose', 'MongoDB'],
  },
  {
    name: 'E-commerce Back End', url: gh('E-commerce-Back-End'), date: '2021-10-12', kind: 'Web', lang: 'JavaScript',
    blurb: 'Object-relational mapping project: a back end for an e-commerce app.',
    what: 'A back-end template for an e-commerce site, written as an object-relational mapping exercise.',
    stack: ['JavaScript'],
  },
  {
    name: 'GoGo Grill', url: gh('GoGo-Grill'), date: '2021-10-12', kind: 'Web', lang: 'JavaScript',
    blurb: 'Full-stack app for booking grills through a calendar, by the hour or the day.',
    what: 'A full-stack app for booking grills through a calendar, by the hour or by the day. Team project; I was head developer.',
    solves: 'Users make a profile, pick a grill by its features and book it for the time they need.',
    stack: ['JavaScript', 'Handlebars', 'HTML', 'CSS'],
  },
  {
    name: 'react-redux', url: gh('react-redux'), date: '2021-10-01', kind: 'Web', lang: 'JavaScript',
    blurb: 'React Redux app.',
    what: 'An e-commerce app whose global state was moved from React’s Context API to a Redux store.',
    solves: 'An exercise in changing how an app manages its state without changing how it behaves.',
    stack: ['React', 'Redux', 'Apollo GraphQL', 'MongoDB', 'Stripe.js'],
    clip: raw('react-redux', 'client/src/assets/imgs/01.gif'),
  },
  {
    name: 'shop-shop', url: gh('shop-shop'), date: '2021-09-28', kind: 'Web', lang: 'JavaScript',
    blurb: 'UCLA bootcamp week 22: state project.',
    what: `${BOOTCAMP}, week 22: a state management project.`,
    stack: ['JavaScript'],
  },
  {
    name: 'Hotel Redux', url: 'https://github.com/mcewball13/hotel-redux', date: '2021-09-27', kind: 'Web', lang: 'GraphQL', reel: true,
    blurb: 'Hotel booking and management app. Team project; back-end developer.',
    what: 'The business side of a hotel booking app: employees log in, see the guests and check them in or out.',
    solves: 'A team project on the MERN stack. I worked on the back end, built with MongoDB and Apollo GraphQL.',
    stack: ['React', 'Material UI', 'MongoDB', 'Apollo GraphQL', 'JWT'],
  },
  {
    name: 'Book Search Engine', url: gh('Book-Search-Engine'), date: '2021-09-13', kind: 'Web', lang: 'JavaScript',
    blurb: 'UCLA bootcamp week 21: MERN book search.',
    what: 'A book search app on the MERN stack whose REST API was rewritten as a GraphQL API, front end and back end.',
    stack: ['React', 'GraphQL', 'MongoDB', 'Express', 'Node.js'],
    clip: raw('Book-Search-Engine', 'demo.gif'),
  },
  {
    name: 'deep-thoughts', url: gh('deep-thoughts'), date: '2021-09-12', kind: 'Web', lang: 'JavaScript',
    blurb: '', what: 'No write-up yet.', stack: ['JavaScript'],
  },
  {
    name: 'photo-port', url: gh('photo-port'), live: demo('photo-port'), date: '2021-09-05', kind: 'Web', lang: 'React',
    blurb: 'UCLA bootcamp week 20: React app.',
    what: `${BOOTCAMP}, week 20: a React app.`,
    stack: ['React'],
  },
  {
    name: 'food-festival', url: gh('food-festival'), live: demo('food-festival'), date: '2021-08-29', kind: 'Web', lang: 'JavaScript',
    blurb: 'UCLA bootcamp week 19 project.',
    what: `${BOOTCAMP}, week 19 project.`,
    stack: ['HTML', 'JavaScript', 'CSS'],
  },
  {
    name: 'just-tech-news', url: gh('just-tech-news'), date: '2021-08-03', kind: 'Web', lang: 'JavaScript',
    blurb: 'UCLA bootcamp module 14: ORM.',
    what: `${BOOTCAMP}, module 14: an object-relational mapping project.`,
    stack: ['JavaScript'],
  },
  {
    name: 'Employee Tracker', url: gh('Employee-Tracker'), date: '2021-07-12', kind: 'Other', lang: 'Node.js',
    blurb: 'A simple command-line application to manage employees.',
    what: 'A command-line app for managing a company’s employees, roles and departments in a MySQL database.',
    solves: 'Menus in place of hand-written queries, with the results laid out as readable tables in the terminal.',
    stack: ['Node.js', 'MySQL', 'Inquirer'],
    image: pic(raw('Employee-Tracker', 'lib/assets/img/test.png'), 960, 480),
  },
  {
    name: 'u-develop-it', url: gh('u-develop-it'), date: '2021-07-10', kind: 'Web', lang: 'MySQL',
    blurb: 'UCLA bootcamp week 12: MySQL project.',
    what: `${BOOTCAMP}, week 12: a MySQL project.`,
    stack: ['JavaScript', 'MySQL'],
  },
  {
    name: 'zookeepr', url: gh('zookeepr'), date: '2021-07-05', kind: 'Web', lang: 'JavaScript',
    blurb: 'UCLA bootcamp module 11.',
    what: `${BOOTCAMP}, module 11.`,
    stack: ['JavaScript', 'HTML', 'CSS'],
  },
  {
    name: 'Taskinator', url: gh('Taskinator'), live: demo('Taskinator'), date: '2021-07-05', kind: 'Web', lang: 'JavaScript',
    blurb: 'A to-do app.', what: 'A to-do app.', stack: ['JavaScript', 'HTML', 'CSS'],
  },
  {
    name: 'git-it-done', url: gh('git-it-done'), live: demo('git-it-done'), date: '2021-07-05', kind: 'Web', lang: 'JavaScript',
    blurb: 'API training.',
    what: 'A small project for looking up repositories and featured projects through an API.',
    stack: ['JavaScript', 'HTML', 'CSS'],
  },
  {
    name: 'jest-another-RPG', url: gh('jest-another-RPG'), date: '2021-07-05', kind: 'Other', lang: 'Node.js',
    blurb: 'A text RPG in Node.js, tested with Jest.',
    what: 'A text role-playing game in Node.js.',
    solves: 'Written to learn test-driven development with Jest and to practise object-oriented JavaScript.',
    stack: ['Node.js', 'Jest'],
  },
  {
    name: 'Note Taker', url: gh('Note-Taker'), date: '2021-07-05', kind: 'Web', lang: 'Express',
    blurb: 'UCLA bootcamp week 11: Express.js challenge.',
    what: 'A note-taking app with an Express.js server and API behind it.',
    solves: 'Built to understand how a back-end server works.',
    stack: ['Express', 'Node.js'],
  },
  {
    name: 'NodeJS-ReadME-Gen', url: gh('NodeJS-ReadME-Gen'), date: '2021-07-05', kind: 'Other', lang: 'Node.js',
    blurb: 'A README generator for the command line.',
    what: 'A command-line tool that asks a few questions and writes a clean README from the answers.',
    stack: ['Node.js', 'Inquirer'],
  },
  {
    name: 'Team Profile Generator', url: gh('Team-Profile-Generator'), date: '2021-06-28', kind: 'Other', lang: 'Node.js',
    blurb: 'UCLA bootcamp week 10 challenge.',
    what: `${BOOTCAMP}, week 10: a command-line tool that builds a team profile web page from prompts.`,
    stack: ['Node.js', 'Inquirer'],
  },
  {
    name: 'portfolio-generator', url: gh('portfolio-generator'), date: '2021-06-20', kind: 'Other', lang: 'Node.js',
    blurb: '', what: 'No write-up yet.', stack: ['JavaScript'],
  },
  {
    name: 'Take 5', url: gh('project-lunchable'), live: demo('project-lunchable'), date: '2021-06-07', kind: 'Web', lang: 'JavaScript',
    blurb: 'UCLA bootcamp group project #1: a break timer.',
    what: 'A break timer on the Pomodoro method: 25 minutes of work, then a 5-minute break. The first group project of the bootcamp.',
    solves: 'During the break it offers a random YouTube video or a dad joke.',
    stack: ['JavaScript', 'YouTube Data API'],
  },
  {
    name: 'Work Day Scheduler', url: gh('WorkDayScheduler'), live: demo('WorkDayScheduler'), date: '2021-05-26', kind: 'Web', lang: 'JavaScript',
    blurb: 'UCLA bootcamp week 5 challenge.',
    what: 'A daily planner with a time block for each business hour.',
    solves: 'For someone with a busy schedule: add the day’s events and manage the time.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    image: pic(raw('WorkDayScheduler', 'assets/img/preview.png'), 1903, 975),
  },
  {
    name: 'Taskmaster', url: gh('taskmaster-pro'), live: demo('taskmaster-pro'), date: '2021-05-21', kind: 'Web', lang: 'JavaScript',
    blurb: 'UCLA bootcamp module 5: Taskmaster Pro.',
    what: 'A task board built with Bootstrap and jQuery.',
    stack: ['JavaScript', 'jQuery', 'Bootstrap'],
    image: pic(shot('taskmaster.png'), 1000, 600),
  },
  {
    name: 'password-gen', url: gh('password-gen'), live: demo('password-gen'), date: '2021-05-18', kind: 'Web', lang: 'JavaScript',
    blurb: 'Password generator: UCLA bootcamp week 3 challenge.',
    what: 'Generates a random password from the criteria you choose.',
    solves: 'For someone who needs a strong password that meets set criteria.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    image: pic(raw('password-gen', 'assets/img/prev.png'), 845, 504),
  },
  {
    name: 'Code Quiz', url: gh('Code-Quiz'), live: demo('Code-Quiz'), date: '2021-05-17', kind: 'Web', lang: 'JavaScript',
    blurb: 'UCLA bootcamp week 4 challenge.',
    what: 'A timed quiz on JavaScript fundamentals that keeps high scores.',
    solves: 'Lets a bootcamp student gauge progress against peers. A wrong answer takes time off the clock.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    image: pic(raw('Code-Quiz', 'assets/img/prev-img.PNG'), 1920, 1040),
  },
  {
    name: 'robot-gladiators', url: gh('robot-gladiators'), live: demo('robot-gladiators'), date: '2021-05-08', kind: 'Web', lang: 'JavaScript',
    blurb: '', what: 'No write-up yet.', stack: ['JavaScript', 'HTML'],
  },
  {
    name: 'portfolio', url: gh('portfolio'), live: demo('portfolio'), date: '2021-05-02', kind: 'Web', lang: 'HTML/CSS',
    blurb: 'The portfolio I built up through the UCLA bootcamp.',
    what: 'The portfolio I built up through the UCLA coding bootcamp, in HTML and CSS.',
    stack: ['HTML', 'CSS'],
    image: pic(raw('portfolio', 'assets/imgs/prev-portfolio.png'), 1903, 3894),
  },
  {
    name: 'run-buddy', url: gh('run-buddy'), live: demo('run-buddy'), date: '2021-05-01', kind: 'Web', lang: 'HTML/CSS',
    blurb: 'A website for a fitness training service.',
    what: 'A website for a fitness training service, in HTML and CSS.',
    stack: ['HTML', 'CSS'],
  },
  {
    name: 'HoriSEOn', url: gh('HoriSEOn'), live: demo('HoriSEOn'), date: '2021-04-27', kind: 'Web', lang: 'HTML/CSS',
    blurb: 'UCLA bootcamp week 1: accessibility clean-up.',
    what: `${BOOTCAMP}, week 1: an accessibility clean-up of an existing page.`,
    solves: 'Fixed the accessibility issues. Lighthouse scored it 95, held back by colour contrast.',
    stack: ['HTML', 'CSS'],
    image: pic(raw('HoriSEOn', 'assets/images/preview.png'), 1903, 2086),
  },
  {
    name: 'GSite-Theme', url: gh('GSite-Theme'), date: '2016-11-30', kind: 'Web', lang: 'Jekyll',
    blurb: 'A personal Jekyll theme.', what: 'A personal Jekyll theme.', stack: ['Jekyll', 'CSS', 'HTML'],
  },
  {
    name: 'Steve’s Nightmare', url: gh('finalProject'), date: '2016-09-13', kind: 'Other', lang: 'Java',
    blurb: '2D side-scrolling shooter: a Java final project.',
    what: 'A 2D side-scrolling shooter in Java: a final project made with a classmate.',
    stack: ['Java'],
  },
  {
    name: 'blog-test', url: gh('blog-test'), live: demo('blog-test'), date: '2016-02-08', kind: 'Web', lang: 'Jekyll',
    blurb: 'A site for bloggers who code, to showcase work with posts.',
    what: 'A Jekyll site for bloggers who code, to show work through posts.',
    stack: ['Jekyll', 'HTML', 'CSS'],
  },
];

const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Every project, newest first. */
export const all: Project[] = list.map((p) => ({ ...p, id: slug(p.name) })).sort((a, b) => b.date.localeCompare(a.date));
/** The home page reel: the flagged projects, newest first. */
export const recent = all.filter((p) => p.reel);
/** Every project grouped by year, newest year first. */
export const byYear = [...new Set(all.map((p) => p.date.slice(0, 4)))].map((year) => ({
  year,
  items: all.filter((p) => p.date.startsWith(year)),
}));
export const kinds: Kind[] = ['Embedded', 'Web', 'Other'];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** "2026-02-26" → "Feb 2026" */
export const monthYear = (date: string) => `${MONTHS[Number(date.slice(5, 7)) - 1]} ${date.slice(0, 4)}`;

// Jobs, projects and case studies. Everything here restates the CV (cv.md). Never invent numbers.

/** The site's palette names; each is a CSS variable in app/globals.css. */
export type Colour = "mint" | "sky" | "orange" | "pink" | "yellow"

export type Job = {
  company: string
  role: string
  dates: string
  note?: string
  /** Start year, shown by the rolling counter. */
  year: string
  colour: Colour
  bullets: string[]
  stack: string[]
}

/** Newest first. */
export const jobs: Job[] = [
  {
    company: "Educaro",
    role: "Fullstack Developer",
    dates: "Jan 2025 to present",
    year: "2025",
    colour: "mint",
    bullets: [
      "Led the rebuild of the internal CRM from scratch, migrating from AngularJS to React/TypeScript; used daily company-wide, across admissions, sales, support, recruiting, finance and teaching.",
      "Redesigned it mobile-first with a modern UI, animations and a shadcn/ui component library, and resolved the recurring bugs of the legacy app.",
      "Shipped new features the old system couldn’t support and reworked login and authentication to strengthen security.",
      "Built REST APIs in Node.js and PHP on MongoDB and MySQL, and containerized the app with Docker.",
      "Set up GitLab CI/CD pipelines that deploy automatically to DigitalOcean and run database migrations on each release.",
    ],
    stack: ["React", "TypeScript", "shadcn/ui", "Node.js", "PHP", "MongoDB", "MySQL", "Docker", "DigitalOcean", "GitLab CI/CD"],
  },
  {
    company: "Uteek",
    role: "Frontend Developer",
    dates: "Feb 2024 to Dec 2024",
    year: "2024",
    colour: "sky",
    bullets: [
      "Built responsive booking and event-management interfaces for an event platform in React and Next.js.",
      "Managed server state and API data with React Query, handling caching, background refetching, and loading and error states.",
    ],
    stack: ["React", "Next.js", "React Query", "Tailwind CSS", "GitLab"],
  },
  {
    company: "Global ENR",
    role: "Fullstack Developer",
    dates: "Feb 2023 to Feb 2024",
    year: "2023",
    colour: "orange",
    bullets: [
      "Built a restaurant PWA used by about 120 people to order food and drinks from their phone.",
      "Designed and built the backend REST APIs of an internal ERP in Node.js, Express and MySQL, plus its HR, finance and marketing modules.",
    ],
    stack: ["React", "Tailwind CSS", "Node.js", "Express", "MySQL", "GitHub"],
  },
  {
    company: "Opus Lab",
    role: "Frontend Developer",
    dates: "Feb 2022 to Feb 2023",
    year: "2022",
    colour: "pink",
    bullets: ["Built an admin dashboard for restaurant owners to manage their establishments.", "Built a PWA for QR-code menu access and online payment."],
    stack: ["React", "TypeScript", "Tailwind CSS", "REST APIs"],
  },
  {
    company: "Bertsch Innovation",
    role: "Frontend Developer",
    dates: "Aug 2020 to Feb 2022",
    note: "alongside my Master’s",
    year: "2020",
    colour: "yellow",
    bullets: ["Developed features for e-proCAT, a B2B product-catalog and data-classification SaaS, in Angular 9 and TypeScript, in an Agile team of five."],
    stack: ["Angular", "TypeScript"],
  },
]

export type CaseStudy = {
  slug: "educaro" | "global-enr" | "fripa"
  name: string
  role: string
  /** Card and page background. */
  colour: "green" | "orange" | "pink"
  /** Card: the headline sentence, then one more. */
  lead: string
  more: string
  /** Page. */
  title: string
  /** Heading and text of the first section. */
  start: { heading: "The problem" | "The goal"; text: string }
  did: string[]
  result: string
  stack: string[]
  url?: { href: string; label: string }
}

export const cases: CaseStudy[] = [
  {
    slug: "educaro",
    name: "Educaro",
    role: "Fullstack Developer, Jan 2025 to present",
    colour: "green",
    lead: "I led the rebuild of the company CRM from scratch, moving it from AngularJS to React and TypeScript. Six departments use it every day.",
    more: "I designed it mobile-first, built the APIs, reworked login and security, and set up releases that deploy themselves.",
    title: "Rebuilding a company CRM from scratch",
    start: { heading: "The problem", text: "The company ran on an AngularJS app with recurring bugs, and it couldn’t support new features." },
    did: [
      "Led the rebuild in React and TypeScript, from the first screen to production.",
      "Redesigned it mobile-first, with animations and a shadcn/ui component library.",
      "Built the REST APIs in Node.js and PHP on MongoDB and MySQL.",
      "Reworked login and authentication to strengthen security.",
      "Containerized the app with Docker and set up GitLab CI/CD, so each release deploys to DigitalOcean and migrates the database on its own.",
    ],
    result: "The new CRM is used daily across the company, by admissions, sales, support, recruiting, finance and teaching. The legacy app’s recurring bugs are resolved, and it has features the old system couldn’t support.",
    stack: jobs[0].stack,
  },
  {
    slug: "global-enr",
    name: "Global ENR",
    role: "Fullstack Developer, Feb 2023 to Feb 2024",
    colour: "orange",
    lead: "I built a restaurant app that about 120 people used to order food and drinks from their phone. Go on, order something.",
    more: "I also designed and built the APIs behind an internal ERP, with its HR, finance and marketing modules.",
    title: "A restaurant app, and the ERP behind the scenes",
    start: { heading: "The goal", text: "Let people order food and drinks from their own phone, and build an internal ERP that covers HR, finance and marketing." },
    did: [
      "Built the ordering app as a progressive web app in React and Tailwind CSS.",
      "Designed and built the ERP’s REST APIs in Node.js, Express and MySQL.",
      "Built the ERP’s HR, finance and marketing modules.",
    ],
    result: "About 120 people used the app to order food and drinks from their phone.",
    stack: ["React", "Tailwind CSS", "Node.js", "Express", "MySQL"],
  },
  {
    slug: "fripa",
    name: "Fripa",
    role: "My own project",
    colour: "pink",
    lead: "An online store for secondhand clothes in Tunisia, where you shop by swiping. Drag the clothes to try it.",
    more: "One piece at a time, keep it or skip it, instead of scrolling an endless catalogue.",
    title: "Secondhand shopping, one swipe at a time",
    start: { heading: "The goal", text: "Make shopping for secondhand clothes in Tunisia as quick as a swipe." },
    did: ["Designed a swipe-to-shop interface: one piece at a time, keep it or skip it.", "Built it as an online store for secondhand clothing."],
    result: "Fripa is online. Open it on your phone to swipe through the real clothes.",
    stack: [],
    url: { href: "https://fripa.shop/", label: "Visit fripa.shop" },
  },
]

export const clientSites = [
  { name: "Febal Casa USA", description: "Italian furniture and interior design, for the US market", url: "https://www.febalcasa.com/it/" },
  { name: "Aurelia Gloves", description: "Product site for professional disposable gloves", url: "https://www.aureliagloves.com/" },
  { name: "Weedy", description: "Online store for a French e-commerce client", url: "https://weedy.fr/" },
]

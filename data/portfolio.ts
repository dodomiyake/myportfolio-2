export const portfolio = {
  name: "Oluwadamilola Ajayi",
  role: "Full-Stack Software Developer",
  availability: "Open to junior software engineer roles · Available for selected projects",
  heroEyebrow: "Luton, UK · Open to junior software engineer roles (London / remote)",
  headline:
    "I build and ship production web products with React, Next.js, TypeScript, Python and PostgreSQL. Four live products, including a Python data platform, a CRM-enabled operations system and a payments-backed consumer tool.",
  proof: ["4 live products", "Freelancing since 2024", "Building since 2022", "REST APIs, Stripe, HubSpot, AWS, CI/CD"],
  bio: "My approach starts with understanding the problem before choosing the technology. I study the users, goals, requirements, and constraints, then transform complex ideas into clear, manageable systems. I work iteratively—planning, building, testing, gathering feedback, and improving until the product delivers meaningful value.",
  email: "oluwadamilola.william@gmail.com",
  location: "Luton, UK",
  workPreference: "London hybrid or remote",
  buildingSince: "2022",
  freelancingSince: "2024",
  focus: "Product engineering, CRM integrations, workflow automation, and cross-platform experiences",
  social: { github: "https://github.com/dodomiyake/", linkedin: "https://www.linkedin.com/in/oluwadamilolaxajayi/" },
  cv: "/cv.pdf",
} as const;

export const expertise = [
  ["Understand", "Start with the problem, the users and the constraints before choosing technology."],
  ["Structure", "Turn the idea into user flows, priorities, architecture and small deliverable stages."],
  ["Build", "Ship the most valuable functionality first, in clean, maintainable code."],
  ["Validate", "Test functionality, accessibility and performance throughout, not just at the end."],
  ["Improve", "Use feedback, test results and real usage to decide what comes next."],
] as const;

export const skills = [
  { group: "Frontend", items: ["TypeScript · Production", "React · Production", "Next.js · Production", "React Native · Applied"] },
  { group: "Backend", items: ["Python · Applied — Scorecast model and daily data pipeline", "Node.js · Production", "REST APIs · Production"] },
  { group: "Data", items: ["PostgreSQL · Production", "Supabase · Production", "Data modelling · Core"] },
  { group: "Cloud + tooling", items: ["AWS · Applied — Amplify, S3", "GitHub Actions · Production", "Vercel · Production", "Git · Core"] },
  { group: "Quality", items: ["Playwright · Applied — end-to-end tests", "Automated tests · Applied — unit, regression, CI", "Code review · Practice"] },
  { group: "Integrations", items: ["HubSpot CRM · Applied", "Stripe · Production", "Workflow automation · Applied"] },
] as const;

export const projects = [
  {
    id: "01",
    name: "Scorecast",
    status: "Live · Data product",
    summary:
      "A football match prediction platform that prices every fixture across Europe's top leagues with a statistical model and publishes its own track record.",
    contribution:
      "Statistical modelling, data pipeline, automated testing, CI/CD, and front-end design",
    stack: ["Python", "NumPy", "SciPy", "scikit-learn", "JavaScript", "GitHub Actions", "Vercel"],
    impact:
      "A Dixon-Coles model fitted on real results produces predicted scorelines, outcome probabilities and tips priced against bookmaker odds, validated on 2,251 out-of-sample predictions across 12 leagues, with calibration published on the site. A daily GitHub Actions pipeline fetches fixtures, odds and results, rebuilds the site and deploys it automatically.",
    image: "/images/scorecast.png",
    demo: "https://scorecast-lemon.vercel.app/",
    source: "https://github.com/dodomiyake/scorecast",
  },
  {
    id: "02",
    name: "Feyse Clothing Labels",
    status: "Live · Client platform",
    summary:
      "A CRM-enabled order operations platform for a clothing-label business, coordinating customer enquiries, quotations, payments, production, and dispatch.",
    contribution:
      "Product design, full-stack engineering, HubSpot CRM integration, data modelling, workflow automation, and production deployment",
    stack: ["Next.js", "TypeScript", "Supabase", "HubSpot CRM", "Resend", "Zod", "Vercel"],
    impact:
      "Turns WhatsApp-led enquiries into structured records and syncs customers and enquiries to HubSpot as contacts and deals through a durable outbox with idempotent retries, so a HubSpot outage never blocks an order. Row-level security on every table, server-generated quote and invoice PDFs, and a full audit trail.",
    image: "/images/feyse-clothing-labels.png",
    demo: "https://feyseclothinglabel.vercel.app/",
    source: "https://github.com/dodomiyake/feyseclothinglabel",
  },
  {
    id: "03",
    name: "RentCheck",
    status: "Live · Consumer tool",
    summary:
      "A mobile-first property research platform that helps renters in England investigate a home and estimate its true monthly cost before committing.",
    contribution:
      "Product design, full-stack development, government API integration, payments, data validation, and error handling",
    stack: ["Next.js", "TypeScript", "Supabase", "Stripe", "Zod", "Vercel"],
    impact:
      "Combines five public data sources — EPC ratings, police street-level crime data, Environment Agency flood warnings, food-hygiene ratings and Companies House records — with a true-cost calculator. Each source fails independently so one outage never breaks a report, and paid plans run on Stripe checkout and webhooks.",
    image: "/images/rentcheck.png",
    demo: "https://rentcheck-three.vercel.app/",
    source: "",
  },
  {
    id: "04",
    name: "FeyseFit",
    status: "Live · Marketplace",
    summary:
      "A made-to-measure fashion platform connecting clients with designers in the UK, Africa and the diaspora, from enquiry through delivery.",
    contribution:
      "Product design, full-stack engineering, authentication, database architecture, and client workflow development",
    stack: ["Next.js", "TypeScript", "Prisma", "Supabase", "Tailwind CSS"],
    impact:
      "Brings remote measurements, bookings, project tracking and a designer marketplace with admin approvals into one mobile-first workflow, backed by a versioned REST API.",
    image: "/images/feysefitt.png",
    demo: "https://feysefit.vercel.app/",
    source: "https://github.com/dodomiyake/feysefit",
  },
  {
    id: "05",
    name: "Metheues Clothings",
    status: "In development · E-commerce",
    summary:
      "A T-shirt-first fashion label's storefront and admin, designed as one system in Figma and being built to match it, with a working preview.",
    contribution:
      "Design system, product design, database design, and full-stack engineering",
    stack: ["Next.js 15", "React 19", "TypeScript", "Supabase", "PostgreSQL", "Stripe", "Resend", "Figma"],
    impact:
      "A 64-screen Figma design system with 9 email templates. Business rules live in PostgreSQL rather than app code: stock can never go negative, idempotent Stripe webhooks decrement stock exactly once, and prices are only ever calculated on the server.",
    image: "/images/metheues.png",
    demo: "https://metheuesclothing.vercel.app/",
    source: "https://github.com/dodomiyake/Metheuesclothing",
  },
  {
    id: "06",
    name: "RCCG GLT",
    status: "Live client website · Ilford",
    summary:
      "A responsive website for RCCG God's Love Tabernacle, a church in Barkingside, Ilford, presenting the ministry, service times, programmes and events for members and first-time visitors.",
    contribution:
      "Website design, frontend development, responsive implementation, and content architecture",
    stack: ["Frontend Development", "Responsive Web Design", "Content Architecture"],
    impact:
      "Gave the church a clear digital presence where visitors can learn about the ministry, see service details and programmes, and find contact information.",
    image: "/images/rccglt.png",
    demo: "https://www.rccgglt.org/",
    source: "https://github.com/dodomiyake/rccg-Godslovetabernacle",
  },
] as const;

export const experience = [
  {
    role: "Freelance Full-Stack Developer",
    company: "Independent",
    dates: "Aug 2024 — Present",
    text:
      "Deliver full-stack web products end to end, from requirements and UI design through database schema, APIs, testing and deployment, alongside warehouse work.",
    win:
      "Shipped four live products — Scorecast, Feyse Clothing Labels, RentCheck and FeyseFit — with Metheues Clothings and Ohun in development, integrating HubSpot CRM, Stripe, Resend and UK government open-data APIs.",
    tech:
      "Next.js · React · TypeScript · Python · Supabase · PostgreSQL · Stripe · HubSpot · GitHub Actions · Vercel",
  },
  {
    role: "Software Engineering Programme",
    company: "100Devs (part-time)",
    dates: "Jan 2022 — Jul 2024",
    text:
      "Completed an intensive full-stack programme alongside full-time work, building and deploying React, Node.js, Express and MongoDB applications.",
    win:
      "Built projects with JWT authentication and Stripe payments, deployed on AWS Amplify with assets on Amazon S3, and worked in Agile teams on planning, code review and debugging.",
    tech:
      "React · Node.js · Express · MongoDB · JWT · Stripe · AWS",
  },
  {
    role: "Agile Project Manager",
    company: "TechSkilling by AMS",
    dates: "Jan 2024 — Mar 2024",
    text:
      "Led sprint planning, daily stand-ups, and retrospectives while coordinating MVP delivery under tight deadlines.",
    win:
      "Improved team coordination and workflow efficiency through structured Agile ceremonies and clearly defined sprint priorities.",
    tech:
      "Agile · Scrum · Sprint Planning · MVP Delivery",
  },
  {
    role: "Deputy Manager",
    company: "VFS Global",
    dates: "Jan 2018 — Sep 2023",
    text:
      "Managed visa application operations, supported staff development, and improved customer-service processes.",
    win:
      "Led training initiatives that increased value-added-service target achievement by 35%.",
    tech:
      "Team Leadership · Process Improvement · Training · Customer Service",
  },
] as const;

export const otherWork =
  "Alongside freelancing: warehouse and FLT roles at B&M Distribution Centre (2024–present) and Sweeep Kuusakoski (2024), meeting daily operational and safety targets.";

export const process = ["Discover", "Plan", "Design", "Build", "Test", "Deploy", "Improve"] as const;

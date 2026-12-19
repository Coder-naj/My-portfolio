// All facts below come from Abdullah's own GitHub repos, live sites and public
// profiles (GitHub, Behance, Freelancer.com, Upwork). No invented clients,
// metrics or testimonials. Edit freely, but keep it true.
export const portfolioData = {
  profile: {
    name: "Abdullah",
    fullName: "Md. Zillur Rahman",
    role: "Brand & Motion Designer who also builds web apps",
    availability: "Available for projects",
    location: "Pabna, Bangladesh",
    timezone: "Asia/Dhaka",
    currently: { role: "Designing and building", company: "THREE", url: "https://threshop.com" },
    image: "pt.png",
    // optional: transparent PNG in /public shows the cut-out portrait in the hero
    email: "zillu.naj@gmail.com",
    tagline: "Logos, brand identities and logo animation, plus bilingual web apps for small businesses and students.",
    manifesto: "I DESIGN BRANDS, BRING THEM TO LIFE WITH MOTION, AND BUILD THE WEB APPS THEY RUN ON.",
    stats: [
      { count: 4, label: "Live web projects" },
      { count: 3, label: "Bangla + English apps" },
      { count: 6, label: "Public GitHub repos" }
    ],
    socials: [
      { name: "GitHub", url: "https://github.com/Coder-naj" },
      { name: "Behance", url: "https://www.behance.net/ZilluN" },
      { name: "Freelancer", url: "https://www.freelancer.com/u/zillunaj" },
      { name: "Upwork", url: "https://www.upwork.com/freelancers/~013c6bb5c73a60f0ce" },
      { name: "LinkedIn", url: "https://www.linkedin.com/in/md-zillur-rahman-70b59051/" },
      { name: "Twitter/X", url: "https://x.com/ZillurN" }
    ]
  },

  projectFilters: [
    { key: "all", label: "All work" },
    { key: "product", label: "Live products" },
    { key: "web", label: "Web experiments" }
  ],

  projects: [
    {
      id: "threshop",
      index: "01",
      title: "THREE: threshop.com",
      category: "product",
      categoryLabel: "Live product · E-commerce",
      year: "2026",
      summary: "Bangla/English online shop for THREE, my handmade crochet and basket brand from Pabna.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Brand design"],
      role: "Brand, UI design and product direction. Built with AI-assisted development.",
      description:
        "THREE (Three Handicrafts) sells handmade crochet baby dresses and woven baskets. I designed the brand and launched its own online shop: product pages in Bangla and English, cash-on-delivery checkout confirmed by a phone call, delivery charge by district and weight, public order tracking, and an admin panel with stock and simple accounts.",
      solution:
        "Next.js storefront on Vercel, API on cPanel hosting, Supabase Postgres database, nightly encrypted backups through GitHub Actions. Source code is private.",
      highlights: ["Bangla + English", "Cash on delivery", "Order tracking", "Admin with stock & accounts"],
      links: [{ label: "Visit threshop.com", url: "https://threshop.com" }]
    },
    {
      id: "guru",
      index: "02",
      title: "Guru",
      category: "product",
      categoryLabel: "Live product · Study app",
      year: "2026",
      summary: "Offline-first study planner for SSC & HSC students, “features by Abdullah Sir”.",
      tags: ["React", "Vite", "TypeScript", "PWA", "Supabase"],
      role: "Product idea, UX and design. Built with AI-assisted development.",
      description:
        "A Bangla-first planner for students who study on their phones at night: add and finish tasks, see today’s progress, group by subject, Pomodoro timer, streak badge and dark mode. The free version works without login and keeps data on the phone, even offline. Pro adds sync across devices and video lessons.",
      solution:
        "Installable PWA built with React, Vite and TypeScript; tasks stored on the device (IndexedDB); optional email-code login and sync through Supabase with row-level security. Hosted on my own subdomain. Source code is private.",
      highlights: ["Works offline", "Installable app", "Bangla + English", "Free & Pro"],
      links: [{ label: "Open Guru", url: "https://guru.threshop.com" }]
    },
    {
      id: "physistep",
      index: "03",
      title: "PhysiStep",
      category: "product",
      categoryLabel: "Live product · Education",
      year: "2026",
      summary: "Bilingual (Bangla/English) high-school physics solver that works fully offline.",
      tags: ["TypeScript", "React", "Vite", "PWA", "KaTeX"],
      role: "Design and build.",
      description:
        "Solves high-school physics problems step by step (motion, forces, work and energy) with interactive simulators, practice quizzes, a unit converter, a formula sheet and PDF export. Installable on phones and computers, and works without internet.",
      solution:
        "Static PWA on GitHub Pages with a built-in offline physics engine. An optional AI tutor runs through a Cloudflare Worker and falls back to the offline engine if the AI is unavailable. Lint, tests and deploy run in GitHub Actions.",
      highlights: ["Step-by-step math", "Simulators & quizzes", "Works offline", "Bangla + English"],
      links: [
        { label: "Open PhysiStep", url: "https://coder-naj.github.io/PhysiStep/" },
        { label: "Source on GitHub", url: "https://github.com/Coder-naj/PhysiStep" }
      ]
    },
    {
      id: "futuristic-cv",
      index: "04",
      title: "Futuristic CV",
      category: "web",
      categoryLabel: "Web experiment",
      year: "2026",
      summary: "Animated, futuristic-style CV site that lists my latest GitHub repos automatically.",
      tags: ["React", "Vite", "Tailwind CSS", "GSAP", "GitHub Actions"],
      role: "Design and build.",
      description:
        "A one-page CV with text-reveal animations, hover cards and sections for work history, skills and certificates. The live projects section fetches my most recently updated repositories from the GitHub API.",
      solution: "React + Vite with Tailwind CSS and GSAP; deployed to GitHub Pages by a GitHub Actions workflow on every push.",
      highlights: ["GSAP animation", "Live GitHub data", "Auto-deploy"],
      links: [
        { label: "Open site", url: "https://coder-naj.github.io/futuristic-cv/" },
        { label: "Source on GitHub", url: "https://github.com/Coder-naj/futuristic-cv" }
      ]
    },
    {
      id: "weather-app",
      index: "05",
      title: "Weather App",
      category: "web",
      categoryLabel: "Web experiment",
      year: "2026",
      summary: "Weather dashboard with hourly and daily forecasts, sunrise/sunset and city search.",
      tags: ["React", "Vite", "Tailwind CSS", "GSAP", "Open-Meteo API"],
      role: "Design and build.",
      description:
        "Search any city or use your current location to see current conditions, an hourly and daily forecast, sunrise and sunset times, and a background that changes with the weather.",
      solution: "React + Vite with Tailwind CSS, GSAP and Lenis smooth scrolling; weather and city search from the free Open-Meteo API.",
      highlights: ["City search & location", "Hourly + daily forecast", "Weather-based backgrounds"],
      links: [{ label: "Source on GitHub", url: "https://github.com/Coder-naj/weather-app" }]
    },
    {
      id: "movie-explorer",
      index: "06",
      title: "Movie Explorer",
      category: "web",
      categoryLabel: "Web experiment",
      year: "2026",
      summary: "Search and browse TV shows with posters, details and a quick-view modal.",
      tags: ["React", "Vite", "React Router", "Tailwind CSS", "TVmaze API"],
      role: "Design and build.",
      description:
        "Browse a grid of shows, search by name and open a modal with details. Data comes from the public TVmaze API.",
      solution: "React + Vite with React Router and Tailwind CSS, deployed on Vercel.",
      highlights: ["Live search", "Detail modal", "Responsive grid"],
      links: [{ label: "Source on GitHub", url: "https://github.com/Coder-naj/Movie-Explorer" }]
    }
  ],

  services: [
    {
      number: "01",
      title: "Logo & Brand Identity",
      desc: "Logos and brand identities for startups and small businesses, delivered with vector source files and a mini style guide. Illustrator and Photoshop."
    },
    {
      number: "02",
      title: "Logo Animation & Motion",
      desc: "Logo reveals, intros and short motion pieces for social media, made in After Effects."
    },
    {
      number: "03",
      title: "3D Visuals",
      desc: "3D logo reveals, product renders and 3D animation in Blender and 3ds Max."
    },
    {
      number: "04",
      title: "Web Apps for Small Businesses",
      desc: "Bangla/English websites and installable web apps (shops, study tools, calculators) built with React, Next.js, TypeScript and Supabase."
    }
  ],

  skills: [
    "Adobe Illustrator", "Adobe Photoshop", "Adobe After Effects", "Blender", "3ds Max",
    "React", "Next.js", "TypeScript", "JavaScript", "Vite", "Tailwind CSS", "GSAP",
    "Supabase", "PWA / offline apps", "GitHub Actions"
  ],

  experience: [
    {
      role: "Owner & Designer",
      company: "THREE",
      period: "2026 — Present",
      desc: "Brand and online shop for my handmade-crafts business; also designed and launched the Guru study app."
    },
    {
      role: "Graphic Designer",
      company: "DIT Institute (remote)",
      period: "Jul 2021 — Present",
      desc: "Graphic design for the institute."
    },
    {
      role: "SDT Supervisor (Team Leader)",
      company: "Nestlé Bangladesh PLC",
      period: "Jan 2017 — Jun 2023",
      desc: "Team leader in sales."
    },
    {
      role: "Scientific Sales Executive",
      company: "Sanofi Bangladesh Ltd",
      period: "Nov 2014 — Dec 2016",
      desc: "Pharmaceutical sales."
    }
  ]
};

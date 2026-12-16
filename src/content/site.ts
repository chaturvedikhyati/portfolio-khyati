/**
 * Single source of truth for every visible word on this site.
 * Values are verified; edit here, never inside components.
 */

export type ProjectCategory = "AI / ML" | "Full-Stack" | "Data" | "Web" | "Security";

export type ProjectFlowStep = {
  label: string;
  detail: string;
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  date: string;
  github: string;
  categories: readonly ProjectCategory[];
  stack: readonly string[];
  description: string;
  flow: readonly ProjectFlowStep[];
};

export type TimelineEntry = {
  marker: string;
  title: string;
  subtitle: string;
  body?: string;
};

export type SkillGroup = {
  label: string;
  kind: "tiles" | "list" | "pills";
  items: readonly { short?: string; full: string }[];
};

export type ToolEntry = {
  name: string;
  category: string;
};

export type FocusArea = {
  icon: "brain" | "server" | "chart" | "layout";
  label: string;
  lines: readonly [string, string];
};

export const profile = {
  name: "Khyati Chaturvedi",
  monogram: "KC",
  roles: ["AI Developer", "Software Development Engineer (SDE)", "AI/ML Engineer"],
  shortLocation: "Chennai, India",
  location: "Chennai, Tamil Nadu, India",
  availability: "Open to Paid Internships & Opportunities (Remote or Chennai)",
  availabilityShort: "Open to Internships",
  heroBlurb:
    "AI Developer and Data Science student at IIT Madras, building RAG apps, forecasting pipelines and full-stack web tools from Chennai.",
  aboutHeading: ["Hello,", "I’m Khyati."],
  aboutParagraph:
    "I am an AI Developer and aspiring Software Development Engineer pursuing a BS in Data Science and Applications at IIT Madras. Based in Chennai, I build retrieval-augmented AI apps, time-series forecasting pipelines and full-stack web tools — and I am open to paid internships, remote or in Chennai.",
  linkedinDisplay: "linkedin.com/in/khyati-chaturvedi",
  linkedinHandle: "in/khyati-chaturvedi",
  githubDisplay: "/chaturvedikhyati",
  resumeDisplay: "/resume",
} as const;

export const contact = {
  email: "khyatichaturvedi2004@gmail.com",
  phoneDisplay: "+91 87553 39608",
  phoneHref: "tel:+918755339608",
  github: "https://github.com/chaturvedikhyati",
  linkedin: "https://www.linkedin.com/in/khyati-chaturvedi-231b733a2/",
  resume:
    "https://drive.google.com/file/d/1RdoQaoZKrVPi16x0MMTheldv7UITIDwB/view?usp=sharing",
} as const;

export const nav = [
  { label: "About", href: "#about" },
  { label: "Resume", href: "#resume" },
  { label: "Work", href: "#work" },
] as const;

export const heroSocials = [
  {
    icon: "github",
    label: "GitHub",
    text: profile.githubDisplay,
    href: contact.github,
  },
  {
    icon: "linkedin",
    label: "LinkedIn",
    text: profile.linkedinHandle,
    href: contact.linkedin,
  },
  {
    icon: "resume",
    label: "Resume",
    text: profile.resumeDisplay,
    href: contact.resume,
  },
] as const;

export type HeroSocial = (typeof heroSocials)[number];

export const education = {
  marker: "2023 – Present",
  tag: "IITM",
  title: "Indian Institute of Technology Madras (IITM)",
  subtitle:
    "Bachelor of Science (BS) in Data Science and Applications · Chennai, Tamil Nadu",
} as const;

export const experience = {
  year: "2026",
  role: "Web Development Intern",
  company: "EduFutura Technologies Pvt. Ltd. · Kanpur, India",
  duration: "September 2026 – November 2026",
  project: "Darshan 360 (Travel and Tourism Web Initiative)",
  highlights: [
    "Contributed to website design, front-end development, and responsive user interface implementation for Darshan 360.",
    "Improved cross-device usability and overall user experience while collaborating within a 4-member agile web development team.",
    "Achieved a 95/100 AI Readiness Score and earned a Letter of Recommendation.",
  ],
  metric: "95/100",
  credentials: [
    {
      label: "Internship Certificate",
      href: "https://drive.google.com/file/d/1inOFTfhYNzUqhdwLoyV4K81PbDzQ3vup/view?usp=sharing",
    },
    {
      label: "Letter of Recommendation",
      href: "https://drive.google.com/file/d/1geW_xoZ8QOtRgMqCFi4FQ4AWP8Q7G3se/view?usp=sharing",
    },
  ],
} as const;

export const projects: readonly Project[] = [
  {
    slug: "suraksha",
    index: "01",
    title: "Suraksha",
    subtitle: "AI-Powered URL Security Risk Analyzer",
    date: "Apr 2026",
    github: "https://github.com/chaturvedikhyati/Suraksha",
    categories: ["Full-Stack", "Security"],
    stack: ["Python", "FastAPI", "BeautifulSoup4", "HTML5", "CSS3", "JavaScript"],
    description:
      "Full-stack cybersecurity web application that analyzes URLs for phishing and threat indicators across 7 independent inspection modules (SSL verification, WHOIS lookup, domain age, phishing keyword scanning, TLD inspection). Features a transparent 0–100 weighted risk scoring engine with a zero-data-storage policy on a modular FastAPI backend and responsive UI.",
    flow: [
      { label: "Input", detail: "URL submitted through the responsive web UI" },
      {
        label: "Inspect",
        detail:
          "7 independent modules, including SSL verification, WHOIS lookup, domain age, phishing keyword scanning and TLD inspection",
      },
      { label: "Score", detail: "Transparent 0–100 weighted risk score" },
      {
        label: "Serve",
        detail: "Modular FastAPI backend with a zero-data-storage policy",
      },
    ],
  },
  {
    slug: "llm-data-analyzer",
    index: "02",
    title: "LLM Data Analyzer",
    subtitle: "Modular RAG Document Q&A App",
    date: "May 2026",
    github: "https://github.com/chaturvedikhyati/LLM-Data-Analyzer",
    categories: ["AI / ML"],
    stack: [
      "Python",
      "Streamlit",
      "Sentence-Transformers (all-MiniLM-L6-v2)",
      "OpenAI API (gpt-4o-mini)",
      "PyPDF2",
      "NumPy",
    ],
    description:
      "Modular Retrieval-Augmented Generation (RAG) web app ingesting multi-file PDF and plain-text documents, splitting text into chunks, generating dense vector embeddings, retrieving top-k context via NumPy cosine similarity, and answering user queries inside a stateful Streamlit chat interface.",
    flow: [
      { label: "Ingest", detail: "Multi-file PDF and plain-text documents" },
      { label: "Chunk", detail: "Text split into chunks" },
      { label: "Embed", detail: "Dense vector embeddings with all-MiniLM-L6-v2" },
      {
        label: "Retrieve",
        detail: "Top-k context via NumPy cosine similarity",
      },
      {
        label: "Answer",
        detail: "gpt-4o-mini inside a stateful Streamlit chat interface",
      },
    ],
  },
  {
    slug: "sales-forecasting",
    index: "03",
    title: "Sales Forecasting",
    subtitle: "Time Series Analysis",
    date: "May 2026",
    github: "https://github.com/chaturvedikhyati/Sales-Forcasting",
    categories: ["Data"],
    stack: [
      "Python",
      "Statsmodels (ARIMA)",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Streamlit",
      "Pytest",
    ],
    description:
      "End-to-end retail sales forecasting pipeline covering EDA, trend/seasonality decomposition, moving averages, and ARIMA(1,1,1) modeling across Jupyter notebooks and modular src/ scripts, paired with an interactive Streamlit dashboard for custom CSV uploads, dynamic column selection, forecast plots, and Pytest-tested data loading.",
    flow: [
      { label: "Explore", detail: "EDA across Jupyter notebooks" },
      {
        label: "Decompose",
        detail: "Trend and seasonality decomposition, moving averages",
      },
      { label: "Model", detail: "ARIMA(1,1,1) in modular src/ scripts" },
      {
        label: "Dashboard",
        detail: "Streamlit: CSV upload, dynamic column selection, forecast plots",
      },
      { label: "Test", detail: "Pytest-tested data loading" },
    ],
  },
  {
    slug: "smartsac",
    index: "04",
    title: "SmartSac",
    subtitle: "AI-Powered Smart Waste Sorting Assistant",
    date: "May 2026",
    github: "https://github.com/chaturvedikhyati/SmartSac",
    categories: ["Web"],
    stack: ["HTML5", "CSS3", "Vanilla JavaScript"],
    description:
      "Multi-page web application for waste classification guidance via image upload or text input, featuring a modular 8-stylesheet CSS design system, zero-dependency vanilla JS component library (client-side router, auth, toast, modal), dark mode, Admin CRUD Dashboard, and gamified Eco Scoring.",
    flow: [
      { label: "Input", detail: "Image upload or text input" },
      { label: "Guide", detail: "Waste classification guidance" },
      {
        label: "Components",
        detail:
          "Zero-dependency vanilla JS library: client-side router, auth, toast, modal",
      },
      {
        label: "Styles",
        detail: "Modular 8-stylesheet CSS design system with dark mode",
      },
      { label: "Extras", detail: "Admin CRUD Dashboard and gamified Eco Scoring" },
    ],
  },
  {
    slug: "expense-tracker",
    index: "05",
    title: "Expense Tracker",
    subtitle: "Personal Finance App",
    date: "Feb 2026",
    github: "https://github.com/chaturvedikhyati/Expense_Tracker",
    categories: ["Data"],
    stack: ["Python", "Streamlit", "Pytest"],
    description:
      "Lightweight, modular personal finance application with clean separation between UI, storage, business logic, and analytics — featuring category-wise filtering, visual monthly budget summaries, and unit-tested core logic.",
    flow: [
      { label: "UI", detail: "Streamlit interface with category-wise filtering" },
      {
        label: "Logic",
        detail: "Separated storage, business logic and analytics layers",
      },
      { label: "Insight", detail: "Visual monthly budget summaries" },
      { label: "Test", detail: "Unit-tested core logic with Pytest" },
    ],
  },
] as const;

export const projectFilters = [
  "All",
  "AI / ML",
  "Full-Stack",
  "Data",
  "Web",
  "Security",
] as const satisfies readonly ("All" | ProjectCategory)[];

export type ProjectFilter = (typeof projectFilters)[number];

export const skills: readonly SkillGroup[] = [
  {
    label: "Languages",
    kind: "tiles",
    items: [
      { short: "Py", full: "Python" },
      { short: "JS", full: "JavaScript" },
      { short: "SQL", full: "SQL" },
      { short: "HTML", full: "HTML5" },
      { short: "CSS", full: "CSS3" },
    ],
  },
  {
    label: "Frameworks & Backend",
    kind: "list",
    items: [
      { full: "FastAPI" },
      { full: "Streamlit" },
      { full: "REST APIs" },
      { full: "BeautifulSoup4" },
      { full: "Requests" },
      { full: "Pytest" },
    ],
  },
  {
    label: "AI / ML & Data",
    kind: "pills",
    items: [
      { full: "Retrieval-Augmented Generation (RAG)" },
      { full: "OpenAI API" },
      { full: "Sentence-Transformers" },
      { full: "Prompt Engineering" },
      { full: "Scikit-learn" },
      { full: "Statsmodels (ARIMA)" },
      { full: "Pandas" },
      { full: "NumPy" },
      { full: "Matplotlib" },
    ],
  },
] as const;

export const tools: readonly ToolEntry[] = [
  { name: "Git", category: "Version control" },
  { name: "GitHub", category: "Code hosting" },
  { name: "VS Code", category: "Editor" },
  { name: "Jupyter Notebook", category: "Notebooks" },
  { name: "Vercel", category: "Deployment" },
  { name: "Render", category: "Deployment" },
] as const;

export const achievements: readonly TimelineEntry[] = [
  {
    marker: "2025",
    title: "Smart India Hackathon (SIH) 2025",
    subtitle:
      "Cleared the internal college round of India's national-level hackathon and advanced to represent the college.",
  },
  {
    marker: "Lead",
    title: "College Event Organizer",
    subtitle:
      "Hosted and organized multiple college-level technical sessions and meetups, managing end-to-end logistics, scheduling, and participant engagement.",
  },
] as const;

export type Certification = {
  title: string;
  issuer: string;
  date?: string;
  href: string;
};

export const certifications: readonly Certification[] = [
  {
    title: "Diploma in Programming",
    issuer: "IIT Madras BS Degree",
    date: "Sep 2026",
    href: "https://drive.google.com/file/d/1RQQmR6D9Dp9oAsUfqyd_p5u8ZTZxeekA/view?usp=sharing",
  },
  {
    title: "Advanced Certificate in Machine Learning and Data Science",
    issuer: "IITM CODE",
    href: "https://drive.google.com/file/d/1lOQqgbGgmkyMxQD5bvyAXjUTqH7DMiyt/view?usp=sharing",
  },
  {
    title: "Advanced Certificate in Programming and Application Development",
    issuer: "IITM CODE",
    href: "https://drive.google.com/file/d/1BecqXn2YKK2pWUtfpZG2TbindfX-_BZn/view?usp=sharing",
  },
] as const;

export const focusAreas: readonly FocusArea[] = [
  { icon: "brain", label: "AI / ML Engineering", lines: ["AI / ML", "Engineering"] },
  { icon: "server", label: "Backend & APIs", lines: ["Backend", "& APIs"] },
  { icon: "chart", label: "Data & Forecasting", lines: ["Data", "& Forecasting"] },
  { icon: "layout", label: "Web Interfaces", lines: ["Web", "Interfaces"] },
] as const;

export const copy = {
  metaTitle: "Khyati Chaturvedi — AI Developer & Software Engineer",
  metaDescription:
    "Portfolio of Khyati Chaturvedi, AI Developer and BS Data Science student at IIT Madras. RAG apps, forecasting pipelines and full-stack web tools.",
  footerHeading: "Get in touch.",
  workHeading: "Selected Work",
  marquee: [
    "SELECTED WORK",
    "2026",
    "AI / ML",
    "FULL-STACK",
    "DATA",
    "WEB",
  ],
  skillsHeading: "Technical skills",
  educationHeading: "Education",
  experienceHeading: "Experience",
  achievementsHeading: "Achievements",
  toolsHeading: "Tools & Deployment",
  focusHeading: "Focus Areas",
  projectsNote: "All repositories on GitHub",
} as const;

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "AI Developer",
  email: contact.email,
  telephone: "+91 87553 39608",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Indian Institute of Technology Madras",
  },
  knowsAbout: skills.flatMap((group) => group.items.map((item) => item.full)),
  hasCredential: certifications.map((cert) => ({
    "@type": "EducationalOccupationalCredential",
    name: cert.title,
    credentialCategory: "certificate",
    recognizedBy: {
      "@type": "Organization",
      name: cert.issuer,
    },
    url: cert.href,
  })),
  sameAs: [contact.github, contact.linkedin],
} as const;

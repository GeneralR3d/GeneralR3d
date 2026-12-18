export const socialLinks = {
  github: "https://github.com/GeneralR3d",
  linkedin: "https://linkedin.com/in/ding-ren-tuan",
  substack: "https://substack.com/@generalred",
  medium: "https://medium.com/@tdrdingren",
  x: "https://x.com/ding_ren",
  email: "tdrdingren@gmail.com",
};

type PortfolioImage = {
  src: string;
  width: number;
  height: number;
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
  tags: string[];
  gradient: string;
  image?: PortfolioImage;
};

export const experiences: Experience[] = [
  {
    company: "SAP",
    role: "AI Engineer Intern",
    period: "Jul – Dec 2026",
    location: "Singapore",
    bullets: [
      "Built end-to-end observability and trajectory evaluation for AI agents using an annotated benchmark dataset, code-based scorers, and LLM judges. Reduced agent run costs by 31% and trace error rates by 20%.",
      "Developed a custom evaluation harness to score agent skills deterministically and improve them iteratively for specific use cases.",
      "Implemented linters and security scanners for agent skills based on OWASP Top 10 (2025) patterns.",
      "Improved container startup, rollout readiness, and failure handling for Kubernetes Job pods, cutting redeployment time by 80%.",
    ],
    tags: ["FastAPI", "MLflow", "Azure Databricks", "Kubernetes (Kyma)", "n8n"],
    gradient: "from-sky-400 via-blue-500 to-blue-700",
    image: { src: "/images/sap.webp", width: 900, height: 1200 },
  },
  {
    company: "Sky9 Capital",
    role: "Full Stack Software Engineer Intern",
    period: "Jul – Dec 2025",
    location: "San Francisco Bay Area",
    bullets: [
      "Sole engineer across the full lifecycle of multiple consumer web apps — from product discovery and Figma wireframing to full-stack production deployment.",
      "Architected proprietary LLM data pipelines for automated credit card analysis; a multi-step context engine strategy lifted transaction recognition accuracy to 90%.",
      "Configured automated deployment across AWS, Vercel, and Render, achieving 99.9% uptime.",
      "Led GTM technical strategy integrating Google Analytics to drive data-informed iteration and early customer acquisition.",
      "Contributed architectural and design recommendations for an AI-based browser control agent.",
    ],
    tags: ["React", "TypeScript", "Vite", "NestJS", "PostgreSQL", "Prisma", "Nginx", "AWS"],
    gradient: "from-sky-500 via-blue-600 to-indigo-500",
    image: { src: "/images/sky9.webp", width: 1120, height: 844 },
  },
  {
    company: "Synapxe",
    role: "AI Engineer Intern",
    period: "Jan – Jul 2025",
    location: "Singapore",
    bullets: [
      "Built ADAPT end-to-end — an LLM-powered education platform for healthcare professionals; successful UAT across 5 public hospitals with >75% satisfaction rate.",
      "Led architecture migration of an internal RAG chatbot to LangGraph with metadata filtering and DuckDB structured-data querying, improving response quality by >30%.",
      "Developed automated testing pipelines for RAG chatbots using the RAGAS framework (contextual recall, faithfulness, relevancy, factual correctness).",
      "Engineered adversarial testing against prompt injection and jailbreaking using LLM-as-judge and Project Moonshot datasets.",
    ],
    tags: ["LangGraph", "LangChain", "RAG", "DuckDB", "RAGAS", "Python", "LLMs"],
    gradient: "from-teal-500 via-emerald-500 to-green-600",
    image: { src: "/images/synapxe.webp", width: 1120, height: 840 },
  },
  {
    company: "P.T. Superbank",
    role: "Software Engineering (AI) Intern",
    period: "Jun – Aug 2024",
    location: "Jakarta, Indonesia",
    bullets: [
      "Contributed to a centralized AI platform for customer service interactions, targeting 40% faster response times and 35% higher satisfaction.",
      "Spearheaded evaluation of 50+ text embedding models to inform RAG development strategy.",
      "Leveraged AWS Bedrock to support RAG application infrastructure and deployment.",
      "Gained hands-on experience with Kubernetes, CI/CD pipelines, and Golang microservice development.",
    ],
    tags: ["AWS Bedrock", "RAG", "Python", "Golang", "Kubernetes", "CI/CD"],
    gradient: "from-amber-500 via-orange-500 to-red-500",
    image: { src: "/images/superbank.webp", width: 1120, height: 659 },
  },
  {
    company: "NTU",
    role: "Undergrad Student Researcher",
    period: "Aug 2023 – Jun 2024",
    location: "Singapore",
    bullets: [
      "Established research methodologies for pre-processing trajectory data and training an ML model to predict badminton shuttlecock flight paths mid-air.",
      "Developed a Python control system for a robot to intercept and return the shuttlecock, forming the foundation of an AI-powered robotic sports assistant.",
    ],
    tags: ["Python", "Machine Learning", "Computer Vision", "Robotics"],
    gradient: "from-red-500 via-rose-500 to-pink-500",
    image: { src: "/images/ntu-logo.webp", width: 600, height: 400 },
  },
  {
    company: "Grab",
    role: "Field Operations Specialist",
    period: "Feb – Jun 2022",
    location: "Singapore",
    bullets: [
      "Co-developed an employee performance and incentive tracking system — a small-scale web database for part-timers.",
      "Accelerated testing and launch of a pilot autonomous robot delivery service at Siloso Beach, a 4-way partnership between Grab, Sentosa Development Corp, NCS Technologies, and Singtel.",
      "Ensured safe operation of the autonomous delivery robot and engaged public and tourists on the future of autonomous logistics.",
    ],
    tags: ["Web Development", "Autonomous Robotics", "Operations"],
    gradient: "from-green-400 via-emerald-500 to-teal-500",
    image: { src: "/images/grab-logo.webp", width: 600, height: 400 },
  },
];

export type Project = {
  name: string;
  summary: string;
  category: string;
  description: string;
  image: PortfolioImage;
  link: string;
};

export const projects: Project[] = [
  {
    name: "Rachel",
    summary: "A self-evolving AI agent with moods and memory",
    category: "AI agent",
    description: "Self-evolving AI agent Rachel responses based on her mood, forms memories and evolving impressions of every person, even across chats, and constantly updates her world view. Sometimes she will choose to dao (ignore) you!",
    image: { src: "/images/rachelpfp.webp", width: 900, height: 1200 },
    link: "https://github.com/GeneralR3d/Rachel",
  },
  {
    name: "Retirement.SG",
    summary: "Year-by-year retirement planning for Singapore",
    category: "Personal finance",
    description: "Singapore's #1 financial projection and retirement planning app — models CPF (OA/SA/MA/RA), SRS tax optimization, and personal brokerage together in a single year-by-year simulation from today to death.",
    image: { src: "/images/retirement_planner.webp", width: 1120, height: 634 },
    link: "https://retirement.sg",
  },
  {
    name: "TechFin",
    summary: "Market intelligence built on knowledge graphs",
    category: "Fintech",
    description: "A market intelligence platform transforming global news, social chatter, and portfolio context into actionable investing suggestions for users through knowledge graphs. 1st place at the 2026 NTU Fintech Innovators Hackathon!",
    image: { src: "/images/techfin.webp", width: 1120, height: 596 },
    link: "https://github.com/GeneralR3d/TechFin",
  },
  {
    name: "3D Portfolio",
    summary: "A playable portfolio in a physics-driven 3D world",
    category: "Interactive web",
    description: "Explore an immersive, California-inspired 3D landscape built with Three.js and Ammo.js. Navigate a physics-driven, Minecraft-style world to uncover my journey, projects, and technical skills—no scrolling required.",
    image: { src: "/images/3d-game.webp", width: 1120, height: 727 },
    link: "https://generalr3d.github.io/About-Me-Game/",
  },
  {
    name: "Sportify",
    summary: "Find sports venues using live weather and air quality",
    category: "Sports & weather",
    description: "Weather-aware sports venue recommender for Singapore. Ranks ~1,000 facilities in real time by combining live PSI, UV, rainfall, and temperature data with proximity scoring and transport mode filters.",
    image: { src: "/images/sportify.webp", width: 1120, height: 542 },
    link: "https://github.com/GeneralR3d/Sportify",
  },
];

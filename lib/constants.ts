export const Colors = {
  primary: "#60A5FA",
  secondary: "#FFFFFF",
  veryLightBlue: "#EFF6FF",
  darkGray: "#111827",
  mediumGray: "#6B7280",
  brand: {
    navy: "#395886",
    sky: "#628ECB",
    accent: "#0052CC",
  },
} as const;

export const PRIVACY_POLICY_PATH = "/privacy-policy" as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/#services", label: "Services" },
  { href: "/#ai-automation", label: "AI Solutions" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
] as const;

export const SERVICES = [
  {
    icon: "Globe",
    title: "Web Development",
    description:
      "Modern, responsive websites and web applications built with cutting-edge frameworks.",
  },
  {
    icon: "Smartphone",
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile apps that deliver seamless user experiences.",
  },
  {
    icon: "Code2",
    title: "Custom Software Solutions",
    description:
      "Tailored software systems designed to solve your unique business challenges.",
  },
  {
    icon: "Palette",
    title: "UI/UX Design",
    description:
      "Beautiful, intuitive interfaces that engage users and strengthen your brand.",
  },
  {
    icon: "Cloud",
    title: "Cloud & Hosting Services",
    description:
      "Reliable cloud infrastructure and hosting solutions for optimal performance.",
  },
  {
    icon: "Plug",
    title: "API Integration",
    description:
      "Seamless third-party integrations and robust API development for connected systems.",
  },
  {
    icon: "ShoppingCart",
    title: "E-Commerce Solutions",
    description:
      "Scalable online stores with secure payments and inventory management.",
  },
  {
    icon: "Briefcase",
    title: "IT Consulting",
    description:
      "Strategic technology guidance to align your digital roadmap with business goals.",
  },
  {
    icon: "Workflow",
    title: "AI Automation",
    description:
      "Intelligent workflow automation that streamlines operations and reduces manual effort.",
  },
  {
    icon: "Brain",
    title: "LLM Integration",
    description:
      "Seamless integration of GPT, Claude, and custom language models into your products.",
  },
] as const;

export const AI_AUTOMATION = {
  eyebrow: "Intelligent Solutions",
  title: "AI Automation & LLM Integration",
  description:
    "Harness the power of artificial intelligence to automate workflows, enhance customer experiences, and unlock new capabilities. We build production-ready AI solutions tailored to your business.",
  capabilities: [
    {
      icon: "Bot",
      title: "Custom AI Agents",
      description:
        "Autonomous agents that handle tasks, answer queries, and execute workflows on your behalf.",
    },
    {
      icon: "Brain",
      title: "LLM API Integration",
      description:
        "Connect OpenAI, Anthropic, and custom models into your web and mobile applications.",
    },
    {
      icon: "Workflow",
      title: "Workflow Automation",
      description:
        "Automate repetitive processes with intelligent triggers, routing, and decision logic.",
    },
    {
      icon: "BookOpen",
      title: "RAG & Knowledge Bases",
      description:
        "Retrieval-augmented generation systems that ground AI responses in your company data.",
    },
    {
      icon: "Bot",
      title: "AI Chatbots & Copilots",
      description:
        "Conversational interfaces and in-app copilots that assist users and boost productivity.",
    },
    {
      icon: "Cpu",
      title: "Model Fine-tuning & Deployment",
      description:
        "Custom model training, optimization, and secure deployment for your specific use cases.",
    },
  ],
} as const;

export const ABOUT_FEATURES = [
  "Modern Technologies",
  "Scalable Architecture",
  "Client Focused",
  "Secure Solutions",
] as const;

export const WHY_CHOOSE_US = [
  {
    icon: "Users",
    title: "Experienced Team",
    description: "Skilled professionals with years of industry expertise.",
  },
  {
    icon: "Cpu",
    title: "Modern Technologies",
    description: "Latest stacks and best practices for future-proof solutions.",
  },
  {
    icon: "Zap",
    title: "Fast Delivery",
    description: "Agile workflows that bring your product to market quickly.",
  },
  {
    icon: "Layers",
    title: "Scalable Systems",
    description: "Architecture that grows with your business demands.",
  },
  {
    icon: "Sparkles",
    title: "Creative UI/UX",
    description: "Designs that delight users and elevate your brand.",
  },
  {
    icon: "HeadphonesIcon",
    title: "Long-Term Support",
    description: "Ongoing maintenance and partnership beyond launch.",
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Requirement Analysis",
    description: "Understanding your goals, users, and technical needs.",
  },
  {
    step: "02",
    title: "Planning & Design",
    description: "Wireframes, prototypes, and architecture blueprints.",
  },
  {
    step: "03",
    title: "Development",
    description: "Building your solution with clean, maintainable code.",
  },
  {
    step: "04",
    title: "Testing",
    description: "Rigorous QA to ensure quality and reliability.",
  },
  {
    step: "05",
    title: "Deployment",
    description: "Smooth launch with monitoring and optimization.",
  },
  {
    step: "06",
    title: "Support & Maintenance",
    description: "Continuous updates and dedicated post-launch care.",
  },
] as const;

export const FOOTER_LINKS = {
  quick: [
    { href: "/", label: "Home" },
    { href: "/#services", label: "Services" },
    { href: "/#about", label: "About" },
    { href: "/#contact", label: "Contact" },
  ],
  services: [
    { href: "/#services", label: "Web Development" },
    { href: "/#services", label: "Mobile Apps" },
    { href: "/#ai-automation", label: "AI Automation" },
    { href: "/#services", label: "Cloud Services" },
    { href: "/#services", label: "IT Consulting" },
  ],
  legal: [{ href: PRIVACY_POLICY_PATH, label: "Privacy Policy" }],
} as const;

export const CONTACT_INFO = {
  email: "info.baytcode@gmail.com",
  phone: "+91 9207777911",
  location: "India",
} as const;

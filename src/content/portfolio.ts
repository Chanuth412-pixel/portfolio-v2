export type Focus = { id: string; name: string; description: string };

export type Identity = { name: string; mark: string; role: string };

type Technology = {
  id: string;
  name: string;
  description: string;
  symbol: string;
  color: string;
  hasIcon?: boolean;
};

export type TechnologyGroup = {
  id: string;
  tone: 1 | 2 | 3 | 4 | 5 | 6;
  name: string;
  technologies: readonly Technology[];
};

export type Article = { id: string; title: string; topic: string; url: string };

export type TimelineEntry = {
  id: string;
  kind: "Experience" | "Education";
  organization: string;
  title: string;
  period: string;
};

export type RecognitionEntry = { name: string; detail: string };

type Portfolio = {
  identity: Identity;
  hero: { title: string; accent: string; suffix: string; description: string };
  about: { title: string; accent: string; description: string };
  focus: readonly Focus[];
  technologyGroups: readonly TechnologyGroup[];
  articles: readonly Article[];
  timeline: readonly TimelineEntry[];
  credentials: readonly {
    title: string;
    certificate?: { issuer: string; dates: readonly string[]; pdf: string };
  }[];
  recognition: readonly RecognitionEntry[];
  contact: { label: string; url: string };
};

export const portfolio: Portfolio = {
  identity: { name: "Rahul Vadisetty", mark: "RV", role: "Cloud, AI & Cybersecurity Architect" },
  hero: {
    title: "Architecting",
    accent: "secure, intelligent",
    suffix: "systems.",
    description: "Secure digital transformation, automation, governance, and scalable enterprise platforms.",
  },
  about: {
    title: "The architect",
    accent: "behind the work.",
    description:
      "Over 11 years of experience in cloud, AI, cybersecurity and enterprise architecture, focused on secure digital transformation, automation, governance and scalable enterprise platforms.",
  },
  focus: [
    {
      id: "cloud",
      name: "Cloud architecture",
      description: "Scalable enterprise platforms and secure digital transformation.",
    },
    {
      id: "ai",
      name: "AI architecture",
      description: "Agentic AI, generative AI, and AIOps.",
    },
    {
      id: "security",
      name: "Cybersecurity",
      description: "Cloud security, AI/ML security, and DevSecOps.",
    },
    {
      id: "governance",
      name: "Governance",
      description: "Responsible AI, data governance, and enterprise architecture.",
    },
  ],
  technologyGroups: [
    {
      id: "cloud",
      name: "Cloud Platforms",
      tone: 1,
      technologies: [
        { id: "aws", name: "AWS", symbol: "Aws", color: "#ad5b00", hasIcon: true, description: "Cloud infrastructure, architecture, and security on Amazon Web Services." },
        { id: "azure", name: "Microsoft Azure", symbol: "Az", color: "#005ca9", description: "Microsoft’s cloud platform for infrastructure, security, and AI services." },
        { id: "google-cloud", name: "Google Cloud", symbol: "Gc", color: "#185abc", description: "Google’s cloud platform for infrastructure, data, and AI services." },
      ],
    },
    {
      id: "infrastructure",
      name: "Infrastructure & Delivery",
      tone: 2,
      technologies: [
        { id: "kubernetes", name: "Kubernetes", symbol: "K8s", color: "#326ce5", hasIcon: true, description: "Orchestration for deploying and operating containerized workloads." },
        { id: "terraform", name: "Terraform", symbol: "Tf", color: "#7b42bc", hasIcon: true, description: "Infrastructure as code for repeatable provisioning and management." },
        { id: "devsecops", name: "DevSecOps", symbol: "Ds", color: "#384e68", description: "Security practices integrated into software delivery and operations." },
      ],
    },
    {
      id: "security",
      name: "Security",
      tone: 3,
      technologies: [
        { id: "cloud-security", name: "Cloud Security", symbol: "Cs", color: "#38634a", description: "Protecting cloud infrastructure, identities, data, and workloads." },
        { id: "ai-ml-security", name: "AI/ML Security", symbol: "Am", color: "#3b4b85", description: "Securing models, data, and machine learning workflows." },
        { id: "secai", name: "SecAI", symbol: "Sa", color: "#604b84", description: "Security considerations for AI systems and their use in cybersecurity." },
      ],
    },
    {
      id: "ai",
      name: "AI & Operations",
      tone: 4,
      technologies: [
        { id: "agentic-ai", name: "Agentic AI", symbol: "Ag", color: "#734078", description: "AI agents that plan and act toward goals within defined constraints." },
        { id: "generative-ai", name: "Generative AI", symbol: "Ga", color: "#554c88", description: "Models that generate content such as text, code, and images." },
        { id: "aiops", name: "AIOps", symbol: "Ao", color: "#286273", description: "Applying AI to IT operations, observability, and automation." },
      ],
    },
    {
      id: "data-governance",
      name: "Data & Governance",
      tone: 5,
      technologies: [
        { id: "data-governance", name: "Data Governance", symbol: "Dg", color: "#725622", description: "Policies and accountability for the quality, access, and use of data." },
        { id: "cassandra", name: "Apache Cassandra", symbol: "Ca", color: "#23677b", description: "A distributed database designed for availability and horizontal scaling." },
        { id: "responsible-ai", name: "Responsible AI", symbol: "Ra", color: "#46542e", description: "Governance and oversight of AI with attention to fairness, transparency, and accountability." },
      ],
    },
    {
      id: "architecture",
      name: "Architecture",
      tone: 6,
      technologies: [
        { id: "platform-engineering", name: "Platform Engineering", symbol: "Pe", color: "#3d566d", description: "Designing shared platforms and tooling to support software delivery and operations." },
        { id: "enterprise-architecture", name: "Enterprise Architecture", symbol: "Ea", color: "#52435e", description: "Aligning technology, data, and platforms with enterprise goals." },
      ],
    },
  ],
  articles: [
    {
      id: "ai-research-journey",
      title: "Research Journey in AI and Innovation",
      topic: "AI research",
      url: "https://lnkd.in/ePAUf9Ac",
    },
    {
      id: "cloud-native-agentic-ai",
      title: "Unlocking the Power of Agentic AI in Cloud-Native Architectures",
      topic: "Cloud-native architecture",
      url: "https://lnkd.in/ebSukmSJ",
    },
    {
      id: "agentic-ai-cloud-computing",
      title: "Agentic AI and Cloud Computing",
      topic: "Cloud computing",
      url: "https://lnkd.in/eb4vXAbj",
    },
    {
      id: "ethics-of-ai-agents",
      title: "The Ethics of AI Agents",
      topic: "AI ethics",
      url: "https://lnkd.in/eiHPS43W",
    },
    {
      id: "generative-ai-agents",
      title: "How Generative AI is Powering the Next Generation of AI Agents",
      topic: "Generative AI",
      url: "https://lnkd.in/edKhnhc5",
    },
  ],
  timeline: [
    { id: "gia", kind: "Experience", organization: "GIA", title: "Cloud AI Architect, Governance Director, Head of AI", period: "July 2025 – Present" },
    { id: "comptia", kind: "Experience", organization: "CompTIA", title: "Senior Subject Matter Expert (SecAI+ and AgentOps)", period: "May 2025 – Present" },
    { id: "us-bank", kind: "Experience", organization: "U.S. Bank", title: "Cloud AI Architect and Cloud Security Architect", period: "March 2023 – May 2025" },
    { id: "nexo-global", kind: "Experience", organization: "Nexo Global Inc", title: "Enterprise Architect", period: "March 2016 – March 2023" },
    { id: "united-it", kind: "Experience", organization: "United IT Technical Service", title: "System Analyst", period: "January 2011 – July 2015" },
    { id: "wayne-state", kind: "Education", organization: "Wayne State University", title: "Master's degree, ECE", period: "2014–2015" },
  ],
  credentials: [
    {
      title: "Certified Ethical Hacker (CEH)",
      certificate: {
        issuer: "EC-Council",
        dates: ["Issued: 17 May 2024", "Renewable: 31 May 2027"],
        pdf: "ceh.pdf",
      },
    },
    {
      title: "Certified Kubernetes Administrator (CKA)",
      certificate: {
        issuer: "Cloud Native Computing Foundation",
        dates: ["Earned: 29 April 2025"],
        pdf: "cka.pdf",
      },
    },
    { title: "AWS Certified Solutions Architect - Professional" },
    { title: "AWS Security - Specialty" },
    { title: "Certified Kubernetes Security Specialist (CKS)" },
    { title: "Microsoft Certified: Azure AI Fundamentals" },
    { title: "Microsoft Certified: Azure Security Engineer Associate" },
    { title: "HashiCorp Terraform Associate" },
    { title: "CompTIA Security+" },
    { title: "Apache Cassandra 3.x Developer Associate" },
    { title: "Apache Cassandra 3.x Administrator Associate" },
  ],
  recognition: [
    { name: "CompTIA", detail: "Subject Matter Expert recognition" },
    { name: "ICISAS 2025", detail: "Conference participation" },
    { name: "Claro Top 100 Awards", detail: "Featured nominee" },
    { name: "Kubernetes and cloud-native communities", detail: "Community participation" },
  ],
  contact: { label: "LinkedIn", url: "https://www.linkedin.com/in/rahulv91/" },
};

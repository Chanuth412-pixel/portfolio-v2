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
  tone: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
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

type BiographyBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: readonly string[] };

export type ExpertiseCategory = { title: string; blocks: readonly BiographyBlock[] };

type Portfolio = {
  identity: Identity;
  hero: { title: string; accent: string; suffix: string; description: string };
  about: {
    title: string;
    accent: string;
    introduction: readonly string[];
    expertise: readonly ExpertiseCategory[];
    career: { title: string; text: string };
    closing: string;
  };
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
  identity: { name: "Rahul Vadisetty", mark: "RV", role: "Enterprise AI Architecture Leader — Cloud & AI Security · GRC · Modernization · Agent Identity" },
  hero: {
    title: "Architecting",
    accent: "secure, intelligent",
    suffix: "systems.",
    description: "",
  },
  about: {
    title: "The architect",
    accent: "behind the work.",
    introduction: [
      "Hi, I'm Rahul Vadisetty. I'm an enterprise AI architect, Head AI and director. My work covers cybersecurity, multi-cloud and hybrid cloud, AI security, AI infrastructure, and governance, risk and compliance.",
      "I've spent most of my career helping large, regulated organizations take on new technology without taking on risk they can't manage. For the last several years that technology has mostly been AI. Business teams want to use it quickly. Security, risk and compliance leaders need to know it's under control. I work with both groups to make that happen.",
      "I've led architecture and engineering teams and reported to the CISO and CTO. With them I set multi-year cloud, security and AI strategy and turned it into funded programs. I also work closely with business leaders to understand what they need, agree on priorities and report progress in terms that matter to them. I'm still hands-on. I design the architecture and build a good part of it myself, which keeps my plans grounded in what can actually be delivered.",
    ],
    expertise: [
      {
        title: "Cybersecurity architecture",
        blocks: [
          { type: "paragraph", text: "I design and lead security architecture across cloud, identity, data, applications and infrastructure, mostly for federal and financial-services environments. That work includes:" },
          { type: "list", items: [
            "zero-trust architecture",
            "identity and access management, including privileged access and role-based controls",
            "cloud security posture management and workload protection",
            "threat detection, SIEM integration and incident response",
            "vulnerability management, penetration testing and red teaming",
            "DevSecOps pipelines with security checks built in",
            "mapping controls to the frameworks and regulations each organization has to meet",
          ] },
          { type: "paragraph", text: "I'm a Certified Ethical Hacker. I also hold the AWS Security Specialty, Azure Security Engineer, CKS and Security+ certifications." },
        ],
      },
      {
        title: "Cloud modernization and roadmaps",
        blocks: [
          { type: "paragraph", text: "I've built multi-year cloud modernization roadmaps for executive leadership and then led the programs that delivered them. A roadmap starts with an assessment of the current applications and infrastructure. For each workload, I decide whether to rehost, replatform, refactor, retire or keep it on-premises. From there I design:" },
          { type: "list", items: [
            "the target architecture, landing zones and security baseline",
            "the migration waves, with milestones, dependencies and risk controls",
            "the business case and FinOps plan",
            "the operating model and skills the organization needs to run the new platform",
          ] },
          { type: "paragraph", text: "I've led legacy migrations for federal and financial-services programs. Where it makes sense, I plan for AI in the target platform from the start instead of adding it later." },
        ],
      },
      {
        title: "Multi-cloud and hybrid architecture",
        blocks: [
          { type: "paragraph", text: "I design and run environments across AWS, Microsoft Azure, Google Cloud, Oracle Cloud (OCI) and on-premises data centers. I choose where each workload runs based on cost, data location, compliance, performance and existing vendor contracts." },
          { type: "paragraph", text: "Across all of these platforms I set up one consistent set of controls:" },
          { type: "list", items: [
            "landing zones and account structure",
            "identity and single sign-on",
            "private connectivity between clouds and on-premises",
            "security posture management",
            "policy-as-code guardrails",
            "central logging and monitoring",
          ] },
          { type: "paragraph", text: "For hybrid environments, I design the connectivity and governance so on-premises systems and cloud workloads can be managed together." },
        ],
      },
      {
        title: "AI infrastructure and Kubernetes",
        blocks: [
          { type: "paragraph", text: "I design and build the platforms that AI workloads run on:" },
          { type: "list", items: [
            "Kubernetes clusters with GPU scheduling and autoscaling",
            "model serving and inference endpoints",
            "vector databases and retrieval (RAG) pipelines",
            "MLOps and LLMOps pipelines",
            "monitoring for model performance, cost and drift",
          ] },
          { type: "paragraph", text: "I hold the CKA and CKS certifications. The clusters I build include pod security and network policies, secrets management, signed and scanned images, and infrastructure as code." },
        ],
      },
      {
        title: "AI security",
        blocks: [
          { type: "paragraph", text: "I secure models, training data, prompts, pipelines and the infrastructure under them. This covers defending against prompt injection, data leakage, model theft, data poisoning and unsafe tool use. It also includes red teaming AI applications before release, setting output guardrails and checking the AI supply chain." },
        ],
      },
      {
        title: "AI runtime security",
        blocks: [
          { type: "paragraph", text: "A lot of AI risk only shows up once a system is live, so I put controls around models and agents while they run:" },
          { type: "list", items: [
            "Prompts and responses are inspected inline, to block injection attempts and stop sensitive data from leaving.",
            "Each tool or API call an agent makes is authorized on its own, instead of the agent being trusted for a whole session.",
            "Model and agent behavior is monitored for anomalies, such as unusual data access or actions outside the agent's normal pattern.",
            "Container and Kubernetes runtime threat detection runs on the AI platform.",
            "A kill switch and rollback path can stop a model or agent quickly if something goes wrong.",
          ] },
          { type: "paragraph", text: "Runtime events go to the SOC's SIEM, so AI incidents are handled through the same process as any other security incident." },
        ],
      },
      {
        title: "Shadow-AI discovery and AI gateways",
        blocks: [
          { type: "paragraph", text: "I build programs that find the AI tools, models and APIs being used across a company, including ones nobody approved. I use network, identity, cloud and SaaS data to keep an up-to-date AI inventory, assess the risk of each item and bring it under governance. The aim is to manage these tools without simply blocking them and slowing teams down." },
          { type: "paragraph", text: "Alongside discovery, I put in place AI gateways that all model traffic passes through. The gateway handles:" },
          { type: "list", items: [
            "authentication and access policy",
            "data-loss prevention and data masking",
            "rate and cost limits",
            "logging of every prompt and response",
          ] },
        ],
      },
      {
        title: "Agentic identity",
        blocks: [
          { type: "paragraph", text: "AI agents now take actions on their own, so each one needs an identity managed with the same care as an employee's or a service account's. My designs give each agent:" },
          { type: "list", items: [
            "its own unique identity",
            "least-privilege permissions scoped to its task",
            "short-lived credentials",
            "delegated authority that traces every action back to the person or system that approved it",
            "lifecycle management from creation to retirement",
          ] },
        ],
      },
      {
        title: "AI governance, risk and compliance",
        blocks: [
          { type: "paragraph", text: "I write the frameworks, policies and controls that make AI use accountable and ready for audit. I map them to the standards the organization is held to, and where possible I enforce them through policy-as-code. That way compliance is checked continuously, not once a year." },
        ],
      },
      {
        title: "Agentic AI and DevSecOps",
        blocks: [
          { type: "paragraph", text: "I've built and deployed AI agents on Kubernetes for operational work:" },
          { type: "list", items: [
            "Infrastructure agents detect and fix failed services, unhealthy pods and configuration drift.",
            "FinOps agents find idle or oversized cloud and GPU resources, then recommend or apply savings.",
            "Security agents triage alerts and take first-response actions.",
          ] },
          { type: "paragraph", text: "Every agent has:" },
          { type: "list", items: [
            "its own identity",
            "limited permissions",
            "human approval for high-impact actions",
            "runtime monitoring",
            "a full audit trail",
          ] },
          { type: "paragraph", text: "I'm currently working on compliance agents that collect audit evidence, and on governance agents that review AI systems against policy before release." },
        ],
      },
    ],
    career: {
      title: "What I'm looking for",
      text: "I'm looking for my next role as a Director, Enterprise Architect, AI Security Architect, GRC Architect or Cloud AI Modernization leader. I do my best work when I'm setting direction with security and technology leadership, leading the team, and staying involved in the implementation.",
    },
    closing: "Thanks for visiting.",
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
    {
      id: "agent",
      name: "Agent Identity",
      description: "Scalable enterprise platforms and secure digital transformation.",
    },
  ],
  technologyGroups: [
    {
      id: "cloud",
      name: "Multi-Cloud & Hybrid",
      tone: 1,
      technologies: [
        { id: "aws", name: "AWS", symbol: "Aws", color: "#ad5b00", hasIcon: true, description: "EC2, EKS, Lambda, VPC, Organizations, Control Tower, IAM Identity Center, Security Hub, GuardDuty, Bedrock." },
        { id: "azure", name: "Microsoft Azure", symbol: "Az", color: "#005ca9", description: "Landing zones, management groups, Azure Policy, Private Link, AKS, Entra ID, Key Vault, Defender for Cloud, Azure AI Foundry." },
        { id: "google-cloud", name: "Google Cloud", symbol: "Gc", color: "#185abc", description: "GKE, VPC Service Controls, Cloud IAM, Security Command Center, Vertex AI." },
        { id: "oracle-cloud", name: "Oracle Cloud (OCI)", symbol: "Oci", color: "#c74634", description: "OCI compartments, OKE, networking, Cloud Guard and Oracle workload migration." },
        { id: "hybrid", name: "Hybrid & On-Prem", symbol: "Hy", color: "#4a4a4a", description: "Hybrid connectivity (Direct Connect, ExpressRoute, Interconnect), Azure Arc, VMware and data-center integration." },
        { id: "landing-zones", name: "Landing Zones", symbol: "Lz", color: "#3d566d", description: "Multi-account and subscription design, guardrails, networking hub-and-spoke and security baselines across clouds." },
      ],
    },
    {
      id: "modernization",
      name: "Cloud Modernization",
      tone: 2,
      technologies: [
        { id: "cloud-roadmaps", name: "Cloud Roadmaps", symbol: "Rm", color: "#384e68", description: "Multi-year modernization roadmaps, business cases and phased delivery plans for executive leadership." },
        { id: "migration", name: "Migration & 7Rs", symbol: "Mg", color: "#38634a", description: "Portfolio assessment, rehost/replatform/refactor/retire decisions, migration waves and cutover planning." },
        { id: "well-architected", name: "Well-Architected & CAF", symbol: "Wa", color: "#005ca9", description: "AWS Well-Architected, Microsoft Cloud Adoption Framework and Google Cloud Architecture Framework reviews." },
        { id: "finops", name: "FinOps", symbol: "Fo", color: "#725622", description: "FinOps Framework, cost allocation and tagging, rightsizing, reservations and savings plans, Kubecost, GPU cost control." },
      ],
    },
    {
      id: "platform",
      name: "Kubernetes & Platform",
      tone: 3,
      technologies: [
        { id: "kubernetes", name: "Kubernetes", symbol: "K8s", color: "#326ce5", hasIcon: true, description: "EKS, AKS, GKE, OKE and OpenShift: cluster design, multi-tenancy, autoscaling and hardening (CKA, CKS)." },
        { id: "service-mesh", name: "Service Mesh", symbol: "Sm", color: "#466bb0", description: "Istio and mTLS for zero-trust service-to-service traffic." },
        { id: "gitops", name: "GitOps", symbol: "Go", color: "#ef7b4d", description: "Helm, Argo CD and Flux for declarative, auditable deployments." },
        { id: "terraform", name: "Terraform", symbol: "Tf", color: "#7b42bc", hasIcon: true, description: "Terraform, OpenTofu, Bicep, CloudFormation and reusable modules for repeatable environments." },
        { id: "platform-engineering", name: "Platform Engineering", symbol: "Pe", color: "#3d566d", description: "Internal developer platforms, golden paths and self-service infrastructure." },
        { id: "observability", name: "Observability", symbol: "Ob", color: "#286273", description: "OpenTelemetry, Prometheus, Grafana and Datadog for metrics, logs and traces." },
      ],
    },
    {
      id: "devsecops",
      name: "DevSecOps",
      tone: 4,
      technologies: [
        { id: "devsecops", name: "DevSecOps", symbol: "Ds", color: "#384e68", description: "SAST, DAST, SCA, IaC scanning and secrets detection in every pipeline (SonarQube, Snyk, Checkov, Trivy)." },
        { id: "ci-cd", name: "CI/CD", symbol: "Ci", color: "#00a3a3", description: "Harness, GitHub Actions, GitLab CI, Azure DevOps and Jenkins." },
        { id: "supply-chain", name: "Software Supply Chain", symbol: "Sc", color: "#604b84", description: "SBOM, SLSA, Sigstore/cosign image signing and admission control." },
        { id: "ansible", name: "Ansible & Automation", symbol: "An", color: "#1a1918", hasIcon: true, description: "Configuration management and automation with Ansible, Python and Bash." },
      ],
    },
    {
      id: "security",
      name: "Cybersecurity",
      tone: 5,
      technologies: [
        { id: "zero-trust", name: "Zero Trust", symbol: "Zt", color: "#38634a", description: "Zero-trust architecture for users, workloads and AI agents, aligned to NIST SP 800-207 and CISA ZTMM." },
        { id: "cnapp", name: "Cloud Security & CNAPP", symbol: "Cs", color: "#38634a", description: "CSPM, CWPP and CIEM with Wiz, Microsoft Defender for Cloud, Prisma Cloud and AWS Security Hub." },
        { id: "iam", name: "Identity & PAM", symbol: "Id", color: "#3b4b85", description: "Entra ID, Okta, RBAC, PIM, CyberArk, workload identity federation and HashiCorp Vault." },
        { id: "siem-soar", name: "SIEM & SOAR", symbol: "Se", color: "#005571", description: "Elastic SIEM, Microsoft Sentinel, Splunk and Google SecOps for detection and automated response." },
        { id: "detection-engineering", name: "Detection Engineering", symbol: "De", color: "#005571", description: "Detection-as-code with Sigma, KQL and SPL rules mapped to MITRE ATT&CK, tuned for cloud and identity attacks." },
        { id: "incident-response", name: "Incident Response", symbol: "Ir", color: "#5a3e2b", description: "Cloud incident response, threat hunting and runtime detection with Falco and Tetragon." },
      ],
    },
    {
      id: "offensive-security",
      name: "Offensive Security & Red Team",
      tone: 12,
      technologies: [
        { id: "red-team-ops", name: "Red Team Operations", symbol: "Ro", color: "#8a2c2c", description: "Adversary emulation mapped to MITRE ATT&CK with C2 frameworks such as Sliver, Mythic, Havoc and Cobalt Strike." },
        { id: "pentesting", name: "Penetration Testing", symbol: "Pt", color: "#8a2c2c", description: "Network, web and API testing with Nmap, Metasploit, Burp Suite Pro and OWASP ZAP (CEH)." },
        { id: "identity-attacks", name: "AD & Entra Attack Paths", symbol: "Bh", color: "#6b2f2f", description: "Attack-path analysis of Active Directory and Entra ID with BloodHound, Impacket, Rubeus and ROADtools." },
        { id: "cloud-pentest", name: "Cloud & K8s Pentesting", symbol: "Cp", color: "#7a3b2e", description: "Offensive testing of AWS, Azure, GCP and Kubernetes with Pacu, CloudFox, Stratus Red Team, Prowler and kube-hunter." },
        { id: "bas", name: "Breach & Attack Simulation", symbol: "Ba", color: "#5a3e2b", description: "Continuous control validation with Atomic Red Team, MITRE Caldera, Picus and Pentera; purple-team exercises." },
        { id: "ai-pentest", name: "AI-Driven Offensive Testing", symbol: "Ax", color: "#604b84", description: "Autonomous and AI-assisted pentesting and AI attack-surface mapping, with human review of every finding." },
        { id: "ctem", name: "Exposure Management (CTEM)", symbol: "Ex", color: "#4a4a4a", description: "Continuous threat exposure management: attack-surface discovery, validation and risk-based remediation." },
      ],
    },
    {
      id: "ai-security",
      name: "AI Security",
      tone: 6,
      technologies: [
        { id: "ai-security", name: "AI Security", symbol: "As", color: "#3b4b85", description: "Securing models, data, prompts and pipelines against the OWASP Top 10 for LLM and Agentic AI and MITRE ATLAS threats." },
        { id: "ai-runtime-security", name: "AI Runtime Security", symbol: "Rt", color: "#604b84", description: "Inline prompt and response inspection, per-tool-call authorization, behavior anomaly detection and kill switches." },
        { id: "shadow-ai", name: "Shadow AI Discovery", symbol: "Sh", color: "#4a4a4a", description: "Finding unapproved AI apps, models and APIs from network, identity, cloud and SaaS signals; AI inventory and AI-BOM." },
        { id: "ai-gateway", name: "AI Gateway", symbol: "Gw", color: "#1d6b63", description: "Azure API Management AI gateway, Kong AI Gateway and LiteLLM for access control, DLP, rate limits and logging." },
        { id: "ai-red-teaming", name: "AI Red Teaming", symbol: "Rd", color: "#8a2c2c", description: "Adversarial testing of LLM apps and agents with PyRIT, Garak and Promptfoo." },
        { id: "guardrails", name: "AI Guardrails & AI-SPM", symbol: "Gr", color: "#46542e", description: "Bedrock Guardrails, Azure AI Content Safety, NeMo Guardrails and AI security posture management." },
      ],
    },
    {
      id: "agentic",
      name: "Agentic AI",
      tone: 7,
      technologies: [
        { id: "agentic-ai", name: "Agentic AI", symbol: "Ag", color: "#734078", description: "Infrastructure, FinOps and security agents with human approval for high-impact actions." },
        { id: "agentic-identity", name: "Agentic Identity", symbol: "Ai", color: "#3b4b85", description: "Non-human identity for agents: unique IDs, least privilege, short-lived credentials, OAuth delegation, SPIFFE." },
        { id: "mcp", name: "MCP & A2A", symbol: "Mc", color: "#554c88", description: "Model Context Protocol and agent-to-agent protocols, secured tool access and server governance." },
        { id: "langgraph", name: "Agent Frameworks", symbol: "Lg", color: "#1c3c3c", hasIcon: true, description: "LangGraph, LangChain, CrewAI, Semantic Kernel and AWS Bedrock AgentCore." },
        { id: "generative-ai", name: "Generative AI & RAG", symbol: "Ga", color: "#554c88", description: "LLM applications, prompt engineering and retrieval-augmented generation." },
        { id: "prompt-engineering", name: "Prompt & Context Engineering", symbol: "Pr", color: "#554c88", description: "Prompt and context engineering, evaluations and tool design for Claude, GPT and Gemini models." },
        { id: "aiops", name: "AIOps", symbol: "Ao", color: "#286273", description: "AI for IT operations: anomaly detection, auto-remediation and noise reduction." },
      ],
    },
    {
      id: "ai-infrastructure",
      name: "AI Infrastructure",
      tone: 8,
      technologies: [
        { id: "ai-platforms", name: "AI Platforms", symbol: "Ap", color: "#185abc", description: "AWS Bedrock and SageMaker, Azure AI Foundry and Azure OpenAI, Google Vertex AI, OCI Generative AI." },
        { id: "model-serving", name: "GPU & Model Serving", symbol: "Gp", color: "#76b900", description: "NVIDIA GPU Operator, vLLM, KServe and Triton on Kubernetes with GPU autoscaling." },
        { id: "mlops", name: "MLOps & LLMOps", symbol: "Ml", color: "#0194e2", description: "MLflow, Kubeflow, model registries, evaluation pipelines and LLM observability (Langfuse, Arize)." },
        { id: "vector-db", name: "Vector Databases", symbol: "Vd", color: "#336791", description: "pgvector, Azure AI Search, OpenSearch and Pinecone for RAG retrieval." },
      ],
    },
    {
      id: "grc",
      name: "Governance, Risk & Compliance",
      tone: 9,
      technologies: [
        { id: "nist", name: "NIST CSF & 800-53", symbol: "Ns", color: "#1b3a5c", description: "NIST CSF 2.0 and SP 800-53 Rev. 5 control design, mapping and assessment." },
        { id: "ai-rmf", name: "NIST AI RMF", symbol: "Rf", color: "#1b3a5c", description: "AI risk management with NIST AI RMF and the Generative AI Profile." },
        { id: "iso", name: "ISO 27001 & 42001", symbol: "Is", color: "#2c4a6b", description: "Information security and AI management systems." },
        { id: "fedramp", name: "FedRAMP & FISMA", symbol: "Fr", color: "#203a6b", description: "Federal authorization (ATO), FISMA and continuous monitoring for federal programs." },
        { id: "ai-regulation", name: "AI Regulation", symbol: "Eu", color: "#003399", description: "EU AI Act, SOC 2, PCI DSS and financial-services AI risk requirements." },
        { id: "policy-as-code", name: "Policy as Code", symbol: "Pc", color: "#566366", description: "OPA/Gatekeeper, Kyverno, Azure Policy and HashiCorp Sentinel for continuous compliance." },
      ],
    },
    {
      id: "data-governance",
      name: "Data & Responsible AI",
      tone: 10,
      technologies: [
        { id: "data-governance", name: "Data Governance", symbol: "Dg", color: "#725622", description: "Microsoft Purview, Collibra, data classification, lineage and access policies." },
        { id: "dspm", name: "Data Security (DSPM)", symbol: "Dp", color: "#38634a", description: "Sensitive-data discovery, DLP, encryption and key management." },
        { id: "responsible-ai", name: "Responsible AI", symbol: "Ra", color: "#46542e", description: "Fairness, transparency, accountability, model approval and human oversight." },
        { id: "databases", name: "Databases", symbol: "Db", color: "#23677b", description: "PostgreSQL, Apache Cassandra and database migration to cloud." },
      ],
    },
    {
      id: "architecture",
      name: "Architecture & Leadership",
      tone: 11,
      technologies: [
        { id: "enterprise-architecture", name: "Enterprise Architecture", symbol: "Ea", color: "#52435e", description: "TOGAF, ArchiMate, capability mapping, target-state and transition architectures." },
        { id: "architecture-governance", name: "Architecture Governance", symbol: "Ar", color: "#3d566d", description: "Architecture review boards, standards, reference architectures and decision records." },
        { id: "leadership", name: "Technical Leadership", symbol: "Tl", color: "#242424", description: "Leading architecture and engineering teams, reporting to the CISO and CTO, and partnering with business leaders." },
        { id: "python", name: "Python & Scripting", symbol: "Py", color: "#3776ab", hasIcon: true, description: "Python, Go, PowerShell, KQL and Bash for automation, AI agents, detections and security tooling." },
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

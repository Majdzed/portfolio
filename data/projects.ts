export interface WebProject {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  technologies: string[];
  category: "public" | "private";
  statusLabel: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface AiMlProject {
  id: string;
  title: string;
  domain: "Clinical ML" | "Deep RL" | "Graph ML" | "Computer Vision";
  summary: string;
  metrics: { label: string; value: string }[];
  highlights: string[];
  technologies: string[];
  repoUrl: string;
}

export const WEB_PROJECTS: WebProject[] = [
  {
    id: "edu-plus",
    title: "Edu+",
    subtitle: "Educational Course Discovery & Learning Platform",
    description:
      "Full-stack educational platform connecting students with online and offline courses across schools, featuring course management, assignment submission, student progress tracking, PWA support, and Chargily e-payment integration.",
    highlights: [
      "Course discovery, enrollment, and assignment tracking workflows",
      "Progressive Web App (PWA) with integrated Chargily e-payments",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "MongoDB",
      "Tailwind CSS",
      "PWA",
    ],
    category: "public",
    statusLabel: "Live Demo",
    liveUrl: "https://edu-plus-nine.vercel.app/",
    repoUrl: "https://github.com/Abdousa23/Edu-plus",
  },
  {
    id: "healseek",
    title: "HealSeek",
    subtitle: "Healthcare & Doctor Appointment Platform",
    description:
      "Comprehensive healthcare platform bridging patients and doctors with advanced search, multilingual support, appointment booking, medical history tracking, and real-time practitioner availability.",
    highlights: [
      "Multilingual patient & practitioner portal with real-time scheduling",
      "Backed by Next.js/TypeScript frontend and NestJS / FastAPI services",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "NestJS",
      "FastAPI",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    category: "public",
    statusLabel: "Live Demo",
    liveUrl: "https://healseek.vercel.app/en",
    repoUrl: "https://github.com/achrafness/HealSeek",
  },
  {
    id: "n7awsou",
    title: "N7awsou",
    subtitle: "AI-Assisted Travel Agency Web App",
    description:
      "Modern, responsive AI-assisted travel agency web application showcasing curated destination guides, travel packages, and client offerings.",
    highlights: [
      "AI-assisted travel discovery and destination guides",
      "Responsive multilingual-ready UI deployed on Vercel",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "AI-Assisted"],
    category: "public",
    statusLabel: "Live Demo · AI-Assisted",
    liveUrl: "https://n7awsou-platform.vercel.app/en",
  },
  {
    id: "mariposa",
    title: "Mariposa",
    subtitle: "Restaurant Management SaaS · Oasis Path Inc.",
    description:
      "Production restaurant management SaaS covering order processing, inventory tracking, and staff scheduling, built for a private restaurant during my remote internship at Oasis Path Inc. (Canada).",
    highlights: [
      "Built core order, inventory, and staff scheduling modules in Next.js & NestJS",
      "Fixed 10+ major cross-stack bugs, refined UI, and shipped new API routes",
    ],
    technologies: ["Next.js", "NestJS", "TypeScript", "PostgreSQL"],
    category: "private",
    statusLabel: "Production · Private SaaS",
  },
  {
    id: "voip-cms",
    title: "VoIP CMS",
    subtitle: "Enterprise VoIP Content & Billing System · Oasis Path Inc.",
    description:
      "Production VoIP content management system featuring role-based access control, user management, and billing integration, maintained and extended within a 6-person remote engineering team.",
    highlights: [
      "Shipped user management and billing integration features",
      "Improved system stability and resolved production bugs in a remote agile team",
    ],
    technologies: ["TypeScript", "Role-Based Access", "Billing Integration", "REST APIs"],
    category: "private",
    statusLabel: "Production · Private System",
  },
  {
    id: "workshop-manager",
    title: "Workshop Manager (Gestion-atelier)",
    subtitle: "Freelance Production System · Sonacom, Aïn Smara",
    description:
      "Full-stack workshop management platform built from scratch in a team of 3 for tool inventory, worker schedules, repairs, and service record tracking—deployed to production and actively used by staff at Sonacom, Aïn Smara.",
    highlights: [
      "Delivered end-to-end in a 3-month timeline from client requirements to production",
      "Manages tools inventory, machine repairs, worker schedules, and service logs",
    ],
    technologies: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    category: "private",
    statusLabel: "Production · Freelance",
  },
];

export const AI_ML_PROJECTS: AiMlProject[] = [
  {
    id: "chronic-disease-risk",
    title: "Chronic Disease Risk Prediction",
    domain: "Clinical ML",
    summary:
      "End-to-end machine learning pipelines for clinical risk screening across Diabetes, Hypertension/CVD, and Stroke, built with XGBoost and Random Forest with strict data-integrity auditing and threshold optimization.",
    metrics: [
      { label: "Diabetes Recall (70.7k rows)", value: "0.84" },
      { label: "Hypertension / CVD ROC-AUC", value: "0.802" },
      { label: "Stroke Recall (18:1 imbalance)", value: "0.72" },
    ],
    highlights: [
      "Audited dataset integrity for duplicates, impossible physiological values, and synthetic row-cloning leakage",
      "Engineered clinical features including BMI, pulse pressure, Mean Arterial Pressure (MAP), and composite risk scores",
      "Applied decision-threshold tuning via Youden's J statistic to minimize dangerous false negatives",
    ],
    technologies: [
      "Python",
      "XGBoost",
      "Random Forest",
      "scikit-learn",
      "Pandas",
      "NumPy",
      "Feature Engineering",
    ],
    repoUrl: "https://github.com/Majdzed/diabetes-hypertension-risk-ml",
  },
  {
    id: "30-bloodsheds-rl",
    title: "30 Bloodsheds — Deep RL Boss Gauntlet",
    domain: "Deep RL",
    summary:
      "Custom game environment and deep reinforcement learning testbed: a Gymnasium MDP (52-dim state, 10 masked actions) with a 30-fight boss gauntlet, paired with an adaptive Markov-model boss that learns human player habits.",
    metrics: [
      { label: "Fight-30 Win Rate (vs 0% baseline)", value: "66.7%" },
      { label: "Full Gauntlet Clear", value: "30 / 30" },
      { label: "MDP Observation / Actions", value: "52-dim · 10" },
    ],
    highlights: [
      "Trained MaskablePPO agents (Stable-Baselines3) using a custom 4-stream feature extractor and curriculum learning",
      "Katana RL agent achieved 66.7% win rate on Fight 30 (0% rule-based baseline) and a full 30/30 gauntlet clear",
      "Implemented a Markov-model adaptive boss opponent that learns and counters a human player's habits",
    ],
    technologies: [
      "PyTorch",
      "Stable-Baselines3",
      "MaskablePPO",
      "Gymnasium",
      "TensorBoard",
      "Markov Models",
    ],
    repoUrl: "https://github.com/Majdzed/30-bloodsheds",
  },
  {
    id: "email-eu-graph",
    title: "Email-EU-Core Graph Analytics Platform",
    domain: "Graph ML",
    summary:
      "End-to-end graph data science and ML platform built on the SNAP Email-EU-Core organizational network, covering node classification, link prediction, and community detection served through a FastAPI + NestJS + Next.js stack.",
    metrics: [
      { label: "Network Scale", value: "1,005 nodes" },
      { label: "Directed Edges", value: "25,571" },
      { label: "Departments", value: "42 classes" },
    ],
    highlights: [
      "Benchmarked node classification comparing structural centrality features (Logistic Regression / Random Forest) against Node2Vec embeddings",
      "Built link prediction pipelines using Adamic-Adar, Jaccard, and Preferential Attachment evaluated with ROC-AUC",
      "Integrated Louvain & KMeans community detection with UMAP projections inside a FastAPI ML service, NestJS API, and Next.js dashboard",
    ],
    technologies: [
      "NetworkX",
      "Node2Vec",
      "UMAP",
      "scikit-learn",
      "FastAPI",
      "NestJS",
      "Next.js",
    ],
    repoUrl: "https://github.com/Majdzed/email-eu-graph-platform-main",
  },
  {
    id: "chest-xray-pneumonia",
    title: "Chest X-Ray Pneumonia Detection (ResNet-18)",
    domain: "Computer Vision",
    summary:
      "End-to-end PyTorch transfer learning pipeline for binary pediatric chest X-ray classification (NORMAL vs. PNEUMONIA) across 5,856 images, featuring two-phase ResNet-18 fine-tuning, class-weighted loss, threshold tuning, and Grad-CAM interpretability.",
    metrics: [
      { label: "Test ROC-AUC (624 images)", value: "0.9599" },
      { label: "Pneumonia Test Recall", value: "0.99" },
      { label: "Val Accuracy (785 images)", value: "98.85%" },
    ],
    highlights: [
      "Resolved the 16-image original validation bottleneck by re-splitting train + val into a subtype-stratified 85/15 split (4,447 train / 785 val)",
      "Trained in two phases (frozen head -> full ResNet-18 fine-tuning with AdamW & ReduceLROnPlateau) using inverse-frequency class weights",
      "Added validation threshold sweeps (enforcing >= 0.95 recall), error analysis, and layer4[-1] Grad-CAM heatmaps",
    ],
    technologies: [
      "PyTorch",
      "ResNet-18",
      "torchvision",
      "Grad-CAM",
      "scikit-learn",
      "Pandas",
      "NumPy",
    ],
    repoUrl: "https://github.com/Majdzed/Chest-xray-pneumonia",
  },
];

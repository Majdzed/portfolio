export type SkillCategoryId = "ai-ml" | "frontend" | "backend" | "data-devops";

export type SkillIconKey =
  | "pytorch"
  | "xgboost"
  | "rl"
  | "graph"
  | "sklearn"
  | "nextjs"
  | "typescript"
  | "tailwind"
  | "pwa"
  | "nestjs"
  | "fastapi"
  | "nodejs"
  | "rbac"
  | "postgresql"
  | "mongodb"
  | "docker"
  | "git";

export interface SkillEntry {
  name: string;
  iconKey: SkillIconKey;
  level: "Core" | "Proficient" | "Applied";
  detail: string;
  projects: string[];
}

export interface SkillGroup {
  id: SkillCategoryId;
  title: string;
  subtitle: string;
  skills: SkillEntry[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    subtitle: "Deep learning, tabular ML, reinforcement learning, and graph analytics",
    skills: [
      {
        name: "PyTorch & torchvision",
        iconKey: "pytorch",
        level: "Core",
        detail: "Transfer learning (ResNet-18), two-phase fine-tuning, Grad-CAM hooks, and custom RL feature extractors.",
        projects: ["Chest X-Ray Pneumonia", "30 Bloodsheds RL"],
      },
      {
        name: "XGBoost & Random Forest",
        iconKey: "xgboost",
        level: "Core",
        detail: "Clinical risk screening under severe class imbalance (18:1) with threshold tuning via Youden's J.",
        projects: ["Chronic Disease Risk ML"],
      },
      {
        name: "Stable-Baselines3 & Gymnasium",
        iconKey: "rl",
        level: "Proficient",
        detail: "Custom 52-dim MDP environments, MaskablePPO agents, action masking, and curriculum learning.",
        projects: ["30 Bloodsheds RL"],
      },
      {
        name: "NetworkX, Node2Vec & UMAP",
        iconKey: "graph",
        level: "Proficient",
        detail: "Graph embeddings, centrality analysis, Louvain/KMeans clustering, and link prediction.",
        projects: ["Email-EU-Core Graph Platform"],
      },
      {
        name: "scikit-learn, Pandas & NumPy",
        iconKey: "sklearn",
        level: "Core",
        detail: "Data-integrity auditing, feature engineering, stratified splitting, and ROC-AUC / F1 evaluation.",
        projects: ["Chronic Disease Risk ML", "Chest X-Ray Pneumonia", "Email-EU-Core"],
      },
    ],
  },
  {
    id: "frontend",
    title: "Frontend & UI",
    subtitle: "Responsive interfaces, SaaS dashboards, and interactive web applications",
    skills: [
      {
        name: "Next.js & React",
        iconKey: "nextjs",
        level: "Core",
        detail: "App Router, SSR/static architectures, SaaS workflows, and interactive dashboards.",
        projects: ["Mariposa", "Edu+", "HealSeek", "N7awsou", "Email-EU-Core"],
      },
      {
        name: "TypeScript",
        iconKey: "typescript",
        level: "Core",
        detail: "End-to-end type safety across frontend UIs, REST schemas, and backend services.",
        projects: ["Mariposa", "Edu+", "HealSeek", "Workshop Manager", "VoIP CMS"],
      },
      {
        name: "Tailwind CSS",
        iconKey: "tailwind",
        level: "Core",
        detail: "Responsive design systems, multi-theme tokens, and rapid production UI iteration.",
        projects: ["Edu+", "HealSeek", "N7awsou", "Workshop Manager"],
      },
      {
        name: "PWA & Multilingual UI",
        iconKey: "pwa",
        level: "Proficient",
        detail: "Installable Progressive Web App support and localized user-facing flows.",
        projects: ["Edu+", "HealSeek", "N7awsou"],
      },
    ],
  },
  {
    id: "backend",
    title: "Backend & ML Serving",
    subtitle: "Production APIs, authentication, billing flows, and model-serving backends",
    skills: [
      {
        name: "NestJS",
        iconKey: "nestjs",
        level: "Core",
        detail: "Modular TypeScript APIs for SaaS order/inventory/scheduling and graph platform gateways.",
        projects: ["Mariposa", "HealSeek", "Email-EU-Core"],
      },
      {
        name: "FastAPI (Python)",
        iconKey: "fastapi",
        level: "Core",
        detail: "High-speed Python REST services serving ML inference and graph analytics pipelines.",
        projects: ["Email-EU-Core", "HealSeek"],
      },
      {
        name: "Node.js & Express",
        iconKey: "nodejs",
        level: "Core",
        detail: "RESTful backends, Chargily e-payment integration, and production workshop APIs.",
        projects: ["Edu+", "Workshop Manager"],
      },
      {
        name: "RBAC, Auth & Billing",
        iconKey: "rbac",
        level: "Proficient",
        detail: "Role-based access control, user management, and payment/billing integrations.",
        projects: ["VoIP CMS", "Edu+", "Mariposa"],
      },
    ],
  },
  {
    id: "data-devops",
    title: "Databases & DevOps",
    subtitle: "Relational & NoSQL data modeling, containers, and collaborative shipping",
    skills: [
      {
        name: "PostgreSQL",
        iconKey: "postgresql",
        level: "Core",
        detail: "Relational schema design for restaurant SaaS, education, and healthcare platforms.",
        projects: ["Mariposa", "Edu+", "HealSeek"],
      },
      {
        name: "MongoDB",
        iconKey: "mongodb",
        level: "Proficient",
        detail: "Document modeling for workshop tool inventories, repair logs, and schedules.",
        projects: ["Workshop Manager", "Edu+"],
      },
      {
        name: "Docker & Linux",
        iconKey: "docker",
        level: "Proficient",
        detail: "Containerizing full-stack services and ML pipelines for consistent deployment.",
        projects: ["Email-EU-Core", "Production SaaS"],
      },
      {
        name: "Git, GitHub & CI/CD",
        iconKey: "git",
        level: "Core",
        detail: "Code reviews, sprint planning, and collaborative workflows in remote engineering teams.",
        projects: ["Oasis Path Inc.", "All Open-Source Repos"],
      },
    ],
  },
];

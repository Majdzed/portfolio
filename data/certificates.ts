export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: "Machine Learning" | "Data Analytics";
  credentialId: string;
  pdfUrl: string;
  verifyUrl?: string;
  summary: string;
  topics: string[];
  featured?: boolean;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "ml-specialization",
    title: "Machine Learning Specialization",
    issuer: "DeepLearning.AI & Stanford Online · Coursera",
    date: "Oct 17, 2026",
    category: "Machine Learning",
    credentialId: "ZM33NNAMYMHG",
    pdfUrl: "/certificates/Coursera ZM33NNAMYMHG.pdf",
    verifyUrl: "https://coursera.org/verify/specialization/ZM33NNAMYMHG",
    summary:
      "3-course specialization taught by Andrew Ng covering modern supervised, unsupervised, recommender, and reinforcement learning systems.",
    topics: [
      "Supervised Learning",
      "Neural Networks",
      "Decision Trees",
      "Anomaly Detection",
      "Recommender Systems",
      "Reinforcement Learning",
    ],
    featured: true,
  },
  {
    id: "associate-data-analyst",
    title: "Associate Data Analyst",
    issuer: "DataCamp",
    date: "Nov 11, 2025",
    category: "Data Analytics",
    credentialId: "DAA0013021783734",
    pdfUrl: "/certificates/DAA0013021783734_2.pdf",
    summary:
      "Industry certification validating practical proficiency in exploratory data analysis, data cleaning, SQL/Python analytics, and communicating insights.",
    topics: [
      "Exploratory Data Analysis",
      "Data Cleaning",
      "Statistical Reasoning",
      "Data Visualization",
      "Reporting Insights",
    ],
    featured: true,
  },
  {
    id: "unsupervised-recommenders-rl",
    title: "Unsupervised Learning, Recommenders, Reinforcement Learning",
    issuer: "DeepLearning.AI & Stanford Online · Coursera",
    date: "Oct 17, 2026",
    category: "Machine Learning",
    credentialId: "CLEOHE1D7O1K",
    pdfUrl: "/certificates/Coursera CLEOHE1D7O1K.pdf",
    verifyUrl: "https://coursera.org/verify/CLEOHE1D7O1K",
    summary:
      "Course 3 of the Machine Learning Specialization focusing on clustering, anomaly detection, collaborative filtering, and Deep Q-Learning.",
    topics: [
      "Clustering",
      "Anomaly Detection",
      "Collaborative Filtering",
      "Content-Based Recommenders",
      "Deep RL",
    ],
  },
  {
    id: "advanced-learning-algorithms",
    title: "Advanced Learning Algorithms",
    issuer: "DeepLearning.AI & Stanford Online · Coursera",
    date: "Jun 1, 2026",
    category: "Machine Learning",
    credentialId: "4BVYTYZLK6FK",
    pdfUrl: "/certificates/Coursera 4BVYTYZLK6FK.pdf",
    verifyUrl: "https://coursera.org/verify/4BVYTYZLK6FK",
    summary:
      "Course 2 of the Machine Learning Specialization covering multi-layer neural networks, bias/variance diagnostics, and tree ensembles.",
    topics: [
      "Neural Networks",
      "Model Evaluation",
      "Bias & Variance",
      "Decision Trees",
      "Random Forests & XGBoost",
    ],
  },
  {
    id: "supervised-ml",
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "DeepLearning.AI & Stanford Online · Coursera",
    date: "Nov 9, 2025",
    category: "Machine Learning",
    credentialId: "TF7SE5AGIVUW",
    pdfUrl: "/certificates/Coursera TF7SE5AGIVUW.pdf",
    verifyUrl: "https://coursera.org/verify/TF7SE5AGIVUW",
    summary:
      "Course 1 of the Machine Learning Specialization covering linear/logistic regression, gradient descent, cost functions, and regularization.",
    topics: [
      "Linear Regression",
      "Logistic Regression",
      "Gradient Descent",
      "Regularization",
      "Classification",
    ],
  },
];

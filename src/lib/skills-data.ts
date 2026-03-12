export type SkillCategory = "ai" | "frontend" | "backend" | "infra";

export interface SkillNode {
  id: string;
  label: string;
  category: SkillCategory;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  description?: string;
  relatedProject?: string;
}

export interface SkillConnection {
  source: string;
  target: string;
}

export const categoryMeta = {
  ai: {
    title: "AI / ML / Data",
    color: "from-blue-500/20 to-purple-500/20",
    borderColor: "border-blue-500/30",
    microcopy: "Building intelligent systems"
  },
  frontend: {
    title: "Frontend",
    color: "from-emerald-500/20 to-teal-500/20",
    borderColor: "border-emerald-500/30",
    microcopy: "Crafting modern frontend experiences"
  },
  backend: {
    title: "Backend / APIs",
    color: "from-orange-500/20 to-red-500/20",
    borderColor: "border-orange-500/30",
    microcopy: "Designing scalable backends"
  },
  infra: {
    title: "Cloud / Infra / Systems",
    color: "from-zinc-500/20 to-zinc-400/20",
    borderColor: "border-zinc-500/30",
    microcopy: "Bridging AI and production engineering"
  }
};

export const skillsNodes: SkillNode[] = [
  // AI / ML
  { id: "python", label: "Python", category: "ai", x: 20, y: 25, description: "Core data science and backend foundation." },
  { id: "ml", label: "Machine Learning", category: "ai", x: 35, y: 20, description: "Predictive modeling and data pipelines.", relatedProject: "Neighborhood Clustering using Foursquare API" },
  { id: "nlp", label: "NLP", category: "ai", x: 45, y: 30, description: "Processing and understanding human language.", relatedProject: "Swift-Based Transaction Prediction Engine" },
  { id: "rag", label: "RAG", category: "ai", x: 55, y: 25, description: "Augmenting LLMs with external knowledge bases." },
  { id: "vectordb", label: "Vector Databases", category: "ai", x: 65, y: 35, description: "High-dimensional vector storage and retrieval." },
  { id: "finetuning", label: "Fine-Tuning", category: "ai", x: 50, y: 45, description: "Adapting foundational models for specific domains.", relatedProject: "Swift-Based Transaction Prediction Engine" },
  { id: "ai_core", label: "Artificial Intelligence", category: "ai", x: 40, y: 15, description: "Designing autonomous and reasoning systems." },
  { id: "data_analysis", label: "Data Analysis", category: "ai", x: 28, y: 35, description: "Extracting actionable insights from messy data." },
  { id: "pandas", label: "Pandas", category: "ai", x: 15, y: 38, description: "Data manipulation and cleaning." },
  { id: "numpy", label: "NumPy", category: "ai", x: 10, y: 50, description: "High-performance scientific computing." },
  { id: "matplotlib", label: "Matplotlib", category: "ai", x: 22, y: 48, description: "Data visualization and charting." },

  // Frontend
  { id: "js", label: "JavaScript", category: "frontend", x: 75, y: 15, description: "Dynamic interactive web behaviors." },
  { id: "react", label: "React.js", category: "frontend", x: 82, y: 28, description: "Component-driven modern UIs." },
  { id: "html", label: "HTML5", category: "frontend", x: 88, y: 18, description: "Semantic and accessible web structures." },
  { id: "angular", label: "AngularJS", category: "frontend", x: 92, y: 38, description: "Enterprise-scale frontend MVCs." },

  // Backend
  { id: "nodejs", label: "Node.js", category: "backend", x: 70, y: 45, description: "Fast, event-driven JavaScript backend." },
  { id: "java", label: "Java", category: "backend", x: 85, y: 60, description: "Robust enterprise system architecture." },
  { id: "springboot", label: "Spring Boot", category: "backend", x: 75, y: 70, description: "Rapid microservices and REST development." },
  { id: "rest", label: "REST APIs", category: "backend", x: 62, y: 58, description: "Designing scalable stateless interfaces." },
  { id: "sql", label: "SQL", category: "backend", x: 65, y: 75, description: "Relational data modeling and queries." },

  // Infra / Cloud
  { id: "sysdesign", label: "System Design", category: "infra", x: 40, y: 65, description: "Architecting reliable, distributed systems." },
  { id: "docker", label: "Docker", category: "infra", x: 30, y: 78, description: "Containerization and predictable deployments." },
  { id: "aws", label: "AWS", category: "infra", x: 45, y: 85, description: "Scalable cloud infrastructure." },
  { id: "kafka", label: "Apache Kafka", category: "infra", x: 55, y: 82, description: "High-throughput event streaming." },
  { id: "git", label: "Git", category: "infra", x: 20, y: 65, description: "Distributed version control." }
];

export const skillsConnections: SkillConnection[] = [
  // AI cluster connections
  { source: "python", target: "ml" },
  { source: "python", target: "data_analysis" },
  { source: "data_analysis", target: "pandas" },
  { source: "pandas", target: "numpy" },
  { source: "numpy", target: "matplotlib" },
  { source: "ml", target: "ai_core" },
  { source: "ml", target: "nlp" },
  { source: "nlp", target: "rag" },
  { source: "rag", target: "vectordb" },
  { source: "nlp", target: "finetuning" },
  
  // Frontend
  { source: "js", target: "react" },
  { source: "js", target: "html" },
  { source: "js", target: "angular" },

  // Backend
  { source: "js", target: "nodejs" },
  { source: "nodejs", target: "rest" },
  { source: "java", target: "springboot" },
  { source: "springboot", target: "rest" },
  { source: "rest", target: "sql" },

  // Infra connections cross-pollination
  { source: "sysdesign", target: "rest" },
  { source: "sysdesign", target: "aws" },
  { source: "sysdesign", target: "docker" },
  { source: "aws", target: "docker" },
  { source: "sysdesign", target: "kafka" },
  { source: "python", target: "git" },
  { source: "java", target: "git" }
];

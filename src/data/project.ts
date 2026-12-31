export interface Project {
  date: string;
  title: string;
  organization: string;
  role?: string;
  description?: string;
  projectUrl?: string;
  codeUrl?: string;
}

export const projectData: Project[] = [
  {
    date: "Sep 2025 – Dec 2025",
    title: "TANGO: Target Aware Neural Network Generation & Operation Framework",
    organization: "ETRI, IITP",
    role: "Neural Architecture Search with Continual Learning (segmentation)",
    description:
      "A no-code framework that automatically generates, trains, and deploys neural networks optimized for the user's dataset and target device. Developed the continual learning-based segmentation part, combining LwF and OCDM with dynamic-patch segmentation, and integrated the module into the TANGO web UI.",
    codeUrl: "https://github.com/ML-TANGO/TANGO",
  },
  {
    date: "Jul 2025 – Sep 2025",
    title:
      "LLM-based Vehicle Claim Refinement and Classification Web Service",
    organization: "Hyundai Motor Group, Data-Boot Campus",
    role: "LLM (pipeline design and implementation)",
    description:
      "An LLM-based service deployed on-premise to support quality analysis by organizing unstructured text data. Designed and implemented the LLM pipeline, using retrieval-augmented generation (RAG) to incorporate domain knowledge.",
  },
  {
    date: "Jan 2025 – Dec 2025",
    title:
      "Automated Hyperparameter Optimization (HPO) System for Vision AI Models",
    organization:
      "Hyundai Motor Group – Chung-Ang University Collaborative Lab",
    role: "MLOps (experiment management and visualization)",
    description:
      "A system deployed on-premise to automate hyperparameter search, experiment tracking, and result analysis for manufacturing vision AI models. Built trial-level MLflow experiment tracking integrated with the HPO engine, along with hyperparameter-performance dashboards.",
  },
  {
    date: "Apr 2022 – Jun 2022",
    title:
      "FESAD: Korean Sentiment-Annotated Dataset for Training Language Models",
    organization: "DICORA",
    role: "FESAD-FIN (fintech app domain)",
    description:
      "A sentiment-annotated dataset covering seven domains, built for training sentiment analysis language models. Collected and preprocessed reviews of financial mobile apps, refining the text by Korean grammatical units.",
  },
];

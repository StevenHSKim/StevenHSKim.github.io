export interface Experience {
  date: string;
  title: string;
  company: string;
  description?: string;
  advisor?: string;
  manager?: string;
  companyUrl?: string;
}

export const experienceData: Experience[] = [
  {
    date: "Nov 2026 – Present",
    title: "AI Researcher (Alternative Military Service)",
    company: "ClaBi",
    description:
      "Developing agentic AI and LLM tools for ontology construction and an AI Platform that explores ontologies and knowledge graphs, while conducting PoCs and benchmarking of related technologies and components such as data pipelines.",
  },
  {
    date: "Jul 2025 – Sep 2025",
    title: "Technical Mentor",
    company: "Hyundai Motor Group",
    description:
      "Served as a technical mentor in Hyundai Motor Group's Data-Boot Campus, partnering 1:1 with a Hyundai researcher to co-develop a RAG-enhanced LLM system.",
  },
  {
    date: "Jun 2023 – Feb 2025",
    title: "Undergraduate Intern",
    company: "Chung-Ang University",
    advisor: "Prof. Jaesung Lee",
    description:
      "Conducted research on Computer Vision, Image Generative Models, and Facial Expression Recognition at Automated Machine Learning Lab.",
  },
  {
    date: "Apr 2022 – Jun 2022",
    title: "Research Intern",
    company: "DICORA (Digital Language & Knowledge Contents Research Center)",
    description:
      "Preprocessed fintech app review data for FESAD, a Korean sentiment-annotated dataset for training language models.",
  },
];

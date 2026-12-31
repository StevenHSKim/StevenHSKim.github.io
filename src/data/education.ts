export interface Education {
  year: string;
  institution: string;
  degree: string;
  advisor?: string;
  notes?: string[]; // 소속 연구실, 편입 등 한 줄 메모
  thesis?: string;
  thesisUrl?: string;
}

export const educationData: Education[] = [
  {
    year: "Mar 2025 – Feb 2027",
    institution: "Chung-Ang University",
    degree: "Master of Engineering, Artificial Intelligence",
    advisor: "Prof. Jaesung Lee",
    notes: [
      "Automated Machine Learning Lab",
      "Hyundai Motor Group Collaborative Research Lab (Jan – Dec 2025)",
    ],
  },
  {
    year: "Mar 2023 – Feb 2025",
    institution: "Chung-Ang University",
    degree: "Bachelor of Engineering, Artificial Intelligence",
  },
  {
    year: "Mar 2021 – Feb 2023",
    institution: "Hankuk University of Foreign Studies",
    degree:
      "Linguistics (major), Computer Science (double major)",
    notes: ["Transferred to Chung-Ang University"],
  },
];

export interface Publication {
  year: string;
  conference: string;
  title: string;
  authors: string;
  paperUrl?: string;
  codeUrl?: string;
  bibtex?: string;
  tldr?: string;
  award?: string;
}

export const publicationData: Publication[] = [
  {
    year: "2026",
    conference: "IEEE Signal Processing Letters",
    title:
      "Decomposed Spatial Modulator for Efficient Facial-Expression Recognition",
    authors: "Sanghyuck Lee, Haesung Kim, Jaesung Lee",
    paperUrl: "https://doi.org/10.1109/LSP.2026.3690096",
    codeUrl: "https://github.com/StevenHSKim/DeSpaM",
  },
  {
    year: "2026",
    conference: "Computers, Materials & Continua",
    title:
      "A Survey on Multimodal Emotion Recognition: Methods, Datasets, and Future Directions",
    authors: "A-Seong Moon, Haesung Kim, Ye-Chan Park, Jaesung Lee",
    paperUrl: "https://doi.org/10.32604/cmc.2026.076411",
  },
  {
    year: "2025",
    conference: "IEIE Summer Annual Conference",
    title:
      "Enhancing Facial Expression Recognition via Fine-Tuning with Supervised Contrastive Learning",
    authors: "Haesung Kim, Sanghyuck Lee, Jaesung Lee",
    paperUrl:
      "https://www.dbpia.co.kr/Journal/articleDetail?nodeId=NODE12332280",
    codeUrl: "https://github.com/StevenHSKim/SCLFER",
  },
];

export interface News {
  date: string;
  title: string;
  description: string;
  link?: string;
}

export const newsData: News[] = [
  // 채우고 section-order.ts 에 Section.News 를 넣으면 화면에 나타납니다.
  // { date: "May 2026", title: "News title", description: "One sentence.", link: "https://" },
];

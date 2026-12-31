export enum Section {
  News = "News",
  Experience = "Experience",
  Education = "Education",
  Projects = "Research Projects",
  Publications = "Publications",
  Honors = "Honors",
  Teaching = "Teaching",
}

// 이 순서대로 화면에 나옵니다. 빼고 싶은 섹션은 줄을 지우세요.
export const sectionOrder = [
  Section.Experience,
  Section.Education,
  Section.Projects,
  Section.Publications,
  Section.Honors,
  Section.Teaching,
];

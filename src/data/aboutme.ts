export interface AboutMe {
  name: string;
  title: string;
  titleNote?: string; // 직함 아래 한 줄 메모
  institution: string;
  description: string;
  email: string;
  imageUrl?: string;
  blogUrl?: string;
  cvUrl?: string;
  googleScholarUrl?: string;
  twitterUsername?: string;
  githubUsername?: string;
  linkedinUsername?: string;
  altName?: string;
  institutionUrl?: string;
}

export const aboutMe: AboutMe = {
  name: "Haesung Kim",
  // altName: "", // 이름 옆에 다른 이름을 함께 보여주고 싶을 때
  title: "AI Researcher",
  titleNote: "(전문연구요원)",
  institution: "ClaBi",
  // institutionUrl: "https://",
  // description 안에서는 <a href='...'>링크</a>, <b>굵게</b>, <br /> 를 쓸 수 있습니다.
  description:
    "I am an AI Researcher at ClaBi. I received my Master of Engineering in Artificial Intelligence from <a href='https://www.cau.ac.kr/'>Chung-Ang University</a>, Seoul, Korea, where I was advised by Prof. Jaesung Lee in the <a href='http://ml.cau.ac.kr/'>Automated Machine Learning Lab</a>." +
    "<br /><br />My research focuses on <b>Ontology</b> and <b>LLM Applications</b>. I am also interested in <b>Efficient Neural Networks</b>, aiming for a better balance between accuracy and inference latency. I have hands-on experience across the AI lifecycle, from dataset construction and model design to MLOps and deployment." +
    "<br /><br />For more details, please see my <a href='https://www.linkedin.com/in/haesung-kim-38737b270/'>LinkedIn</a> or reach me via email: <a href='mailto:stevenkim1259@gmail.com'>stevenkim1259@gmail.com</a>",
  email: "stevenkim1259@gmail.com",
  // 사진: public/images/ 에 넣고 아래 경로를 바꾸세요. (세로 3:4 비율 권장)
  imageUrl: "/images/profile.jpg",
  googleScholarUrl: "https://scholar.google.com/citations?user=71GgnT0AAAAJ",
  githubUsername: "StevenHSKim",
  linkedinUsername: "haesung-kim-38737b270",
  blogUrl: "https://stevenkim1217.tistory.com/",
  // 아래 항목은 주석(//)을 풀고 채우면 화면에 나타납니다.
  // twitterUsername: "",
  // cvUrl: "/cv.pdf", // public/cv.pdf 파일
};

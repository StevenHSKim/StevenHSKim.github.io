import Image from "next/image";
import {
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  NotebookPen,
} from "lucide-react";
import { ReactNode } from "react";
import { Authors } from "@/components/authors";
import { Entry } from "@/components/entry";
import { aboutMe } from "@/data/aboutme";
import { educationData } from "@/data/education";
import { experienceData } from "@/data/experience";
import { honorData } from "@/data/honor";
import { newsData } from "@/data/news";
import { projectData } from "@/data/project";
import { publicationData } from "@/data/publication";
import { Section, sectionOrder } from "@/data/section-order";
import { teachingData } from "@/data/teaching";
import { asset } from "@/lib/asset";

const entries: Record<Section, ReactNode[]> = {
  [Section.News]: newsData.map((d, i) => (
    <Entry
      key={i}
      title={d.title}
      url={d.link}
      date={d.date}
      description={d.description}
    />
  )),
  [Section.Experience]: experienceData.map((d, i) => (
    <Entry
      key={i}
      title={d.company}
      url={d.companyUrl}
      subtitle={d.title}
      notes={[
        d.advisor && `Advisor: ${d.advisor}`,
        d.manager && `Manager: ${d.manager}`,
      ]}
      date={d.date}
      description={d.description}
    />
  )),
  [Section.Education]: educationData.map((d, i) => (
    <Entry
      key={i}
      title={d.institution}
      subtitle={d.degree}
      notes={[
        d.advisor && `Advisor: ${d.advisor}`,
        d.thesis && `Thesis: ${d.thesis}`,
      ]}
      date={d.year}
      description={d.notes}
      links={[{ label: "Thesis", href: d.thesisUrl }]}
    />
  )),
  [Section.Projects]: projectData.map((d, i) => (
    <Entry
      key={i}
      title={d.title}
      subtitle={d.organization}
      notes={[d.role && `Role: ${d.role}`]}
      date={d.date}
      description={d.description}
      links={[
        { label: "Project", href: d.projectUrl },
        { label: "Code", href: d.codeUrl },
      ]}
    />
  )),
  [Section.Publications]: publicationData.map((d, i) => (
    <Entry
      key={i}
      title={d.title}
      subtitle={<Authors names={d.authors} />}
      notes={[d.conference, d.award]}
      date={d.year}
      description={d.tldr}
      links={[
        { label: "Paper", href: d.paperUrl },
        { label: "Code", href: d.codeUrl },
        { label: "BibTeX", href: d.bibtex },
      ]}
    />
  )),
  [Section.Honors]: honorData.map((d, i) => (
    <Entry
      key={i}
      title={d.title}
      subtitle={d.organization}
      date={d.date}
      description={d.description}
    />
  )),
  [Section.Teaching]: teachingData.map((d, i) => (
    <Entry
      key={i}
      title={d.course}
      subtitle={`${d.role}, ${d.organization}`}
      date={d.date}
    />
  )),
};

// 사진 아래 연락처 목록. 이 순서대로, 주소가 있는 것만 나옵니다.
const contacts = [
  { icon: Mail, label: aboutMe.email, href: `mailto:${aboutMe.email}` },
  {
    icon: Github,
    label: "GitHub",
    href:
      aboutMe.githubUsername && `https://github.com/${aboutMe.githubUsername}`,
  },
  {
    icon: GraduationCap,
    label: "Google Scholar",
    href: aboutMe.googleScholarUrl,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href:
      aboutMe.linkedinUsername &&
      `https://www.linkedin.com/in/${aboutMe.linkedinUsername}/`,
  },
  { icon: NotebookPen, label: "Blog", href: aboutMe.blogUrl },
  {
    icon: FileText,
    label: "CV",
    href: aboutMe.cvUrl && asset(aboutMe.cvUrl),
  },
].filter((contact) => contact.href);

export default function Home() {
  return (
    <div className="wrapper">
      <div className="side">
        <header>
          <h1>
            {aboutMe.name}
            {aboutMe.altName && <small lang="ko">{aboutMe.altName}</small>}
          </h1>
          {aboutMe.imageUrl && (
            <Image
              className="photo"
              src={asset(aboutMe.imageUrl)}
              alt={aboutMe.name}
              width={150}
              height={200}
              priority
            />
          )}
          <p className="role">
            {aboutMe.title} at{" "}
            {aboutMe.institutionUrl ? (
              <a href={aboutMe.institutionUrl}>{aboutMe.institution}</a>
            ) : (
              aboutMe.institution
            )}
            {aboutMe.titleNote && (
              <>
                <br />
                {aboutMe.titleNote}
              </>
            )}
          </p>
          <ul className="contacts">
            {contacts.map(({ icon: Icon, label, href }) => (
              <li key={label}>
                <a href={href}>
                  <Icon size={15} strokeWidth={1.75} aria-hidden />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </header>
        <footer>
          <p>
            © {new Date().getFullYear()} {aboutMe.name}
            <br />
            <small>
              Theme based on{" "}
              <a href="https://github.com/orderedlist/minimal">Minimal</a> by
              orderedlist
            </small>
          </p>
        </footer>
      </div>

      <main>
        <p
          className="intro"
          dangerouslySetInnerHTML={{ __html: aboutMe.description }}
        />
        {sectionOrder.map(
          (section) =>
            entries[section].length > 0 && (
              <section key={section}>
                <h2>{section}</h2>
                {entries[section]}
              </section>
            ),
        )}
      </main>
    </div>
  );
}

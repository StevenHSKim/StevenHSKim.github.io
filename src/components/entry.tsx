import { ReactNode } from "react";

export interface EntryProps {
  title: string;
  url?: string;
  subtitle?: ReactNode;
  date?: string;
  notes?: (string | undefined | false)[];
  description?: string | string[];
  links?: { label: string; href?: string }[];
}

// 모든 섹션의 항목이 이 모양을 함께 씁니다.
export function Entry(props: EntryProps) {
  const { title, url, subtitle, date, description } = props;
  const notes = (props.notes ?? []).filter(Boolean);
  // 설명 글은 문장마다(목록이면 항목마다) 불릿 하나로 나눕니다.
  const sentences = Array.isArray(description)
    ? description
    : (description?.split(/(?<=\.)\s+(?=[A-Z])/) ?? []);
  const links = (props.links ?? []).filter((link) => link.href);

  return (
    <div className="entry">
      <div className="head">
        <h3>{url ? <a href={url}>{title}</a> : title}</h3>
        {date && <span className="date">{date}</span>}
      </div>
      {subtitle && <div className="subtitle">{subtitle}</div>}
      {notes.map((note, i) => (
        <div key={i} className="note">
          {note}
        </div>
      ))}
      {sentences.length > 0 && (
        <ul className="details">
          {sentences.map((sentence) => (
            <li key={sentence}>{sentence}</li>
          ))}
        </ul>
      )}
      {links.length > 0 && (
        <div className="links">
          {links.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

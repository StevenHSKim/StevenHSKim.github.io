import { Fragment } from "react";
import { aboutMe } from "@/data/aboutme";

// 저자 목록에서 내 이름만 굵게 표시합니다.
export function Authors({ names }: { names: string }) {
  return names.split(aboutMe.name).map((part, i) => (
    <Fragment key={i}>
      {i > 0 && <strong>{aboutMe.name}</strong>}
      {part}
    </Fragment>
  ));
}

// 주소가 xxx.github.io/저장소이름 형태일 때도 public/ 안의 파일을 찾을 수 있게
// 앞에 저장소 이름을 붙여 줍니다. 외부 주소(https://...)는 그대로 둡니다.
export function asset(path: string): string {
  return path.startsWith("/")
    ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`
    : path;
}

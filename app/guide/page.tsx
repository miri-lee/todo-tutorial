import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "사용법 | todo",
}

const STEPS: { title: string; description: string }[] = [
  {
    title: "할 일 추가하기",
    description: "입력창에 할 일을 적고 Enter를 누르면 목록에 추가됩니다.",
  },
  {
    title: "완료 표시하기",
    description:
      "할 일 왼쪽의 체크박스를 누르면 완료로 표시되고, 다시 누르면 되돌아갑니다.",
  },
  {
    title: "내용 고치기",
    description:
      "할 일 글자를 더블클릭하면 고칠 수 있습니다. Enter로 저장하고 Esc로 취소합니다. 내용을 모두 지우면 원래 내용이 유지됩니다.",
  },
  {
    title: "삭제하기",
    description: "할 일 오른쪽의 휴지통 버튼을 누르면 바로 삭제됩니다.",
  },
  {
    title: "골라 보기",
    description:
      "'전체', '진행중', '완료' 탭으로 보고 싶은 할 일만 골라 볼 수 있습니다.",
  },
  {
    title: "완료한 일 한 번에 지우기",
    description:
      "완료한 일이 있으면 목록 아래에 '완료한 일 지우기' 버튼이 나타납니다. 누르면 완료한 일이 모두 삭제됩니다.",
  },
]

export default function GuidePage() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md flex-col gap-6 p-6 pt-16">
      <h1 className="text-3xl font-bold tracking-tight">사용법</h1>
      <ol className="flex flex-col gap-4">
        {STEPS.map(({ title, description }, index) => (
          <li key={title} className="flex gap-3">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold">
              {index + 1}
            </span>
            <div className="flex flex-col gap-1">
              <h2 className="text-sm font-semibold">{title}</h2>
              <p className="text-sm text-muted-foreground">{description}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="text-xs text-muted-foreground">
        할 일은 지금 쓰는 브라우저에 저장되므로, 다른 브라우저나 기기에서는 보이지
        않습니다.
      </p>
      <Link
        href="/"
        className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
      >
        ← 할 일 목록으로 돌아가기
      </Link>
    </main>
  )
}

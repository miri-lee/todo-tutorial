# Todo Tutorial

[Claude Code Playbook](https://docs.claude-hunt.com) 강의에서 작은 할 일 앱을 직접 만들어 보며 Claude Code 쓰는 법을 배우는 연습용 저장소입니다.

## 관련 링크

- 강의 본문: https://docs.claude-hunt.com
- 수강생 결과물 공유: https://claude-hunt.com

## 기술 스택

- Next.js 16 (App Router, Turbopack)
- React 19
- Tailwind CSS v4
- shadcn/ui (radix-maia 스타일, taupe 베이스)
- TypeScript / ESLint / Prettier
- 패키지 매니저: bun 1.3.6

## 시작하기

처음 받은 컴퓨터에서 아래 순서대로 따라 하면 할 일 앱이 브라우저에 뜹니다.

### 1. 준비물 설치

| 도구 | 버전 | 확인 명령 |
| --- | --- | --- |
| Git | 아무 최신 버전 | `git --version` |
| Node.js | 20.9 이상 (Next.js 16 요구 사항) | `node --version` |
| bun | 1.3.6 이상 | `bun --version` |

Node.js는 [nodejs.org](https://nodejs.org)에서 LTS 버전을 받아 설치합니다. bun은 아래 명령으로 설치합니다.

```powershell
# Windows (PowerShell)
powershell -c "irm bun.sh/install.ps1 | iex"
```

```bash
# macOS / Linux
curl -fsSL https://bun.sh/install | bash
```

설치한 뒤에는 **터미널을 새로 열고** 위 표의 확인 명령으로 버전이 나오는지 봅니다.

### 2. 코드 받기

```bash
git clone https://github.com/miri-lee/todo-tutorial.git
cd todo-tutorial
```

### 3. 의존성 설치

```bash
bun install
```

`node_modules` 폴더가 생기고 오류 없이 끝나면 됩니다.

### 4. 개발 서버 실행

```bash
bun dev
```

터미널에 `Local: http://localhost:3000` 이 나오면 브라우저에서 [http://localhost:3000](http://localhost:3000) 을 엽니다. "오늘의 할 일" 제목과 입력칸이 보이면 성공입니다.

- 3000번 포트를 이미 다른 프로그램이 쓰고 있으면 3001처럼 다른 포트로 열립니다. 터미널에 찍힌 주소로 접속하세요.
- 서버를 끄려면 터미널에서 `Ctrl + C` 를 누릅니다.

### 5. 제대로 설치됐는지 확인 (선택)

```bash
bun run test       # 테스트 실행 (Vitest)
bun run lint       # ESLint 검사
bun run typecheck  # 타입 검사 (tsc --noEmit)
```

세 명령 모두 오류 없이 끝나면 개발할 준비가 된 것입니다.

### 자주 쓰는 스크립트

```bash
bun dev              # 개발 서버 실행
bun run test         # 테스트 한 번 실행
bun run test:watch   # 파일이 바뀔 때마다 테스트 다시 실행
bun run lint         # ESLint
bun run typecheck    # tsc --noEmit
bun run format       # Prettier 포맷팅
bun run build        # 프로덕션 빌드
bun run start        # 빌드 결과 실행 (먼저 bun run build 필요)
```

> `bun test` 가 아니라 `bun run test` 로 실행해야 합니다. `bun test` 는 bun에 들어 있는 별도 테스트 도구를 실행해서 이 프로젝트의 Vitest 설정을 쓰지 않습니다.

## 레슨별 시작 브랜치

레슨마다 시작 시점의 코드를 `lesson/<레슨 이름>` 브랜치로 제공합니다. 레슨 본문이 안내하는 브랜치로 바꾼 뒤 따라가세요.

```shell
git checkout lesson/claude-md
```

## 컴포넌트 추가

shadcn/ui 컴포넌트는 다음과 같이 추가합니다.

```bash
bunx --bun shadcn@latest add button
```

`components/ui` 디렉토리에 컴포넌트가 추가됩니다.

## 컴포넌트 사용

```tsx
import { Button } from "@/components/ui/button";
```

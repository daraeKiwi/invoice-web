# Claude Next.js 스타터 킷

Next.js 기반의 프로덕션 레벨 웹 개발 스타터 킷입니다.

## 언어 규칙

| 항목 | 언어 |
|------|------|
| 응답/주석/커밋/문서 | 한국어 |
| 변수명/함수명 | 영어 |

## 기술 스택

| 분류 | 기술 | 버전 |
|------|------|------|
| 프레임워크 | Next.js (App Router) | 16.1.1 |
| UI | React | 19.2.3 |
| 스타일링 | TailwindCSS | 4 |
| 컴포넌트 | shadcn/ui (Radix UI) | - |
| 아이콘 | lucide-react | 0.562.0 |
| 테마 | next-themes | 0.4.6 |
| 언어 | TypeScript (strict) | 5 |
| 린팅 | ESLint | 9 |
| 포맷팅 | Prettier | 3 |

## 디렉토리 구조

```
├── .claude/                    # Claude Code 설정
│   ├── agents/
│   │   └── code-reviewer.md    # 코드 리뷰 에이전트
│   └── commands/git/
│       └── commit.md           # 컨벤셔널 커밋 명령어
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # 루트 레이아웃
│   │   ├── page.tsx            # 홈페이지
│   │   └── globals.css         # 전역 스타일 (테마 변수)
│   ├── components/
│   │   ├── layout/             # header, footer, nav-menu, mobile-nav
│   │   ├── theme/              # theme-provider, theme-toggle
│   │   └── ui/                 # shadcn/ui 컴포넌트
│   └── lib/
│       └── utils.ts            # cn() 헬퍼 함수
└── .mcp.json                   # MCP 서버 설정
```

## 설치된 컴포넌트

### shadcn/ui
`button` `card` `badge` `dropdown-menu` `sheet` `switch` `separator` `avatar`

### Radix UI Primitives
`@radix-ui/react-avatar` `@radix-ui/react-dialog` `@radix-ui/react-dropdown-menu` `@radix-ui/react-separator` `@radix-ui/react-slot` `@radix-ui/react-switch`

## 코드 스타일 가이드

### 클라이언트 vs 서버 컴포넌트

**클라이언트 (`"use client"`)** - hooks 사용, 상호작용, 브라우저 API
```typescript
"use client"
import { usePathname } from "next/navigation"
```

**서버 (기본값)** - 정적 콘텐츠, 메타데이터, 데이터 페칭

### CVA 패턴 (컴포넌트 변수)

```typescript
import { cva, type VariantProps } from "class-variance-authority"

const buttonVariants = cva("기본-클래스", {
  variants: {
    variant: { default: "...", outline: "..." },
    size: { default: "h-9 px-4", sm: "h-8 px-3" }
  },
  defaultVariants: { variant: "default", size: "default" }
})
```

### cn() 유틸리티

```typescript
import { cn } from "@/lib/utils"

// 조건부 클래스 병합 (Tailwind 충돌 자동 해결)
className={cn(
  "기본-클래스",
  isActive && "활성-클래스",
  className
)}
```

### 네이밍 컨벤션

- **경로 별칭**: `@/*` → `src/*`
- **데이터 속성**: `data-slot="button"` (스타일링/테스트용)
- **접근성**: `<span className="sr-only">` (스크린리더)

## 테마 시스템

- **색상 공간**: OKLCH (넓은 색 영역)
- **모드**: 라이트 / 다크 / 시스템
- **적용 방식**: CSS 변수 + `class` 속성

```typescript
// layout.tsx
<ThemeProvider attribute="class" defaultTheme="system" enableSystem>
```

주요 CSS 변수: `--background`, `--foreground`, `--primary`, `--secondary`, `--muted`, `--accent`, `--destructive`, `--border`, `--ring`

## 개발 명령어

```bash
npm run dev           # 개발 서버 (localhost:3000)
npm run build         # 프로덕션 빌드
npm run start         # 프로덕션 서버
npm run lint          # ESLint 검사
npm run format        # Prettier 포맷팅
npm run format:check  # 포맷 검사
```

## Claude 활용

### 에이전트

| 에이전트 | 용도 |
|----------|------|
| `code-reviewer` | 시니어 아키텍트 수준의 코드 리뷰 |

### 커스텀 명령어

| 명령어 | 용도 |
|--------|------|
| `/commit` | 이모지 + 컨벤셔널 커밋 메시지 생성 |

### MCP 서버

| 서버 | 용도 |
|------|------|
| `playwright` | 브라우저 자동화, E2E 테스트 |
| `context7` | 라이브러리 문서 검색 |
| `sequential-thinking` | 복잡한 문제 단계별 분석 |

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Code, Palette, Zap } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <div className="container mx-auto py-12 md:py-24">
      {/* Hero Section */}
      <section className="flex flex-col items-center text-center space-y-6 pb-16">
        <Badge variant="secondary" className="px-4 py-1">
          Next.js v15 Starter Kit
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          빠르게 시작하는
          <br />
          <span className="text-primary">모던 웹 개발</span>
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Next.js v15, TailwindCSS v4, shadcn/ui로 구축된
          프로덕션 레벨의 스타터 킷입니다.
        </p>
        <div className="flex gap-4">
          <Button size="lg" asChild>
            <Link href="/docs">
              시작하기 <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="https://github.com" target="_blank" rel="noopener noreferrer">
              GitHub
            </Link>
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <Zap className="h-10 w-10 text-primary mb-2" />
            <CardTitle>빠른 성능</CardTitle>
            <CardDescription>
              Next.js v15의 최신 기능과 최적화
            </CardDescription>
          </CardHeader>
          <CardContent>
            App Router, Server Components, Streaming을 활용한
            초고속 웹 애플리케이션을 구축하세요.
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Palette className="h-10 w-10 text-primary mb-2" />
            <CardTitle>아름다운 UI</CardTitle>
            <CardDescription>
              TailwindCSS v4 + shadcn/ui
            </CardDescription>
          </CardHeader>
          <CardContent>
            최신 TailwindCSS v4와 shadcn/ui 컴포넌트로
            세련된 인터페이스를 손쉽게 만들 수 있습니다.
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Code className="h-10 w-10 text-primary mb-2" />
            <CardTitle>개발자 경험</CardTitle>
            <CardDescription>
              TypeScript + ESLint + Prettier
            </CardDescription>
          </CardHeader>
          <CardContent>
            타입 안정성과 코드 품질을 보장하는
            완벽한 개발 환경이 준비되어 있습니다.
          </CardContent>
        </Card>
      </section>
    </div>
  )
}

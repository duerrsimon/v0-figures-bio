import { Suspense } from "react"
import { Hero } from "@/components/hero"
import { KnowledgeGraphShowcase } from "@/components/knowledge-graph-showcase"
import { IllustrationGrid } from "@/components/illustration-grid"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <Suspense fallback={null}>
        <KnowledgeGraphShowcase />
      </Suspense>
      <Suspense fallback={<div className="py-16 px-4 bg-slate-50 text-center text-slate-500">Loading library...</div>}>
        <IllustrationGrid />
      </Suspense>
    </main>
  )
}

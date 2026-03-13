import { Hero } from "@/components/hero"
import { IllustrationGrid } from "@/components/illustration-grid"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <IllustrationGrid />
    </main>
  )
}

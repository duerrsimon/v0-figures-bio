"use client"

import { Card, CardContent } from "@/components/ui/card"
import { svgAnnotations } from "@/lib/svg-annotations"
import { illustrations } from "@/lib/data"
import { Network, Dna, ArrowRightLeft, CheckCircle2 } from "lucide-react"

function getAnnotationStats() {
  let goTerms = new Set<string>()
  let proteins = new Set<string>()
  let relations = 0

  for (const annotations of Object.values(svgAnnotations)) {
    for (const a of annotations) {
      if (a.type === "go" && a.goId) goTerms.add(a.goId)
      if (a.type === "uniprot" && a.uniprotId) proteins.add(a.uniprotId)
      if (a.type === "relation") relations++
    }
  }

  return {
    goTermCount: goTerms.size,
    proteinCount: proteins.size,
    relationCount: relations,
    illustrationCount: illustrations.length,
  }
}

export function KnowledgeGraphShowcase() {
  const stats = getAnnotationStats()

  return (
    <section className="py-12 px-4 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto">
        {/* Stats bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="border-slate-200">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
                <Network className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{stats.illustrationCount}</p>
                <p className="text-xs text-slate-500">Illustrations</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-slate-200">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                <Dna className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{stats.proteinCount}</p>
                <p className="text-xs text-slate-500">Annotated Proteins</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-slate-200">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center shrink-0">
                <ArrowRightLeft className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{stats.relationCount}</p>
                <p className="text-xs text-slate-500">Interaction Relations</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-slate-200">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-violet-100 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5 text-violet-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{stats.goTermCount}</p>
                <p className="text-xs text-slate-500">GO Term Annotations</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

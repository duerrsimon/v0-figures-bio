"use client"

import { useState, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Search, Filter, Sparkles, X, ExternalLink, Microscope, BarChart3, Image as ImageIcon } from "lucide-react"
import Link from "next/link"
import { illustrations, disciplines, licenses, figureTypes, type FigureType } from "@/lib/data"
import { ReviewBadge } from "@/components/review-badge"
import { searchAnnotations, svgAnnotations, type RelationType } from "@/lib/svg-annotations"

const RELATION_LABELS: Record<string, string> = {
  activates: "Activates",
  inhibits: "Inhibits",
  phosphorylates: "Phosphorylates",
  translocates: "Translocates",
  transcribes: "Transcribes",
  binds: "Binds",
  cleaves: "Cleaves",
  releases: "Releases",
  "is-input-to": "Is input to",
  "is-output-of": "Is output of",
}

const FIGURE_TYPE_STYLES: Record<FigureType, { bg: string; text: string; icon: typeof ImageIcon }> = {
  illustration: { bg: "bg-emerald-100", text: "text-emerald-700", icon: ImageIcon },
  microscopy: { bg: "bg-blue-100", text: "text-blue-700", icon: Microscope },
  plot: { bg: "bg-purple-100", text: "text-purple-700", icon: BarChart3 },
}

export function IllustrationGrid() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedDiscipline, setSelectedDiscipline] = useState("all")
  const [selectedLicense, setSelectedLicense] = useState("all")
  const [selectedType, setSelectedType] = useState<string>("all")

  // Annotation filter from URL params
  const annotationFilter = searchParams.get("annotation") // cssClass
  const relationFilter = searchParams.get("relation") as RelationType | null
  const goFilter = searchParams.get("go") // GO ID
  const uniprotFilter = searchParams.get("uniprot") // UniProt ID
  const entityFilter = searchParams.get("entity") // entity name substring

  const hasAnnotationFilter = !!(annotationFilter || relationFilter || goFilter || uniprotFilter || entityFilter)

  // Find which illustrations match the annotation filter
  const [annotationMatchIds, setAnnotationMatchIds] = useState<Set<string> | null>(null)
  const [annotationMatchLabel, setAnnotationMatchLabel] = useState("")

  useEffect(() => {
    if (!hasAnnotationFilter) {
      setAnnotationMatchIds(null)
      setAnnotationMatchLabel("")
      return
    }

    const results = searchAnnotations({
      cssClass: annotationFilter || undefined,
      relation: relationFilter || undefined,
      goId: goFilter || undefined,
      uniprotId: uniprotFilter || undefined,
      entityName: entityFilter || undefined,
    })

    const ids = new Set(results.map((r) => r.illustrationId))
    setAnnotationMatchIds(ids)

    // Build label describing what we're filtering by
    if (annotationFilter) {
      // Find the annotation name
      for (const annotations of Object.values(svgAnnotations)) {
        const found = annotations.find((a) => a.cssClass === annotationFilter)
        if (found) {
          setAnnotationMatchLabel(found.name)
          break
        }
      }
    } else if (relationFilter) {
      setAnnotationMatchLabel(`${RELATION_LABELS[relationFilter] || relationFilter} relations`)
    } else if (goFilter) {
      setAnnotationMatchLabel(goFilter)
    } else if (uniprotFilter) {
      setAnnotationMatchLabel(`UniProt: ${uniprotFilter}`)
    } else if (entityFilter) {
      setAnnotationMatchLabel(`"${entityFilter}"`)
    }
  }, [annotationFilter, relationFilter, goFilter, uniprotFilter, entityFilter, hasAnnotationFilter])

  const clearAnnotationFilter = () => {
    router.push("/")
  }

  const filteredIllustrations = illustrations.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDiscipline = selectedDiscipline === "all" || item.discipline === selectedDiscipline
    const matchesLicense = selectedLicense === "all" || item.license === selectedLicense
    const matchesAnnotation = !annotationMatchIds || annotationMatchIds.has(item.id)
    const matchesType = selectedType === "all" || (item.figureType || "illustration") === selectedType

    return matchesSearch && matchesDiscipline && matchesLicense && matchesAnnotation && matchesType
  })

  return (
    <section id="library" className="py-12 px-4 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Template Library</h2>
          <p className="text-sm text-slate-600">
            Browse and filter figures by keyword, discipline, license, type, or semantic annotation
          </p>
        </div>

        {/* Active annotation filter banner */}
        {hasAnnotationFilter && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-emerald-600" />
              <span className="text-sm text-slate-700">
                Showing figures containing: <strong className="text-emerald-700">{annotationMatchLabel}</strong>
              </span>
              <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">
                {filteredIllustrations.length} {filteredIllustrations.length === 1 ? "match" : "matches"}
              </Badge>
            </div>
            <Button size="sm" variant="ghost" onClick={clearAnnotationFilter} className="text-slate-500">
              <X className="w-4 h-4 mr-1" />
              Clear filter
            </Button>
          </div>
        )}

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <Input
                placeholder="Search figures..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="flex gap-4">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="px-3 py-2 border border-slate-300 rounded-md bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="all">All Types</option>
                {figureTypes.map((ft) => (
                  <option key={ft.value} value={ft.value}>
                    {ft.label}
                  </option>
                ))}
              </select>

              <select
                value={selectedDiscipline}
                onChange={(e) => setSelectedDiscipline(e.target.value)}
                className="px-3 py-2 border border-slate-300 rounded-md bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="all">All Disciplines</option>
                {disciplines.map((discipline) => (
                  <option key={discipline} value={discipline}>
                    {discipline}
                  </option>
                ))}
              </select>

              <select
                value={selectedLicense}
                onChange={(e) => setSelectedLicense(e.target.value)}
                className="px-3 py-2 border border-slate-300 rounded-md bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="all">All Licenses</option>
                {licenses.map((license) => (
                  <option key={license} value={license}>
                    {license}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-slate-600">
            Showing {filteredIllustrations.length} of {illustrations.length} figures
          </p>
        </div>

        {/* Illustration Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredIllustrations.map((illustration) => {
            const ft = (illustration.figureType || "illustration") as FigureType
            const typeStyle = FIGURE_TYPE_STYLES[ft]
            const TypeIcon = typeStyle.icon

            return (
              <Link key={illustration.id} href={`/illustration/${illustration.id}`}>
                <Card className="group hover:shadow-lg transition-all duration-200 cursor-pointer border-slate-200 hover:border-emerald-300 flex flex-col">
                  <CardContent className="p-0 flex-1 flex flex-col">
                    {/* Illustration thumbnail */}
                    <div className={`h-48 rounded-t-lg flex items-center justify-center relative overflow-hidden p-2 ${
                      ft === "microscopy" ? "bg-gradient-to-br from-blue-50 to-slate-50"
                        : ft === "plot" ? "bg-gradient-to-br from-purple-50 to-slate-50"
                        : "bg-gradient-to-br from-emerald-50 to-slate-50"
                    }`}>
                      {illustration.svgPath ? (
                        <img
                          src={illustration.svgPath}
                          alt={illustration.title}
                          className="w-full h-full object-contain"
                        />
                      ) : illustration.imagePath ? (
                        <img
                          src={illustration.imagePath}
                          alt={illustration.title}
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <div className="w-full h-full bg-slate-100 rounded" />
                      )}
                      {illustration.hasAiIcons && (
                        <div className="absolute top-2 right-2 bg-purple-100 text-purple-700 p-1 rounded-full">
                          <Sparkles className="w-4 h-4" />
                        </div>
                      )}
                      <div className="absolute top-2 left-2 flex items-center gap-1.5">
                        <ReviewBadge reviewStatus={illustration.reviewStatus} size="sm" />
                        <Badge className={`text-[10px] ${typeStyle.bg} ${typeStyle.text} border-0`}>
                          <TypeIcon className="w-3 h-3 mr-0.5" />
                          {ft === "plot" ? "Plot" : ft === "microscopy" ? "Microscopy" : "Illustration"}
                        </Badge>
                      </div>
                    </div>

                    {/* Content - Fixed padding and spacing */}
                    <div className="p-4 flex-1 flex flex-col">
                      <h3 className="font-semibold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors line-clamp-2">
                        {illustration.title}
                      </h3>

                      <p className="text-sm text-slate-600 mb-3 line-clamp-2 flex-1">{illustration.description}</p>

                      {/* Authors */}
                      <div className="mb-3">
                        <p className="text-xs text-slate-500 mb-1">Authors:</p>
                        <p className="text-sm text-slate-700 line-clamp-1">{illustration.authors.join(", ")}</p>
                      </div>

                      {/* Badges */}
                      <div className="flex flex-wrap gap-2 mb-3">
                        <Badge variant="secondary" className="text-xs bg-emerald-100 text-emerald-700">
                          {illustration.discipline}
                        </Badge>
                        <Badge variant="outline" className="text-xs border-slate-300">
                          {illustration.license}
                        </Badge>
                      </div>

                      {/* External archive badge */}
                      {illustration.externalArchive && (
                        <div className="mb-3">
                          <Badge variant="outline" className="text-xs border-blue-200 text-blue-600">
                            <ExternalLink className="w-3 h-3 mr-1" />
                            {illustration.externalArchive.name}
                          </Badge>
                        </div>
                      )}

                      {/* Stats */}
                      <div className="flex justify-between items-center text-xs text-slate-500 mt-auto">
                        <span>{illustration.iconCount} annotations</span>
                        <span>{illustration.downloads} downloads</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>

        {filteredIllustrations.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Filter className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No figures found</h3>
            <p className="text-slate-600">
              {hasAnnotationFilter
                ? "No figures contain this annotation. Try clearing the filter."
                : "Try adjusting your search terms or filters"}
            </p>
            {hasAnnotationFilter && (
              <Button variant="outline" className="mt-4" onClick={clearAnnotationFilter}>
                Clear annotation filter
              </Button>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

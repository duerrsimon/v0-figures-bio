"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { X, ExternalLink, ArrowRight, Search } from "lucide-react"
import { svgAnnotations, searchAnnotations, type SvgAnnotation } from "@/lib/svg-annotations"
import { illustrations } from "@/lib/data"
import Link from "next/link"

interface InteractiveIllustrationProps {
  illustrationId: string
  title?: string
  showTitle?: boolean
  compact?: boolean
}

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

const RELATION_COLORS: Record<string, string> = {
  activates: "bg-green-100 text-green-700",
  inhibits: "bg-red-100 text-red-700",
  phosphorylates: "bg-amber-100 text-amber-700",
  transcribes: "bg-violet-100 text-violet-700",
  releases: "bg-blue-100 text-blue-700",
  binds: "bg-cyan-100 text-cyan-700",
  cleaves: "bg-orange-100 text-orange-700",
}

export function InteractiveIllustration({
  illustrationId,
  title,
  showTitle = true,
  compact = false,
}: InteractiveIllustrationProps) {
  const [selectedAnnotation, setSelectedAnnotation] = useState<SvgAnnotation | null>(null)
  const [hoveredAnnotation, setHoveredAnnotation] = useState<SvgAnnotation | null>(null)
  const [svgContent, setSvgContent] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)

  const illustration = illustrations.find((i) => i.id === illustrationId)
  const annotations = svgAnnotations[illustrationId] || []

  // Fetch SVG content
  useEffect(() => {
    if (!illustration?.svgPath) {
      setLoading(false)
      return
    }

    fetch(illustration.svgPath)
      .then((res) => res.text())
      .then((text) => {
        setSvgContent(text)
        setLoading(false)
      })
      .catch(() => {
        setLoading(false)
      })
  }, [illustration?.svgPath])

  // Find annotation by CSS class
  const findAnnotation = useCallback(
    (element: Element): SvgAnnotation | null => {
      const classList = element.getAttribute("class") || ""
      for (const annotation of annotations) {
        if (classList.includes(annotation.cssClass)) {
          return annotation
        }
      }
      // Check parent elements
      const parent = element.parentElement
      if (parent && parent !== containerRef.current) {
        return findAnnotation(parent)
      }
      return null
    },
    [annotations],
  )

  // Set up SVG and fix its display properties
  const setupSvg = useCallback(
    (container: HTMLDivElement) => {
      const svgEl = container.querySelector("svg")
      if (!svgEl) return

      // Ensure viewBox exists for proper scaling
      if (!svgEl.getAttribute("viewBox")) {
        const w = svgEl.getAttribute("width") || "800"
        const h = svgEl.getAttribute("height") || "600"
        svgEl.setAttribute("viewBox", `0 0 ${parseFloat(w)} ${parseFloat(h)}`)
      }

      // Let SVG scale to fill container while preserving aspect ratio
      svgEl.removeAttribute("width")
      svgEl.removeAttribute("height")
      svgEl.setAttribute("preserveAspectRatio", "xMidYMid meet")
    },
    [],
  )

  // Attach event listeners after SVG injection (non-compact mode)
  useEffect(() => {
    const container = containerRef.current
    if (!container || !svgContent || compact) return

    container.innerHTML = svgContent
    setupSvg(container)

    // Query all annotated elements (go-, uniprot-, rel-)
    const annotatedElements = container.querySelectorAll(
      '[class*="go-"], [class*="uniprot-"], [class*="rel-"]',
    )

    // For arrow paths (rel-*), create invisible wide hit-area clones
    // because stroke-only paths with fill:none are nearly impossible to click
    const hitAreas: SVGPathElement[] = []
    const arrowPaths = container.querySelectorAll('path[class*="rel-"]')
    arrowPaths.forEach((arrowPath) => {
      const d = arrowPath.getAttribute("d")
      if (!d) return
      const hitArea = document.createElementNS("http://www.w3.org/2000/svg", "path")
      hitArea.setAttribute("d", d)
      hitArea.setAttribute("class", "rel-hitarea")
      // Copy the rel- class so findAnnotation works on the hit area
      const relClass = arrowPath.getAttribute("class") || ""
      hitArea.setAttribute("data-rel-class", relClass)
      // Insert hit area right after the original path
      arrowPath.parentNode?.insertBefore(hitArea, arrowPath.nextSibling)
      hitAreas.push(hitArea)
    })

    const handleMouseEnter = (e: Event) => {
      const target = e.currentTarget as Element
      // For hit areas, highlight the original arrow path
      const relClass = target.getAttribute("data-rel-class")
      const originalArrow = relClass
        ? container.querySelector(`path.${relClass.split(" ")[0]}:not(.rel-hitarea)`)
        : target
      const annotation = relClass
        ? findAnnotationByRelClass(relClass)
        : findAnnotation(target)
      if (annotation && originalArrow) {
        setHoveredAnnotation(annotation)
        originalArrow.classList.add("go-highlighted")
      }
    }

    const handleMouseLeave = (e: Event) => {
      const target = e.currentTarget as Element
      const relClass = target.getAttribute("data-rel-class")
      const originalArrow = relClass
        ? container.querySelector(`path.${relClass.split(" ")[0]}:not(.rel-hitarea)`)
        : target
      setHoveredAnnotation(null)
      originalArrow?.classList.remove("go-highlighted")
    }

    const handleClick = (e: Event) => {
      e.stopPropagation()
      const target = e.currentTarget as Element
      const relClass = target.getAttribute("data-rel-class")
      const annotation = relClass
        ? findAnnotationByRelClass(relClass)
        : findAnnotation(target)
      if (annotation) {
        setSelectedAnnotation(annotation)
      }
    }

    // Helper to find annotation from a rel- class string
    function findAnnotationByRelClass(relClassStr: string): SvgAnnotation | null {
      for (const annotation of annotations) {
        if (relClassStr.includes(annotation.cssClass)) {
          return annotation
        }
      }
      return null
    }

    // Attach listeners to regular annotated elements (go-, uniprot-)
    annotatedElements.forEach((el) => {
      // Skip arrow paths — they'll be handled via hit areas
      if (el.classList.toString().includes("rel-") && el.tagName === "path") return
      el.addEventListener("mouseenter", handleMouseEnter)
      el.addEventListener("mouseleave", handleMouseLeave)
      el.addEventListener("click", handleClick)
    })

    // Attach listeners to arrow hit areas
    hitAreas.forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnter)
      el.addEventListener("mouseleave", handleMouseLeave)
      el.addEventListener("click", handleClick)
    })

    return () => {
      annotatedElements.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter)
        el.removeEventListener("mouseleave", handleMouseLeave)
        el.removeEventListener("click", handleClick)
      })
      hitAreas.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter)
        el.removeEventListener("mouseleave", handleMouseLeave)
        el.removeEventListener("click", handleClick)
        el.remove()
      })
    }
  }, [svgContent, compact, findAnnotation, setupSvg, annotations])

  // Compact mode: inject SVG without event listeners
  useEffect(() => {
    const container = containerRef.current
    if (!container || !svgContent || !compact) return

    container.innerHTML = svgContent
    setupSvg(container)
  }, [svgContent, compact, setupSvg])

  if (loading) {
    return (
      <Card className={compact ? "border-slate-200" : ""}>
        {showTitle && (
          <CardHeader className={compact ? "pb-2" : ""}>
            <CardTitle className={compact ? "text-base" : ""}>{title || "Loading..."}</CardTitle>
          </CardHeader>
        )}
        <CardContent className={compact ? "p-0" : ""}>
          <div className="relative bg-white border border-slate-200 rounded-lg overflow-hidden">
            <div className={`w-full ${compact ? "h-full" : "aspect-[4/3]"} animate-pulse bg-slate-100`} />
          </div>
        </CardContent>
      </Card>
    )
  }

  const renderDetailCard = () => {
    if (!selectedAnnotation || compact) return null

    return (
      <Card className="border-emerald-200 bg-emerald-50">
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-slate-900">{selectedAnnotation.name}</h3>
              {selectedAnnotation.geneName && (
                <Badge variant="outline" className="text-xs font-mono">
                  {selectedAnnotation.geneName}
                </Badge>
              )}
            </div>
            <button onClick={() => setSelectedAnnotation(null)} className="text-slate-500 hover:text-slate-700">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mb-3">
            {selectedAnnotation.type === "go" && selectedAnnotation.goId && (
              <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">
                {selectedAnnotation.goId}
              </Badge>
            )}
            {selectedAnnotation.type === "uniprot" && selectedAnnotation.uniprotId && (
              <Badge variant="secondary" className="bg-sky-100 text-sky-700">
                UniProt: {selectedAnnotation.uniprotId}
              </Badge>
            )}
            {selectedAnnotation.type === "relation" && selectedAnnotation.relation && (
              <Badge
                variant="secondary"
                className={RELATION_COLORS[selectedAnnotation.relation] || "bg-slate-100 text-slate-700"}
              >
                {RELATION_LABELS[selectedAnnotation.relation] || selectedAnnotation.relation}
              </Badge>
            )}
            <Badge variant="secondary" className="bg-blue-100 text-blue-700">
              {selectedAnnotation.entityType}
            </Badge>
          </div>

          {/* Relation source → target display */}
          {selectedAnnotation.type === "relation" &&
            selectedAnnotation.sourceEntity &&
            selectedAnnotation.targetEntity && (
              <div className="flex items-center gap-2 mb-3 text-sm text-slate-700 bg-white rounded-md px-3 py-2 border border-slate-200">
                <span className="font-medium">{selectedAnnotation.sourceEntity}</span>
                <ArrowRight className="w-4 h-4 text-slate-400 flex-shrink-0" />
                <span className="font-medium">{selectedAnnotation.targetEntity}</span>
              </div>
            )}

          {selectedAnnotation.description && (
            <p className="text-sm text-slate-600 mb-3">{selectedAnnotation.description}</p>
          )}

          {/* External links */}
          <div className="flex flex-wrap gap-2 mb-3">
            {selectedAnnotation.goId && (
              <Button size="sm" variant="outline" asChild>
                <a
                  href={`https://www.ebi.ac.uk/QuickGO/term/${selectedAnnotation.goId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="w-3 h-3 mr-1" />
                  {selectedAnnotation.goId}
                </a>
              </Button>
            )}
            {selectedAnnotation.uniprotId && (
              <Button size="sm" variant="outline" asChild>
                <a
                  href={`https://www.uniprot.org/uniprot/${selectedAnnotation.uniprotId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="w-3 h-3 mr-1" />
                  UniProt: {selectedAnnotation.uniprotId}
                </a>
              </Button>
            )}
            {selectedAnnotation.type === "relation" && selectedAnnotation.description && (
              <Button size="sm" variant="outline" asChild>
                <a
                  href="https://reactome.org/PathwayBrowser/#/R-HSA-162582"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="w-3 h-3 mr-1" />
                  Reactome: Signal Transduction
                </a>
              </Button>
            )}
          </div>

          {/* Search for figures containing this annotation */}
          <SearchButtons annotation={selectedAnnotation} />
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <Card className={compact ? "border-slate-200" : ""}>
        {showTitle && (
          <CardHeader className={compact ? "pb-2" : ""}>
            <CardTitle className={compact ? "text-base" : ""}>
              {title || "Interactive Scientific Illustration"}
            </CardTitle>
            {!compact && (
              <p className="text-sm text-slate-600">
                Click on proteins, pathways or arrows to see annotations
              </p>
            )}
          </CardHeader>
        )}
        <CardContent className={compact ? "p-0" : ""}>
          <div className="relative bg-white border border-slate-200 rounded-lg overflow-hidden">
            <div
              ref={containerRef}
              className={`svg-container w-full ${compact ? "compact h-full" : ""} ${compact ? "" : "cursor-pointer"}`}
            />
            {hoveredAnnotation && !compact && (
              <div className="absolute top-2 right-2 bg-slate-900 text-white px-2 py-1 rounded text-sm z-10 max-w-xs">
                {hoveredAnnotation.name}
                {hoveredAnnotation.type === "relation" && hoveredAnnotation.relation && (
                  <span className="ml-1 opacity-75">({RELATION_LABELS[hoveredAnnotation.relation]})</span>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {renderDetailCard()}
    </div>
  )
}

// ── Search buttons sub-component ─────────────────────────────────

function SearchButtons({ annotation }: { annotation: SvgAnnotation }) {
  const buttons: { label: string; href: string; count: number }[] = []

  // Search by exact annotation (protein, GO term, etc.)
  if (annotation.type === "uniprot" && annotation.uniprotId) {
    const matches = searchAnnotations({ uniprotId: annotation.uniprotId })
    const uniqueIllustrations = new Set(matches.map((m) => m.illustrationId)).size
    buttons.push({
      label: `Figures with ${annotation.geneName || annotation.name}`,
      href: `/?uniprot=${annotation.uniprotId}`,
      count: uniqueIllustrations,
    })
  }

  if (annotation.type === "go" && annotation.goId) {
    const matches = searchAnnotations({ goId: annotation.goId })
    const uniqueIllustrations = new Set(matches.map((m) => m.illustrationId)).size
    buttons.push({
      label: `Figures with ${annotation.goId}`,
      href: `/?go=${annotation.goId}`,
      count: uniqueIllustrations,
    })
  }

  // Search by relation type (e.g. all "activates" relations)
  if (annotation.type === "relation" && annotation.relation) {
    const matches = searchAnnotations({ relation: annotation.relation })
    const uniqueIllustrations = new Set(matches.map((m) => m.illustrationId)).size
    buttons.push({
      label: `All "${RELATION_LABELS[annotation.relation]}" interactions`,
      href: `/?relation=${annotation.relation}`,
      count: uniqueIllustrations,
    })
  }

  // Search by entity name (finds the protein/entity across all figures)
  if (annotation.type !== "relation") {
    const matches = searchAnnotations({ entityName: annotation.name })
    const uniqueIllustrations = new Set(matches.map((m) => m.illustrationId)).size
    if (uniqueIllustrations > 0) {
      buttons.push({
        label: `Figures mentioning "${annotation.name}"`,
        href: `/?entity=${encodeURIComponent(annotation.name)}`,
        count: uniqueIllustrations,
      })
    }
  }

  // For relations: also search for figures containing the source or target entity
  if (annotation.type === "relation") {
    if (annotation.sourceEntity) {
      const matches = searchAnnotations({ entityName: annotation.sourceEntity })
      const uniqueIllustrations = new Set(matches.map((m) => m.illustrationId)).size
      if (uniqueIllustrations > 0) {
        buttons.push({
          label: `Figures with ${annotation.sourceEntity}`,
          href: `/?entity=${encodeURIComponent(annotation.sourceEntity)}`,
          count: uniqueIllustrations,
        })
      }
    }
    if (annotation.targetEntity && annotation.targetEntity !== annotation.sourceEntity) {
      const matches = searchAnnotations({ entityName: annotation.targetEntity })
      const uniqueIllustrations = new Set(matches.map((m) => m.illustrationId)).size
      if (uniqueIllustrations > 0) {
        buttons.push({
          label: `Figures with ${annotation.targetEntity}`,
          href: `/?entity=${encodeURIComponent(annotation.targetEntity)}`,
          count: uniqueIllustrations,
        })
      }
    }
  }

  if (buttons.length === 0) return null

  return (
    <div className="border-t border-emerald-200 pt-3">
      <p className="text-xs text-slate-500 mb-2 font-medium uppercase tracking-wide">Find related figures</p>
      <div className="flex flex-wrap gap-2">
        {buttons.map((btn) => (
          <Button key={btn.href} size="sm" variant="outline" className="text-emerald-700 border-emerald-300 hover:bg-emerald-50" asChild>
            <Link href={btn.href}>
              <Search className="w-3 h-3 mr-1" />
              {btn.label}
              <Badge variant="secondary" className="ml-1.5 bg-emerald-100 text-emerald-700 text-xs px-1.5 py-0">
                {btn.count}
              </Badge>
            </Link>
          </Button>
        ))}
      </div>
    </div>
  )
}

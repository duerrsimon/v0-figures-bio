"use client"

import type React from "react"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { X, Sparkles, ExternalLink } from "lucide-react"
import type { BioIcon } from "@/lib/data"

interface IconInfo extends BioIcon {
  id: string
}

interface InteractiveIllustrationProps {
  illustrationId: string
  title?: string
  showTitle?: boolean
  compact?: boolean
}

// Different icon datasets for each illustration type
const iconDatasets: Record<string, Record<string, IconInfo>> = {
  "1": {
    "R-ICO-1": {
      id: "R-ICO-1",
      name: "Cell Membrane",
      source: "BioIcons",
      license: "CC BY",
      isAiGenerated: false,
      goId: "GO:0005886",
      entityType: "structure",
    },
    "R-ICO-2": {
      id: "R-ICO-2",
      name: "Chromosome",
      source: "NIH BioArt",
      license: "CC0",
      isAiGenerated: false,
      goId: "GO:0005694",
      entityType: "structure",
    },
    "R-ICO-3": {
      id: "R-ICO-3",
      name: "Spindle Apparatus",
      source: "AI Generated",
      license: "CC BY",
      isAiGenerated: true,
      goId: "GO:0005819",
      entityType: "structure",
    },
    "R-ICO-4": {
      id: "R-ICO-4",
      name: "Centrosome",
      source: "BioIcons",
      license: "CC0",
      isAiGenerated: false,
      goId: "GO:0005813",
      entityType: "organelle",
    },
  },
  "2": {
    "R-ICO-1": {
      id: "R-ICO-1",
      name: "DNA Double Helix",
      source: "BioIcons",
      license: "CC0",
      isAiGenerated: false,
      goId: "GO:0003677",
      entityType: "molecule",
    },
    "R-ICO-2": {
      id: "R-ICO-2",
      name: "DNA Polymerase",
      source: "AI Generated",
      license: "CC BY",
      isAiGenerated: true,
      uniprotId: "P00582",
      entityType: "protein",
    },
    "R-ICO-3": {
      id: "R-ICO-3",
      name: "Helicase",
      source: "BioIcons",
      license: "CC0",
      isAiGenerated: false,
      uniprotId: "P03004",
      entityType: "protein",
    },
    "R-ICO-4": {
      id: "R-ICO-4",
      name: "Replication Fork",
      source: "NIH BioArt",
      license: "CC BY",
      isAiGenerated: false,
      goId: "GO:0006270",
      entityType: "process",
    },
  },
  "3": {
    "R-ICO-1": {
      id: "R-ICO-1",
      name: "Chloroplast",
      source: "BioIcons",
      license: "CC BY",
      isAiGenerated: false,
      goId: "GO:0009507",
      entityType: "organelle",
    },
    "R-ICO-2": {
      id: "R-ICO-2",
      name: "Thylakoid",
      source: "NIH BioArt",
      license: "CC0",
      isAiGenerated: false,
      goId: "GO:0009579",
      entityType: "structure",
    },
    "R-ICO-3": {
      id: "R-ICO-3",
      name: "ATP Synthase",
      source: "BioIcons",
      license: "CC BY",
      isAiGenerated: false,
      uniprotId: "P00846",
      entityType: "protein",
    },
    "R-ICO-4": {
      id: "R-ICO-4",
      name: "Light Reaction",
      source: "AI Generated",
      license: "CC0",
      isAiGenerated: true,
      goId: "GO:0019684",
      entityType: "process",
    },
  },
  "4": {
    "R-ICO-1": {
      id: "R-ICO-1",
      name: "T Cell",
      source: "BioIcons",
      license: "CC0",
      isAiGenerated: false,
      goId: "GO:0005623",
      entityType: "structure",
    },
    "R-ICO-2": {
      id: "R-ICO-2",
      name: "Antibody",
      source: "NIH BioArt",
      license: "CC BY",
      isAiGenerated: false,
      uniprotId: "P01857",
      entityType: "protein",
    },
    "R-ICO-3": {
      id: "R-ICO-3",
      name: "Antigen",
      source: "AI Generated",
      license: "CC0",
      isAiGenerated: true,
      goId: "GO:0003823",
      entityType: "molecule",
    },
    "R-ICO-4": {
      id: "R-ICO-4",
      name: "Cytokine",
      source: "BioIcons",
      license: "CC BY",
      isAiGenerated: false,
      goId: "GO:0005125",
      entityType: "protein",
    },
  },
}

// Default dataset for illustrations without specific data
const defaultIconData: Record<string, IconInfo> = {
  "R-ICO-1": {
    id: "R-ICO-1",
    name: "Biological Structure",
    source: "BioIcons",
    license: "CC BY",
    isAiGenerated: false,
    goId: "GO:0005575",
    entityType: "structure",
  },
  "R-ICO-2": {
    id: "R-ICO-2",
    name: "Protein",
    source: "NIH BioArt",
    license: "CC0",
    isAiGenerated: false,
    uniprotId: "P12345",
    entityType: "protein",
  },
  "R-ICO-3": {
    id: "R-ICO-3",
    name: "Molecule",
    source: "AI Generated",
    license: "CC BY",
    isAiGenerated: true,
    goId: "GO:0036094",
    entityType: "molecule",
  },
}

export function InteractiveIllustration({
  illustrationId,
  title,
  showTitle = true,
  compact = false,
}: InteractiveIllustrationProps) {
  const [selectedIcon, setSelectedIcon] = useState<IconInfo | null>(null)
  const [hoveredIcon, setHoveredIcon] = useState<string | null>(null)

  const iconData = iconDatasets[illustrationId] || defaultIconData

  const handleIconClick = (iconId: string) => {
    // Only allow clicking in non-compact mode
    if (compact) return

    const iconInfo = iconData[iconId]
    if (iconInfo) {
      setSelectedIcon(iconInfo)
    }
  }

  const handleSvgClick = (event: React.MouseEvent<SVGSVGElement>) => {
    // Only allow clicking in non-compact mode
    if (compact) return

    const target = event.target as SVGElement
    const iconId = target.id || target.closest('[id^="R-ICO"]')?.id
    if (iconId && iconId.startsWith("R-ICO")) {
      handleIconClick(iconId)
    }
  }

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    // Only allow hover effects in non-compact mode
    if (compact) return

    const target = e.target as SVGElement
    const iconId = target.id || target.closest('[id^="R-ICO"]')?.id
    setHoveredIcon(iconId || null)
  }

  const handleMouseLeave = () => {
    // Only clear hover in non-compact mode
    if (compact) return

    setHoveredIcon(null)
  }

  const renderIllustration = () => {
    switch (illustrationId) {
      case "1":
        return (
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 400 300"
            className={`w-full h-full ${compact ? "" : "cursor-pointer"}`}
            preserveAspectRatio="xMidYMid meet"
            onClick={handleSvgClick}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* Cell outline */}
            <ellipse
              id="R-ICO-1"
              cx="200"
              cy="150"
              rx="180"
              ry="120"
              fill="none"
              stroke="#10b981"
              strokeWidth="3"
              className={`${compact ? "" : "transition-all duration-200"} ${
                !compact && hoveredIcon === "R-ICO-1" ? "stroke-emerald-700 stroke-4" : ""
              }`}
            />
            {/* Chromosomes */}
            <g id="R-ICO-2">
              <rect
                x="150"
                y="100"
                width="20"
                height="60"
                rx="10"
                fill="#34d399"
                className={`${compact ? "" : "transition-all duration-200 cursor-pointer"} ${!compact && hoveredIcon === "R-ICO-2" ? "fill-emerald-600" : ""}`}
              />
              <rect
                x="180"
                y="110"
                width="20"
                height="50"
                rx="10"
                fill="#34d399"
                className={`${compact ? "" : "transition-all duration-200 cursor-pointer"} ${!compact && hoveredIcon === "R-ICO-2" ? "fill-emerald-600" : ""}`}
              />
              <rect
                x="210"
                y="105"
                width="20"
                height="55"
                rx="10"
                fill="#34d399"
                className={`${compact ? "" : "transition-all duration-200 cursor-pointer"} ${!compact && hoveredIcon === "R-ICO-2" ? "fill-emerald-600" : ""}`}
              />
            </g>
            {/* Spindle apparatus */}
            <g id="R-ICO-3">
              <line
                x1="100"
                y1="80"
                x2="300"
                y2="220"
                stroke="#a855f7"
                strokeWidth="2"
                strokeDasharray="3,3"
                className={`${compact ? "" : "transition-all duration-200"} ${!compact && hoveredIcon === "R-ICO-3" ? "stroke-purple-700 stroke-3" : ""}`}
              />
              <line
                x1="100"
                y1="220"
                x2="300"
                y2="80"
                stroke="#a855f7"
                strokeWidth="2"
                strokeDasharray="3,3"
                className={`${compact ? "" : "transition-all duration-200"} ${!compact && hoveredIcon === "R-ICO-3" ? "stroke-purple-700 stroke-3" : ""}`}
              />
            </g>
            {/* Centrosomes */}
            <circle
              id="R-ICO-4"
              cx="100"
              cy="80"
              r="15"
              fill="#f59e0b"
              className={`${compact ? "" : "transition-all duration-200 cursor-pointer"} ${!compact && hoveredIcon === "R-ICO-4" ? "fill-amber-600" : ""}`}
            />
            <circle
              cx="300"
              cy="220"
              r="15"
              fill="#f59e0b"
              className={`${compact ? "" : "transition-all duration-200 cursor-pointer"} ${!compact && hoveredIcon === "R-ICO-4" ? "fill-amber-600" : ""}`}
            />
          </svg>
        )

      case "2":
        return (
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 400 300"
            className={`w-full h-full ${compact ? "" : "cursor-pointer"}`}
            preserveAspectRatio="xMidYMid meet"
            onClick={handleSvgClick}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* DNA double helix */}
            <g id="R-ICO-1">
              <path
                d="M50 150 Q100 100 150 150 Q200 200 250 150 Q300 100 350 150"
                stroke="#ef4444"
                strokeWidth="4"
                fill="none"
                className={`${compact ? "" : "transition-all duration-200"} ${!compact && hoveredIcon === "R-ICO-1" ? "stroke-red-600 stroke-6" : ""}`}
              />
              <path
                d="M50 150 Q100 200 150 150 Q200 100 250 150 Q300 200 350 150"
                stroke="#3b82f6"
                strokeWidth="4"
                fill="none"
                className={`${compact ? "" : "transition-all duration-200"} ${!compact && hoveredIcon === "R-ICO-1" ? "stroke-blue-600 stroke-6" : ""}`}
              />
            </g>
            {/* DNA Polymerase */}
            <rect
              id="R-ICO-2"
              x="180"
              y="120"
              width="40"
              height="30"
              rx="5"
              fill="#a855f7"
              className={`${compact ? "" : "transition-all duration-200 cursor-pointer"} ${!compact && hoveredIcon === "R-ICO-2" ? "fill-purple-600" : ""}`}
            />
            {/* Helicase */}
            <circle
              id="R-ICO-3"
              cx="120"
              cy="150"
              r="20"
              fill="#10b981"
              className={`${compact ? "" : "transition-all duration-200 cursor-pointer"} ${!compact && hoveredIcon === "R-ICO-3" ? "fill-emerald-600" : ""}`}
            />
            {/* Replication fork */}
            <g id="R-ICO-4">
              <path
                d="M120 150 L80 120 M120 150 L80 180"
                stroke="#f59e0b"
                strokeWidth="3"
                className={`${compact ? "" : "transition-all duration-200"} ${!compact && hoveredIcon === "R-ICO-4" ? "stroke-amber-600 stroke-4" : ""}`}
              />
            </g>
          </svg>
        )

      case "3":
        return (
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 400 300"
            className={`w-full h-full ${compact ? "" : "cursor-pointer"}`}
            preserveAspectRatio="xMidYMid meet"
            onClick={handleSvgClick}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* Chloroplast */}
            <ellipse
              id="R-ICO-1"
              cx="200"
              cy="150"
              rx="150"
              ry="100"
              fill="#22c55e"
              fillOpacity="0.3"
              stroke="#16a34a"
              strokeWidth="3"
              className={`${compact ? "" : "transition-all duration-200"} ${!compact && hoveredIcon === "R-ICO-1" ? "stroke-green-700 stroke-4" : ""}`}
            />
            {/* Thylakoids */}
            <g id="R-ICO-2">
              <ellipse
                cx="150"
                cy="120"
                rx="40"
                ry="15"
                fill="#15803d"
                className={`${compact ? "" : "transition-all duration-200 cursor-pointer"} ${!compact && hoveredIcon === "R-ICO-2" ? "fill-green-700" : ""}`}
              />
              <ellipse
                cx="200"
                cy="140"
                rx="45"
                ry="18"
                fill="#15803d"
                className={`${compact ? "" : "transition-all duration-200 cursor-pointer"} ${!compact && hoveredIcon === "R-ICO-2" ? "fill-green-700" : ""}`}
              />
              <ellipse
                cx="250"
                cy="160"
                rx="40"
                ry="15"
                fill="#15803d"
                className={`${compact ? "" : "transition-all duration-200 cursor-pointer"} ${!compact && hoveredIcon === "R-ICO-2" ? "fill-green-700" : ""}`}
              />
            </g>
            {/* ATP Synthase */}
            <g id="R-ICO-3">
              <circle
                cx="180"
                cy="120"
                r="8"
                fill="#f59e0b"
                className={`${compact ? "" : "transition-all duration-200 cursor-pointer"} ${!compact && hoveredIcon === "R-ICO-3" ? "fill-amber-600" : ""}`}
              />
              <circle
                cx="220"
                cy="140"
                r="8"
                fill="#f59e0b"
                className={`${compact ? "" : "transition-all duration-200 cursor-pointer"} ${!compact && hoveredIcon === "R-ICO-3" ? "fill-amber-600" : ""}`}
              />
              <circle
                cx="260"
                cy="160"
                r="8"
                fill="#f59e0b"
                className={`${compact ? "" : "transition-all duration-200 cursor-pointer"} ${!compact && hoveredIcon === "R-ICO-3" ? "fill-amber-600" : ""}`}
              />
            </g>
            {/* Light arrows */}
            <g id="R-ICO-4">
              <path
                d="M100 50 L100 90 M95 85 L100 90 L105 85"
                stroke="#fbbf24"
                strokeWidth="3"
                className={`${compact ? "" : "transition-all duration-200"} ${!compact && hoveredIcon === "R-ICO-4" ? "stroke-yellow-600 stroke-4" : ""}`}
              />
              <path
                d="M150 40 L150 80 M145 75 L150 80 L155 75"
                stroke="#fbbf24"
                strokeWidth="3"
                className={`${compact ? "" : "transition-all duration-200"} ${!compact && hoveredIcon === "R-ICO-4" ? "stroke-yellow-600 stroke-4" : ""}`}
              />
              <path
                d="M200 45 L200 85 M195 80 L200 85 L205 80"
                stroke="#fbbf24"
                strokeWidth="3"
                className={`${compact ? "" : "transition-all duration-200"} ${!compact && hoveredIcon === "R-ICO-4" ? "stroke-yellow-600 stroke-4" : ""}`}
              />
            </g>
          </svg>
        )

      case "4":
        return (
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 400 300"
            className={`w-full h-full ${compact ? "" : "cursor-pointer"}`}
            preserveAspectRatio="xMidYMid meet"
            onClick={handleSvgClick}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* T Cell */}
            <circle
              id="R-ICO-1"
              cx="100"
              cy="150"
              r="30"
              fill="#3b82f6"
              className={`${compact ? "" : "transition-all duration-200 cursor-pointer"} ${!compact && hoveredIcon === "R-ICO-1" ? "fill-blue-600" : ""}`}
            />
            {/* Antibody */}
            <g id="R-ICO-2">
              <path
                d="M200 120 Q220 100 240 120 Q220 140 200 120"
                fill="#10b981"
                className={`${compact ? "" : "transition-all duration-200 cursor-pointer"} ${!compact && hoveredIcon === "R-ICO-2" ? "fill-emerald-600" : ""}`}
              />
              <path
                d="M200 180 Q220 160 240 180 Q220 200 200 180"
                fill="#10b981"
                className={`${compact ? "" : "transition-all duration-200 cursor-pointer"} ${!compact && hoveredIcon === "R-ICO-2" ? "fill-emerald-600" : ""}`}
              />
            </g>
            {/* Antigen */}
            <polygon
              id="R-ICO-3"
              points="300,130 320,150 300,170 280,150"
              fill="#a855f7"
              className={`${compact ? "" : "transition-all duration-200 cursor-pointer"} ${!compact && hoveredIcon === "R-ICO-3" ? "fill-purple-600" : ""}`}
            />
            {/* Cytokines */}
            <g id="R-ICO-4">
              <circle
                cx="160"
                cy="100"
                r="5"
                fill="#f59e0b"
                className={`${compact ? "" : "transition-all duration-200 cursor-pointer"} ${!compact && hoveredIcon === "R-ICO-4" ? "fill-amber-600" : ""}`}
              />
              <circle
                cx="180"
                cy="80"
                r="5"
                fill="#f59e0b"
                className={`${compact ? "" : "transition-all duration-200 cursor-pointer"} ${!compact && hoveredIcon === "R-ICO-4" ? "fill-amber-600" : ""}`}
              />
              <circle
                cx="200"
                cy="90"
                r="5"
                fill="#f59e0b"
                className={`${compact ? "" : "transition-all duration-200 cursor-pointer"} ${!compact && hoveredIcon === "R-ICO-4" ? "fill-amber-600" : ""}`}
              />
            </g>
            {/* Connection lines */}
            <line x1="130" y1="150" x2="200" y2="150" stroke="#64748b" strokeWidth="2" strokeDasharray="5,5" />
            <line x1="240" y1="150" x2="280" y2="150" stroke="#64748b" strokeWidth="2" strokeDasharray="5,5" />
          </svg>
        )

      default:
        return (
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 400 300"
            className={`w-full h-full ${compact ? "" : "cursor-pointer"}`}
            preserveAspectRatio="xMidYMid meet"
            onClick={handleSvgClick}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* Generic biological illustration */}
            <circle
              id="R-ICO-1"
              cx="150"
              cy="150"
              r="40"
              fill="#10b981"
              className={`${compact ? "" : "transition-all duration-200 cursor-pointer"} ${!compact && hoveredIcon === "R-ICO-1" ? "fill-emerald-600" : ""}`}
            />
            <rect
              id="R-ICO-2"
              x="220"
              y="120"
              width="60"
              height="40"
              rx="10"
              fill="#3b82f6"
              className={`${compact ? "" : "transition-all duration-200 cursor-pointer"} ${!compact && hoveredIcon === "R-ICO-2" ? "fill-blue-600" : ""}`}
            />
            <polygon
              id="R-ICO-3"
              points="320,120 340,150 320,180 300,150"
              fill="#a855f7"
              className={`${compact ? "" : "transition-all duration-200 cursor-pointer"} ${!compact && hoveredIcon === "R-ICO-3" ? "fill-purple-600" : ""}`}
            />
          </svg>
        )
    }
  }

  return (
    <div className="space-y-4">
      <Card className={compact ? "border-slate-200" : ""}>
        {showTitle && (
          <CardHeader className={compact ? "pb-2" : ""}>
            <CardTitle className={compact ? "text-base" : ""}>
              {title || "Interactive Scientific Illustration"}
            </CardTitle>
            {!compact && <p className="text-sm text-slate-600">Click on any element to see which icon it represents</p>}
          </CardHeader>
        )}
        <CardContent className={compact ? "p-0" : ""}>
          <div className="relative bg-white border border-slate-200 rounded-lg overflow-hidden">
            <div className={`w-full ${compact ? "h-full" : ""}`}>{renderIllustration()}</div>
            {hoveredIcon && !compact && (
              <div className="absolute top-2 right-2 bg-slate-900 text-white px-2 py-1 rounded text-sm">
                Click to view: {iconData[hoveredIcon]?.name}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {selectedIcon && !compact && (
        <Card className="border-emerald-200 bg-emerald-50">
          <CardContent className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-slate-900">{selectedIcon.name}</h3>
                {selectedIcon.isAiGenerated && <Sparkles className="w-4 h-4 text-purple-600" />}
              </div>
              <button onClick={() => setSelectedIcon(null)} className="text-slate-500 hover:text-slate-700">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex flex-wrap gap-2 mb-3">
              <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">
                {selectedIcon.source}
              </Badge>
              <Badge variant="outline">{selectedIcon.license}</Badge>
              <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                {selectedIcon.entityType}
              </Badge>
              {selectedIcon.isAiGenerated && <Badge className="bg-purple-100 text-purple-700">AI Generated</Badge>}
            </div>
            <p className="text-sm text-slate-600 mb-3">
              This icon represents a {selectedIcon.entityType} sourced from {selectedIcon.source} and is available under
              the {selectedIcon.license} license.
              {selectedIcon.isAiGenerated && " This icon was generated using artificial intelligence."}
            </p>
            {(selectedIcon.goId || selectedIcon.uniprotId) && (
              <div className="flex gap-2">
                {selectedIcon.goId && (
                  <Button size="sm" variant="outline" asChild>
                    <a
                      href={`https://www.ebi.ac.uk/QuickGO/term/${selectedIcon.goId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="w-3 h-3 mr-1" />
                      Gene Ontology: {selectedIcon.goId}
                    </a>
                  </Button>
                )}
                {selectedIcon.uniprotId && (
                  <Button size="sm" variant="outline" asChild>
                    <a
                      href={`https://www.uniprot.org/uniprot/${selectedIcon.uniprotId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="w-3 h-3 mr-1" />
                      UniProt: {selectedIcon.uniprotId}
                    </a>
                  </Button>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}

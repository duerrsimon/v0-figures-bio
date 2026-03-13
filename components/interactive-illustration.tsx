"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { X, Sparkles } from "lucide-react"

interface IconInfo {
  id: string
  name: string
  source: string
  license: "CC0" | "CC BY"
  isAiGenerated: boolean
}

const iconData: Record<string, IconInfo> = {
  "R-ICO-1": {
    id: "R-ICO-1",
    name: "Cell Membrane",
    source: "BioIcons",
    license: "CC BY",
    isAiGenerated: false,
  },
  "R-ICO-2": {
    id: "R-ICO-2",
    name: "Protein Complex",
    source: "NIH BioArt",
    license: "CC0",
    isAiGenerated: false,
  },
  "R-ICO-3": {
    id: "R-ICO-3",
    name: "Signaling Molecule",
    source: "AI Generated",
    license: "CC BY",
    isAiGenerated: true,
  },
  "R-ICO-4": {
    id: "R-ICO-4",
    name: "Receptor",
    source: "BioIcons",
    license: "CC0",
    isAiGenerated: false,
  },
  "R-ICO-5": {
    id: "R-ICO-5",
    name: "Enzyme",
    source: "NIH BioArt",
    license: "CC BY",
    isAiGenerated: false,
  },
  "R-ICO-6": {
    id: "R-ICO-6",
    name: "DNA Strand",
    source: "BioIcons",
    license: "CC0",
    isAiGenerated: false,
  },
}

export function InteractiveIllustration() {
  const [selectedIcon, setSelectedIcon] = useState<IconInfo | null>(null)
  const [hoveredIcon, setHoveredIcon] = useState<string | null>(null)

  const handleIconClick = (iconId: string) => {
    const iconInfo = iconData[iconId]
    if (iconInfo) {
      setSelectedIcon(iconInfo)
    }
  }

  const handleSvgClick = (event: React.MouseEvent<SVGSVGElement>) => {
    const target = event.target as SVGElement
    const iconId = target.id || target.closest('[id^="R-ICO"]')?.id
    if (iconId && iconId.startsWith("R-ICO")) {
      handleIconClick(iconId)
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Interactive Scientific Illustration</CardTitle>
          <p className="text-sm text-slate-600">Click on any element to see which icon it represents</p>
        </CardHeader>
        <CardContent>
          <div className="relative bg-white border border-slate-200 rounded-lg p-4">
            <svg
              width="100%"
              height="400"
              viewBox="0 0 800 400"
              className="cursor-pointer"
              onClick={handleSvgClick}
              onMouseMove={(e) => {
                const target = e.target as SVGElement
                const iconId = target.id || target.closest('[id^="R-ICO"]')?.id
                setHoveredIcon(iconId || null)
              }}
              onMouseLeave={() => setHoveredIcon(null)}
            >
              {/* Cell Membrane */}
              <ellipse
                id="R-ICO-1"
                cx="400"
                cy="200"
                rx="350"
                ry="150"
                fill="none"
                stroke="#10b981"
                strokeWidth="3"
                className={`transition-all duration-200 ${
                  hoveredIcon === "R-ICO-1" ? "stroke-emerald-700 stroke-4" : ""
                }`}
              />

              {/* Protein Complex */}
              <rect
                id="R-ICO-2"
                x="150"
                y="120"
                width="80"
                height="60"
                rx="10"
                fill="#34d399"
                className={`transition-all duration-200 cursor-pointer ${
                  hoveredIcon === "R-ICO-2" ? "fill-emerald-600" : ""
                }`}
              />

              {/* Signaling Molecule */}
              <circle
                id="R-ICO-3"
                cx="300"
                cy="150"
                r="25"
                fill="#a855f7"
                className={`transition-all duration-200 cursor-pointer ${
                  hoveredIcon === "R-ICO-3" ? "fill-purple-600" : ""
                }`}
              />

              {/* Receptor */}
              <polygon
                id="R-ICO-4"
                points="500,100 550,130 550,170 500,200 450,170 450,130"
                fill="#10b981"
                className={`transition-all duration-200 cursor-pointer ${
                  hoveredIcon === "R-ICO-4" ? "fill-emerald-700" : ""
                }`}
              />

              {/* Enzyme */}
              <path
                id="R-ICO-5"
                d="M600 180 Q650 150 700 180 Q650 210 600 180"
                fill="#f59e0b"
                className={`transition-all duration-200 cursor-pointer ${
                  hoveredIcon === "R-ICO-5" ? "fill-amber-600" : ""
                }`}
              />

              {/* DNA Strand */}
              <path
                id="R-ICO-6"
                d="M100 300 Q200 280 300 300 Q400 320 500 300 Q600 280 700 300"
                stroke="#ef4444"
                strokeWidth="4"
                fill="none"
                className={`transition-all duration-200 cursor-pointer ${
                  hoveredIcon === "R-ICO-6" ? "stroke-red-600 stroke-6" : ""
                }`}
              />

              {/* Connection lines */}
              <line x1="230" y1="150" x2="275" y2="150" stroke="#64748b" strokeWidth="2" strokeDasharray="5,5" />
              <line x1="325" y1="150" x2="450" y2="150" stroke="#64748b" strokeWidth="2" strokeDasharray="5,5" />
              <line x1="500" y1="200" x2="500" y2="280" stroke="#64748b" strokeWidth="2" strokeDasharray="5,5" />
            </svg>

            {hoveredIcon && (
              <div className="absolute top-2 right-2 bg-slate-900 text-white px-2 py-1 rounded text-sm">
                Click to view: {iconData[hoveredIcon]?.name}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {selectedIcon && (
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
            <div className="flex flex-wrap gap-2 mb-2">
              <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">
                {selectedIcon.source}
              </Badge>
              <Badge variant="outline">{selectedIcon.license}</Badge>
              {selectedIcon.isAiGenerated && <Badge className="bg-purple-100 text-purple-700">AI Generated</Badge>}
            </div>
            <p className="text-sm text-slate-600">
              This icon is sourced from {selectedIcon.source} and is available under the {selectedIcon.license} license.
              {selectedIcon.isAiGenerated && " This icon was generated using artificial intelligence."}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

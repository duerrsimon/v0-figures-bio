"use client"

import { useState, useEffect, useRef, useCallback, type ReactNode } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Upload,
  Sparkles,
  ClipboardCheck,
  FileText,
  Users,
  ChevronLeft,
  ChevronRight,
  Check,
  MousePointer2,
  ArrowRight,
  X,
  Plus,
  UserPlus,
  FileSearch,
  Loader2,
  Image as ImageIcon,
  Microscope,
  BarChart3,
  FileUp,
  Settings2,
  FlaskConical,
  Database,
  Code2,
  ExternalLink,
  Link2,
} from "lucide-react"
import { illustrations } from "@/lib/data"
import { svgAnnotations, type SvgAnnotation } from "@/lib/svg-annotations"

// ── Demo configurations ──────────────────────────────────────────

// Illustration: GO term annotations from manuscript
interface IllustrationAutoAnnotation {
  goId: string
  goName: string
  confidence: "High" | "Medium"
  sentence: string
}

// Microscopy: WHAT is depicted + HOW it was acquired (from methods)
interface MicroscopyExtracted {
  specimen: { label: string; value: string; sentence: string }[]
  acquisition: { label: string; value: string; sentence: string }[]
}

// Plot: dataset & code provenance
interface PlotDataLink {
  type: "dataset" | "code" | "repository"
  label: string
  description: string
  url: string
  autoDetected: boolean
}

interface DemoConfig {
  key: "illustration" | "microscopy" | "plot"
  label: string
  icon: typeof ImageIcon
  color: string
  selectedColor: string
  illustration: (typeof illustrations)[number]
  figureFileName: string
  figureFileDesc: string
  manuscriptFileName: string
  manuscriptTitle: string
  // Type-specific annotation data
  autoAnnotations?: IllustrationAutoAnnotation[]
  microscopyExtracted?: MicroscopyExtracted
  plotDataLinks?: PlotDataLink[]
}

const DEMO_CONFIGS: DemoConfig[] = [
  {
    key: "illustration",
    label: "Scheme / Illustration",
    icon: ImageIcon,
    color: "text-emerald-600",
    selectedColor: "border-emerald-300 bg-emerald-50 text-emerald-700",
    illustration: illustrations[0], // signal-transduction
    figureFileName: "signal-transduction-pathways.svg",
    figureFileDesc: "SVG vector illustration",
    manuscriptFileName: "mendoza-et-al-2024-mapk-crosstalk.pdf",
    manuscriptTitle: "Crosstalk between MAPK/ERK and PI3K/AKT Pathways in Cancer",
    autoAnnotations: [
      {
        goId: "GO:0007165",
        goName: "Signal Transduction",
        confidence: "High",
        sentence: "The MAPK/ERK signal transduction cascade plays a central role in cell proliferation and differentiation.",
      },
      {
        goId: "GO:0006468",
        goName: "Protein Phosphorylation",
        confidence: "High",
        sentence: "Receptor tyrosine kinases initiate signaling through protein phosphorylation of downstream effectors.",
      },
      {
        goId: "GO:0006915",
        goName: "Apoptotic Process",
        confidence: "Medium",
        sentence: "Dysregulation of these pathways can lead to apoptotic process activation and programmed cell death.",
      },
      {
        goId: "GO:0005886",
        goName: "Plasma Membrane",
        confidence: "High",
        sentence: "Ligand binding at the plasma membrane triggers receptor dimerization and autophosphorylation.",
      },
    ],
  },
  {
    key: "microscopy",
    label: "Microscopy Image",
    icon: Microscope,
    color: "text-blue-600",
    selectedColor: "border-blue-300 bg-blue-50 text-blue-700",
    illustration: illustrations[3], // ecoli-iron-biosensor
    figureFileName: "MDtxR_C102A_24h_250BPD_1_0007.oir",
    figureFileDesc: "Olympus .oir confocal image",
    manuscriptFileName: "iron-biosensor-ecoli-2025.pdf",
    manuscriptTitle: "Genetically Encoded Iron Biosensors for Live-Cell Imaging in E. coli",
    microscopyExtracted: {
      specimen: [
        {
          label: "Organism",
          value: "Escherichia coli BL21(DE3)",
          sentence: "E. coli BL21(DE3) cells were transformed with the pET-MDtxR-C102A biosensor construct.",
        },
        {
          label: "Construct / Label",
          value: "cpsfGFP / LSSmApple dual fluorescent iron biosensor",
          sentence: "The ratiometric biosensor consists of cpsfGFP (iron-sensitive) and LSSmApple (iron-insensitive reference).",
        },
        {
          label: "Treatment",
          value: "250 µM 2,2\u2019-Bipyridine (iron chelator), 24 h",
          sentence: "Cells were treated with 250 µM 2,2\u2019-Bipyridine for 24 hours to deplete intracellular iron.",
        },
        {
          label: "Biological structure",
          value: "Whole bacterial cells, intracellular iron distribution",
          sentence: "Fluorescence signal reports intracellular labile iron pool levels in individual bacterial cells.",
        },
      ],
      acquisition: [
        {
          label: "Instrument",
          value: "Olympus FV3000 confocal microscope",
          sentence: "Images were acquired on an Olympus FV3000 laser scanning confocal microscope.",
        },
        {
          label: "Objective",
          value: "60\u00D7 oil immersion, NA 1.42",
          sentence: "A 60\u00D7 oil immersion objective (PLAPON60XOSC2, NA 1.42) was used for all acquisitions.",
        },
        {
          label: "Channels",
          value: "Ch1: cpsfGFP (Ex 488 nm / Em 500\u2013530 nm), Ch2: LSSmApple (Ex 488 nm / Em 600\u2013700 nm), Ch3: transmitted light",
          sentence: "Three channels were recorded: cpsfGFP fluorescence (500\u2013530 nm), LSSmApple fluorescence (600\u2013700 nm), and transmitted light.",
        },
        {
          label: "Image format",
          value: "1024\u00D71024 px, 12-bit, Olympus .oir",
          sentence: "Images were acquired at 1024\u00D71024 pixel resolution in 12-bit depth and saved in native .oir format.",
        },
        {
          label: "Pixel size / Scale",
          value: "0.103 µm/px (107 nm); scale bar = 10 µm",
          sentence: "Pixel size was 0.103 µm at 60\u00D7 magnification. A 10 µm scale bar is shown in the lower-right corner.",
        },
      ],
    },
  },
  {
    key: "plot",
    label: "Plot / Chart",
    icon: BarChart3,
    color: "text-purple-600",
    selectedColor: "border-purple-300 bg-purple-50 text-purple-700",
    illustration: illustrations[4], // cytokine-expression-barplot
    figureFileName: "cytokine-expression-barplot.svg",
    figureFileDesc: "SVG bar plot from matplotlib",
    manuscriptFileName: "lps-cytokine-raw264-2025.pdf",
    manuscriptTitle: "LPS-induced Pro-inflammatory Cytokine Expression in RAW 264.7 Macrophages",
    plotDataLinks: [
      {
        type: "dataset",
        label: "Raw qPCR data (Ct values)",
        description: "CSV file with raw Ct values for IL-6, TNF-α, IL-1β across 6 biological replicates, control and LPS-treated conditions",
        url: "https://zenodo.org/records/12345",
        autoDetected: true,
      },
      {
        type: "code",
        label: "Analysis script (Python / matplotlib)",
        description: "Python script for ΔΔCt normalization, statistical testing (Student's t-test), and figure generation",
        url: "https://github.com/example/lps-cytokine-analysis",
        autoDetected: true,
      },
      {
        type: "repository",
        label: "Full project repository",
        description: "Complete analysis pipeline including raw data, intermediate files, and all figure scripts",
        url: "https://github.com/example/lps-cytokine-project",
        autoDetected: false,
      },
    ],
  },
]

// Subset of GO terms the user can pick from in the demo
const GO_VOCABULARY = [
  { goId: "GO:0005886", name: "Plasma Membrane" },
  { goId: "GO:0007165", name: "Signal Transduction" },
  { goId: "GO:0004872", name: "Receptor Activity" },
  { goId: "GO:0006468", name: "Protein Phosphorylation" },
  { goId: "GO:0007049", name: "Cell Cycle" },
  { goId: "GO:0023052", name: "Signaling" },
  { goId: "GO:0006915", name: "Apoptotic Process" },
  { goId: "GO:0016310", name: "Phosphorylation" },
  { goId: "GO:0035556", name: "Intracellular Signal Transduction" },
  { goId: "GO:0006955", name: "Immune Response" },
]

const RELATION_TYPES = [
  "activates",
  "inhibits",
  "phosphorylates",
  "binds",
  "transcribes",
  "releases",
] as const

const steps = [
  {
    icon: Upload,
    title: "Upload figure & manuscript",
    description: "Start with your figure and the accompanying manuscript PDF",
  },
  {
    icon: FileSearch,
    title: "Auto-extraction",
    description: "Metadata and annotations auto-extracted from manuscript",
  },
  {
    icon: Sparkles,
    title: "Refine & complete",
    description: "Verify, correct, and add missing information",
  },
  {
    icon: ClipboardCheck,
    title: "Define relations",
    description: "Click an arrow tool, then source → target to create relations",
  },
  {
    icon: FileText,
    title: "Independent publication",
    description: "Figure published independently — citable & reusable",
  },
  {
    icon: Users,
    title: "Nominate reviewers",
    description: "Invite domain scientists to peer-review your figure",
  },
]

// ── Interactive SVG for annotation steps ──────────────────────────

interface AnnotationEntry {
  elementLabel: string
  goId: string
  goName: string
  isAuto?: boolean
}

interface RelationEntry {
  source: string
  target: string
  relationType: string
}

function AnnotatableSvg({
  mode,
  onElementClick,
  highlightedElements,
  demoConfig,
}: {
  mode: "annotate" | "relation-source" | "relation-target" | "view"
  onElementClick: (annotation: SvgAnnotation) => void
  highlightedElements: Set<string>
  demoConfig: DemoConfig
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [svgContent, setSvgContent] = useState<string | null>(null)
  const [hoveredName, setHoveredName] = useState<string | null>(null)

  const demoAnnotations = svgAnnotations[demoConfig.illustration.id] || []

  useEffect(() => {
    const svgPath = demoConfig.illustration.svgPath
    if (!svgPath) return
    fetch(svgPath)
      .then((res) => res.text())
      .then(setSvgContent)
      .catch(() => {})
  }, [demoConfig])

  const findAnnotation = useCallback(
    (element: Element): SvgAnnotation | null => {
      const classList = element.getAttribute("class") || ""
      for (const a of demoAnnotations) {
        if (classList.includes(a.cssClass)) return a
      }
      const parent = element.parentElement
      if (parent && parent !== containerRef.current) return findAnnotation(parent)
      return null
    },
    [demoAnnotations],
  )

  useEffect(() => {
    const container = containerRef.current
    if (!container || !svgContent) return

    container.innerHTML = svgContent
    const svgEl = container.querySelector("svg")
    if (!svgEl) return

    if (!svgEl.getAttribute("viewBox")) {
      const w = svgEl.getAttribute("width") || "800"
      const h = svgEl.getAttribute("height") || "600"
      svgEl.setAttribute("viewBox", `0 0 ${parseFloat(w)} ${parseFloat(h)}`)
    }
    svgEl.removeAttribute("width")
    svgEl.removeAttribute("height")
    svgEl.setAttribute("preserveAspectRatio", "xMidYMid meet")

    const annotatedEls = container.querySelectorAll(
      '[class*="go-"], [class*="uniprot-"], [class*="rel-"]',
    )

    const handleClick = (e: Event) => {
      e.stopPropagation()
      const a = findAnnotation(e.currentTarget as Element)
      if (a) onElementClick(a)
    }

    const handleEnter = (e: Event) => {
      const a = findAnnotation(e.currentTarget as Element)
      if (a) {
        setHoveredName(a.name)
        ;(e.currentTarget as Element).classList.add("go-highlighted")
      }
    }

    const handleLeave = (e: Event) => {
      setHoveredName(null)
      ;(e.currentTarget as Element).classList.remove("go-highlighted")
    }

    annotatedEls.forEach((el) => {
      el.addEventListener("click", handleClick)
      el.addEventListener("mouseenter", handleEnter)
      el.addEventListener("mouseleave", handleLeave)
    })

    return () => {
      annotatedEls.forEach((el) => {
        el.removeEventListener("click", handleClick)
        el.removeEventListener("mouseenter", handleEnter)
        el.removeEventListener("mouseleave", handleLeave)
      })
    }
  }, [svgContent, findAnnotation, onElementClick])

  const cursorClass =
    mode === "annotate"
      ? "cursor-crosshair"
      : mode === "relation-source" || mode === "relation-target"
        ? "cursor-pointer"
        : ""

  return (
    <div className="relative">
      <div
        ref={containerRef}
        className={`svg-container w-full border border-slate-200 rounded-lg bg-white overflow-hidden ${cursorClass}`}
      />
      {hoveredName && (
        <div className="absolute top-2 right-2 bg-slate-900 text-white px-2 py-1 rounded text-sm z-10">
          {hoveredName}
        </div>
      )}
      {mode === "annotate" && (
        <div className="absolute bottom-2 left-2 bg-emerald-600 text-white px-2 py-1 rounded text-xs flex items-center gap-1">
          <MousePointer2 className="h-3 w-3" />
          Click an element to annotate
        </div>
      )}
      {mode === "relation-source" && (
        <div className="absolute bottom-2 left-2 bg-blue-600 text-white px-2 py-1 rounded text-xs flex items-center gap-1">
          <MousePointer2 className="h-3 w-3" />
          Click the source element
        </div>
      )}
      {mode === "relation-target" && (
        <div className="absolute bottom-2 left-2 bg-blue-600 text-white px-2 py-1 rounded text-xs flex items-center gap-1">
          <MousePointer2 className="h-3 w-3" />
          Now click the target element
        </div>
      )}
    </div>
  )
}

// ── GO term picker popover ────────────────────────────────────────

function GoTermPicker({
  elementName,
  onSelect,
  onCancel,
}: {
  elementName: string
  onSelect: (goId: string, goName: string) => void
  onCancel: () => void
}) {
  const [filter, setFilter] = useState("")
  const filtered = GO_VOCABULARY.filter(
    (g) =>
      g.name.toLowerCase().includes(filter.toLowerCase()) ||
      g.goId.toLowerCase().includes(filter.toLowerCase()),
  )

  return (
    <div className="rounded-lg border border-emerald-200 bg-white p-3 shadow-sm space-y-2">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-800">
          Link &ldquo;{elementName}&rdquo; to GO term
        </p>
        <button onClick={onCancel} className="text-slate-400 hover:text-slate-600">
          <X className="h-4 w-4" />
        </button>
      </div>
      <input
        type="text"
        placeholder="Search GO terms…"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="w-full rounded border border-slate-200 px-2 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-400"
        autoFocus
      />
      <div className="max-h-36 overflow-y-auto space-y-0.5">
        {filtered.map((g) => (
          <button
            key={g.goId}
            onClick={() => onSelect(g.goId, g.name)}
            className="w-full text-left px-2 py-1.5 text-sm rounded hover:bg-emerald-50 flex items-center justify-between"
          >
            <span className="text-slate-700">{g.name}</span>
            <span className="text-xs text-slate-400 font-mono">{g.goId}</span>
          </button>
        ))}
        {filtered.length === 0 && (
          <p className="text-xs text-slate-400 py-2 text-center">No matching terms</p>
        )}
      </div>
    </div>
  )
}

// ── Figure preview ───────────────────────────────────────────────

function FigurePreview({ demoConfig }: { demoConfig: DemoConfig }) {
  const demo = demoConfig.illustration
  if (demo.svgPath) {
    return (
      <img src={demo.svgPath} alt={demo.title} className="w-full h-48 object-contain rounded" />
    )
  }
  if (demo.imagePath) {
    return (
      <img src={demo.imagePath} alt={demo.title} className="w-full h-48 object-contain rounded" />
    )
  }
  const Icon = demoConfig.icon
  const bgColor = demoConfig.key === "microscopy" ? "bg-blue-100" : "bg-purple-100"
  const iconColor = demoConfig.key === "microscopy" ? "text-blue-300" : "text-purple-300"
  return (
    <div className={`w-full h-48 rounded flex flex-col items-center justify-center ${bgColor}`}>
      <Icon className={`w-16 h-16 ${iconColor}`} />
      <p className="text-xs text-slate-500 mt-2">{demoConfig.figureFileDesc}</p>
    </div>
  )
}

// ── Step content components ───────────────────────────────────────

function StepUpload({ demoConfig }: { demoConfig: DemoConfig }) {
  const demo = demoConfig.illustration
  const Icon = demoConfig.icon

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Figure upload zone */}
        <div className="rounded-lg border-2 border-dashed border-emerald-300 bg-emerald-50/50 p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-10 w-10 rounded-lg bg-emerald-100 flex items-center justify-center">
              <Icon className="h-5 w-5 text-emerald-600" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-slate-800 truncate">
                {demoConfig.figureFileName}
              </p>
              <p className="text-xs text-slate-500">{demoConfig.figureFileDesc}</p>
            </div>
            <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200 shrink-0">
              Ready
            </Badge>
          </div>
          <div className="border border-slate-200 rounded bg-white p-1">
            <FigurePreview demoConfig={demoConfig} />
          </div>
        </div>

        {/* Manuscript PDF upload zone */}
        <div className="rounded-lg border-2 border-dashed border-blue-300 bg-blue-50/50 p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center">
              <FileUp className="h-5 w-5 text-blue-600" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-slate-800 truncate">
                {demoConfig.manuscriptFileName}
              </p>
              <p className="text-xs text-slate-500">PDF manuscript</p>
            </div>
            <Badge className="bg-blue-100 text-blue-700 border-blue-200 shrink-0">
              Ready
            </Badge>
          </div>
          <div className="w-full rounded border border-slate-200 bg-white p-4 space-y-3">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-red-500" />
              <span className="text-sm font-medium text-slate-700">PDF</span>
            </div>
            <p className="text-sm font-medium text-slate-800">{demoConfig.manuscriptTitle}</p>
            <p className="text-xs text-slate-500">
              {demo.authorDetails.map((a) => a.name).join(", ")}
            </p>
            <div className="space-y-1.5 pt-2 border-t border-slate-100">
              <div className="h-2 bg-slate-100 rounded w-full" />
              <div className="h-2 bg-slate-100 rounded w-11/12" />
              <div className="h-2 bg-slate-100 rounded w-full" />
              <div className="h-2 bg-slate-100 rounded w-9/12" />
              <div className="h-2 bg-slate-100 rounded w-full" />
              <div className="h-2 bg-slate-100 rounded w-10/12" />
              <div className="h-2 bg-slate-100 rounded w-full" />
              <div className="h-2 bg-slate-100 rounded w-7/12" />
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-2 flex items-center gap-1">
            <Sparkles className="h-3 w-3 text-blue-500" />
            {demoConfig.key === "illustration" && "Text extracted from PDF for automatic GO term detection"}
            {demoConfig.key === "microscopy" && "Methods section parsed for specimen & acquisition metadata"}
            {demoConfig.key === "plot" && "References parsed for dataset & code repository links"}
          </p>
        </div>
      </div>
    </div>
  )
}

// ── Auto-extraction step (type-specific) ─────────────────────────

function StepAutoAnnotate({ demoConfig }: { demoConfig: DemoConfig }) {
  const [progress, setProgress] = useState(0)
  const [complete, setComplete] = useState(false)

  useEffect(() => {
    setProgress(0)
    setComplete(false)
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setComplete(true)
          return 100
        }
        return prev + 5
      })
    }, 100)
    return () => clearInterval(interval)
  }, [demoConfig.key])

  if (!complete) {
    const loadingLabel =
      demoConfig.key === "microscopy"
        ? "Parsing methods section for imaging metadata…"
        : demoConfig.key === "plot"
          ? "Scanning manuscript for dataset & code references…"
          : "Analyzing manuscript PDF…"

    const subLabel =
      demoConfig.key === "microscopy"
        ? "Extracting specimen details and acquisition settings"
        : demoConfig.key === "plot"
          ? "Matching DOIs, repository URLs, and data accession IDs"
          : "Extracting text and matching terms against Gene Ontology vocabulary"

    return (
      <div className="space-y-4 py-8">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 text-emerald-600 animate-spin" />
          <p className="text-sm font-medium text-slate-700">{loadingLabel}</p>
        </div>
        <div className="w-full max-w-md mx-auto bg-slate-200 rounded-full h-2">
          <div
            className="bg-emerald-500 h-2 rounded-full transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-xs text-slate-500 text-center">{subLabel}</p>
      </div>
    )
  }

  // ── Illustration: GO terms ──
  if (demoConfig.key === "illustration" && demoConfig.autoAnnotations) {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg p-3">
          <Check className="h-4 w-4" />
          <span className="font-medium">{demoConfig.autoAnnotations.length} GO terms auto-detected from manuscript</span>
        </div>
        <div className="space-y-3">
          {demoConfig.autoAnnotations.map((ann, i) => (
            <div key={i} className="rounded-lg border border-slate-200 bg-white p-3 space-y-2">
              <div className="flex items-center gap-2 flex-wrap">
                <Sparkles className="h-4 w-4 text-emerald-500" />
                <Badge className="bg-emerald-100 text-emerald-700 border-0 text-xs">Auto-detected</Badge>
                <Badge variant="outline" className="text-xs font-mono">{ann.goId}</Badge>
                <span className="text-sm font-medium text-slate-800">{ann.goName}</span>
                <Badge
                  variant="secondary"
                  className={`ml-auto text-xs ${ann.confidence === "High" ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"}`}
                >
                  {ann.confidence}
                </Badge>
              </div>
              <p className="text-xs text-slate-500 pl-6 italic">&ldquo;{ann.sentence}&rdquo;</p>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // ── Microscopy: specimen + acquisition metadata ──
  if (demoConfig.key === "microscopy" && demoConfig.microscopyExtracted) {
    const { specimen, acquisition } = demoConfig.microscopyExtracted
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-blue-700 bg-blue-50 border border-blue-200 rounded-lg p-3">
          <Check className="h-4 w-4" />
          <span className="font-medium">
            Specimen details and acquisition settings extracted from Methods section
          </span>
        </div>

        {/* WHAT is depicted */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <FlaskConical className="h-4 w-4 text-blue-600" />
            <p className="text-sm font-semibold text-slate-800">What is depicted</p>
          </div>
          <div className="space-y-2">
            {specimen.map((item, i) => (
              <div key={i} className="rounded-lg border border-slate-200 bg-white p-3 space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <Sparkles className="h-3.5 w-3.5 text-blue-500" />
                  <Badge className="bg-blue-100 text-blue-700 border-0 text-xs">Auto-extracted</Badge>
                  <span className="text-xs font-medium text-slate-500 uppercase">{item.label}</span>
                </div>
                <p className="text-sm font-medium text-slate-800 pl-5">{item.value}</p>
                <p className="text-xs text-slate-500 pl-5 italic">&ldquo;{item.sentence}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>

        {/* HOW it was acquired */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Settings2 className="h-4 w-4 text-blue-600" />
            <p className="text-sm font-semibold text-slate-800">How it was acquired</p>
          </div>
          <div className="space-y-2">
            {acquisition.map((item, i) => (
              <div key={i} className="rounded-lg border border-slate-200 bg-white p-3 space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <Sparkles className="h-3.5 w-3.5 text-blue-500" />
                  <Badge className="bg-blue-100 text-blue-700 border-0 text-xs">Auto-extracted</Badge>
                  <span className="text-xs font-medium text-slate-500 uppercase">{item.label}</span>
                </div>
                <p className="text-sm font-medium text-slate-800 pl-5">{item.value}</p>
                <p className="text-xs text-slate-500 pl-5 italic">&ldquo;{item.sentence}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // ── Plot: dataset & code links ──
  if (demoConfig.key === "plot" && demoConfig.plotDataLinks) {
    const autoCount = demoConfig.plotDataLinks.filter((l) => l.autoDetected).length
    const TYPE_ICONS = { dataset: Database, code: Code2, repository: ExternalLink }
    const TYPE_COLORS = {
      dataset: "bg-purple-100 text-purple-700",
      code: "bg-amber-100 text-amber-700",
      repository: "bg-slate-100 text-slate-700",
    }

    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-purple-700 bg-purple-50 border border-purple-200 rounded-lg p-3">
          <Check className="h-4 w-4" />
          <span className="font-medium">
            {autoCount} dataset / code {autoCount === 1 ? "link" : "links"} auto-detected from manuscript
          </span>
        </div>

        <p className="text-sm text-slate-600">
          Link the data and code that produced this figure so reviewers and readers can reproduce it.
        </p>

        <div className="space-y-3">
          {demoConfig.plotDataLinks.map((link, i) => {
            const LinkIcon = TYPE_ICONS[link.type]
            return (
              <div key={i} className="rounded-lg border border-slate-200 bg-white p-3 space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <LinkIcon className="h-4 w-4 text-purple-500" />
                  {link.autoDetected ? (
                    <Badge className="bg-purple-100 text-purple-700 border-0 text-xs">Auto-detected</Badge>
                  ) : (
                    <Badge variant="outline" className="text-xs text-slate-500">Manual</Badge>
                  )}
                  <Badge variant="secondary" className={`text-xs ${TYPE_COLORS[link.type]}`}>
                    {link.type === "dataset" ? "Dataset" : link.type === "code" ? "Code" : "Repository"}
                  </Badge>
                  <span className="text-sm font-medium text-slate-800">{link.label}</span>
                </div>
                <p className="text-xs text-slate-600 pl-6">{link.description}</p>
                <div className="flex items-center gap-1.5 pl-6">
                  <Link2 className="h-3 w-3 text-purple-500" />
                  <span className="text-xs text-purple-600 font-mono truncate">{link.url}</span>
                </div>
              </div>
            )
          })}
        </div>

        <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-3 flex items-center gap-2 text-sm text-slate-500">
          <Plus className="h-4 w-4" />
          <span>Add another dataset, code repository, or notebook link…</span>
        </div>
      </div>
    )
  }

  return null
}

// ── Refine step (type-specific) ──────────────────────────────────

function StepRefineAnnotations({ demoConfig }: { demoConfig: DemoConfig }) {
  // ── Illustration: interactive SVG + GO term refinement ──
  if (demoConfig.key === "illustration" && demoConfig.autoAnnotations) {
    return <StepRefineIllustration demoConfig={demoConfig} />
  }

  // ── Microscopy: editable metadata table ──
  if (demoConfig.key === "microscopy" && demoConfig.microscopyExtracted) {
    return <StepRefineMicroscopy demoConfig={demoConfig} />
  }

  // ── Plot: editable data links ──
  if (demoConfig.key === "plot" && demoConfig.plotDataLinks) {
    return <StepRefinePlot demoConfig={demoConfig} />
  }

  return null
}

function StepRefineIllustration({ demoConfig }: { demoConfig: DemoConfig }) {
  const [annotations, setAnnotations] = useState<AnnotationEntry[]>(
    (demoConfig.autoAnnotations || []).map((a) => ({
      elementLabel: a.goName,
      goId: a.goId,
      goName: a.goName,
      isAuto: true,
    })),
  )
  const [pendingElement, setPendingElement] = useState<string | null>(null)

  const handleElementClick = useCallback((a: SvgAnnotation) => {
    if (a.type === "relation") return
    setPendingElement(a.name)
  }, [])

  const handleGoSelect = (goId: string, goName: string) => {
    if (!pendingElement) return
    setAnnotations((prev) => [...prev, { elementLabel: pendingElement, goId, goName }])
    setPendingElement(null)
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-sm text-blue-700 bg-blue-50 border border-blue-200 rounded-lg p-3">
        <Sparkles className="h-4 w-4" />
        <span>{(demoConfig.autoAnnotations || []).length} annotations auto-detected. Click elements to add more or correct.</span>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3">
          <AnnotatableSvg
            mode="annotate"
            onElementClick={handleElementClick}
            highlightedElements={new Set(annotations.map((a) => a.elementLabel))}
            demoConfig={demoConfig}
          />
        </div>
        <div className="lg:col-span-2 space-y-3">
          {pendingElement ? (
            <GoTermPicker
              elementName={pendingElement}
              onSelect={handleGoSelect}
              onCancel={() => setPendingElement(null)}
            />
          ) : (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="text-sm text-slate-600">
                Click any protein, structure, or process in the illustration to link it with a Gene Ontology term.
              </p>
            </div>
          )}
          {annotations.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Linked annotations</p>
              {annotations.map((a, i) => (
                <div key={i} className="flex items-center gap-2 text-sm py-1.5 px-2 rounded bg-white border border-slate-100">
                  <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  <span className="font-medium text-slate-700">{a.elementLabel}</span>
                  <ArrowRight className="h-3 w-3 text-slate-300" />
                  <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 text-[10px]">{a.goId}</Badge>
                  <span className="text-xs text-slate-500 truncate">{a.goName}</span>
                  {a.isAuto && (
                    <Badge className="bg-blue-100 text-blue-600 border-0 text-[9px] ml-auto">Auto</Badge>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function StepRefineMicroscopy({ demoConfig }: { demoConfig: DemoConfig }) {
  const meta = demoConfig.microscopyExtracted!

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-sm text-blue-700 bg-blue-50 border border-blue-200 rounded-lg p-3">
        <Settings2 className="h-4 w-4" />
        <span>Review and correct the auto-extracted metadata. Edit any field below.</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Image preview */}
        <div className="border border-slate-200 rounded-lg bg-white p-3">
          <FigurePreview demoConfig={demoConfig} />
        </div>

        {/* Editable metadata */}
        <div className="space-y-4">
          {/* Specimen fields */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <FlaskConical className="h-4 w-4 text-blue-600" />
              <p className="text-xs font-semibold text-slate-700 uppercase tracking-wide">Specimen</p>
            </div>
            <div className="space-y-2">
              {meta.specimen.map((item, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-slate-500">{item.label}</label>
                  <input
                    type="text"
                    defaultValue={item.value}
                    className="rounded border border-slate-200 px-2.5 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400 bg-white"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Acquisition fields */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Settings2 className="h-4 w-4 text-blue-600" />
              <p className="text-xs font-semibold text-slate-700 uppercase tracking-wide">Acquisition</p>
            </div>
            <div className="space-y-2">
              {meta.acquisition.map((item, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-slate-500">{item.label}</label>
                  <input
                    type="text"
                    defaultValue={item.value}
                    className="rounded border border-slate-200 px-2.5 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400 bg-white"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function StepRefinePlot({ demoConfig }: { demoConfig: DemoConfig }) {
  const links = demoConfig.plotDataLinks!

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-sm text-purple-700 bg-purple-50 border border-purple-200 rounded-lg p-3">
        <Database className="h-4 w-4" />
        <span>Verify links and add any missing dataset or code references.</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Figure preview */}
        <div className="border border-slate-200 rounded-lg bg-white p-3">
          <FigurePreview demoConfig={demoConfig} />
        </div>

        {/* Editable links */}
        <div className="space-y-3">
          {links.map((link, i) => {
            const TYPE_ICONS = { dataset: Database, code: Code2, repository: ExternalLink }
            const LinkIcon = TYPE_ICONS[link.type]
            return (
              <div key={i} className="rounded-lg border border-slate-200 bg-white p-3 space-y-2">
                <div className="flex items-center gap-2">
                  <LinkIcon className="h-4 w-4 text-purple-500" />
                  <Badge variant="secondary" className="text-xs bg-purple-100 text-purple-700">
                    {link.type === "dataset" ? "Dataset" : link.type === "code" ? "Code" : "Repository"}
                  </Badge>
                  {link.autoDetected && (
                    <Badge className="bg-purple-100 text-purple-700 border-0 text-[9px]">Auto</Badge>
                  )}
                </div>
                <div className="space-y-1.5">
                  <div className="flex flex-col gap-0.5">
                    <label className="text-xs font-medium text-slate-500">Label</label>
                    <input
                      type="text"
                      defaultValue={link.label}
                      className="rounded border border-slate-200 px-2.5 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-400"
                    />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <label className="text-xs font-medium text-slate-500">URL</label>
                    <input
                      type="url"
                      defaultValue={link.url}
                      className="rounded border border-slate-200 px-2.5 py-1.5 text-sm font-mono focus:outline-none focus:ring-1 focus:ring-purple-400"
                    />
                  </div>
                </div>
              </div>
            )
          })}

          <button className="w-full rounded-lg border border-dashed border-slate-300 bg-slate-50 p-3 flex items-center justify-center gap-2 text-sm text-slate-500 hover:bg-slate-100 transition-colors">
            <Plus className="h-4 w-4" />
            Add dataset, code, or notebook link
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Relations step (type-specific) ───────────────────────────────

function StepRelations({ demoConfig }: { demoConfig: DemoConfig }) {
  if (demoConfig.key === "plot") return <StepRelationsPlot demoConfig={demoConfig} />
  if (demoConfig.key === "microscopy") return <StepRelationsMicroscopy demoConfig={demoConfig} />
  return <StepRelationsIllustration demoConfig={demoConfig} />
}

// Illustration: source → target molecular relations
function StepRelationsIllustration({ demoConfig }: { demoConfig: DemoConfig }) {
  const [relations, setRelations] = useState<RelationEntry[]>([])
  const [relMode, setRelMode] = useState<"idle" | "pick-source" | "pick-target">("idle")
  const [selectedType, setSelectedType] = useState<string>("")
  const [selectedSource, setSelectedSource] = useState<string>("")

  const handleElementClick = useCallback(
    (a: SvgAnnotation) => {
      if (a.type === "relation") return
      if (relMode === "pick-source") {
        setSelectedSource(a.name)
        setRelMode("pick-target")
      } else if (relMode === "pick-target") {
        setRelations((prev) => [...prev, { source: selectedSource, target: a.name, relationType: selectedType }])
        setRelMode("idle"); setSelectedType(""); setSelectedSource("")
      }
    },
    [relMode, selectedSource, selectedType],
  )

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
      <div className="lg:col-span-3">
        <AnnotatableSvg
          mode={relMode === "pick-source" ? "relation-source" : relMode === "pick-target" ? "relation-target" : "view"}
          onElementClick={handleElementClick}
          highlightedElements={new Set()}
          demoConfig={demoConfig}
        />
      </div>
      <div className="lg:col-span-2 space-y-3">
        {relMode === "idle" && (
          <div className="space-y-2">
            <p className="text-sm text-slate-600">Pick a relation type, then click source → target in the illustration.</p>
            <div className="flex flex-wrap gap-1.5">
              {RELATION_TYPES.map((rt) => (
                <button key={rt} onClick={() => { setSelectedType(rt); setRelMode("pick-source") }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border border-blue-200 text-blue-700 bg-blue-50 hover:bg-blue-100 transition-colors cursor-pointer">
                  <Plus className="h-3 w-3" />{rt}
                </button>
              ))}
            </div>
          </div>
        )}
        {relMode === "pick-source" && (
          <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm text-blue-700">
            <p className="font-medium">Relation: {selectedType}</p>
            <p className="text-xs mt-1">Click the <strong>source</strong> element.</p>
            <Button variant="ghost" size="sm" className="mt-2 text-xs" onClick={() => setRelMode("idle")}>Cancel</Button>
          </div>
        )}
        {relMode === "pick-target" && (
          <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm text-blue-700">
            <p className="font-medium">{selectedSource} <span className="text-blue-400">{selectedType}</span> →</p>
            <p className="text-xs mt-1">Now click the <strong>target</strong> element.</p>
            <Button variant="ghost" size="sm" className="mt-2 text-xs" onClick={() => setRelMode("idle")}>Cancel</Button>
          </div>
        )}
        {relations.length > 0 && (
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Defined relations</p>
            {relations.map((r, i) => (
              <div key={i} className="flex items-center gap-2 text-sm py-1.5 px-2 rounded bg-white border border-slate-100">
                <span className="font-medium text-slate-700">{r.source}</span>
                <Badge variant="secondary" className="text-[10px] bg-blue-100 text-blue-700">{r.relationType}</Badge>
                <ArrowRight className="h-3 w-3 text-slate-300" />
                <span className="font-medium text-slate-700">{r.target}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// Microscopy: spatial relations between structures in the image
const MICROSCOPY_RELATION_TYPES = [
  "co-localizes with",
  "is adjacent to",
  "surrounds",
  "overlaps with",
  "is contained in",
] as const

const MICROSCOPY_STRUCTURES = [
  "cpsfGFP signal",
  "LSSmApple signal",
  "Bacterial cell body",
  "Cell pole",
  "Cytoplasm",
  "Membrane",
]

function StepRelationsMicroscopy({ demoConfig }: { demoConfig: DemoConfig }) {
  const [relations, setRelations] = useState<RelationEntry[]>([
    { source: "cpsfGFP signal", target: "LSSmApple signal", relationType: "co-localizes with" },
  ])
  const [addingRelation, setAddingRelation] = useState(false)
  const [newSource, setNewSource] = useState("")
  const [newTarget, setNewTarget] = useState("")
  const [newType, setNewType] = useState("")

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div className="border border-slate-200 rounded-lg bg-white p-3">
        <FigurePreview demoConfig={demoConfig} />
      </div>
      <div className="space-y-3">
        <p className="text-sm text-slate-600">
          Define spatial relationships between structures visible in the image.
        </p>

        {/* Existing relations */}
        {relations.length > 0 && (
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Spatial relations</p>
            {relations.map((r, i) => (
              <div key={i} className="flex items-center gap-2 text-sm py-2 px-2.5 rounded bg-white border border-slate-100">
                <span className="font-medium text-slate-700">{r.source}</span>
                <Badge variant="secondary" className="text-[10px] bg-blue-100 text-blue-700">{r.relationType}</Badge>
                <ArrowRight className="h-3 w-3 text-slate-300" />
                <span className="font-medium text-slate-700">{r.target}</span>
                <button onClick={() => setRelations(relations.filter((_, j) => j !== i))} className="ml-auto text-slate-400 hover:text-slate-600">
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Add new relation */}
        {addingRelation ? (
          <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 space-y-2">
            <p className="text-xs font-medium text-blue-700">New spatial relation</p>
            <div className="grid grid-cols-3 gap-2">
              <select value={newSource} onChange={(e) => setNewSource(e.target.value)}
                className="rounded border border-slate-200 px-2 py-1.5 text-xs bg-white focus:outline-none focus:ring-1 focus:ring-blue-400">
                <option value="">Source…</option>
                {MICROSCOPY_STRUCTURES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <select value={newType} onChange={(e) => setNewType(e.target.value)}
                className="rounded border border-slate-200 px-2 py-1.5 text-xs bg-white focus:outline-none focus:ring-1 focus:ring-blue-400">
                <option value="">Relation…</option>
                {MICROSCOPY_RELATION_TYPES.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
              <select value={newTarget} onChange={(e) => setNewTarget(e.target.value)}
                className="rounded border border-slate-200 px-2 py-1.5 text-xs bg-white focus:outline-none focus:ring-1 focus:ring-blue-400">
                <option value="">Target…</option>
                {MICROSCOPY_STRUCTURES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="flex gap-2">
              <Button size="sm" className="text-xs bg-blue-600 hover:bg-blue-700 text-white"
                disabled={!newSource || !newTarget || !newType}
                onClick={() => {
                  setRelations((prev) => [...prev, { source: newSource, target: newTarget, relationType: newType }])
                  setNewSource(""); setNewTarget(""); setNewType(""); setAddingRelation(false)
                }}>
                Add
              </Button>
              <Button variant="ghost" size="sm" className="text-xs" onClick={() => setAddingRelation(false)}>Cancel</Button>
            </div>
          </div>
        ) : (
          <button onClick={() => setAddingRelation(true)}
            className="w-full rounded-lg border border-dashed border-slate-300 bg-slate-50 p-2.5 flex items-center justify-center gap-2 text-xs text-slate-500 hover:bg-slate-100 transition-colors">
            <Plus className="h-3.5 w-3.5" /> Add spatial relation
          </button>
        )}
      </div>
    </div>
  )
}

// Plot: statistical comparisons between conditions
interface StatComparison {
  measure: string
  conditionA: string
  conditionB: string
  test: string
  pValue: string
  significance: string
}

const PLOT_COMPARISONS: StatComparison[] = [
  { measure: "IL-6 mRNA expression", conditionA: "Control", conditionB: "LPS (100 ng/mL)", test: "Student's t-test", pValue: "< 0.001", significance: "***" },
  { measure: "TNF-α mRNA expression", conditionA: "Control", conditionB: "LPS (100 ng/mL)", test: "Student's t-test", pValue: "= 0.031", significance: "*" },
  { measure: "IL-1β mRNA expression", conditionA: "Control", conditionB: "LPS (100 ng/mL)", test: "Student's t-test", pValue: "= 0.001", significance: "**" },
]

function StepRelationsPlot({ demoConfig }: { demoConfig: DemoConfig }) {
  const [comparisons, setComparisons] = useState<StatComparison[]>(PLOT_COMPARISONS)
  const [adding, setAdding] = useState(false)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div className="border border-slate-200 rounded-lg bg-white p-3">
        <FigurePreview demoConfig={demoConfig} />
      </div>
      <div className="space-y-3">
        <p className="text-sm text-slate-600">
          Define the statistical comparisons shown in this figure. Which measures differ significantly between which conditions?
        </p>

        {/* Auto-detected comparisons */}
        <div className="flex items-center gap-2 text-sm text-purple-700 bg-purple-50 border border-purple-200 rounded-lg p-2.5">
          <Sparkles className="h-4 w-4" />
          <span className="font-medium text-xs">{comparisons.length} comparisons auto-detected from figure annotations</span>
        </div>

        <div className="space-y-2">
          {comparisons.map((c, i) => (
            <div key={i} className="rounded-lg border border-slate-200 bg-white p-3 space-y-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-medium text-slate-800">{c.measure}</span>
                <Badge variant="secondary" className={`text-xs ml-auto ${
                  c.significance === "***" ? "bg-green-100 text-green-700"
                    : c.significance === "**" ? "bg-emerald-100 text-emerald-700"
                    : c.significance === "*" ? "bg-amber-100 text-amber-700"
                    : "bg-slate-100 text-slate-600"
                }`}>
                  p {c.pValue} ({c.significance})
                </Badge>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Badge variant="outline" className="border-slate-300 text-slate-600">{c.conditionA}</Badge>
                <span className="text-slate-400">vs.</span>
                <Badge variant="outline" className="border-slate-300 text-slate-600">{c.conditionB}</Badge>
                <span className="text-slate-400 ml-auto">{c.test}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Add new comparison */}
        {adding ? (
          <div className="rounded-lg border border-purple-200 bg-purple-50 p-3 space-y-2">
            <p className="text-xs font-medium text-purple-700">New statistical comparison</p>
            <input type="text" placeholder="Measure (e.g. TNF-α protein level)"
              className="w-full rounded border border-slate-200 px-2.5 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-400" />
            <div className="grid grid-cols-2 gap-2">
              <input type="text" placeholder="Condition A (e.g. Control)"
                className="rounded border border-slate-200 px-2.5 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-400" />
              <input type="text" placeholder="Condition B (e.g. Treatment)"
                className="rounded border border-slate-200 px-2.5 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-400" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <select className="rounded border border-slate-200 px-2.5 py-1.5 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-purple-400">
                <option>Student&apos;s t-test</option>
                <option>Welch&apos;s t-test</option>
                <option>Mann-Whitney U</option>
                <option>One-way ANOVA</option>
                <option>Kruskal-Wallis</option>
              </select>
              <input type="text" placeholder="p-value (e.g. < 0.05)"
                className="rounded border border-slate-200 px-2.5 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-purple-400" />
            </div>
            <div className="flex gap-2">
              <Button size="sm" className="text-xs bg-purple-600 hover:bg-purple-700 text-white" onClick={() => setAdding(false)}>Add</Button>
              <Button variant="ghost" size="sm" className="text-xs" onClick={() => setAdding(false)}>Cancel</Button>
            </div>
          </div>
        ) : (
          <button onClick={() => setAdding(true)}
            className="w-full rounded-lg border border-dashed border-slate-300 bg-slate-50 p-2.5 flex items-center justify-center gap-2 text-xs text-slate-500 hover:bg-slate-100 transition-colors">
            <Plus className="h-3.5 w-3.5" /> Add statistical comparison
          </button>
        )}
      </div>
    </div>
  )
}

function StepPublication({ demoConfig }: { demoConfig: DemoConfig }) {
  const demo = demoConfig.illustration
  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-600">Your figure will be independently published and citable:</p>
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2">
        <p className="text-sm font-semibold text-slate-800">{demo.title}</p>
        <p className="text-xs text-slate-600">
          {demo.authorDetails.map((a) => a.name).join(", ")} &middot; {demo.discipline}
        </p>
        <div className="flex items-center gap-2 pt-1">
          <Badge variant="outline" className="text-xs">{demo.license}</Badge>
          <span className="text-xs text-slate-500">DOI: 10.xxxxx/figures.bio.{demo.id}</span>
        </div>
        <p className="text-xs text-slate-500 pt-1">
          {demo.iconCount} annotated components &middot; Created {demo.createdDate}
        </p>
      </div>
    </div>
  )
}

function StepReview() {
  const [reviewers, setReviewers] = useState([{ name: "", email: "" }])

  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-600">
        Nominate domain scientists to peer-review your figure. Two independent reviews are required for peer-reviewed status.
      </p>
      <div className="space-y-2">
        {reviewers.map((r, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="flex-1 grid grid-cols-2 gap-2">
              <input
                type="text" placeholder="Reviewer name" value={r.name}
                onChange={(e) => { const next = [...reviewers]; next[i] = { ...next[i], name: e.target.value }; setReviewers(next) }}
                className="rounded border border-slate-200 px-2 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-400"
              />
              <input
                type="email" placeholder="Email" value={r.email}
                onChange={(e) => { const next = [...reviewers]; next[i] = { ...next[i], email: e.target.value }; setReviewers(next) }}
                className="rounded border border-slate-200 px-2 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-400"
              />
            </div>
            {reviewers.length > 1 && (
              <button onClick={() => setReviewers(reviewers.filter((_, j) => j !== i))} className="text-slate-400 hover:text-slate-600">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        ))}
        <Button variant="outline" size="sm" onClick={() => setReviewers([...reviewers, { name: "", email: "" }])} className="text-xs">
          <UserPlus className="h-3 w-3 mr-1" /> Add another reviewer
        </Button>
      </div>
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-2">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="border-amber-200 text-amber-700 bg-amber-50">Awaiting Review</Badge>
          <span className="text-xs text-slate-500">0 of 2 reviews received</span>
        </div>
        <p className="text-xs text-slate-500">
          Reviewers you nominate will receive an invitation email. They can accept or propose changes to your annotations and categorization.
        </p>
      </div>
    </div>
  )
}

// ── Main wizard component ─────────────────────────────────────────

export function UploadWizardDemo({ children }: { children: ReactNode }) {
  const [step, setStep] = useState(0)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [selectedDemo, setSelectedDemo] = useState<"illustration" | "microscopy" | "plot">("illustration")

  const demoConfig = DEMO_CONFIGS.find((d) => d.key === selectedDemo)!
  const currentStep = steps[step]
  const Icon = currentStep.icon

  const stepContent = [
    <StepUpload key={`upload-${selectedDemo}`} demoConfig={demoConfig} />,
    <StepAutoAnnotate key={`auto-${selectedDemo}`} demoConfig={demoConfig} />,
    <StepRefineAnnotations key={`refine-${selectedDemo}`} demoConfig={demoConfig} />,
    <StepRelations key={`rel-${selectedDemo}`} demoConfig={demoConfig} />,
    <StepPublication key={`pub-${selectedDemo}`} demoConfig={demoConfig} />,
    <StepReview key={`rev-${selectedDemo}`} />,
  ]

  return (
    <Dialog
      open={dialogOpen}
      onOpenChange={(open) => {
        setDialogOpen(open)
        if (!open) { setStep(0); setSelectedDemo("illustration") }
      }}
    >
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-5xl w-[95vw] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-base">
            <Upload className="h-5 w-5 text-emerald-600" />
            Upload Wizard Demo
          </DialogTitle>
        </DialogHeader>

        {/* Demo selector */}
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 mb-1">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2">Select a demo example</p>
          <div className="flex gap-2">
            {DEMO_CONFIGS.map((config) => {
              const DIcon = config.icon
              const isSelected = selectedDemo === config.key
              return (
                <button
                  key={config.key}
                  onClick={() => { setSelectedDemo(config.key); setStep(0) }}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-medium transition-colors ${
                    isSelected ? config.selectedColor : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <DIcon className="w-4 h-4" />{config.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Progress bar */}
        <div className="flex items-center gap-2 mb-1">
          {steps.map((_, i) => (
            <div key={i} className={`h-1.5 flex-1 rounded-full transition-colors ${i <= step ? "bg-emerald-500" : "bg-slate-200"}`} />
          ))}
        </div>

        {/* Step header */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-emerald-300 bg-emerald-50 text-xs font-semibold text-emerald-700">
            {step + 1}
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-800">
              <Icon className="h-4 w-4 text-emerald-600" />{currentStep.title}
            </div>
            <p className="text-xs text-slate-500">{currentStep.description}</p>
          </div>
          <span className="ml-auto text-xs text-slate-400">Step {step + 1} of {steps.length}</span>
        </div>

        {stepContent[step]}

        {/* Navigation */}
        <div className="flex justify-between pt-3 border-t border-slate-100">
          <Button variant="outline" size="sm" onClick={() => setStep(step - 1)} disabled={step === 0}>
            <ChevronLeft className="h-4 w-4 mr-1" /> Back
          </Button>
          {step < steps.length - 1 ? (
            <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white" onClick={() => setStep(step + 1)}>
              Next <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          ) : (
            <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white" onClick={() => setDialogOpen(false)}>
              Done
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

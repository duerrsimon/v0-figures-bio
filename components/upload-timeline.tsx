import { Upload, Sparkles, ClipboardCheck, FileText, Users, FileSearch } from "lucide-react"

const steps = [
  {
    icon: Upload,
    title: "Upload SVG & manuscript",
    description: "Start with your illustration and draft manuscript text",
  },
  {
    icon: FileSearch,
    title: "Automatic annotation",
    description: "GO terms and components auto-detected from manuscript",
  },
  {
    icon: Sparkles,
    title: "Manual refinement",
    description: "Verify, correct, and add annotations",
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
    title: "Figure Review",
    description: "Domain scientists review; potential update",
  },
]

export function UploadTimeline() {
  return (
    <div className="relative pl-8">
      {/* Vertical connecting line */}
      <div className="absolute left-[15px] top-3 bottom-3 w-px bg-emerald-200" />

      <div className="space-y-4">
        {steps.map((step, i) => {
          const Icon = step.icon
          return (
            <div key={i} className="relative flex items-start gap-3">
              {/* Numbered circle */}
              <div className="absolute -left-8 flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full border-2 border-emerald-300 bg-white text-xs font-semibold text-emerald-700 z-10">
                {i + 1}
              </div>
              <div className="pt-0.5">
                <div className="flex items-center gap-1.5 text-sm font-medium text-slate-800">
                  <Icon className="h-4 w-4 text-emerald-600" />
                  {step.title}
                </div>
                <p className="text-xs text-slate-500 mt-0.5">{step.description}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

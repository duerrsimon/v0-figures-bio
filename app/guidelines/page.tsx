import { Button } from "@/components/ui/button"
import { ArrowLeft, CheckCircle2, Eye, MessageSquare, Palette, Type, Compass, ArrowRightLeft, MapPin, FileCode, Scale, Target } from "lucide-react"
import Link from "next/link"

const rules = [
  {
    number: 1,
    title: "Know your audience",
    description:
      "Design for a specific reader — fellow researchers, students, or a broader public audience. The level of detail and abstraction should match their expertise.",
    imagePlaceholder: "Example: one key message per figure",
    icon: Eye,
  },
  {
    number: 2,
    title: "One key message per figure",
    description:
      "Every illustration should communicate a single main idea. If you need to convey multiple points, split them into separate panels or figures.",
    imagePlaceholder: "Example: single focused message vs. overloaded figure",
    icon: Target,
  },
  {
    number: 3,
    title: "Use consistent visual language",
    description:
      "Adopt a coherent set of icons, colors, and shapes. Use recognized symbol sets like BioIcons or NIH BioArt so readers can decode your figure without a legend.",
    imagePlaceholder: "Example: consistent icon set across panels",
    icon: MessageSquare,
  },
  {
    number: 4,
    title: "Annotate, don't decorate",
    description:
      "Every visual element should carry information. Avoid purely decorative graphics. Link elements to Gene Ontology terms or UniProt IDs to make your figure machine-readable.",
    imagePlaceholder: "Example: semantic annotation vs. decoration",
    icon: CheckCircle2,
  },
  {
    number: 5,
    title: "Label clearly and legibly",
    description:
      "Use readable font sizes (≥ 8 pt in print). Place labels close to the element they describe. Avoid abbreviations without a legend or first-mention expansion.",
    imagePlaceholder: "Example: clear labeling with appropriate font size",
    icon: Type,
  },
  {
    number: 6,
    title: "Choose color intentionally",
    description:
      "Use color to encode categories, not just for aesthetics. Ensure sufficient contrast and consider colorblind-friendly palettes (avoid red-green only distinctions).",
    imagePlaceholder: "Example: colorblind-friendly palette comparison",
    icon: Palette,
  },
  {
    number: 7,
    title: "Show directionality and causality",
    description:
      "Use arrows with clear heads to indicate activation, inhibition (flat heads), or transport. Label relation types (phosphorylates, transcribes, etc.) when the interaction matters.",
    imagePlaceholder: "Example: arrow types for activation vs. inhibition",
    icon: ArrowRightLeft,
  },
  {
    number: 8,
    title: "Provide spatial context",
    description:
      "Show compartmentalization — membranes, organelles, extracellular space. Spatial layout helps readers understand where biological processes occur.",
    imagePlaceholder: "Example: cellular compartments with labeled boundaries",
    icon: MapPin,
  },
  {
    number: 9,
    title: "Create in SVG, not raster",
    description:
      "Vector graphics scale to any resolution, allow semantic annotation of individual elements, and enable programmatic search and reuse by the community.",
    imagePlaceholder: "Example: SVG scalability vs. raster pixelation",
    icon: FileCode,
  },
  {
    number: 10,
    title: "License openly",
    description:
      "Use CC0 or CC BY licenses so other researchers can legally reuse and adapt your illustrations. Science advances fastest when figures can be shared and remixed.",
    imagePlaceholder: "Example: Creative Commons license badge",
    icon: Scale,
  },
]

export default function GuidelinesPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-slate-600 hover:text-slate-900">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Illustration Guidelines</h1>
            <p className="text-lg text-slate-600 max-w-4xl">
              Based on{" "}
              <a
                href="https://doi.org/10.1371/journal.pcbi.1010229"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-600 hover:underline font-medium"
              >
                Jambor H et al. — &ldquo;Ten Simple Rules for Creating Effective Graphical Abstracts&rdquo;
              </a>{" "}
              (PLOS Computational Biology, 2022) and community best practices.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="space-y-8">
          {rules.map((rule, index) => {
            const Icon = rule.icon
            const isReversed = index % 2 === 1
            return (
              <div
                key={rule.number}
                className={`flex flex-col ${isReversed ? "md:flex-row-reverse" : "md:flex-row"} gap-6 items-stretch`}
              >
                {/* Placeholder image */}
                <div className="md:w-1/2 flex-shrink-0">
                  <div className="h-full min-h-[200px] bg-gradient-to-br from-emerald-50 to-slate-100 rounded-lg border border-slate-200 flex flex-col items-center justify-center p-6">
                    <Icon className="w-10 h-10 text-emerald-400 mb-3" />
                    <p className="text-sm text-slate-500 text-center">{rule.imagePlaceholder}</p>
                  </div>
                </div>

                {/* Text content */}
                <div className="md:w-1/2 flex items-start gap-4 p-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-emerald-300 bg-emerald-50 text-sm font-bold text-emerald-700 mt-0.5">
                    {rule.number}
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900 mb-2">{rule.title}</h2>
                    <p className="text-slate-600 leading-relaxed">{rule.description}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Footer note */}
        <div className="mt-12 pt-6 border-t border-slate-200">
          <div className="flex items-start gap-3 max-w-3xl">
            <CheckCircle2 className="h-5 w-5 text-emerald-500 mt-0.5 shrink-0" />
            <p className="text-sm text-slate-600">
              Figures uploaded to Figures.Bio are checked against these guidelines during peer review.
              Following them improves the chances of a smooth review and maximizes the impact and
              reusability of your work.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

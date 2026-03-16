import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { DatasetAccess } from "@/components/dataset-access"
import { UploadTimeline } from "@/components/upload-timeline"
import { AnnotationSearch } from "@/components/annotation-search"
import { UploadWizardDemo } from "@/components/upload-wizard-demo"
import { Upload, Search, BookOpen } from "lucide-react"

export function Hero() {
  return (
    <section className="bg-gradient-to-br from-emerald-50 to-slate-50 py-10 px-4 border-b border-slate-200">
      <div className="max-w-7xl mx-auto">
        {/* Logo + Headline */}
        <div className="flex items-center gap-4 mb-3">
          <Image src="/figuresbio-logo.png" alt="Figures.Bio Logo" width={280} height={56} className="h-10 w-auto" />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2 font-inter">
          Peer-reviewed scientific illustrations, semantically annotated
        </h1>
        <p className="text-base text-slate-600 max-w-3xl leading-relaxed mb-6">
          Publish your biological illustrations, microscopy images, and data plots for peer review, or find annotated figures searchable by protein, pathway, and interaction.
        </p>

        {/* Two-pillar cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <Card className="border-emerald-200 bg-white/80">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 mb-3">
                <Upload className="h-5 w-5 text-emerald-600" />
                <h2 className="text-lg font-semibold text-slate-900">Share Your Figures</h2>
              </div>
              <UploadTimeline />
              <div className="mt-4">
                <UploadWizardDemo>
                  <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white">
                    Start Upload
                  </Button>
                </UploadWizardDemo>
              </div>
            </CardContent>
          </Card>

          <Card className="border-emerald-200 bg-white/80">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 mb-3">
                <Search className="h-5 w-5 text-emerald-600" />
                <h2 className="text-lg font-semibold text-slate-900">Find Annotated Figures</h2>
              </div>
              <AnnotationSearch />
            </CardContent>
          </Card>
        </div>

        {/* CTA button row */}
        <div className="flex flex-wrap gap-3">
          <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white px-6" asChild>
            <a href="#library">Browse Templates</a>
          </Button>
          <a href="https://bioicons.com">
            <Button
              variant="outline"
              size="sm"
              className="border-emerald-600 text-emerald-600 hover:bg-emerald-50 px-6 bg-transparent"
            >
              Browse BioIcons
            </Button>
          </a>
          <DatasetAccess />
          <Link href="/guidelines">
            <Button
              variant="outline"
              size="sm"
              className="border-emerald-600 text-emerald-600 hover:bg-emerald-50 px-6 bg-transparent"
            >
              <BookOpen className="w-4 h-4 mr-2" />
              Guidelines
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}

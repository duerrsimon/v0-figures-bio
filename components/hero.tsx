import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowDown } from "lucide-react"
import { DatasetAccess } from "@/components/dataset-access"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-emerald-50 to-slate-50 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-8">
            <Image src="/figuresbio-logo.png" alt="Figures.Bio Logo" width={400} height={80} className="h-16 w-auto" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 font-inter">
            Easily illustrate your
            <span className="text-emerald-600"> Science</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8 leading-relaxed">
            Access a comprehensive database of scientific illustration templates for complex biological processes built
            with openly licensed BioIcons. Customize and adapt professional-quality figures for your lab meetings,
            conference presentations, and publications.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3">
              Browse Templates
            </Button>
            <a href="https://bioicons.com">
              <Button
                variant="outline"
                size="lg"
                className="border-emerald-600 text-emerald-600 hover:bg-emerald-50 px-8 py-3 bg-transparent"
              >
                Browse BioIcons
              </Button>
            </a>
            <DatasetAccess />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="text-center p-6 bg-white rounded-lg shadow-sm border border-slate-200">
            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Extensive Library</h3>
            <p className="text-slate-600">Thousands of scientific illustrations across all life science disciplines</p>
          </div>

          <div className="text-center p-6 bg-white rounded-lg shadow-sm border border-slate-200">
            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Scientifically Reviewed</h3>
            <p className="text-slate-600 mb-3">
              All illustrations use CC0 and CC BY licensed icons and undergo peer review by our
            </p>
            <Link href="/advisory-board">
              <Button variant="ghost" size="sm" className="text-emerald-600 hover:text-emerald-700 p-0 h-auto">
                Scientific Advisory Board
              </Button>
            </Link>
          </div>

          <div className="text-center p-6 bg-white rounded-lg shadow-sm border border-slate-200">
            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Rapid Adaptation</h3>
            <p className="text-slate-600">
              Quickly customize templates to match your specific research needs because everything is available as SVG
            </p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-6 h-6 text-emerald-600" />
      </div>
    </section>
  )
}

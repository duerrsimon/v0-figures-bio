"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Download, ExternalLink, Sparkles, Calendar, BookOpen, ArrowRight, Search, Microscope, BarChart3, Image as ImageIcon, FlaskConical, Settings2, Database, Code2, Link2 } from "lucide-react"
import Link from "next/link"
import type { Illustration, FigureType } from "@/lib/data"
import { InteractiveIllustration } from "@/components/interactive-illustrations"
import { svgAnnotations, type SvgAnnotation, type RelationType } from "@/lib/svg-annotations"
import { AuthorDetails } from "@/components/author-details"
import { Comments } from "@/components/comments"
import { ReviewBadge } from "@/components/review-badge"
import { ReviewerDisplay } from "@/components/reviewer-display"
import { VersionHistory } from "@/components/version-history"

const FIGURE_TYPE_STYLES: Record<FigureType, { bg: string; text: string; label: string; icon: typeof ImageIcon }> = {
  illustration: { bg: "bg-emerald-100", text: "text-emerald-700", label: "Illustration", icon: ImageIcon },
  microscopy: { bg: "bg-blue-100", text: "text-blue-700", label: "Microscopy", icon: Microscope },
  plot: { bg: "bg-purple-100", text: "text-purple-700", label: "Plot / Chart", icon: BarChart3 },
}

interface IllustrationDetailProps {
  illustration: Illustration
}

export function IllustrationDetail({ illustration }: IllustrationDetailProps) {
  const ft = (illustration.figureType || "illustration") as FigureType
  const typeStyle = FIGURE_TYPE_STYLES[ft]
  const TypeIcon = typeStyle.icon

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-slate-600 hover:text-slate-900">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Library
              </Button>
            </Link>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <h1 className="text-3xl font-bold text-slate-900">{illustration.title}</h1>
                <ReviewBadge reviewStatus={illustration.reviewStatus} size="lg" />
                <Badge className={`${typeStyle.bg} ${typeStyle.text} border-0`}>
                  <TypeIcon className="w-3.5 h-3.5 mr-1" />
                  {typeStyle.label}
                </Badge>
                <Badge variant="outline" className="text-emerald-600 border-emerald-300">
                  v{illustration.currentVersion}
                </Badge>
              </div>
              <p className="text-lg text-slate-600 mb-4">{illustration.description}</p>
              <div className="flex items-center gap-4 text-sm text-slate-500">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>Created {illustration.createdDate}</span>
                </div>
                <span>•</span>
                <span>{illustration.downloads.toLocaleString()} downloads</span>
                <span>•</span>
                <span>{illustration.iconCount} icons</span>
              </div>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              <Button className="bg-emerald-600 hover:bg-emerald-700">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
              <Button variant="outline">
                <ExternalLink className="w-4 h-4 mr-2" />
                View Source
              </Button>
              <VersionHistory versions={illustration.versions} currentVersion={illustration.currentVersion} />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Illustration Preview */}
            <Card>
              <CardContent className="p-4">
                {ft === "illustration" ? (
                  <InteractiveIllustration
                    illustrationId={illustration.id}
                    title={`Interactive ${illustration.title}`}
                    showTitle={true}
                    compact={false}
                  />
                ) : illustration.svgPath ? (
                  <div className="w-full">
                    <img
                      src={illustration.svgPath}
                      alt={illustration.title}
                      className="w-full rounded bg-white"
                    />
                  </div>
                ) : illustration.imagePath ? (
                  <div className="w-full">
                    <img
                      src={illustration.imagePath}
                      alt={illustration.title}
                      className="w-full rounded bg-white object-contain"
                    />
                  </div>
                ) : (
                  <div className={`w-full min-h-[300px] rounded-lg flex items-center justify-center ${
                    ft === "microscopy" ? "bg-gradient-to-br from-blue-50 to-slate-50" : "bg-gradient-to-br from-purple-50 to-slate-50"
                  }`}>
                    <div className="text-slate-400">No image available</div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* External Archive Card */}
            {illustration.externalArchive && (
              <Card className="border-blue-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ExternalLink className="w-5 h-5 text-blue-600" />
                    External Archive
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-slate-900">{illustration.externalArchive.name}</p>
                      {illustration.externalArchive.accessionId && (
                        <p className="text-sm text-slate-600 mt-1">
                          Accession: <span className="font-mono text-blue-600">{illustration.externalArchive.accessionId}</span>
                        </p>
                      )}
                    </div>
                    <Button variant="outline" className="border-blue-200 text-blue-600 hover:bg-blue-50" asChild>
                      <a href={illustration.externalArchive.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View in Archive
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Authors */}
            <AuthorDetails authors={illustration.authorDetails} />

            {/* Type-specific metadata */}
            {ft === "microscopy" && illustration.microscopyMetadata ? (
              <>
                {/* Specimen — What is depicted */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FlaskConical className="w-5 h-5 text-blue-600" />
                      Specimen — What is Depicted
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {illustration.microscopyMetadata.specimen.map((item, index) => (
                        <div key={index} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 p-3 bg-slate-50 rounded-lg">
                          <span className="text-xs font-medium text-slate-500 uppercase tracking-wide shrink-0 sm:w-40">{item.label}</span>
                          <span className="text-sm text-slate-900">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Acquisition — How it was acquired */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings2 className="w-5 h-5 text-blue-600" />
                      Acquisition Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {illustration.microscopyMetadata.acquisition.map((item, index) => (
                        <div key={index} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 p-3 bg-slate-50 rounded-lg">
                          <span className="text-xs font-medium text-slate-500 uppercase tracking-wide shrink-0 sm:w-40">{item.label}</span>
                          <span className="text-sm text-slate-900">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </>
            ) : ft === "plot" && illustration.plotMetadata ? (
              <>
                {/* Statistical Comparisons */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-purple-600" />
                      Statistical Comparisons ({illustration.plotMetadata.comparisons.length})
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {illustration.plotMetadata.comparisons.map((c, index) => (
                        <div key={index} className="p-3 bg-slate-50 rounded-lg space-y-2">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-medium text-slate-900">{c.measure}</span>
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
                  </CardContent>
                </Card>

                {/* Data & Code Links */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Database className="w-5 h-5 text-purple-600" />
                      Data & Code
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {illustration.plotMetadata.dataLinks.map((link, index) => {
                        const LinkIcon = link.type === "dataset" ? Database : link.type === "code" ? Code2 : ExternalLink
                        return (
                          <div key={index} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                            <div className="w-8 h-8 bg-purple-100 rounded flex items-center justify-center shrink-0">
                              <LinkIcon className="w-4 h-4 text-purple-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-slate-900">{link.label}</p>
                              <div className="flex items-center gap-1.5 mt-1">
                                <Link2 className="w-3 h-3 text-purple-500 shrink-0" />
                                <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-xs text-purple-600 hover:underline truncate">
                                  {link.url}
                                </a>
                              </div>
                            </div>
                            <Badge variant="secondary" className={`text-xs shrink-0 ${
                              link.type === "dataset" ? "bg-purple-100 text-purple-700" : "bg-amber-100 text-amber-700"
                            }`}>
                              {link.type === "dataset" ? "Dataset" : link.type === "code" ? "Code" : "Repository"}
                            </Badge>
                          </div>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>
              </>
            ) : illustration.bioicons.length > 0 ? (
              /* Illustration: Used Icons (GO terms) */
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-emerald-100 rounded flex items-center justify-center">
                      <svg className="w-4 h-4 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    Used Icons ({illustration.bioicons.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {illustration.bioicons.map((icon, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                        <div className="w-8 h-8 bg-white rounded border border-slate-200 flex items-center justify-center">
                          <div className="w-5 h-5 bg-emerald-200 rounded-sm"></div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-slate-900 truncate">{icon.name}</p>
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="secondary" className="text-xs bg-emerald-100 text-emerald-700">
                              {icon.source}
                            </Badge>
                            <Badge variant="outline" className="text-xs border-slate-300">
                              {icon.license}
                            </Badge>
                            <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-700">
                              {icon.entityType}
                            </Badge>
                            {icon.isAiGenerated && <Sparkles className="w-3 h-3 text-purple-600" />}
                          </div>
                          <div className="flex gap-1">
                            {icon.goId && (
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-auto p-0 text-xs text-emerald-600 hover:underline"
                                onClick={() => window.open(`https://www.ebi.ac.uk/QuickGO/term/${icon.goId}`, "_blank")}
                              >
                                GO:{icon.goId.replace("GO:", "")}
                              </Button>
                            )}
                            {icon.uniprotId && (
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-auto p-0 text-xs text-blue-600 hover:underline"
                                onClick={() => window.open(`https://www.uniprot.org/uniprot/${icon.uniprotId}`, "_blank")}
                              >
                                UniProt:{icon.uniprotId}
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ) : null}

            {/* Relations */}
            {(() => {
              const annotations = svgAnnotations[illustration.id] || []
              const relations = annotations.filter((a: SvgAnnotation) => a.type === "relation")
              if (relations.length === 0) return null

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

              return (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ArrowRight className="w-5 h-5 text-emerald-600" />
                      Relations ({relations.length})
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {relations.map((rel: SvgAnnotation, index: number) => (
                        <div key={index} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              {rel.sourceEntity && rel.targetEntity && (
                                <div className="flex items-center gap-1.5 text-sm font-medium text-slate-900">
                                  <span>{rel.sourceEntity}</span>
                                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                                  <span>{rel.targetEntity}</span>
                                </div>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              {rel.relation && (
                                <Badge
                                  variant="secondary"
                                  className={`text-xs ${RELATION_COLORS[rel.relation] || "bg-slate-100 text-slate-700"}`}
                                >
                                  {RELATION_LABELS[rel.relation] || rel.relation}
                                </Badge>
                              )}
                              {rel.description && (
                                <span className="text-xs text-slate-500 truncate">{rel.description}</span>
                              )}
                            </div>
                          </div>
                          {rel.relation && (
                            <Link href={`/?relation=${rel.relation}`}>
                              <Button size="sm" variant="ghost" className="text-xs text-emerald-600 hover:text-emerald-700 flex-shrink-0">
                                <Search className="w-3 h-3 mr-1" />
                                Find
                              </Button>
                            </Link>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )
            })()}

            {/* Usage in Publications */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-emerald-600" />
                  Used in Publications & Presentations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {illustration.usedIn.map((usage, index) => (
                    <div key={index} className="border-l-4 border-emerald-200 pl-4 py-2">
                      <h4 className="font-medium text-slate-900">{usage.title}</h4>
                      <p className="text-sm text-slate-600 mb-2">{usage.authors}</p>
                      <div className="flex items-center gap-4 text-xs text-slate-500">
                        <span>{usage.journal}</span>
                        <span>•</span>
                        <span>{usage.year}</span>
                        {usage.doi && (
                          <>
                            <span>•</span>
                            <a href={`https://doi.org/${usage.doi}`} className="text-emerald-600 hover:underline">
                              DOI: {usage.doi}
                            </a>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Comments */}
            <Comments illustrationId={illustration.id} title={illustration.title} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Metadata */}
            <Card>
              <CardHeader>
                <CardTitle>Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-emerald-100 rounded flex items-center justify-center">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">Discipline</p>
                    <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">
                      {illustration.discipline}
                    </Badge>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-slate-100 rounded flex items-center justify-center">
                    <div className="w-2 h-2 bg-slate-600 rounded-full"></div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">License</p>
                    <Badge variant="outline">{illustration.license}</Badge>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-slate-500" />
                  <div>
                    <p className="text-sm font-medium text-slate-900">Created</p>
                    <p className="text-sm text-slate-600">{illustration.createdDate}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-blue-100 rounded flex items-center justify-center">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">Current Version</p>
                    <Badge variant="outline" className="text-emerald-600 border-emerald-300">
                      v{illustration.currentVersion}
                    </Badge>
                  </div>
                </div>

                {illustration.doi && (
                  <div className="pt-2 border-t border-slate-200">
                    <p className="text-sm font-medium text-slate-900 mb-1">DOI</p>
                    <a
                      href={`https://doi.org/${illustration.doi}`}
                      className="text-sm text-emerald-600 hover:underline break-all"
                    >
                      {illustration.doi}
                    </a>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Review Status */}
            <Card>
              <CardHeader>
                <CardTitle>Review Status</CardTitle>
              </CardHeader>
              <CardContent>
                <ReviewBadge
                  reviewStatus={illustration.reviewStatus}
                  size="lg"
                  showReviewButton={true}
                  illustrationId={illustration.id}
                  illustrationTitle={illustration.title}
                />
              </CardContent>
            </Card>

            {/* Current Version Reviews */}
            {illustration.reviewStatus.currentVersionReviews &&
              illustration.reviewStatus.currentVersionReviews.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>Reviews</span>
                      <Badge variant="outline" className="text-emerald-600 border-emerald-300">
                        v{illustration.currentVersion}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ReviewerDisplay reviews={illustration.reviewStatus.currentVersionReviews} />
                  </CardContent>
                </Card>
              )}

            {/* Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-slate-600">Downloads</span>
                  <span className="text-sm font-medium text-slate-900">{illustration.downloads.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-slate-600">Icons Used</span>
                  <span className="text-sm font-medium text-slate-900">{illustration.iconCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-slate-600">Publications</span>
                  <span className="text-sm font-medium text-slate-900">{illustration.usedIn.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-slate-600">Versions</span>
                  <span className="text-sm font-medium text-slate-900">{illustration.versions.length}</span>
                </div>
              </CardContent>
            </Card>

            {/* Related */}
            <Card>
              <CardHeader>
                <CardTitle>Related Illustrations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex gap-3 p-2 hover:bg-slate-50 rounded-lg cursor-pointer">
                      <div className="w-12 h-12 bg-gradient-to-br from-emerald-50 to-slate-50 rounded flex-shrink-0"></div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-900 truncate">Related Figure {i}</p>
                        <p className="text-xs text-slate-600">Cell Biology</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

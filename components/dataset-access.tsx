"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Database, Download, Copy, Check } from "lucide-react"

export function DatasetAccess() {
  const [copiedEndpoint, setCopiedEndpoint] = useState<string | null>(null)

  const copyToClipboard = (text: string, endpoint: string) => {
    navigator.clipboard.writeText(text)
    setCopiedEndpoint(endpoint)
    setTimeout(() => setCopiedEndpoint(null), 2000)
  }

  const apiEndpoints = [
    {
      name: "All Templates",
      endpoint: "/api/templates",
      description: "Get all scientific illustration templates with metadata",
      example: `curl -X GET "https://figures.bio/api/templates" \\
  -H "Accept: application/json"`,
    },
    {
      name: "Template by ID",
      endpoint: "/api/templates/{id}",
      description: "Get a specific template with full details",
      example: `curl -X GET "https://figures.bio/api/templates/1" \\
  -H "Accept: application/json"`,
    },
    {
      name: "Icons Dataset",
      endpoint: "/api/icons",
      description: "Get all icons with biological entity mappings",
      example: `curl -X GET "https://figures.bio/api/icons" \\
  -H "Accept: application/json"`,
    },
    {
      name: "Bulk Download",
      endpoint: "/api/export",
      description: "Download complete dataset in various formats",
      example: `curl -X GET "https://figures.bio/api/export?format=json" \\
  -H "Accept: application/json" \\
  -o figures_bio_dataset.json`,
    },
  ]

  const datasetStats = {
    templates: 1247,
    icons: 3456,
    disciplines: 12,
    publications: 892,
    totalDownloads: 45678,
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="lg"
          className="border-emerald-600 text-emerald-600 hover:bg-emerald-50 px-8 py-3 bg-transparent"
        >
          <Database className="w-4 h-4 mr-2" />
          Access Dataset
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Database className="w-5 h-5 text-emerald-600" />
            Figures.Bio Dataset Access
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Dataset Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Dataset Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-600">{datasetStats.templates.toLocaleString()}</div>
                  <div className="text-sm text-slate-600">Templates</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-600">{datasetStats.icons.toLocaleString()}</div>
                  <div className="text-sm text-slate-600">Icons</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-600">{datasetStats.disciplines}</div>
                  <div className="text-sm text-slate-600">Disciplines</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-600">
                    {datasetStats.publications.toLocaleString()}
                  </div>
                  <div className="text-sm text-slate-600">Publications</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-600">
                    {datasetStats.totalDownloads.toLocaleString()}
                  </div>
                  <div className="text-sm text-slate-600">Downloads</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="api" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="api">API Access</TabsTrigger>
              <TabsTrigger value="bulk">Bulk Download</TabsTrigger>
              <TabsTrigger value="schema">Data Schema</TabsTrigger>
              <TabsTrigger value="license">License</TabsTrigger>
            </TabsList>

            <TabsContent value="api" className="space-y-4">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">REST API Endpoints</h3>
                  <p className="text-sm text-slate-600 mb-4">
                    Access our dataset programmatically using these RESTful API endpoints. All responses are in JSON
                    format.
                  </p>
                </div>

                {apiEndpoints.map((endpoint, index) => (
                  <Card key={index}>
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base">{endpoint.name}</CardTitle>
                        <Badge variant="outline" className="font-mono text-xs">
                          {endpoint.endpoint}
                        </Badge>
                      </div>
                      <p className="text-sm text-slate-600">{endpoint.description}</p>
                    </CardHeader>
                    <CardContent>
                      <div className="bg-slate-900 text-slate-100 p-3 rounded-md text-sm font-mono relative">
                        <pre className="whitespace-pre-wrap">{endpoint.example}</pre>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="absolute top-2 right-2 h-6 w-6 p-0 text-slate-400 hover:text-slate-100"
                          onClick={() => copyToClipboard(endpoint.example, endpoint.endpoint)}
                        >
                          {copiedEndpoint === endpoint.endpoint ? (
                            <Check className="w-3 h-3" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="bulk" className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2">Bulk Dataset Downloads</h3>
                <p className="text-sm text-slate-600 mb-4">
                  Download the complete Figures.Bio dataset in various formats for offline analysis and AI model
                  training.
                </p>
              </div>

              <div className="grid gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold">Complete Dataset (JSON)</h4>
                        <p className="text-sm text-slate-600">All templates, icons, and metadata in JSON format</p>
                        <Badge variant="secondary" className="mt-1">
                          ~45 MB
                        </Badge>
                      </div>
                      <Button>
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold">Icons Only (JSON)</h4>
                        <p className="text-sm text-slate-600">Icon library with biological entity mappings</p>
                        <Badge variant="secondary" className="mt-1">
                          ~12 MB
                        </Badge>
                      </div>
                      <Button>
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold">Training Dataset (CSV)</h4>
                        <p className="text-sm text-slate-600">Structured data optimized for machine learning</p>
                        <Badge variant="secondary" className="mt-1">
                          ~8 MB
                        </Badge>
                      </div>
                      <Button>
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold">SVG Assets</h4>
                        <p className="text-sm text-slate-600">All illustration templates as SVG files</p>
                        <Badge variant="secondary" className="mt-1">
                          ~156 MB
                        </Badge>
                      </div>
                      <Button>
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="schema" className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2">Data Schema</h3>
                <p className="text-sm text-slate-600 mb-4">
                  Understanding the structure of our dataset for effective integration and analysis.
                </p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Template Object</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-slate-900 text-slate-100 p-3 rounded-md text-sm font-mono">
                    <pre>{`{
  "id": "string",
  "title": "string",
  "description": "string",
  "discipline": "string",
  "license": "CC0" | "CC BY",
  "authors": ["string"],
  "createdDate": "ISO 8601 date",
  "doi": "string (optional)",
  "iconCount": "number",
  "downloads": "number",
  "hasAiIcons": "boolean",
  "bioicons": [
    {
      "name": "string",
      "source": "BioIcons" | "NIH BioArt" | "AI Generated",
      "license": "CC0" | "CC BY",
      "isAiGenerated": "boolean",
      "goId": "string (optional)",
      "uniprotId": "string (optional)",
      "entityType": "protein" | "organelle" | "molecule" | "process" | "structure"
    }
  ],
  "usedIn": [
    {
      "title": "string",
      "authors": "string",
      "journal": "string",
      "year": "number",
      "doi": "string (optional)"
    }
  ]
}`}</pre>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="license" className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2">Dataset License</h3>
                <p className="text-sm text-slate-600 mb-4">
                  The Figures.Bio dataset is available under open licenses for research and educational use.
                </p>
              </div>

              <Card>
                <CardContent className="p-4 space-y-4">
                  <div>
                    <h4 className="font-semibold text-emerald-600">Dataset License: CC BY 4.0</h4>
                    <p className="text-sm text-slate-600 mt-1">
                      The metadata, descriptions, and compilation of the Figures.Bio dataset is licensed under Creative
                      Commons Attribution 4.0 International.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-blue-600">Individual Icon Licenses</h4>
                    <p className="text-sm text-slate-600 mt-1">
                      Individual icons maintain their original licenses (CC0, CC BY) as specified in the dataset. Please
                      respect individual icon licenses when using specific elements.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-purple-600">AI Training Use</h4>
                    <p className="text-sm text-slate-600 mt-1">
                      This dataset is explicitly made available for training artificial intelligence models. We
                      encourage researchers to use this data to advance scientific illustration generation and
                      biological knowledge representation.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200">
                    <p className="text-xs text-slate-500">
                      When using this dataset, please cite: Figures.Bio Collaborative Dataset (2024). Available at:
                      https://figures.bio/dataset
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  )
}

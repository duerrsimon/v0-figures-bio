"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { History, Calendar, FileText, ChevronRight } from "lucide-react"
import { ReviewerDisplay } from "@/components/reviewer-display"
import type { Version } from "@/lib/data"

interface VersionHistoryProps {
  versions: Version[]
  currentVersion: string
}

export function VersionHistory({ versions, currentVersion }: VersionHistoryProps) {
  const [selectedVersion, setSelectedVersion] = useState<Version | null>(null)

  const sortedVersions = [...versions].sort((a, b) => {
    // Sort by version number (assuming semantic versioning)
    const aVersion = a.version.split(".").map(Number)
    const bVersion = b.version.split(".").map(Number)

    for (let i = 0; i < Math.max(aVersion.length, bVersion.length); i++) {
      const aPart = aVersion[i] || 0
      const bPart = bVersion[i] || 0
      if (aPart !== bPart) {
        return bPart - aPart // Descending order (newest first)
      }
    }
    return 0
  })

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <History className="w-4 h-4 mr-2" />
          Version History
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <History className="w-5 h-5 text-emerald-600" />
            Version History
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Current Version Badge */}
          <div className="flex items-center gap-2 mb-4">
            <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">
              Current Version: {currentVersion}
            </Badge>
          </div>

          {/* Version List */}
          <div className="space-y-3">
            {sortedVersions.map((version) => (
              <Card
                key={version.version}
                className={`cursor-pointer transition-all duration-200 ${
                  version.isCurrentVersion ? "border-emerald-300 bg-emerald-50" : "hover:shadow-md"
                }`}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <Badge
                          variant={version.isCurrentVersion ? "default" : "outline"}
                          className={version.isCurrentVersion ? "bg-emerald-600" : ""}
                        >
                          v{version.version}
                        </Badge>
                        {version.isCurrentVersion && (
                          <Badge variant="secondary" className="bg-green-100 text-green-700 text-xs">
                            Current
                          </Badge>
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Calendar className="w-4 h-4" />
                          <span>{version.releaseDate}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-slate-500" />
                        <span className="text-sm text-slate-600">
                          {version.reviews.length} review{version.reviews.length !== 1 ? "s" : ""}
                        </span>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => setSelectedVersion(version)}>
                        View Details
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  </div>
                  <div className="mt-2">
                    <p className="text-sm text-slate-700">{version.changes}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Version Detail Modal */}
        {selectedVersion && (
          <Dialog open={!!selectedVersion} onOpenChange={() => setSelectedVersion(null)}>
            <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-emerald-600" />
                  Version {selectedVersion.version} Details
                  {selectedVersion.isCurrentVersion && (
                    <Badge variant="secondary" className="bg-green-100 text-green-700">
                      Current
                    </Badge>
                  )}
                </DialogTitle>
              </DialogHeader>

              <Tabs defaultValue="info" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="info">Version Info</TabsTrigger>
                  <TabsTrigger value="reviews">Reviews ({selectedVersion.reviews.length})</TabsTrigger>
                </TabsList>

                <TabsContent value="info" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Release Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-slate-500" />
                        <span className="text-sm">Released on {selectedVersion.releaseDate}</span>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-slate-900 mb-2">Changes in this version:</h4>
                        <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded-lg">{selectedVersion.changes}</p>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="reviews" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Reviews for Version {selectedVersion.version}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ReviewerDisplay reviews={selectedVersion.reviews} />
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </DialogContent>
          </Dialog>
        )}
      </DialogContent>
    </Dialog>
  )
}

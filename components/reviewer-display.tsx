"use client"

import type React from "react"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { User, UserX, Star, CheckCircle, AlertCircle, Calendar, ExternalLink } from "lucide-react"
import type { Review } from "@/lib/data"

interface ReviewerDisplayProps {
  reviews: Review[]
}

export function ReviewerDisplay({ reviews }: ReviewerDisplayProps) {
  const [selectedReview, setSelectedReview] = useState<Review | null>(null)

  const getConfidenceStars = (confidence: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`w-3 h-3 ${i < confidence ? "fill-yellow-400 text-yellow-400" : "text-slate-300"}`} />
    ))
  }

  const getRecommendationIcon = (recommendation: string) => {
    return recommendation === "accept" ? (
      <CheckCircle className="w-4 h-4 text-green-600" />
    ) : (
      <AlertCircle className="w-4 h-4 text-amber-600" />
    )
  }

  const getRecommendationColor = (recommendation: string) => {
    return recommendation === "accept" ? "text-green-700 bg-green-100" : "text-amber-700 bg-amber-100"
  }

  if (reviews.length === 0) {
    return (
      <div className="text-center py-6 text-slate-500">
        <UserX className="w-8 h-8 mx-auto mb-2 text-slate-400" />
        <p className="text-sm">No reviews yet</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h4 className="font-semibold text-slate-900 mb-3">Reviewers ({reviews.length})</h4>

      <div className="grid gap-3">
        {reviews.map((review) => (
          <Dialog key={review.id}>
            <DialogTrigger asChild>
              <Card className="cursor-pointer hover:shadow-md transition-shadow border-slate-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                        {review.isAnonymous ? (
                          <UserX className="w-4 h-4 text-slate-500" />
                        ) : (
                          <User className="w-4 h-4 text-slate-600" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900">
                          {review.isAnonymous ? "Anonymous Reviewer" : review.reviewerName}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="flex items-center gap-1">{getConfidenceStars(review.confidence)}</div>
                          <span className="text-xs text-slate-500">•</span>
                          <span className="text-xs text-slate-500">{review.reviewDate}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {getRecommendationIcon(review.recommendation)}
                      <Badge variant="secondary" className={`text-xs ${getRecommendationColor(review.recommendation)}`}>
                        {review.recommendation === "accept" ? "Accept" : "Changes"}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </DialogTrigger>

            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  {review.isAnonymous ? (
                    <UserX className="w-5 h-5 text-slate-500" />
                  ) : (
                    <User className="w-5 h-5 text-emerald-600" />
                  )}
                  {review.isAnonymous ? "Anonymous Review" : `Review by ${review.reviewerName}`}
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-6">
                {/* Reviewer Info */}
                {!review.isAnonymous && (
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">Reviewer Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-slate-500" />
                        <span className="text-sm font-medium">{review.reviewerName}</span>
                      </div>
                      {review.reviewerOrcid && (
                        <div className="flex items-center gap-2">
                          <ExternalLink className="w-4 h-4 text-slate-500" />
                          <a
                            href={`https://orcid.org/${review.reviewerOrcid}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-emerald-600 hover:underline"
                          >
                            ORCID: {review.reviewerOrcid}
                          </a>
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-slate-500" />
                        <span className="text-sm text-slate-600">Reviewed on {review.reviewDate}</span>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Review Details */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Review Assessment</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium text-slate-700">Domain Confidence</Label>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex items-center gap-1">{getConfidenceStars(review.confidence)}</div>
                        <span className="text-sm text-slate-600">({review.confidence}/5)</span>
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium text-slate-700">Recommendation</Label>
                      <div className="flex items-center gap-2 mt-1">
                        {getRecommendationIcon(review.recommendation)}
                        <Badge variant="secondary" className={getRecommendationColor(review.recommendation)}>
                          {review.recommendation === "accept" ? "Accept" : "Propose Changes"}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Comments */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Review Comments</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-slate-50 p-4 rounded-lg">
                      <p className="text-sm text-slate-700 whitespace-pre-wrap">{review.comments}</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </DialogContent>
          </Dialog>
        ))}
      </div>
    </div>
  )
}

function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return <label className={className}>{children}</label>
}

"use client"

import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { CheckCircle, Clock, XCircle, HelpCircle } from "lucide-react"
import { ReviewModal } from "@/components/review-modal"
import type { ReviewStatus } from "@/lib/data"

interface ReviewBadgeProps {
  reviewStatus: ReviewStatus
  size?: "sm" | "md" | "lg"
  showReviewButton?: boolean
  illustrationId?: string
  illustrationTitle?: string
  currentVersion?: string
}

export function ReviewBadge({
  reviewStatus,
  size = "md",
  showReviewButton = false,
  illustrationId,
  illustrationTitle = "",
  currentVersion = "1.0",
}: ReviewBadgeProps) {
  const getReviewBadge = () => {
    switch (reviewStatus.status) {
      case "peer-reviewed":
        return {
          icon: <CheckCircle className={`${size === "sm" ? "w-3 h-3" : "w-4 h-4"} text-green-600`} />,
          text: "Peer Reviewed",
          className: "bg-green-100 text-green-800 border-green-200",
          description: reviewStatus.reviewDate
            ? `Current version reviewed on ${reviewStatus.reviewDate}`
            : "Current version peer reviewed",
        }
      case "partially-reviewed":
        return {
          icon: <Clock className={`${size === "sm" ? "w-3 h-3" : "w-4 h-4"} text-amber-600`} />,
          text: `Partially Reviewed (${reviewStatus.reviewerCount}/2)`,
          className: "bg-amber-100 text-amber-800 border-amber-200",
          description: `Current version has ${reviewStatus.reviewerCount} of 2 required reviews`,
        }
      case "not-reviewed":
        return {
          icon: <XCircle className={`${size === "sm" ? "w-3 h-3" : "w-4 h-4"} text-slate-500`} />,
          text: "Not Peer Reviewed",
          className: "bg-slate-100 text-slate-700 border-slate-200",
          description: "Current version has not undergone peer review",
        }
      default:
        return {
          icon: <XCircle className={`${size === "sm" ? "w-3 h-3" : "w-4 h-4"} text-slate-500`} />,
          text: "Not Reviewed",
          className: "bg-slate-100 text-slate-700 border-slate-200",
          description: "Review status unknown",
        }
    }
  }

  const badge = getReviewBadge()

  return (
    <div className="flex items-center gap-2">
      <Badge
        variant="outline"
        className={`${badge.className} ${size === "sm" ? "text-xs px-2 py-1" : "text-sm px-3 py-1"} flex items-center gap-1`}
      >
        {badge.icon}
        {size !== "sm" && badge.text}
      </Badge>

      {size === "lg" && (
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">{badge.description}</span>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <HelpCircle className="w-4 h-4 text-slate-400 cursor-help" />
              </TooltipTrigger>
              <TooltipContent className="max-w-xs">
                <div className="space-y-2">
                  <p className="font-semibold">Review Requirements:</p>
                  <ul className="text-sm space-y-1">
                    <li>• Minimum 2 peer reviews required for current version</li>
                    <li>• Reviews from previous versions do not count</li>
                    <li>• Reviews assess scientific accuracy</li>
                    <li>• Reviews evaluate visual clarity</li>
                  </ul>
                </div>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      )}

      {showReviewButton && reviewStatus.status !== "peer-reviewed" && illustrationId && (
        <ReviewModal
          illustrationId={illustrationId}
          illustrationTitle={illustrationTitle}
          currentVersion={currentVersion}
        />
      )}
    </div>
  )
}

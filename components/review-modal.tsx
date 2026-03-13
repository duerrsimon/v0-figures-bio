"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { FileText, ExternalLink, User } from "lucide-react"

interface ReviewModalProps {
  illustrationId: string
  illustrationTitle: string
  currentVersion: string
}

export function ReviewModal({ illustrationId, illustrationTitle, currentVersion }: ReviewModalProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [orcidConnected, setOrcidConnected] = useState(false)
  const [orcidId, setOrcidId] = useState("")
  const [wantRecognition, setWantRecognition] = useState(false)
  const [confidence, setConfidence] = useState("")
  const [recommendation, setRecommendation] = useState("")
  const [comments, setComments] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleOrcidConnect = () => {
    // In a real implementation, this would redirect to ORCID OAuth
    setOrcidConnected(true)
    setOrcidId("0000-0000-0000-0000") // Mock ORCID ID
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // In a real implementation, this would submit to your API
    console.log({
      illustrationId,
      version: currentVersion,
      orcidId: orcidConnected ? orcidId : null,
      wantRecognition,
      confidence: Number.parseInt(confidence),
      recommendation,
      comments,
    })

    setIsSubmitting(false)
    setIsOpen(false)

    // Reset form
    setOrcidConnected(false)
    setOrcidId("")
    setWantRecognition(false)
    setConfidence("")
    setRecommendation("")
    setComments("")

    alert("Review submitted successfully!")
  }

  const confidenceOptions = [
    { value: "1", label: "1 - Limited knowledge", description: "I have basic understanding of this domain" },
    { value: "2", label: "2 - Some knowledge", description: "I have some experience in this area" },
    { value: "3", label: "3 - Moderate knowledge", description: "I have good understanding of this domain" },
    { value: "4", label: "4 - Strong knowledge", description: "I have extensive experience in this area" },
    { value: "5", label: "5 - Expert knowledge", description: "I am an expert in this scientific domain" },
  ]

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline">
          <FileText className="w-3 h-3 mr-1" />
          Review
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-600" />
            Submit Review
          </DialogTitle>
          <p className="text-sm text-slate-600">
            Review: <span className="font-medium">{illustrationTitle}</span> (v{currentVersion})
          </p>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* ORCID Connection */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Reviewer Identity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {!orcidConnected ? (
                <div className="space-y-3">
                  <p className="text-sm text-slate-600">
                    Connect your ORCID to verify your identity and get credit for your review.
                  </p>
                  <Button type="button" onClick={handleOrcidConnect} className="bg-green-600 hover:bg-green-700">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Connect ORCID
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-green-900">ORCID Connected</p>
                    <p className="text-xs text-green-700">{orcidId}</p>
                  </div>
                </div>
              )}

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="recognition"
                  checked={wantRecognition}
                  onCheckedChange={(checked) => setWantRecognition(checked as boolean)}
                />
                <Label htmlFor="recognition" className="text-sm">
                  I want to be recognized for this review (your name will be displayed publicly)
                </Label>
              </div>

              {!wantRecognition && (
                <p className="text-xs text-slate-500 ml-6">
                  Your review will be anonymous. Only your comments and rating will be visible.
                </p>
              )}
            </CardContent>
          </Card>

          {/* Confidence Rating */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Domain Expertise</CardTitle>
              <p className="text-sm text-slate-600">
                Rate your confidence in this scientific domain to help others understand the context of your review.
              </p>
            </CardHeader>
            <CardContent>
              <RadioGroup value={confidence} onValueChange={setConfidence} className="space-y-3">
                {confidenceOptions.map((option) => (
                  <div key={option.value} className="flex items-start space-x-3">
                    <RadioGroupItem value={option.value} id={`confidence-${option.value}`} className="mt-1" />
                    <div className="flex-1">
                      <Label htmlFor={`confidence-${option.value}`} className="text-sm font-medium">
                        {option.label}
                      </Label>
                      <p className="text-xs text-slate-500 mt-1">{option.description}</p>
                    </div>
                  </div>
                ))}
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Recommendation */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Recommendation</CardTitle>
              <p className="text-sm text-slate-600">What is your overall recommendation for this illustration?</p>
            </CardHeader>
            <CardContent>
              <RadioGroup value={recommendation} onValueChange={setRecommendation} className="space-y-3">
                <div className="flex items-center space-x-3">
                  <RadioGroupItem value="accept" id="accept" />
                  <Label htmlFor="accept" className="text-sm">
                    <span className="font-medium text-green-700">Accept</span> - The illustration is scientifically
                    accurate and ready for publication
                  </Label>
                </div>
                <div className="flex items-center space-x-3">
                  <RadioGroupItem value="propose-changes" id="propose-changes" />
                  <Label htmlFor="propose-changes" className="text-sm">
                    <span className="font-medium text-amber-700">Propose Changes</span> - The illustration needs
                    modifications before acceptance
                  </Label>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Comments */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Review Comments</CardTitle>
              <p className="text-sm text-slate-600">
                Provide detailed feedback about the scientific accuracy, clarity, and educational value of this
                illustration.
              </p>
            </CardHeader>
            <CardContent>
              <Textarea
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                placeholder="Please provide specific feedback about:
• Scientific accuracy of the illustration
• Clarity and educational value
• Suggestions for improvement (if any)
• Overall assessment of the work"
                className="min-h-[120px]"
                required
              />
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!confidence || !recommendation || !comments.trim() || isSubmitting}
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              {isSubmitting ? "Submitting..." : "Submit Review"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageCircle } from "lucide-react"

interface CommentsProps {
  illustrationId: string
  title: string
}

export function Comments({ illustrationId, title }: CommentsProps) {
  const commentsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!commentsRef.current) return

    // Clear any existing utterances
    commentsRef.current.innerHTML = ""

    const script = document.createElement("script")
    script.src = "https://utteranc.es/client.js"
    script.setAttribute("repo", "duerrsimon/v0-figures-bio")
    script.setAttribute("issue-term", `illustration-${illustrationId}`)
    script.setAttribute("label", "💬 illustration-comment")
    script.setAttribute("theme", "github-light")
    script.setAttribute("crossorigin", "anonymous")
    script.async = true

    commentsRef.current.appendChild(script)

    return () => {
      if (commentsRef.current) {
        commentsRef.current.innerHTML = ""
      }
    }
  }, [illustrationId])

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageCircle className="w-5 h-5 text-emerald-600" />
          Discussion & Comments
        </CardTitle>
        <p className="text-sm text-slate-600">
          Share your thoughts, ask questions, or provide feedback about this illustration. Comments are powered by{" "}
          <a href="https://utteranc.es" className="text-emerald-600 hover:underline" target="_blank" rel="noopener noreferrer">utteranc.es</a>{" "}
          and stored as GitHub issues.
        </p>
      </CardHeader>
      <CardContent>
        <div ref={commentsRef} className="min-h-[200px]" />
      </CardContent>
    </Card>
  )
}

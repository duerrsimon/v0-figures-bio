"use client"

import { useEffect } from "react"
import { IllustrationDetail } from "@/components/illustration-detail"
import { notFound } from "next/navigation"
import { illustrations } from "@/lib/data"

interface PageProps {
  params: {
    id: string
  }
}

export default function IllustrationPage({ params }: PageProps) {
  const illustration = illustrations.find((item) => item.id === params.id)

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  if (!illustration) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-white">
      <IllustrationDetail illustration={illustration} />
    </main>
  )
}

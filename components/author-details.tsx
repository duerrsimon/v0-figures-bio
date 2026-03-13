import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Twitter, Linkedin, Globe } from "lucide-react"
import type { Author } from "@/lib/data"

interface AuthorDetailsProps {
  authors: Author[]
}

export function AuthorDetails({ authors }: AuthorDetailsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <div className="w-6 h-6 bg-emerald-100 rounded flex items-center justify-center">
            <svg className="w-4 h-4 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
          </div>
          Authors
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {authors.map((author, index) => (
          <div key={index} className="space-y-3">
            <div>
              <h3 className="font-semibold text-slate-900">{author.name}</h3>
              <p className="text-sm text-slate-600">{author.affiliation}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {author.orcid && (
                <Button size="sm" variant="outline" asChild>
                  <a
                    href={`https://orcid.org/${author.orcid}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs"
                  >
                    <svg className="w-3 h-3 mr-1" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.016-5.325 5.016h-3.919V7.416zm1.444 1.303v7.444h2.297c2.359 0 3.588-1.444 3.588-3.722 0-2.016-1.091-3.722-3.588-3.722h-2.297z" />
                    </svg>
                    ORCID
                  </a>
                </Button>
              )}

              {author.email && (
                <Button size="sm" variant="outline" asChild>
                  <a href={`mailto:${author.email}`} className="text-xs">
                    <Mail className="w-3 h-3 mr-1" />
                    Email
                  </a>
                </Button>
              )}

              {author.twitter && (
                <Button size="sm" variant="outline" asChild>
                  <a
                    href={`https://twitter.com/${author.twitter}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs"
                  >
                    <Twitter className="w-3 h-3 mr-1" />
                    Twitter
                  </a>
                </Button>
              )}

              {author.linkedin && (
                <Button size="sm" variant="outline" asChild>
                  <a
                    href={`https://linkedin.com/in/${author.linkedin}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs"
                  >
                    <Linkedin className="w-3 h-3 mr-1" />
                    LinkedIn
                  </a>
                </Button>
              )}

              {author.website && (
                <Button size="sm" variant="outline" asChild>
                  <a href={author.website} target="_blank" rel="noopener noreferrer" className="text-xs">
                    <Globe className="w-3 h-3 mr-1" />
                    Website
                  </a>
                </Button>
              )}
            </div>

            {index < authors.length - 1 && <div className="border-b border-slate-200"></div>}
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

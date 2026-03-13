import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Mail, Twitter, Linkedin, Globe } from "lucide-react"
import Link from "next/link"

interface AdvisoryMember {
  name: string
  title: string
  affiliation: string
  expertise: string[]
  bio: string
  orcid?: string
  email?: string
  twitter?: string
  linkedin?: string
  website?: string
  photo?: string
}

const advisoryMembers: AdvisoryMember[] = [
  {
    name: "Elena Rodriguez",
    title: "Chair, Scientific Advisory Board",
    affiliation: "Department of Cell Biology, Harvard Medical School",
    expertise: ["Cell Biology", "Microscopy", "Scientific Visualization"],
    bio: "Elena Rodriguez is a leading expert in cellular imaging and scientific visualization. She has published over 150 papers and is known for her innovative approaches to representing complex biological processes.",
    orcid: "0000-0001-2345-6789",
    email: "erodriguez@hms.harvard.edu",
    twitter: "elena_rodriguez_bio",
    website: "https://rodriguez-lab.hms.harvard.edu",
    photo: "/placeholder.svg?height=200&width=200",
  },
  {
    name: "David Chen",
    title: "Advisory Board Member",
    affiliation: "Institute for Systems Biology, University of Washington",
    expertise: ["Systems Biology", "Bioinformatics", "Data Visualization"],
    bio: "David Chen specializes in systems biology and computational approaches to understanding biological networks. His work focuses on developing new methods for visualizing complex biological data.",
    orcid: "0000-0002-3456-7890",
    linkedin: "david-chen-systems-bio",
    website: "https://chen-systems.uw.edu",
    photo: "/placeholder.svg?height=200&width=200",
  },
  {
    name: "Maria Santos",
    title: "Advisory Board Member",
    affiliation: "Department of Molecular Biology, Stanford University",
    expertise: ["Molecular Biology", "Structural Biology", "Educational Technology"],
    bio: "Maria Santos is renowned for her contributions to molecular biology education and the development of innovative teaching tools. She has been instrumental in creating visual resources for complex molecular processes.",
    orcid: "0000-0003-4567-8901",
    email: "msantos@stanford.edu",
    twitter: "maria_santos_molbio",
    photo: "/placeholder.svg?height=200&width=200",
  },
  {
    name: "James Thompson",
    title: "Advisory Board Member",
    affiliation: "European Bioinformatics Institute (EMBL-EBI)",
    expertise: ["Bioinformatics", "Database Design", "Open Science"],
    bio: "James Thompson leads efforts in biological database development and open science initiatives. His expertise in data standards and interoperability is crucial for maintaining scientific accuracy in biological illustrations.",
    orcid: "0000-0004-5678-9012",
    website: "https://www.ebi.ac.uk/about/people/james-thompson",
    linkedin: "james-thompson-bioinformatics",
    photo: "/placeholder.svg?height=200&width=200",
  },
  {
    name: "Yuki Tanaka",
    title: "Advisory Board Member",
    affiliation: "RIKEN Center for Biosystems Dynamics Research",
    expertise: ["Biochemistry", "Protein Structure", "Scientific Illustration"],
    bio: "Yuki Tanaka combines expertise in protein biochemistry with a passion for scientific illustration. Her work bridges the gap between complex molecular mechanisms and accessible visual representations.",
    orcid: "0000-0005-6789-0123",
    email: "ytanaka@riken.jp",
    website: "https://tanaka-lab.riken.jp",
    photo: "/placeholder.svg?height=200&width=200",
  },
  {
    name: "Robert Kim",
    title: "Advisory Board Member",
    affiliation: "Department of Plant Sciences, UC Davis",
    expertise: ["Plant Biology", "Photosynthesis", "Environmental Science"],
    bio: "Robert Kim is a leading plant biologist whose research focuses on photosynthesis and plant responses to environmental change. He advocates for accurate representation of plant processes in scientific illustrations.",
    orcid: "0000-0006-7890-1234",
    twitter: "robert_kim_plants",
    linkedin: "robert-kim-plant-biology",
    photo: "/placeholder.svg?height=200&width=200",
  },
]

export default function AdvisoryBoardPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-slate-600 hover:text-slate-900">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Scientific Advisory Board</h1>
            <p className="text-lg text-slate-600 max-w-4xl">
              Our Scientific Advisory Board consists of leading researchers and educators who ensure the scientific
              accuracy, educational value, and accessibility of all illustrations in the Figures.Bio database.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Mission Statement */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Our Mission</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-slate-700">
              The Scientific Advisory Board provides oversight and guidance to ensure that all scientific illustrations
              in the Figures.Bio database meet the highest standards of scientific accuracy and educational
              effectiveness.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Key Responsibilities</h3>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• Review scientific accuracy of illustrations</li>
                  <li>• Evaluate educational effectiveness</li>
                  <li>• Provide guidance on best practices</li>
                  <li>• Ensure compliance with scientific standards</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Review Process</h3>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• Minimum 3 expert reviews required</li>
                  <li>• Assessment of scientific accuracy</li>
                  <li>• Evaluation of visual clarity</li>
                  <li>• Verification of biological entity mappings</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Advisory Board Members */}
        <div className="space-y-8">
          <h2 className="text-2xl font-bold text-slate-900">Board Members</h2>

          <div className="grid gap-8">
            {advisoryMembers.map((member, index) => (
              <Card key={index} className="overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Photo */}
                    <div className="flex-shrink-0">
                      <div className="w-32 h-32 bg-gradient-to-br from-emerald-100 to-slate-100 rounded-lg flex items-center justify-center">
                        <div className="w-24 h-24 bg-emerald-200 rounded-full"></div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 space-y-4">
                      <div>
                        <h3 className="text-xl font-bold text-slate-900">{member.name}</h3>
                        <p className="text-emerald-600 font-medium">{member.title}</p>
                        <p className="text-slate-600">{member.affiliation}</p>
                      </div>

                      <div>
                        <h4 className="font-semibold text-slate-900 mb-2">Areas of Expertise</h4>
                        <div className="flex flex-wrap gap-2">
                          {member.expertise.map((area, idx) => (
                            <Badge key={idx} variant="secondary" className="bg-emerald-100 text-emerald-700">
                              {area}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <p className="text-slate-700">{member.bio}</p>

                      {/* Contact Links */}
                      <div className="flex flex-wrap gap-2">
                        {member.orcid && (
                          <Button size="sm" variant="outline" asChild>
                            <a href={`https://orcid.org/${member.orcid}`} target="_blank" rel="noopener noreferrer">
                              <svg className="w-3 h-3 mr-1" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.016-5.325 5.016h-3.919V7.416zm1.444 1.303v7.444h2.297c2.359 0 3.588-1.444 3.588-3.722 0-2.016-1.091-3.722-3.588-3.722h-2.297z" />
                              </svg>
                              ORCID
                            </a>
                          </Button>
                        )}

                        {member.email && (
                          <Button size="sm" variant="outline" asChild>
                            <a href={`mailto:${member.email}`}>
                              <Mail className="w-3 h-3 mr-1" />
                              Email
                            </a>
                          </Button>
                        )}

                        {member.twitter && (
                          <Button size="sm" variant="outline" asChild>
                            <a href={`https://twitter.com/${member.twitter}`} target="_blank" rel="noopener noreferrer">
                              <Twitter className="w-3 h-3 mr-1" />
                              Twitter
                            </a>
                          </Button>
                        )}

                        {member.linkedin && (
                          <Button size="sm" variant="outline" asChild>
                            <a
                              href={`https://linkedin.com/in/${member.linkedin}`}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Linkedin className="w-3 h-3 mr-1" />
                              LinkedIn
                            </a>
                          </Button>
                        )}

                        {member.website && (
                          <Button size="sm" variant="outline" asChild>
                            <a href={member.website} target="_blank" rel="noopener noreferrer">
                              <Globe className="w-3 h-3 mr-1" />
                              Website
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Contact Information */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Contact the Advisory Board</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-700 mb-4">
              For questions about the review process, scientific accuracy concerns, or to nominate new board members,
              please contact our advisory board.
            </p>
            <Button className="bg-emerald-600 hover:bg-emerald-700">
              <Mail className="w-4 h-4 mr-2" />
              Contact Advisory Board
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

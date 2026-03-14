export interface BioIcon {
  name: string
  license: "CC0" | "CC BY" | "CC BY-SA 3.0" | "CC BY-SA 4.0"
  isAiGenerated: boolean
  source: "BioIcons" | "NIH BioArt" | "AI Generated" | "Custom" | "Wikimedia Commons"
  goId?: string // Gene Ontology ID
  uniprotId?: string // UniProt ID
  entityType: "protein" | "organelle" | "molecule" | "process" | "structure"
}

export interface Usage {
  title: string
  authors: string
  journal: string
  year: number
  doi?: string
}

export interface Author {
  name: string
  affiliation: string
  orcid?: string
  email?: string
  twitter?: string
  linkedin?: string
  website?: string
}

export interface Review {
  id: string
  reviewerName?: string // undefined for anonymous reviews
  reviewerOrcid?: string
  isAnonymous: boolean
  confidence: 1 | 2 | 3 | 4 | 5
  recommendation: "accept" | "propose-changes"
  comments: string
  reviewDate: string
  isRecognized: boolean
  version: string // Which version this review is for
}

export interface Version {
  version: string
  releaseDate: string
  changes: string
  isCurrentVersion: boolean
  reviews: Review[]
}

export interface ReviewStatus {
  status: "not-reviewed" | "peer-reviewed" | "partially-reviewed"
  reviewerCount?: number
  totalReviewers?: number
  reviewDate?: string
  currentVersionReviews: Review[]
}

// Helper function to determine review status based on current version reviews
export function getReviewStatus(currentVersionReviews: Review[]): ReviewStatus {
  const totalReviewsNeeded = 2 // Changed from 3 to 2
  const currentReviewCount = currentVersionReviews.length

  if (currentReviewCount === 0) {
    return {
      status: "not-reviewed",
      currentVersionReviews,
    }
  }

  if (currentReviewCount >= totalReviewsNeeded) {
    // Find the latest review date
    const latestReviewDate = currentVersionReviews
      .map((review) => new Date(review.reviewDate))
      .sort((a, b) => b.getTime() - a.getTime())[0]

    return {
      status: "peer-reviewed",
      reviewDate: latestReviewDate.toISOString().split("T")[0],
      currentVersionReviews,
    }
  }

  return {
    status: "partially-reviewed",
    reviewerCount: currentReviewCount,
    totalReviewers: totalReviewsNeeded,
    currentVersionReviews,
  }
}

export interface Illustration {
  id: string
  title: string
  description: string
  discipline: string
  license: "CC0" | "CC BY" | "CC BY-SA 3.0" | "CC BY-SA 4.0"
  authors: string[] // Keep for backward compatibility
  authorDetails: Author[]
  svgPath?: string // Path to SVG file in public/ directory
  createdDate: string
  doi?: string
  iconCount: number
  downloads: number
  hasAiIcons: boolean
  bioicons: BioIcon[]
  usedIn: Usage[]
  reviewStatus: ReviewStatus
  currentVersion: string
  versions: Version[]
}

export const disciplines = [
  "Cell Biology",
  "Molecular Biology",
  "Genetics",
  "Biochemistry",
  "Microbiology",
  "Immunology",
  "Neuroscience",
  "Ecology",
  "Evolution",
  "Plant Biology",
  "Marine Biology",
  "Bioinformatics",
  "Developmental Biology",
]

export const licenses = ["CC0", "CC BY", "CC BY-SA 3.0", "CC BY-SA 4.0"]

export const illustrations: Illustration[] = [
  {
    id: "signal-transduction",
    title: "Signal Transduction Pathways",
    description:
      "Comprehensive diagram of major signal transduction pathways including MAPK/ERK, PI3K/Akt, JAK/STAT, Wnt, and apoptosis signaling cascades with detailed molecular interactions.",
    discipline: "Cell Biology",
    license: "CC BY-SA 3.0",
    authors: ["Roadnottaken"],
    authorDetails: [
      {
        name: "Roadnottaken",
        affiliation: "Wikimedia Commons contributor",
        website: "https://commons.wikimedia.org/wiki/User:Roadnottaken",
      },
    ],
    svgPath: "/illustrations/signal-transduction-pathways.svg",
    createdDate: "2008-12-21",
    iconCount: 64,
    downloads: 0,
    hasAiIcons: false,
    currentVersion: "1.0",
    versions: [
      {
        version: "1.0",
        releaseDate: "2008-12-21",
        changes: "Original illustration from Wikimedia Commons with GO term annotations",
        isCurrentVersion: true,
        reviews: [],
      },
    ],
    reviewStatus: getReviewStatus([]),
    bioicons: [
      {
        name: "Plasma Membrane",
        license: "CC BY-SA 3.0",
        isAiGenerated: false,
        source: "Wikimedia Commons",
        goId: "GO:0005886",
        entityType: "structure",
      },
      {
        name: "Signal Transduction",
        license: "CC BY-SA 3.0",
        isAiGenerated: false,
        source: "Wikimedia Commons",
        goId: "GO:0007165",
        entityType: "process",
      },
      {
        name: "Receptor Activity",
        license: "CC BY-SA 3.0",
        isAiGenerated: false,
        source: "Wikimedia Commons",
        goId: "GO:0004872",
        entityType: "protein",
      },
      {
        name: "Protein Phosphorylation",
        license: "CC BY-SA 3.0",
        isAiGenerated: false,
        source: "Wikimedia Commons",
        goId: "GO:0006468",
        entityType: "process",
      },
      {
        name: "Cell Cycle",
        license: "CC BY-SA 3.0",
        isAiGenerated: false,
        source: "Wikimedia Commons",
        goId: "GO:0007049",
        entityType: "process",
      },
      {
        name: "Signaling",
        license: "CC BY-SA 3.0",
        isAiGenerated: false,
        source: "Wikimedia Commons",
        goId: "GO:0023052",
        entityType: "process",
      },
    ],
    usedIn: [
      {
        title: "Crosstalk between MAPK/ERK and PI3K/AKT Pathways in Cancer",
        authors: "Mendoza MC, Er EE, Bhatt D, et al.",
        journal: "Trends in Biochemical Sciences",
        year: 2011,
        doi: "10.1016/j.tibs.2011.03.006",
      },
      {
        title: "The JAK-STAT Pathway: Impact on Human Disease and Therapeutic Intervention",
        authors: "O'Shea JJ, Schwartz DM, Villarino AV, et al.",
        journal: "Annual Review of Medicine",
        year: 2015,
        doi: "10.1146/annurev-med-051113-024537",
      },
    ],
  },
  {
    id: "protostomes-deuterostomes",
    title: "Protostomes vs Deuterostomes",
    description:
      "Comparative embryological diagram showing the developmental differences between protostome and deuterostome animals, including gastrulation, coelom formation, and body plan organization.",
    discipline: "Developmental Biology",
    license: "CC BY-SA 3.0",
    authors: ["YassineMrabet"],
    authorDetails: [
      {
        name: "YassineMrabet",
        affiliation: "Wikimedia Commons contributor",
        website: "https://commons.wikimedia.org/wiki/User:YassineMrabet",
      },
    ],
    svgPath: "/illustrations/protostomes-vs-deuterostomes.svg",
    createdDate: "2009-10-14",
    iconCount: 9,
    downloads: 0,
    hasAiIcons: false,
    currentVersion: "1.0",
    versions: [
      {
        version: "1.0",
        releaseDate: "2009-10-14",
        changes: "Original illustration from Wikimedia Commons with GO term annotations",
        isCurrentVersion: true,
        reviews: [],
      },
    ],
    reviewStatus: getReviewStatus([]),
    bioicons: [
      {
        name: "Embryo Development",
        license: "CC BY-SA 3.0",
        isAiGenerated: false,
        source: "Wikimedia Commons",
        goId: "GO:0009790",
        entityType: "process",
      },
      {
        name: "Gastrulation",
        license: "CC BY-SA 3.0",
        isAiGenerated: false,
        source: "Wikimedia Commons",
        goId: "GO:0007369",
        entityType: "process",
      },
      {
        name: "Somitogenesis",
        license: "CC BY-SA 3.0",
        isAiGenerated: false,
        source: "Wikimedia Commons",
        goId: "GO:0001756",
        entityType: "process",
      },
      {
        name: "Oocyte Differentiation",
        license: "CC BY-SA 3.0",
        isAiGenerated: false,
        source: "Wikimedia Commons",
        goId: "GO:0009994",
        entityType: "process",
      },
      {
        name: "Animal Organ Development",
        license: "CC BY-SA 3.0",
        isAiGenerated: false,
        source: "Wikimedia Commons",
        goId: "GO:0048513",
        entityType: "process",
      },
      {
        name: "Multicellular Organism Development",
        license: "CC BY-SA 3.0",
        isAiGenerated: false,
        source: "Wikimedia Commons",
        goId: "GO:0007275",
        entityType: "process",
      },
      {
        name: "Cell Differentiation",
        license: "CC BY-SA 3.0",
        isAiGenerated: false,
        source: "Wikimedia Commons",
        goId: "GO:0030154",
        entityType: "process",
      },
      {
        name: "Anatomical Structure Development",
        license: "CC BY-SA 3.0",
        isAiGenerated: false,
        source: "Wikimedia Commons",
        goId: "GO:0048856",
        entityType: "structure",
      },
      {
        name: "Chordate Embryonic Development",
        license: "CC BY-SA 3.0",
        isAiGenerated: false,
        source: "Wikimedia Commons",
        goId: "GO:0043009",
        entityType: "process",
      },
    ],
    usedIn: [
      {
        title: "Deuterostome Phylogeny Reveals Monophyletic Chordata and the New Phylum Xenoturbellida",
        authors: "Bourlat SJ, Juliusdottir T, Lowe CJ, et al.",
        journal: "Nature",
        year: 2006,
        doi: "10.1038/nature04336",
      },
    ],
  },
  {
    id: "immune-response",
    title: "Immune Response",
    description:
      "Overview of the immune response showing key cellular and molecular components including T cell activation, complement activation, antigen processing, immunoglobulin production, and inflammatory signaling.",
    discipline: "Immunology",
    license: "CC BY-SA 4.0",
    authors: ["Nasonvassiliev"],
    authorDetails: [
      {
        name: "Nasonvassiliev",
        affiliation: "Wikimedia Commons contributor",
        website: "https://commons.wikimedia.org/wiki/User:Nasonvassiliev",
      },
    ],
    svgPath: "/illustrations/immune-response.svg",
    createdDate: "2019-07-01",
    iconCount: 14,
    downloads: 0,
    hasAiIcons: false,
    currentVersion: "1.0",
    versions: [
      {
        version: "1.0",
        releaseDate: "2019-07-01",
        changes: "Original illustration from Wikimedia Commons with GO term annotations",
        isCurrentVersion: true,
        reviews: [],
      },
    ],
    reviewStatus: getReviewStatus([]),
    bioicons: [
      {
        name: "Immune Response",
        license: "CC BY-SA 4.0",
        isAiGenerated: false,
        source: "Wikimedia Commons",
        goId: "GO:0006955",
        entityType: "process",
      },
      {
        name: "T Cell Activation",
        license: "CC BY-SA 4.0",
        isAiGenerated: false,
        source: "Wikimedia Commons",
        goId: "GO:0042110",
        entityType: "process",
      },
      {
        name: "Complement Activation",
        license: "CC BY-SA 4.0",
        isAiGenerated: false,
        source: "Wikimedia Commons",
        goId: "GO:0006958",
        entityType: "process",
      },
      {
        name: "Antigen Processing",
        license: "CC BY-SA 4.0",
        isAiGenerated: false,
        source: "Wikimedia Commons",
        goId: "GO:0019882",
        entityType: "process",
      },
      {
        name: "Immunoglobulin Production",
        license: "CC BY-SA 4.0",
        isAiGenerated: false,
        source: "Wikimedia Commons",
        goId: "GO:0002377",
        entityType: "molecule",
      },
      {
        name: "Inflammatory Response",
        license: "CC BY-SA 4.0",
        isAiGenerated: false,
        source: "Wikimedia Commons",
        goId: "GO:0006954",
        entityType: "process",
      },
      {
        name: "Cytokine Production",
        license: "CC BY-SA 4.0",
        isAiGenerated: false,
        source: "Wikimedia Commons",
        goId: "GO:0001816",
        entityType: "molecule",
      },
    ],
    usedIn: [
      {
        title: "Innate Immune Pattern Recognition: A Cell Biological Perspective",
        authors: "Bhatt DL, Lim WA, et al.",
        journal: "Annual Review of Immunology",
        year: 2018,
        doi: "10.1146/annurev-immunol-042617-053338",
      },
      {
        title: "The Complement System in Innate and Adaptive Immunity",
        authors: "Dunkelberger JR, Song WC",
        journal: "Immunologic Research",
        year: 2010,
        doi: "10.1007/s12026-009-8131-1",
      },
      {
        title: "T Cell Activation and the Immunological Synapse",
        authors: "Huppa JB, Davis MM",
        journal: "Annual Review of Immunology",
        year: 2003,
        doi: "10.1146/annurev.immunol.21.120601.141117",
      },
    ],
  },
]

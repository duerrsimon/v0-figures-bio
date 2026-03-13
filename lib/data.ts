export interface BioIcon {
  name: string
  license: "CC0" | "CC BY"
  isAiGenerated: boolean
  source: "BioIcons" | "NIH BioArt" | "AI Generated" | "Custom"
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
  license: "CC0" | "CC BY"
  authors: string[] // Keep for backward compatibility
  authorDetails: Author[]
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
]

export const licenses = ["CC0", "CC BY"]

export const illustrations: Illustration[] = [
  {
    id: "1",
    title: "Cell Division Process",
    description:
      "Comprehensive illustration showing the stages of mitosis with detailed cellular components and chromosome behavior.",
    discipline: "Cell Biology",
    license: "CC BY",
    authors: ["Sarah Chen", "Michael Rodriguez"],
    authorDetails: [
      {
        name: "Sarah Chen",
        affiliation: "Department of Cell Biology, Stanford University",
        orcid: "0000-0002-1825-0097",
        email: "schen@stanford.edu",
        twitter: "sarahchen_bio",
        website: "https://chenlab.stanford.edu",
      },
      {
        name: "Michael Rodriguez",
        affiliation: "Institute for Molecular Biology, UC Berkeley",
        orcid: "0000-0003-2156-8934",
        linkedin: "michael-rodriguez-bio",
        website: "https://rodriguez-lab.berkeley.edu",
      },
    ],
    createdDate: "2024-03-15",
    doi: "10.1234/figures.bio.2024.001",
    iconCount: 24,
    downloads: 1247,
    hasAiIcons: false,
    currentVersion: "2.1",
    versions: [
      {
        version: "1.0",
        releaseDate: "2024-03-15",
        changes: "Initial release with basic mitosis stages",
        isCurrentVersion: false,
        reviews: [
          {
            id: "rev-1-v1",
            reviewerName: "Dr. Patricia Williams",
            reviewerOrcid: "0000-0001-1111-2222",
            isAnonymous: false,
            confidence: 4,
            recommendation: "propose-changes",
            comments:
              "Good start but needs more detail in the spindle apparatus. Consider adding kinetochore proteins.",
            reviewDate: "2024-03-16",
            isRecognized: true,
            version: "1.0",
          },
          {
            id: "rev-2-v1",
            isAnonymous: true,
            confidence: 3,
            recommendation: "propose-changes",
            comments: "The chromosome condensation could be better illustrated. Overall structure is good.",
            reviewDate: "2024-03-17",
            isRecognized: false,
            version: "1.0",
          },
        ],
      },
      {
        version: "2.0",
        releaseDate: "2024-03-20",
        changes: "Added detailed spindle apparatus, improved chromosome visualization, added kinetochore proteins",
        isCurrentVersion: false,
        reviews: [
          {
            id: "rev-1-v2",
            reviewerName: "Dr. Elena Martinez",
            reviewerOrcid: "0000-0001-2345-6789",
            isAnonymous: false,
            confidence: 5,
            recommendation: "accept",
            comments:
              "Excellent improvements! The spindle apparatus is now accurately represented. Great work on the kinetochore details.",
            reviewDate: "2024-03-21",
            isRecognized: true,
            version: "2.0",
          },
          {
            id: "rev-2-v2",
            reviewerName: "Prof. James Wilson",
            reviewerOrcid: "0000-0002-3456-7890",
            isAnonymous: false,
            confidence: 5,
            recommendation: "accept",
            comments:
              "Outstanding work. This will be very useful for educational purposes. The scientific accuracy is impeccable.",
            reviewDate: "2024-03-22",
            isRecognized: true,
            version: "2.0",
          },
        ],
      },
      {
        version: "2.1",
        releaseDate: "2024-03-25",
        changes: "Minor color adjustments for better accessibility, improved legend clarity",
        isCurrentVersion: true,
        reviews: [
          {
            id: "rev-1-v2.1",
            isAnonymous: true,
            confidence: 4,
            recommendation: "accept",
            comments:
              "The accessibility improvements are appreciated. Colors are now much clearer for colorblind users.",
            reviewDate: "2024-03-26",
            isRecognized: false,
            version: "2.1",
          },
        ],
      },
    ],
    reviewStatus: getReviewStatus([
      {
        id: "rev-1-v2.1",
        isAnonymous: true,
        confidence: 4,
        recommendation: "accept",
        comments: "The accessibility improvements are appreciated. Colors are now much clearer for colorblind users.",
        reviewDate: "2024-03-26",
        isRecognized: false,
        version: "2.1",
      },
    ]),
    bioicons: [
      {
        name: "Cell",
        license: "CC BY",
        isAiGenerated: false,
        source: "BioIcons",
        goId: "GO:0005623",
        entityType: "structure",
      },
      {
        name: "Chromosome",
        license: "CC BY",
        isAiGenerated: false,
        source: "BioIcons",
        goId: "GO:0005694",
        entityType: "structure",
      },
      {
        name: "Nucleus",
        license: "CC0",
        isAiGenerated: false,
        source: "NIH BioArt",
        goId: "GO:0005634",
        entityType: "organelle",
      },
      {
        name: "Spindle Fiber",
        license: "CC BY",
        isAiGenerated: true,
        source: "AI Generated",
        goId: "GO:0005819",
        entityType: "structure",
      },
      {
        name: "Centrosome",
        license: "CC0",
        isAiGenerated: false,
        source: "BioIcons",
        goId: "GO:0005813",
        entityType: "organelle",
      },
      {
        name: "Kinetochore",
        license: "CC BY",
        isAiGenerated: false,
        source: "NIH BioArt",
        goId: "GO:0000776",
        entityType: "structure",
      },
    ],
    usedIn: [
      {
        title: "Understanding Mitotic Regulation in Cancer Cells",
        authors: "Chen, S., Rodriguez, M., et al.",
        journal: "Cell Biology International",
        year: 2024,
        doi: "10.1002/cbin.12345",
      },
      {
        title: "Teaching Cell Division: A Visual Approach",
        authors: "Rodriguez, M.",
        journal: "Biology Education Quarterly",
        year: 2024,
      },
    ],
  },
  {
    id: "2",
    title: "DNA Replication Mechanism",
    description:
      "Detailed visualization of DNA replication showing helicase, polymerase, and other key enzymes in action.",
    discipline: "Molecular Biology",
    license: "CC0",
    authors: ["Emily Watson", "James Liu"],
    authorDetails: [
      {
        name: "Emily Watson",
        affiliation: "Department of Molecular Biology, Harvard University",
        orcid: "0000-0001-5432-1098",
        email: "ewatson@harvard.edu",
        twitter: "emilywatson_mol",
      },
      {
        name: "James Liu",
        affiliation: "Center for Genomic Sciences, MIT",
        orcid: "0000-0002-7654-3210",
        linkedin: "james-liu-genomics",
      },
    ],
    createdDate: "2024-02-28",
    iconCount: 18,
    downloads: 892,
    hasAiIcons: true,
    currentVersion: "1.2",
    versions: [
      {
        version: "1.0",
        releaseDate: "2024-02-28",
        changes: "Initial release with basic DNA replication components",
        isCurrentVersion: false,
        reviews: [
          {
            id: "rev-1-v1-dna",
            reviewerName: "Dr. Robert Kim",
            reviewerOrcid: "0000-0003-1111-3333",
            isAnonymous: false,
            confidence: 5,
            recommendation: "propose-changes",
            comments:
              "Good foundation but the helicase positioning needs correction. The unwinding mechanism should be more accurate.",
            reviewDate: "2024-03-01",
            isRecognized: true,
            version: "1.0",
          },
        ],
      },
      {
        version: "1.1",
        releaseDate: "2024-03-05",
        changes: "Corrected helicase positioning, improved DNA unwinding visualization",
        isCurrentVersion: false,
        reviews: [
          {
            id: "rev-1-v1.1-dna",
            reviewerName: "Dr. Maria Santos",
            reviewerOrcid: "0000-0003-4567-8901",
            isAnonymous: false,
            confidence: 4,
            recommendation: "propose-changes",
            comments:
              "Better helicase representation but the polymerase clamp needs more detail. Consider adding PCNA.",
            reviewDate: "2024-03-06",
            isRecognized: true,
            version: "1.1",
          },
        ],
      },
      {
        version: "1.2",
        releaseDate: "2024-03-10",
        changes:
          "Added PCNA clamp details, enhanced polymerase visualization, improved Okazaki fragment representation",
        isCurrentVersion: true,
        reviews: [
          {
            id: "rev-1-v1.2-dna",
            isAnonymous: true,
            confidence: 3,
            recommendation: "accept",
            comments: "Much improved! The PCNA addition makes the mechanism clearer. Good educational value.",
            reviewDate: "2024-03-11",
            isRecognized: false,
            version: "1.2",
          },
          {
            id: "rev-2-v1.2-dna",
            reviewerName: "Prof. David Chen",
            reviewerOrcid: "0000-0004-2222-4444",
            isAnonymous: false,
            confidence: 5,
            recommendation: "accept",
            comments:
              "Excellent work on the latest version. The molecular details are now scientifically accurate and well-presented.",
            reviewDate: "2024-03-12",
            isRecognized: true,
            version: "1.2",
          },
        ],
      },
    ],
    reviewStatus: getReviewStatus([
      {
        id: "rev-1-v1.2-dna",
        isAnonymous: true,
        confidence: 3,
        recommendation: "accept",
        comments: "Much improved! The PCNA addition makes the mechanism clearer. Good educational value.",
        reviewDate: "2024-03-11",
        isRecognized: false,
        version: "1.2",
      },
      {
        id: "rev-2-v1.2-dna",
        reviewerName: "Prof. David Chen",
        reviewerOrcid: "0000-0004-2222-4444",
        isAnonymous: false,
        confidence: 5,
        recommendation: "accept",
        comments:
          "Excellent work on the latest version. The molecular details are now scientifically accurate and well-presented.",
        reviewDate: "2024-03-12",
        isRecognized: true,
        version: "1.2",
      },
    ]),
    bioicons: [
      {
        name: "DNA Double Helix",
        license: "CC0",
        isAiGenerated: false,
        source: "BioIcons",
        goId: "GO:0003677",
        entityType: "molecule",
      },
      {
        name: "DNA Polymerase",
        license: "CC BY",
        isAiGenerated: true,
        source: "AI Generated",
        uniprotId: "P00582",
        entityType: "protein",
      },
      {
        name: "Helicase",
        license: "CC0",
        isAiGenerated: false,
        source: "BioIcons",
        uniprotId: "P03004",
        entityType: "protein",
      },
      {
        name: "Primase",
        license: "CC BY",
        isAiGenerated: true,
        source: "AI Generated",
        uniprotId: "P20437",
        entityType: "protein",
      },
      {
        name: "Ligase",
        license: "CC0",
        isAiGenerated: false,
        source: "NIH BioArt",
        uniprotId: "P18858",
        entityType: "protein",
      },
      {
        name: "Okazaki Fragment",
        license: "CC BY",
        isAiGenerated: false,
        source: "BioIcons",
        goId: "GO:0043596",
        entityType: "structure",
      },
    ],
    usedIn: [
      {
        title: "Molecular Mechanisms of DNA Replication Fidelity",
        authors: "Watson, E., Liu, J.",
        journal: "Nature Molecular Biology",
        year: 2024,
        doi: "10.1038/nmb.2024.123",
      },
    ],
  },
  {
    id: "3",
    title: "Photosynthesis Pathway",
    description:
      "Complete illustration of photosynthetic processes including light and dark reactions in chloroplasts.",
    discipline: "Plant Biology",
    license: "CC BY",
    authors: ["Maria Gonzalez", "Robert Kim"],
    authorDetails: [
      {
        name: "Maria Gonzalez",
        affiliation: "Department of Plant Sciences, UC Davis",
        orcid: "0000-0003-9876-5432",
        email: "mgonzalez@ucdavis.edu",
        website: "https://gonzalez-photosynthesis.ucdavis.edu",
      },
      {
        name: "Robert Kim",
        affiliation: "Institute of Plant Biology, Cornell University",
        orcid: "0000-0001-2468-1357",
        twitter: "robertkim_plants",
        linkedin: "robert-kim-plantbio",
      },
    ],
    createdDate: "2024-01-20",
    iconCount: 32,
    downloads: 1456,
    hasAiIcons: false,
    currentVersion: "1.0",
    versions: [
      {
        version: "1.0",
        releaseDate: "2024-01-20",
        changes: "Initial release with complete photosynthesis pathway",
        isCurrentVersion: true,
        reviews: [],
      },
    ],
    reviewStatus: getReviewStatus([]),
    bioicons: [
      { name: "Chloroplast", license: "CC BY", isAiGenerated: false, source: "BioIcons" },
      { name: "Thylakoid", license: "CC0", isAiGenerated: false, source: "NIH BioArt" },
      { name: "ATP Synthase", license: "CC BY", isAiGenerated: false, source: "BioIcons" },
      { name: "NADPH", license: "CC0", isAiGenerated: false, source: "NIH BioArt" },
      { name: "Calvin Cycle", license: "CC BY", isAiGenerated: false, source: "BioIcons" },
      { name: "Photosystem II", license: "CC BY", isAiGenerated: false, source: "BioIcons" },
    ],
    usedIn: [
      {
        title: "Efficiency of Photosynthetic Light Harvesting",
        authors: "Gonzalez, M., Kim, R., et al.",
        journal: "Plant Physiology",
        year: 2024,
        doi: "10.1104/pp.24.00456",
      },
      {
        title: "Climate Change Effects on Photosynthesis",
        authors: "Kim, R.",
        journal: "Environmental Plant Biology",
        year: 2023,
      },
    ],
  },
  {
    id: "4",
    title: "Immune System Response",
    description: "Comprehensive diagram showing innate and adaptive immune responses to pathogen invasion.",
    discipline: "Immunology",
    license: "CC0",
    authors: ["Lisa Park", "David Thompson"],
    authorDetails: [
      {
        name: "Lisa Park",
        affiliation: "Department of Immunology, Johns Hopkins University",
        orcid: "0000-0002-3456-7890",
        email: "lpark@jhu.edu",
        twitter: "lisapark_immuno",
      },
      {
        name: "David Thompson",
        affiliation: "Center for Immunotherapy, Memorial Sloan Kettering",
        orcid: "0000-0003-5678-9012",
        linkedin: "david-thompson-immunology",
        website: "https://thompson-immunolab.mskcc.org",
      },
    ],
    createdDate: "2024-04-10",
    iconCount: 28,
    downloads: 734,
    hasAiIcons: true,
    currentVersion: "1.1",
    versions: [
      {
        version: "1.0",
        releaseDate: "2024-04-10",
        changes: "Initial release with basic immune response components",
        isCurrentVersion: false,
        reviews: [
          {
            id: "rev-1-v1-immune",
            reviewerName: "Dr. Sarah Johnson",
            reviewerOrcid: "0000-0004-5678-9012",
            isAnonymous: false,
            confidence: 4,
            recommendation: "propose-changes",
            comments: "Good foundation but needs more detail on complement system. Consider adding NK cells.",
            reviewDate: "2024-04-11",
            isRecognized: true,
            version: "1.0",
          },
        ],
      },
      {
        version: "1.1",
        releaseDate: "2024-04-15",
        changes: "Added complement system details, included NK cells, improved cytokine network visualization",
        isCurrentVersion: true,
        reviews: [
          {
            id: "rev-1-v1.1-immune",
            reviewerName: "Dr. Sarah Johnson",
            reviewerOrcid: "0000-0004-5678-9012",
            isAnonymous: false,
            confidence: 5,
            recommendation: "accept",
            comments: "Excellent improvements! The complement system and NK cell additions make this comprehensive.",
            reviewDate: "2024-04-16",
            isRecognized: true,
            version: "1.1",
          },
          {
            id: "rev-2-v1.1-immune",
            isAnonymous: true,
            confidence: 4,
            recommendation: "accept",
            comments: "Much more complete now. The pathogen-host interaction is clearly depicted with good detail.",
            reviewDate: "2024-04-17",
            isRecognized: false,
            version: "1.1",
          },
          {
            id: "rev-3-v1.1-immune",
            reviewerName: "Prof. Michael Chen",
            reviewerOrcid: "0000-0005-6789-0123",
            isAnonymous: false,
            confidence: 5,
            recommendation: "accept",
            comments: "Outstanding work. This will be invaluable for immunology education and research presentations.",
            reviewDate: "2024-04-18",
            isRecognized: true,
            version: "1.1",
          },
        ],
      },
    ],
    reviewStatus: getReviewStatus([
      {
        id: "rev-1-v1.1-immune",
        reviewerName: "Dr. Sarah Johnson",
        reviewerOrcid: "0000-0004-5678-9012",
        isAnonymous: false,
        confidence: 5,
        recommendation: "accept",
        comments: "Excellent improvements! The complement system and NK cell additions make this comprehensive.",
        reviewDate: "2024-04-16",
        isRecognized: true,
        version: "1.1",
      },
      {
        id: "rev-2-v1.1-immune",
        isAnonymous: true,
        confidence: 4,
        recommendation: "accept",
        comments: "Much more complete now. The pathogen-host interaction is clearly depicted with good detail.",
        reviewDate: "2024-04-17",
        isRecognized: false,
        version: "1.1",
      },
      {
        id: "rev-3-v1.1-immune",
        reviewerName: "Prof. Michael Chen",
        reviewerOrcid: "0000-0005-6789-0123",
        isAnonymous: false,
        confidence: 5,
        recommendation: "accept",
        comments: "Outstanding work. This will be invaluable for immunology education and research presentations.",
        reviewDate: "2024-04-18",
        isRecognized: true,
        version: "1.1",
      },
    ]),
    bioicons: [
      { name: "T Cell", license: "CC0", isAiGenerated: false, source: "BioIcons" },
      { name: "B Cell", license: "CC BY", isAiGenerated: false, source: "BioIcons" },
      { name: "Antibody", license: "CC0", isAiGenerated: false, source: "NIH BioArt" },
      { name: "Macrophage", license: "CC BY", isAiGenerated: true, source: "AI Generated" },
      { name: "Dendritic Cell", license: "CC0", isAiGenerated: false, source: "NIH BioArt" },
      { name: "Cytokine", license: "CC BY", isAiGenerated: true, source: "AI Generated" },
    ],
    usedIn: [
      {
        title: "Novel Immunotherapy Approaches",
        authors: "Park, L., Thompson, D.",
        journal: "Immunology Today",
        year: 2024,
        doi: "10.1016/j.it.2024.03.001",
      },
    ],
  },
  {
    id: "5",
    title: "Neural Network Structure",
    description:
      "Detailed illustration of neural connections, synapses, and signal transmission in the nervous system.",
    discipline: "Neuroscience",
    license: "CC BY",
    authors: ["Anna Petrov", "Carlos Martinez"],
    authorDetails: [
      {
        name: "Anna Petrov",
        affiliation: "Department of Neuroscience, Yale University",
        orcid: "0000-0001-1111-2222",
        email: "apetrov@yale.edu",
        website: "https://petrov-neurolab.yale.edu",
      },
      {
        name: "Carlos Martinez",
        affiliation: "Center for Neural Systems, Caltech",
        orcid: "0000-0002-3333-4444",
        twitter: "carlosmartinez_neuro",
        linkedin: "carlos-martinez-neuroscience",
      },
    ],
    createdDate: "2024-03-05",
    iconCount: 21,
    downloads: 1123,
    hasAiIcons: false,
    currentVersion: "1.0",
    versions: [
      {
        version: "1.0",
        releaseDate: "2024-03-05",
        changes: "Initial release with neural network structure and synaptic connections",
        isCurrentVersion: true,
        reviews: [
          {
            id: "rev-1-v1-neural",
            reviewerName: "Dr. Lisa Wang",
            reviewerOrcid: "0000-0006-7890-1234",
            isAnonymous: false,
            confidence: 4,
            recommendation: "propose-changes",
            comments:
              "Good illustration but the synaptic transmission details could be enhanced. Consider adding more molecular detail to the neurotransmitter release mechanism.",
            reviewDate: "2024-03-08",
            isRecognized: true,
            version: "1.0",
          },
        ],
      },
    ],
    reviewStatus: getReviewStatus([
      {
        id: "rev-1-v1-neural",
        reviewerName: "Dr. Lisa Wang",
        reviewerOrcid: "0000-0006-7890-1234",
        isAnonymous: false,
        confidence: 4,
        recommendation: "propose-changes",
        comments:
          "Good illustration but the synaptic transmission details could be enhanced. Consider adding more molecular detail to the neurotransmitter release mechanism.",
        reviewDate: "2024-03-08",
        isRecognized: true,
        version: "1.0",
      },
    ]),
    bioicons: [
      { name: "Neuron", license: "CC BY", isAiGenerated: false, source: "BioIcons" },
      { name: "Synapse", license: "CC0", isAiGenerated: false, source: "NIH BioArt" },
      { name: "Axon", license: "CC BY", isAiGenerated: false, source: "BioIcons" },
      { name: "Dendrite", license: "CC0", isAiGenerated: false, source: "NIH BioArt" },
      { name: "Myelin Sheath", license: "CC BY", isAiGenerated: false, source: "BioIcons" },
      { name: "Neurotransmitter", license: "CC0", isAiGenerated: false, source: "NIH BioArt" },
    ],
    usedIn: [
      {
        title: "Synaptic Plasticity in Learning and Memory",
        authors: "Petrov, A., Martinez, C.",
        journal: "Nature Neuroscience",
        year: 2024,
        doi: "10.1038/nn.2024.789",
      },
      {
        title: "Neural Circuit Development",
        authors: "Martinez, C.",
        journal: "Developmental Neurobiology",
        year: 2024,
      },
    ],
  },
  {
    id: "6",
    title: "Protein Folding Process",
    description:
      "Step-by-step visualization of protein folding from primary structure to functional tertiary structure.",
    discipline: "Biochemistry",
    license: "CC0",
    authors: ["Jennifer Adams", "Yuki Tanaka"],
    authorDetails: [
      {
        name: "Jennifer Adams",
        affiliation: "Department of Biochemistry, University of Washington",
        orcid: "0000-0003-5555-6666",
        email: "jadams@uw.edu",
        twitter: "jennifer_adams_bio",
      },
      {
        name: "Yuki Tanaka",
        affiliation: "Institute for Protein Research, Osaka University",
        orcid: "0000-0001-7777-8888",
        website: "https://tanaka-protein.osaka-u.ac.jp",
        linkedin: "yuki-tanaka-protein",
      },
    ],
    createdDate: "2024-02-14",
    iconCount: 16,
    downloads: 967,
    hasAiIcons: true,
    currentVersion: "1.0",
    versions: [
      {
        version: "1.0",
        releaseDate: "2024-02-14",
        changes: "Initial release with protein folding pathway from primary to tertiary structure",
        isCurrentVersion: true,
        reviews: [],
      },
    ],
    reviewStatus: getReviewStatus([]),
    bioicons: [
      { name: "Amino Acid", license: "CC0", isAiGenerated: false, source: "BioIcons" },
      { name: "Peptide Bond", license: "CC BY", isAiGenerated: false, source: "BioIcons" },
      { name: "Alpha Helix", license: "CC0", isAiGenerated: false, source: "NIH BioArt" },
      { name: "Beta Sheet", license: "CC BY", isAiGenerated: true, source: "AI Generated" },
      { name: "Chaperone Protein", license: "CC0", isAiGenerated: true, source: "AI Generated" },
      { name: "Disulfide Bond", license: "CC BY", isAiGenerated: false, source: "BioIcons" },
    ],
    usedIn: [
      {
        title: "Protein Misfolding in Neurodegenerative Diseases",
        authors: "Adams, J., Tanaka, Y.",
        journal: "Biochemical Journal",
        year: 2024,
        doi: "10.1042/bj.2024.0234",
      },
    ],
  },
  {
    id: "7",
    title: "Ecosystem Food Web",
    description: "Complex food web showing energy flow and trophic relationships in a temperate forest ecosystem.",
    discipline: "Ecology",
    license: "CC BY",
    authors: ["Mark Wilson", "Sarah Green"],
    authorDetails: [
      {
        name: "Mark Wilson",
        affiliation: "Department of Ecology, University of Colorado Boulder",
        orcid: "0000-0002-9999-0000",
        email: "mwilson@colorado.edu",
        website: "https://wilson-ecology.colorado.edu",
      },
      {
        name: "Sarah Green",
        affiliation: "Forest Ecology Institute, Oregon State University",
        orcid: "0000-0003-1111-2222",
        twitter: "sarahgreen_ecology",
        linkedin: "sarah-green-forest-ecology",
      },
    ],
    createdDate: "2024-01-30",
    iconCount: 35,
    downloads: 1289,
    hasAiIcons: false,
    currentVersion: "1.0",
    versions: [
      {
        version: "1.0",
        releaseDate: "2024-01-30",
        changes: "Initial release with comprehensive forest ecosystem food web",
        isCurrentVersion: true,
        reviews: [
          {
            id: "rev-1-v1-eco",
            reviewerName: "Dr. Robert Kim",
            reviewerOrcid: "0000-0007-8901-2345",
            isAnonymous: false,
            confidence: 5,
            recommendation: "accept",
            comments:
              "Excellent representation of ecosystem dynamics. The trophic relationships are clearly illustrated and scientifically accurate.",
            reviewDate: "2024-02-03",
            isRecognized: true,
            version: "1.0",
          },
          {
            id: "rev-2-v1-eco",
            isAnonymous: true,
            confidence: 4,
            recommendation: "accept",
            comments:
              "Good work on the food web complexity. Minor suggestion: consider adding more detail to decomposer pathways, but overall excellent.",
            reviewDate: "2024-02-04",
            isRecognized: false,
            version: "1.0",
          },
          {
            id: "rev-3-v1-eco",
            reviewerName: "Prof. Amanda Davis",
            reviewerOrcid: "0000-0008-9012-3456",
            isAnonymous: false,
            confidence: 5,
            recommendation: "accept",
            comments:
              "Outstanding ecological illustration. This will be very useful for teaching ecosystem concepts. The energy flow is well represented.",
            reviewDate: "2024-02-05",
            isRecognized: true,
            version: "1.0",
          },
        ],
      },
    ],
    reviewStatus: getReviewStatus([
      {
        id: "rev-1-v1-eco",
        reviewerName: "Dr. Robert Kim",
        reviewerOrcid: "0000-0007-8901-2345",
        isAnonymous: false,
        confidence: 5,
        recommendation: "accept",
        comments:
          "Excellent representation of ecosystem dynamics. The trophic relationships are clearly illustrated and scientifically accurate.",
        reviewDate: "2024-02-03",
        isRecognized: true,
        version: "1.0",
      },
      {
        id: "rev-2-v1-eco",
        isAnonymous: true,
        confidence: 4,
        recommendation: "accept",
        comments:
          "Good work on the food web complexity. Minor suggestion: consider adding more detail to decomposer pathways, but overall excellent.",
        reviewDate: "2024-02-04",
        isRecognized: false,
        version: "1.0",
      },
      {
        id: "rev-3-v1-eco",
        reviewerName: "Prof. Amanda Davis",
        reviewerOrcid: "0000-0008-9012-3456",
        isAnonymous: false,
        confidence: 5,
        recommendation: "accept",
        comments:
          "Outstanding ecological illustration. This will be very useful for teaching ecosystem concepts. The energy flow is well represented.",
        reviewDate: "2024-02-05",
        isRecognized: true,
        version: "1.0",
      },
    ]),
    bioicons: [
      { name: "Producer", license: "CC BY", isAiGenerated: false, source: "BioIcons" },
      { name: "Primary Consumer", license: "CC0", isAiGenerated: false, source: "NIH BioArt" },
      { name: "Secondary Consumer", license: "CC BY", isAiGenerated: false, source: "BioIcons" },
      { name: "Decomposer", license: "CC0", isAiGenerated: false, source: "NIH BioArt" },
      { name: "Energy Flow Arrow", license: "CC BY", isAiGenerated: false, source: "BioIcons" },
      { name: "Trophic Level", license: "CC0", isAiGenerated: false, source: "NIH BioArt" },
    ],
    usedIn: [
      {
        title: "Biodiversity Loss and Ecosystem Stability",
        authors: "Wilson, M., Green, S.",
        journal: "Ecology Letters",
        year: 2024,
        doi: "10.1111/ele.14567",
      },
      {
        title: "Forest Ecosystem Dynamics",
        authors: "Green, S.",
        journal: "Forest Ecology and Management",
        year: 2023,
      },
    ],
  },
  {
    id: "8",
    title: "Gene Expression Regulation",
    description: "Detailed illustration of transcriptional and post-transcriptional gene regulation mechanisms.",
    discipline: "Genetics",
    license: "CC0",
    authors: ["Kevin Chang", "Rachel Brown"],
    authorDetails: [
      {
        name: "Kevin Chang",
        affiliation: "Department of Genetics, University of Pennsylvania",
        orcid: "0000-0001-3333-4444",
        email: "kchang@upenn.edu",
        twitter: "kevinchang_genetics",
      },
      {
        name: "Rachel Brown",
        affiliation: "Center for Gene Regulation, Cold Spring Harbor Laboratory",
        orcid: "0000-0002-5555-6666",
        website: "https://brown-genereg.cshl.edu",
        linkedin: "rachel-brown-genetics",
      },
    ],
    createdDate: "2024-04-02",
    iconCount: 22,
    downloads: 845,
    hasAiIcons: true,
    currentVersion: "1.0",
    versions: [
      {
        version: "1.0",
        releaseDate: "2024-04-02",
        changes: "Initial release with comprehensive gene regulation mechanisms",
        isCurrentVersion: true,
        reviews: [
          {
            id: "rev-1-v1-gene",
            reviewerName: "Dr. Thomas Lee",
            reviewerOrcid: "0000-0009-0123-4567",
            isAnonymous: false,
            confidence: 5,
            recommendation: "accept",
            comments:
              "Comprehensive and accurate representation of gene regulation mechanisms. Excellent scientific quality and educational value.",
            reviewDate: "2024-04-06",
            isRecognized: true,
            version: "1.0",
          },
          {
            id: "rev-2-v1-gene",
            isAnonymous: true,
            confidence: 4,
            recommendation: "accept",
            comments:
              "Well-structured illustration. The transcription factor interactions are clearly shown and the post-transcriptional elements are well integrated.",
            reviewDate: "2024-04-07",
            isRecognized: false,
            version: "1.0",
          },
          {
            id: "rev-3-v1-gene",
            reviewerName: "Prof. Jennifer Kim",
            reviewerOrcid: "0000-0010-1234-5678",
            isAnonymous: false,
            confidence: 5,
            recommendation: "accept",
            comments:
              "Outstanding work on gene regulation visualization. This will be invaluable for genetics education and research presentations.",
            reviewDate: "2024-04-08",
            isRecognized: true,
            version: "1.0",
          },
        ],
      },
    ],
    reviewStatus: getReviewStatus([
      {
        id: "rev-1-v1-gene",
        reviewerName: "Dr. Thomas Lee",
        reviewerOrcid: "0000-0009-0123-4567",
        isAnonymous: false,
        confidence: 5,
        recommendation: "accept",
        comments:
          "Comprehensive and accurate representation of gene regulation mechanisms. Excellent scientific quality and educational value.",
        reviewDate: "2024-04-06",
        isRecognized: true,
        version: "1.0",
      },
      {
        id: "rev-2-v1-gene",
        isAnonymous: true,
        confidence: 4,
        recommendation: "accept",
        comments:
          "Well-structured illustration. The transcription factor interactions are clearly shown and the post-transcriptional elements are well integrated.",
        reviewDate: "2024-04-07",
        isRecognized: false,
        version: "1.0",
      },
      {
        id: "rev-3-v1-gene",
        reviewerName: "Prof. Jennifer Kim",
        reviewerOrcid: "0000-0010-1234-5678",
        isAnonymous: false,
        confidence: 5,
        recommendation: "accept",
        comments:
          "Outstanding work on gene regulation visualization. This will be invaluable for genetics education and research presentations.",
        reviewDate: "2024-04-08",
        isRecognized: true,
        version: "1.0",
      },
    ]),
    bioicons: [
      { name: "Promoter", license: "CC0", isAiGenerated: false, source: "BioIcons" },
      { name: "Transcription Factor", license: "CC BY", isAiGenerated: true, source: "AI Generated" },
      { name: "RNA Polymerase", license: "CC0", isAiGenerated: false, source: "NIH BioArt" },
      { name: "Enhancer", license: "CC BY", isAiGenerated: false, source: "BioIcons" },
      { name: "Silencer", license: "CC0", isAiGenerated: true, source: "AI Generated" },
      { name: "miRNA", license: "CC BY", isAiGenerated: false, source: "BioIcons" },
    ],
    usedIn: [
      {
        title: "Epigenetic Regulation in Development",
        authors: "Chang, K., Brown, R.",
        journal: "Genes & Development",
        year: 2024,
        doi: "10.1101/gad.2024.123",
      },
    ],
  },
]

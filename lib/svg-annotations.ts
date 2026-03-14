export type AnnotationType = "go" | "uniprot" | "relation"

export type RelationType =
  | "activates"
  | "inhibits"
  | "phosphorylates"
  | "translocates"
  | "transcribes"
  | "binds"
  | "cleaves"
  | "releases"
  | "is-input-to"
  | "is-output-of"

export interface SvgAnnotation {
  cssClass: string // CSS class on the SVG element
  type: AnnotationType
  // GO term fields
  goId?: string // e.g. "GO:0007165"
  // UniProt fields
  uniprotId?: string // e.g. "P01116"
  geneName?: string // e.g. "KRAS"
  // Relation fields (for arrows)
  relation?: RelationType
  sourceEntity?: string // name of upstream entity
  targetEntity?: string // name of downstream entity
  // Common fields
  name: string
  entityType: "protein" | "organelle" | "molecule" | "process" | "structure" | "relation"
  description?: string
}

// Lookup helper: find annotation matching an element's class list
export function findAnnotationForClasses(
  classList: string,
  annotations: SvgAnnotation[],
): SvgAnnotation | null {
  for (const annotation of annotations) {
    if (classList.includes(annotation.cssClass)) {
      return annotation
    }
  }
  return null
}

/**
 * Search all illustrations for annotations matching a query.
 * Supports searching by: cssClass, goId, uniprotId, relation type, entity name.
 * Returns array of { illustrationId, annotation } matches.
 */
export function searchAnnotations(query: {
  cssClass?: string
  goId?: string
  uniprotId?: string
  relation?: RelationType
  entityName?: string
  entityType?: SvgAnnotation["entityType"]
}): { illustrationId: string; annotation: SvgAnnotation }[] {
  const results: { illustrationId: string; annotation: SvgAnnotation }[] = []

  for (const [illustrationId, annotations] of Object.entries(svgAnnotations)) {
    for (const annotation of annotations) {
      let match = false

      if (query.cssClass && annotation.cssClass === query.cssClass) match = true
      if (query.goId && annotation.goId === query.goId) match = true
      if (query.uniprotId && annotation.uniprotId === query.uniprotId) match = true
      if (query.relation && annotation.relation === query.relation) match = true
      if (
        query.entityName &&
        annotation.name.toLowerCase().includes(query.entityName.toLowerCase())
      )
        match = true
      if (query.entityType && annotation.entityType === query.entityType) match = true

      if (match) {
        results.push({ illustrationId, annotation })
      }
    }
  }

  return results
}

/**
 * Get all unique relation types used across all illustrations.
 */
export function getAllRelationTypes(): RelationType[] {
  const types = new Set<RelationType>()
  for (const annotations of Object.values(svgAnnotations)) {
    for (const a of annotations) {
      if (a.relation) types.add(a.relation)
    }
  }
  return Array.from(types)
}

/**
 * Get all unique entity names of a given type across all illustrations.
 */
export function getUniqueEntities(
  type?: SvgAnnotation["entityType"],
): { name: string; cssClass: string; annotationType: AnnotationType }[] {
  const seen = new Set<string>()
  const entities: { name: string; cssClass: string; annotationType: AnnotationType }[] = []
  for (const annotations of Object.values(svgAnnotations)) {
    for (const a of annotations) {
      if (type && a.entityType !== type) continue
      if (!seen.has(a.cssClass)) {
        seen.add(a.cssClass)
        entities.push({ name: a.name, cssClass: a.cssClass, annotationType: a.type })
      }
    }
  }
  return entities
}

export const svgAnnotations: Record<string, SvgAnnotation[]> = {
  "signal-transduction": [
    // ── Layer-level GO annotations ───────────────────────────────
    {
      cssClass: "go-0005886",
      type: "go",
      goId: "GO:0005886",
      name: "Plasma Membrane",
      entityType: "structure",
      description:
        "The membrane surrounding the cell, separating the cytoplasm from the extracellular environment.",
    },
    {
      cssClass: "go-0007165",
      type: "go",
      goId: "GO:0007165",
      name: "Signal Transduction",
      entityType: "process",
      description:
        "Cellular process of converting one kind of signal into another via a sequence of biochemical reactions.",
    },
    {
      cssClass: "go-0004872",
      type: "go",
      goId: "GO:0004872",
      name: "Receptor Activity",
      entityType: "protein",
      description:
        "Transmembrane receptors that bind extracellular signaling molecules and initiate intracellular cascades.",
    },
    {
      cssClass: "go-0006468",
      type: "go",
      goId: "GO:0006468",
      name: "Protein Phosphorylation",
      entityType: "process",
      description:
        "The process of introducing a phosphate group to a protein, a key mechanism in signal transduction.",
    },
    {
      cssClass: "go-0007049",
      type: "go",
      goId: "GO:0007049",
      name: "Cell Cycle",
      entityType: "process",
      description:
        "The progression of biochemical and morphological phases between consecutive cell divisions.",
    },
    {
      cssClass: "go-0023052",
      type: "go",
      goId: "GO:0023052",
      name: "Signaling",
      entityType: "process",
      description: "Flow of information through signaling pathway connections.",
    },

    // ── Individual proteins (UniProt) ────────────────────────────
    // Receptor tyrosine kinases / receptors
    { cssClass: "uniprot-P04626", type: "uniprot", uniprotId: "P04626", geneName: "ERBB2", name: "RTK (ErbB2/HER2)", entityType: "protein", description: "Receptor tyrosine kinase; a key receptor for EGF/TGFα growth factor signaling." },
    { cssClass: "uniprot-P42336", type: "uniprot", uniprotId: "P42336", geneName: "PIK3CA", name: "PI3K", entityType: "protein", description: "Phosphatidylinositol 3-kinase catalytic subunit alpha; generates PIP3 to activate Akt." },
    { cssClass: "uniprot-P31749", type: "uniprot", uniprotId: "P31749", geneName: "AKT1", name: "Akt", entityType: "protein", description: "Serine/threonine kinase Akt1; central node for survival, growth and metabolism signaling." },
    // RAS-MAPK cascade
    { cssClass: "uniprot-P01116", type: "uniprot", uniprotId: "P01116", geneName: "KRAS", name: "Ras", entityType: "protein", description: "GTPase KRas; molecular switch activating the RAF-MEK-ERK cascade." },
    { cssClass: "uniprot-P04049", type: "uniprot", uniprotId: "P04049", geneName: "RAF1", name: "Raf", entityType: "protein", description: "RAF proto-oncogene serine/threonine kinase; phosphorylates MEK." },
    { cssClass: "uniprot-Q02750", type: "uniprot", uniprotId: "Q02750", geneName: "MAP2K1", name: "MEK", entityType: "protein", description: "Dual-specificity mitogen-activated protein kinase kinase 1; activates ERK." },
    { cssClass: "uniprot-P27361", type: "uniprot", uniprotId: "P27361", geneName: "MAPK3", name: "ERK", entityType: "protein", description: "Extracellular signal-regulated kinase 1 (ERK1); phosphorylates transcription factors." },
    { cssClass: "uniprot-P45983", type: "uniprot", uniprotId: "P45983", geneName: "MAPK8", name: "JNKs", entityType: "protein", description: "c-Jun N-terminal kinase 1; stress-activated MAPK involved in apoptosis and inflammation." },
    { cssClass: "uniprot-P45985", type: "uniprot", uniprotId: "P45985", geneName: "MAP2K4", name: "MKK", entityType: "protein", description: "MAP kinase kinase 4; activates JNK and p38 MAPK pathways." },
    // Adaptor / exchange factors
    { cssClass: "uniprot-P62993", type: "uniprot", uniprotId: "P62993", geneName: "GRB2", name: "Grb2/SOS", entityType: "protein", description: "Growth factor receptor-bound protein 2; links RTKs to the Ras-MAPK pathway via SOS." },
    { cssClass: "uniprot-Q06187", type: "uniprot", uniprotId: "Q06187", geneName: "BTK", name: "Fyn/Shc", entityType: "protein", description: "Src-family kinase Fyn and adaptor Shc relay integrin/FAK signals to Ras." },
    { cssClass: "uniprot-Q05397", type: "uniprot", uniprotId: "Q05397", geneName: "PTK2", name: "FAK", entityType: "protein", description: "Focal adhesion kinase; transduces integrin-mediated signals from the extracellular matrix." },
    { cssClass: "uniprot-P12931", type: "uniprot", uniprotId: "P12931", geneName: "SRC", name: "Src", entityType: "protein", description: "Proto-oncogene tyrosine-protein kinase Src; non-receptor tyrosine kinase involved in cell growth." },
    // GPCR / PKA / PKC axis
    { cssClass: "uniprot-P63092", type: "uniprot", uniprotId: "P63092", geneName: "GNAS", name: "G-Protein", entityType: "protein", description: "Guanine nucleotide-binding protein Gs alpha; couples GPCRs to adenylate cyclase." },
    { cssClass: "uniprot-P17612", type: "uniprot", uniprotId: "P17612", geneName: "PRKACA", name: "PKA", entityType: "protein", description: "cAMP-dependent protein kinase catalytic subunit alpha; activated by adenylate cyclase/cAMP." },
    { cssClass: "uniprot-P17252", type: "uniprot", uniprotId: "P17252", geneName: "PRKCA", name: "PKC", entityType: "protein", description: "Protein kinase C alpha; activated by DAG/PLC, phosphorylates multiple downstream targets." },
    { cssClass: "uniprot-Q01970", type: "uniprot", uniprotId: "Q01970", geneName: "PLCB1", name: "PLC", entityType: "protein", description: "Phospholipase C beta-1; hydrolyzes PIP2 to generate DAG and IP3." },
    // JAK-STAT
    { cssClass: "uniprot-P23458", type: "uniprot", uniprotId: "P23458", geneName: "JAK1", name: "JAKs", entityType: "protein", description: "Janus kinase 1; associates with cytokine receptors and phosphorylates STATs." },
    { cssClass: "uniprot-P40763", type: "uniprot", uniprotId: "P40763", geneName: "STAT3", name: "STAT3,5", entityType: "protein", description: "Signal transducer and activator of transcription 3; mediates cytokine-driven gene expression." },
    // NF-κB
    { cssClass: "uniprot-P19838", type: "uniprot", uniprotId: "P19838", geneName: "NFKB1", name: "NF-κB", entityType: "protein", description: "Nuclear factor NF-kappa-B p105; transcription factor regulating immunity, inflammation and survival." },
    { cssClass: "uniprot-P25963", type: "uniprot", uniprotId: "P25963", geneName: "NFKBIA", name: "IκB", entityType: "protein", description: "NF-kappa-B inhibitor alpha; sequesters NF-κB in the cytoplasm until phosphorylated for degradation." },
    // Wnt pathway
    { cssClass: "uniprot-P35222", type: "uniprot", uniprotId: "P35222", geneName: "CTNNB1", name: "β-catenin", entityType: "protein", description: "Catenin beta-1; key effector of canonical Wnt signaling, co-activates TCF transcription factors." },
    { cssClass: "uniprot-P49841", type: "uniprot", uniprotId: "P49841", geneName: "GSK3B", name: "GSK-3β", entityType: "protein", description: "Glycogen synthase kinase-3 beta; phosphorylates β-catenin for degradation in absence of Wnt." },
    { cssClass: "uniprot-P25054", type: "uniprot", uniprotId: "P25054", geneName: "APC", name: "APC", entityType: "protein", description: "Adenomatous polyposis coli; scaffold in the β-catenin destruction complex." },
    // Cell-cycle
    { cssClass: "uniprot-P24385", type: "uniprot", uniprotId: "P24385", geneName: "CCND1", name: "CyclD", entityType: "protein", description: "Cyclin D1; partners with CDK4/6 to initiate G1/S cell-cycle transition." },
    { cssClass: "uniprot-P11802", type: "uniprot", uniprotId: "P11802", geneName: "CDK4", name: "CDK4", entityType: "protein", description: "Cyclin-dependent kinase 4; phosphorylates Rb to release E2F transcription factors." },
    { cssClass: "uniprot-P06400", type: "uniprot", uniprotId: "P06400", geneName: "RB1", name: "Rb", entityType: "protein", description: "Retinoblastoma protein; tumour suppressor that restrains the cell cycle until phosphorylated by CDKs." },
    { cssClass: "uniprot-Q01094", type: "uniprot", uniprotId: "Q01094", geneName: "E2F1", name: "E2F", entityType: "protein", description: "Transcription factor E2F1; drives S-phase gene expression once released from Rb." },
    // Transcription factors
    { cssClass: "uniprot-P01100", type: "uniprot", uniprotId: "P01100", geneName: "FOS", name: "Fos", entityType: "protein", description: "Proto-oncogene c-Fos; forms AP-1 complex with Jun to regulate proliferation genes." },
    { cssClass: "uniprot-P05412", type: "uniprot", uniprotId: "P05412", geneName: "JUN", name: "Jun", entityType: "protein", description: "Transcription factor AP-1 (c-Jun); activated by JNK phosphorylation." },
    { cssClass: "uniprot-P01106", type: "uniprot", uniprotId: "P01106", geneName: "MYC", name: "Myc", entityType: "protein", description: "Myc proto-oncogene protein; master regulator of proliferation, growth and apoptosis." },
    { cssClass: "uniprot-P16220", type: "uniprot", uniprotId: "P16220", geneName: "CREB1", name: "CREB", entityType: "protein", description: "cAMP response element-binding protein; transcription factor activated by PKA." },
    // Apoptosis
    { cssClass: "uniprot-P04637", type: "uniprot", uniprotId: "P04637", geneName: "TP53", name: "p53", entityType: "protein", description: "Tumour protein p53; guardian of the genome — activates apoptosis and cell-cycle arrest." },
    { cssClass: "uniprot-Q00987", type: "uniprot", uniprotId: "Q00987", geneName: "MDM2", name: "mdm2", entityType: "protein", description: "E3 ubiquitin ligase Mdm2; negative regulator of p53." },
    { cssClass: "uniprot-P55957", type: "uniprot", uniprotId: "P55957", geneName: "BID", name: "Bad", entityType: "protein", description: "BH3-only pro-apoptotic protein Bad; antagonizes Bcl-2/Bcl-xL survival signals." },
    { cssClass: "uniprot-Q07812", type: "uniprot", uniprotId: "Q07812", geneName: "BAX", name: "Bax", entityType: "protein", description: "Apoptosis regulator Bax; forms pores in the outer mitochondrial membrane to release cytochrome c." },
    { cssClass: "uniprot-P10415", type: "uniprot", uniprotId: "P10415", geneName: "BCL2", name: "Bcl-2", entityType: "protein", description: "Apoptosis regulator Bcl-2; anti-apoptotic protein that inhibits Bax/Bak pore formation." },
    { cssClass: "uniprot-Q07817", type: "uniprot", uniprotId: "Q07817", geneName: "BCL2L1", name: "Bcl-xL", entityType: "protein", description: "Bcl-2-like protein 1 (Bcl-xL); anti-apoptotic member of the Bcl-2 family." },
    { cssClass: "uniprot-P55211", type: "uniprot", uniprotId: "P55211", geneName: "CASP9", name: "Caspase 9", entityType: "protein", description: "Initiator caspase-9; activated by cytochrome c/Apaf-1 apoptosome." },
    { cssClass: "uniprot-Q14790", type: "uniprot", uniprotId: "Q14790", geneName: "CASP8", name: "Caspase 8", entityType: "protein", description: "Initiator caspase-8; activated by death receptor DISC (FasR/FADD)." },
    { cssClass: "uniprot-Q13158", type: "uniprot", uniprotId: "Q13158", geneName: "FADD", name: "FADD", entityType: "protein", description: "Fas-associated death domain protein; adaptor linking FasR to caspase-8." },
    { cssClass: "uniprot-P25445", type: "uniprot", uniprotId: "P25445", geneName: "FAS", name: "FasR", entityType: "protein", description: "Fas cell surface death receptor (CD95); triggers extrinsic apoptosis upon FasL binding." },

    // ── Arrow / relation annotations ─────────────────────────────
    { cssClass: "rel-ras-raf", type: "relation", relation: "activates", sourceEntity: "Ras", targetEntity: "Raf", name: "Ras activates Raf", entityType: "relation", description: "GTP-bound Ras recruits and activates the Raf kinase (R-HSA-5673001)." },
    { cssClass: "rel-raf-mek", type: "relation", relation: "phosphorylates", sourceEntity: "Raf", targetEntity: "MEK", name: "Raf phosphorylates MEK", entityType: "relation", description: "Raf phosphorylates MEK1/2 on Ser217/Ser221 (R-HSA-112409)." },
    { cssClass: "rel-mek-erk", type: "relation", relation: "phosphorylates", sourceEntity: "MEK", targetEntity: "ERK", name: "MEK phosphorylates ERK", entityType: "relation", description: "MEK1/2 dual-phosphorylates ERK1/2 on Thr202/Tyr204 (R-HSA-112411)." },
    { cssClass: "rel-pi3k-akt", type: "relation", relation: "activates", sourceEntity: "PI3K", targetEntity: "Akt", name: "PI3K activates Akt", entityType: "relation", description: "PI3K-generated PIP3 recruits Akt to the membrane for PDK1-mediated activation (R-HSA-198203)." },
    { cssClass: "rel-akt-bad", type: "relation", relation: "inhibits", sourceEntity: "Akt", targetEntity: "Bad", name: "Akt inhibits Bad", entityType: "relation", description: "Akt phosphorylates Bad at Ser136, sequestering it with 14-3-3 and preventing apoptosis (R-HSA-111447)." },
    { cssClass: "rel-jak-stat", type: "relation", relation: "phosphorylates", sourceEntity: "JAKs", targetEntity: "STAT3,5", name: "JAK phosphorylates STAT", entityType: "relation", description: "JAK-mediated tyrosine phosphorylation activates STAT3/5 dimerization and nuclear entry (R-HSA-1280218)." },
    { cssClass: "rel-gsk3-bcat", type: "relation", relation: "inhibits", sourceEntity: "GSK-3β", targetEntity: "β-catenin", name: "GSK-3β degrades β-catenin", entityType: "relation", description: "GSK-3β phosphorylates β-catenin, targeting it for ubiquitin-mediated proteasomal degradation (R-HSA-201681)." },
    { cssClass: "rel-bax-cytc", type: "relation", relation: "releases", sourceEntity: "Bax", targetEntity: "Cytochrome C", name: "Bax releases Cytochrome C", entityType: "relation", description: "Bax oligomerizes in the outer mitochondrial membrane, releasing cytochrome c into the cytosol (R-HSA-114294)." },
    { cssClass: "rel-cytc-casp9", type: "relation", relation: "activates", sourceEntity: "Cytochrome C", targetEntity: "Caspase 9", name: "Cytochrome C activates Caspase 9", entityType: "relation", description: "Cytosolic cytochrome c binds Apaf-1 forming the apoptosome which activates caspase-9 (R-HSA-111459)." },
    { cssClass: "rel-fasr-casp8", type: "relation", relation: "activates", sourceEntity: "FasR/FADD", targetEntity: "Caspase 8", name: "FasR/FADD activates Caspase 8", entityType: "relation", description: "Death-inducing signaling complex (DISC) formed by FasR, FADD and pro-caspase-8 triggers caspase-8 activation (R-HSA-75158)." },
    { cssClass: "rel-p53-bax", type: "relation", relation: "transcribes", sourceEntity: "p53", targetEntity: "Bax", name: "p53 transcribes Bax", entityType: "relation", description: "p53 transcriptionally activates BAX gene expression promoting apoptosis (R-HSA-6803204)." },
    { cssClass: "rel-mdm2-p53", type: "relation", relation: "inhibits", sourceEntity: "mdm2", targetEntity: "p53", name: "mdm2 inhibits p53", entityType: "relation", description: "Mdm2 ubiquitinates p53, targeting it for proteasomal degradation (R-HSA-69541)." },
    { cssClass: "rel-cdk4-rb", type: "relation", relation: "phosphorylates", sourceEntity: "CDK4", targetEntity: "Rb", name: "CDK4 phosphorylates Rb", entityType: "relation", description: "Cyclin D-CDK4/6 mono-phosphorylates Rb, partially inactivating its E2F repression (R-HSA-69231)." },
    { cssClass: "rel-grb2-ras", type: "relation", relation: "activates", sourceEntity: "Grb2/SOS", targetEntity: "Ras", name: "Grb2/SOS activates Ras", entityType: "relation", description: "SOS, recruited by Grb2, catalyzes GDP→GTP exchange on Ras (R-HSA-109794)." },
    { cssClass: "rel-gpcr-gprot", type: "relation", relation: "activates", sourceEntity: "GPCR", targetEntity: "G-Protein", name: "GPCR activates G-Protein", entityType: "relation", description: "Ligand-bound GPCR acts as a GEF, promoting Gα-GTP dissociation from Gβγ (R-HSA-418594)." },
    { cssClass: "rel-gprot-ac", type: "relation", relation: "activates", sourceEntity: "G-Protein", targetEntity: "Adenylate cyclase", name: "G-Protein activates adenylate cyclase", entityType: "relation", description: "Gαs-GTP stimulates adenylate cyclase to produce cAMP (R-HSA-170660)." },
    { cssClass: "rel-pka-creb", type: "relation", relation: "phosphorylates", sourceEntity: "PKA", targetEntity: "CREB", name: "PKA phosphorylates CREB", entityType: "relation", description: "cAMP-activated PKA phosphorylates CREB at Ser133, enabling CBP recruitment and transcription (R-HSA-111931)." },
    { cssClass: "rel-erk-fos", type: "relation", relation: "phosphorylates", sourceEntity: "ERK", targetEntity: "Fos", name: "ERK phosphorylates Fos", entityType: "relation", description: "ERK phosphorylates c-Fos, stabilizing it for AP-1 complex formation (R-HSA-112415)." },
    { cssClass: "rel-jnk-jun", type: "relation", relation: "phosphorylates", sourceEntity: "JNKs", targetEntity: "Jun", name: "JNK phosphorylates Jun", entityType: "relation", description: "JNK phosphorylates c-Jun at Ser63/73, enhancing its transcriptional activity (R-HSA-450321)." },
  ],

  "protostomes-deuterostomes": [
    { cssClass: "go-0009790", type: "go", goId: "GO:0009790", name: "Embryo Development", entityType: "process", description: "Progression of an embryo from formation to the end of its embryonic life stage." },
    { cssClass: "go-0007369", type: "go", goId: "GO:0007369", name: "Gastrulation", entityType: "process", description: "Coordinated cellular movements forming the three germ layers." },
    { cssClass: "go-0001756", type: "go", goId: "GO:0001756", name: "Somitogenesis", entityType: "process", description: "Formation of somites along the head-to-tail axis of the developing embryo." },
    { cssClass: "go-0009994", type: "go", goId: "GO:0009994", name: "Oocyte Differentiation", entityType: "process", description: "Acquisition of specialized oocyte features from a relatively unspecialized cell." },
    { cssClass: "go-0048513", type: "go", goId: "GO:0048513", name: "Animal Organ Development", entityType: "process", description: "Development of tissues that work together to perform a specific function." },
    { cssClass: "go-0007275", type: "go", goId: "GO:0007275", name: "Multicellular Organism Development", entityType: "process", description: "Progression of a multicellular organism from initial cell stage to maturity." },
    { cssClass: "go-0030154", type: "go", goId: "GO:0030154", name: "Cell Differentiation", entityType: "process", description: "Acquisition of specialized structural and functional features by a cell." },
    { cssClass: "go-0048856", type: "go", goId: "GO:0048856", name: "Anatomical Structure Development", entityType: "structure", description: "Progression of an anatomical structure from initial formation to maturity." },
    { cssClass: "go-0043009", type: "go", goId: "GO:0043009", name: "Chordate Embryonic Development", entityType: "process", description: "Progression of a chordate embryo from formation to the end of its embryonic life stage." },
  ],

  "immune-response": [
    // GO term annotations
    { cssClass: "go-0006955", type: "go", goId: "GO:0006955", name: "Immune Response", entityType: "process", description: "Calibrated response of an organism to a potential internal or invasive threat." },
    { cssClass: "go-0042110", type: "go", goId: "GO:0042110", name: "T Cell Activation", entityType: "process", description: "Change in morphology and behavior of a T cell resulting from antigen exposure." },
    { cssClass: "go-0006958", type: "go", goId: "GO:0006958", name: "Complement Activation", entityType: "process", description: "Sequential activation of complement components forming the membrane attack complex." },
    { cssClass: "go-0019882", type: "go", goId: "GO:0019882", name: "Antigen Processing", entityType: "process", description: "Process by which an antigen-presenting cell expresses antigen recognizable by T cells." },
    { cssClass: "go-0002377", type: "go", goId: "GO:0002377", name: "Immunoglobulin Production", entityType: "molecule", description: "Production of immunoglobulins by B cells as part of the humoral immune response." },
    { cssClass: "go-0006954", type: "go", goId: "GO:0006954", name: "Inflammatory Response", entityType: "process", description: "Immediate defensive reaction of the body to infection or injury." },
    { cssClass: "go-0001816", type: "go", goId: "GO:0001816", name: "Cytokine Production", entityType: "molecule", description: "Biosynthesis or secretion of cytokines, increasing their levels." },

    // Relation annotations — interactions between immune processes
    { cssClass: "rel-antigen-tcell", type: "relation", relation: "activates", sourceEntity: "Antigen Processing", targetEntity: "T Cell Activation", name: "Antigen presentation activates T cells", entityType: "relation", description: "Antigen-presenting cells (APCs) process and present peptide-MHC complexes to T cells, triggering T cell receptor signaling and activation (R-HSA-202403)." },
    { cssClass: "rel-tcell-cytokine", type: "relation", relation: "activates", sourceEntity: "T Cell Activation", targetEntity: "Cytokine Production", name: "T cells produce cytokines", entityType: "relation", description: "Activated T cells secrete cytokines (IL-2, IFN-γ, TNF-α) that coordinate the adaptive immune response (R-HSA-449147)." },
    { cssClass: "rel-cytokine-inflammatory", type: "relation", relation: "activates", sourceEntity: "Cytokine Production", targetEntity: "Inflammatory Response", name: "Cytokines drive inflammation", entityType: "relation", description: "Pro-inflammatory cytokines (TNF-α, IL-1, IL-6) activate the inflammatory cascade including NF-κB signaling (R-HSA-6783783)." },
    { cssClass: "rel-tcell-bcell", type: "relation", relation: "activates", sourceEntity: "T Cell Activation", targetEntity: "Immunoglobulin Production", name: "T cells help B cell antibody production", entityType: "relation", description: "T helper cells provide co-stimulatory signals and cytokines to B cells, driving class switching and immunoglobulin secretion (R-HSA-983705)." },
    { cssClass: "rel-complement-inflammatory", type: "relation", relation: "activates", sourceEntity: "Complement Activation", targetEntity: "Inflammatory Response", name: "Complement triggers inflammation", entityType: "relation", description: "Complement fragments C3a and C5a (anaphylatoxins) recruit immune cells and promote vascular permeability (R-HSA-166663)." },
    { cssClass: "rel-antibody-complement", type: "relation", relation: "activates", sourceEntity: "Immunoglobulin Production", targetEntity: "Complement Activation", name: "Antibodies activate complement", entityType: "relation", description: "Antigen-bound IgG/IgM activates the classical complement pathway via C1q binding (R-HSA-173623)." },
    { cssClass: "rel-inflammatory-antigen", type: "relation", relation: "activates", sourceEntity: "Inflammatory Response", targetEntity: "Antigen Processing", name: "Inflammation enhances antigen uptake", entityType: "relation", description: "Inflammatory signals upregulate MHC expression and promote phagocytosis by dendritic cells and macrophages (R-HSA-1236974)." },
  ],
}

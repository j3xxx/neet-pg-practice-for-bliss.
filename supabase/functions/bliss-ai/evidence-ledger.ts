export interface EvidenceRecord {
  id: string;
  subject: string;
  chapter: string;
  terms: string[];
  evidence: string;
  citation: { title: string; url: string };
  kind: "anatomy" | "exam-convention" | "clinical-guideline" | "public-health";
  checkedOn: string;
}

// Original study summaries checked against the linked sources. Each record answers
// only its listed prompts. A checked date records source review, not medical approval.
export const evidenceLedger: readonly EvidenceRecord[] = [
  {
    id: "anatomy-rotator-cuff",
    subject: "Anatomy",
    chapter: "Upper limb / rotator cuff",
    terms: [
      "rotator cuff muscles",
      "rotator cuff muscles origin insertion",
      "origin and insertion of rotator cuff muscles",
      "what are the rotator cuff muscles",
      "where do the rotator cuff muscles insert",
      "is teres major a rotator cuff muscle",
      "why is teres major not a rotator cuff muscle",
    ],
    evidence:
      "The four rotator cuff muscles are supraspinatus, infraspinatus, teres minor and subscapularis (SITS). Teres major is outside this group. The cuff tendons help center the humeral head in the glenoid and blend with the joint capsule. Supraspinatus starts in the supraspinous fossa, infraspinatus in the infraspinous fossa, and teres minor along the lateral scapular border. These three insert on the greater tubercle of the humerus. Subscapularis runs from the subscapular fossa to the lesser tubercle.",
    citation: {
      title: "StatPearls, Anatomy, Rotator Cuff (updated June 2026)",
      url: "https://www.ncbi.nlm.nih.gov/sites/books/NBK441844/?report=printable",
    },
    kind: "anatomy",
    checkedOn: "2026-12-08",
  },
  {
    id: "embryology-aortic-arches",
    subject: "Anatomy",
    chapter: "General anatomy and embryology / cardiovascular embryology",
    terms: [
      "aortic arch derivatives",
      "third fourth and sixth aortic arch derivatives",
      "what are the derivatives of the third fourth and sixth aortic arches",
      "which aortic arch forms the ductus arteriosus",
      "which embryonic arch forms the ductus arteriosus",
    ],
    evidence:
      "In the standard embryology scheme, the third aortic arches contribute to the common carotids and proximal internal carotids. The right fourth arch contributes to the proximal right subclavian artery, while the left fourth forms part of the adult aortic arch. Proximal sixth-arch segments contribute to the pulmonary arteries, and the distal left sixth forms the ductus arteriosus. After it closes, it becomes the ligamentum arteriosum. These are normal developmental contributions. The adult vessels also have contributions from other embryonic structures.",
    citation: {
      title: "StatPearls, Embryology, Aortic Arch (updated March 2023)",
      url: "https://www.ncbi.nlm.nih.gov/sites/books/NBK553173/?report=printable",
    },
    kind: "exam-convention",
    checkedOn: "2026-12-08",
  },
  {
    id: "psychiatry-ocd-erp",
    subject: "Psychiatry",
    chapter: "Anxiety, OCD and trauma-related disorders / exposure and response prevention",
    terms: [
      "erp for ocd",
      "exposure and response prevention for ocd",
      "exposure and response prevention in ocd",
      "how does erp work for ocd",
      "is erp used for mental rituals in adult ocd",
    ],
    evidence:
      "For exam revision, exposure and response prevention (ERP) is a CBT approach that pairs exposure to an obsession trigger with refraining from the ritual or neutralizing response. For adults with obsessive thoughts and no outward compulsions, NICE CG31 advises considering CBT that includes exposure to the thoughts and prevention of mental rituals. That recommendation addresses a specific clinical presentation. The broader treatment choice depends on impairment, preferences and clinical assessment.",
    citation: {
      title: "NICE CG31, Obsessive-compulsive disorder and body dysmorphic disorder, recommendation 1.5.2.2 (2005)",
      url: "https://www.nice.org.uk/guidance/cg31/chapter/Recommendations",
    },
    kind: "clinical-guideline",
    checkedOn: "2026-12-08",
  },
  {
    id: "community-medicine-postnatal-contacts",
    subject: "Community Medicine",
    chapter: "Maternal and child health / routine postnatal contacts (Park 25th ed., chapter 9 topic alignment)",
    terms: [
      "who postnatal contact schedule",
      "who postnatal care schedule",
      "who postnatal care contacts",
      "what is the who postnatal care contact schedule",
      "how many postnatal contacts does who recommend",
    ],
    evidence:
      "WHO's 2022 global guideline recommends a minimum of four routine postnatal contacts. After a facility birth, healthy women and newborns should receive care there for at least 24 hours. After home birth, the first contact should be as early as possible within 24 hours. The next three contacts are at 48 to 72 hours, days 7 to 14, and in week six. This schedule is for routine care of healthy mothers and newborns. Individual needs may require extra contacts. For an exam question that names an Indian national programme, use that programme's schedule.",
    citation: {
      title: "WHO, Maternal and newborn care for a positive postnatal experience, recommendation 44 (2022)",
      url: "https://www.who.int/publications/i/item/9789240045989",
    },
    kind: "public-health",
    checkedOn: "2026-12-08",
  },
];

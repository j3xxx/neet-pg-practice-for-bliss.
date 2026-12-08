import { evidenceLedger } from "./evidence-ledger.ts";

const accuracyNotice = "For NEET PG study. Check current local guidance for patient care.";
const evidencePrefix = /^evidence\s*:\s*/i;
const evidenceKinds = {
  anatomy: "Standard anatomy or embryology",
  "exam-convention": "Exam convention",
  "clinical-guideline": "Clinical guideline",
  "public-health": "Public health reference",
};

function normalizedPrompt(value: string): string {
  return value.normalize("NFKC").toLowerCase().trim().replace(/\s+/g, " ").replace(/[?.!]+$/, "").trim();
}

const entriesByPrompt = new Map(evidenceLedger.flatMap((entry) =>
  entry.terms.map((term) => [normalizedPrompt(term), entry] as const)
));

export function resolveEvidence(message: string, requested: boolean, allowAutomatic: boolean) {
  const text = message.trim();
  const explicit = requested || evidencePrefix.test(text);
  if (!explicit && !allowAutomatic) return null;

  // Whole-prompt aliases avoid answering a new premise or a compound question from a related excerpt.
  const query = normalizedPrompt(text.replace(evidencePrefix, ""));
  const entry = entriesByPrompt.get(query);
  if (!entry) {
    if (!explicit) return null;
    const topics = evidenceLedger.map((supported) => `- Evidence: ${supported.terms[0]}`).join("\n");
    return {
      evidenceStatus: "insufficient",
      citations: [],
      answer: `I don’t have a checked source that answers that exact question. Try one of these supported prompts:\n\n${topics}\n\n${accuracyNotice}`,
    };
  }

  const citation = { ...entry.citation, evidenceId: entry.id, checkedOn: entry.checkedOn };
  return {
    evidenceStatus: "supported",
    citations: [citation],
    answer: `**${entry.chapter}** · ${evidenceKinds[entry.kind]}\n\n${entry.evidence}\n\nSource: [${citation.title}](${citation.url}) · checked ${citation.checkedOn}\n\n${accuracyNotice}`,
  };
}

#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SUBJECTS = new Set(["Anatomy","Physiology","Biochemistry","Pathology","Pharmacology","Microbiology","Forensic Medicine","Community Medicine","ENT","Ophthalmology","Medicine","Surgery","Obstetrics & Gynaecology","Paediatrics","Orthopaedics","Dermatology","Psychiatry","Anaesthesia","Radiology"]);
const ALLOWED_RIGHTS = new Set(["original","licensed","open_license_verified","public_domain_verified","permission_pending","restricted"]);
const ALLOWED_SOURCE = new Set(["original","licensed","open_license","official_released","public_domain"]);
const ALLOWED_REVIEW = new Set(["pending","approved","rejected","needs_revision"]);
const ALLOWED_PUBLICATION = new Set(["draft","published","retired"]);
const ALLOWED_EXAMS = new Set(["NEET PG", "INI-CET"]);
const QUESTION_TYPES = new Set(["clinical_vignette", "conceptual", "image_based", "one_liner", "integrated", "calculation"]);
const bankDirectory = fileURLToPath(new URL("../question-bank/", import.meta.url));
const errors = [];
const warnings = [];
const ids = new Map();
const stems = new Map();
const similarQuestions = new Map();
const parsedBatches = [];
const readJson = file => JSON.parse(fs.readFileSync(file, "utf8"));
const normalize = value => String(value ?? "").normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();

function checkSimilarQuestion(q, at, stem, answer) {
  const terms = new Set(stem.split(" ").filter(term => term.length > 2));
  if (terms.size < 6 || !answer) return;
  const groupKey = JSON.stringify([q.s, answer]);
  const group = similarQuestions.get(groupKey) ?? [];
  for (const previous of group) {
    if (stem === previous.stem) continue;
    const overlap = [...terms].filter(term => previous.terms.has(term)).length;
    const similarity = overlap / (previous.terms.size + terms.size - overlap);
    if (similarity >= 0.7) warnings.push(at + " possible paraphrase of " + previous.at);
  }
  group.push({ at, stem, terms });
  similarQuestions.set(groupKey, group);
}

function validateBatch(file, manifestEntry) {
  let batch;
  try {
    batch = readJson(file);
  } catch (error) {
    errors.push(file + ": " + error.message);
    return;
  }
  if (!batch || typeof batch !== "object" || !Array.isArray(batch.questions)) {
    errors.push(file + ": batch must be an object with a questions array.");
    return;
  }
  const label = batch.batch_id || path.basename(file);
  const batchError = message => errors.push(label + ": " + message);
  if (manifestEntry) {
    for (const key of ["batch_id", "status", "rights_status", "permission_verified"]) {
      if (manifestEntry[key] !== batch[key]) batchError("Manifest " + key + " does not match batch.");
    }
    if (manifestEntry.status === "draft" && manifestEntry.medical_review_status !== "pending") batchError("Draft manifest entry medical review status must be pending.");
    if (manifestEntry.medical_review_status !== undefined && batch.medical_review_status !== undefined && manifestEntry.medical_review_status !== batch.medical_review_status) batchError("Manifest medical_review_status does not match batch.");
    if (manifestEntry.question_count !== batch.questions.length) batchError("Manifest question_count does not match batch.");
  }
  if (!batch.batch_id || !batch.subject || !batch.status || !batch.rights_status) batchError("Batch metadata is incomplete.");
  if (!["draft","published"].includes(batch.status)) batchError("Batch status must be draft or published.");
  if (!["pending","approved"].includes(batch.rights_status)) batchError("Batch rights_status must be pending or approved.");
  if (batch.status === "published" && (batch.rights_status !== "approved" || batch.permission_verified !== true)) batchError("A published batch must be rights-approved and permission_verified=true.");

  batch.questions.forEach((q, i) => {
    const at = label + " questions[" + i + "]" + (q?.id ? " (" + q.id + ")" : "");
    if (!q || typeof q !== "object" || Array.isArray(q)) {
      errors.push(at + " must be an object.");
      return;
    }
    for (const key of ["id","s","t","d","e","q","o","a","x","w","question_type","source_type","source_reference","rights_status","permission_verified","author","medical_review_status","publication_status"]) {
      if (!(key in q)) errors.push(at + " missing " + key);
    }
    if (typeof q.id !== "string" || q.id.trim().length < 4) {
      errors.push(at + " must have a non-empty ID of at least four characters.");
    } else if (ids.has(q.id)) {
      errors.push(at + " duplicate id, first used by " + ids.get(q.id));
    } else {
      ids.set(q.id, at);
    }
    const examTags = Array.isArray(q.e) ? q.e : [q.e];
    if (!examTags.length || examTags.some(tag => !ALLOWED_EXAMS.has(tag))) errors.push(at + " must use NEET PG or INI-CET exam tags.");
    if (!QUESTION_TYPES.has(q.question_type)) errors.push(at + " invalid question_type.");
    if (typeof q.permission_verified !== "boolean") errors.push(at + " permission_verified must be a boolean.");
    for (const [key, length] of Object.entries({ t: 2, q: 20, source_reference: 8, author: 2 })) {
      if (typeof q[key] !== "string" || q[key].trim().length < length) errors.push(at + " has an empty or incomplete " + key + ".");
    }
    if (!SUBJECTS.has(q.s)) errors.push(at + " has unknown subject: " + q.s);
    if (!["Easy","Moderate","Hard"].includes(q.d)) errors.push(at + " difficulty must be Easy, Moderate or Hard.");
    if (!Array.isArray(q.o) || q.o.length !== 4 || q.o.some(v => typeof v !== "string" || !v.trim())) errors.push(at + " must have exactly four non-empty options.");
    if (Array.isArray(q.o) && new Set(q.o.map(normalize)).size !== q.o.length) errors.push(at + " contains duplicate options.");
    if (!Number.isInteger(q.a) || q.a < 0 || q.a > 3) errors.push(at + " answer index must be 0..3.");
    if (!Array.isArray(q.w) || q.w.length !== 3 || q.w.some(v => typeof v !== "string" || v.trim().length < 10)) errors.push(at + " must include three meaningful distractor explanations.");
    if (typeof q.x !== "string" || q.x.trim().length < 30) errors.push(at + " explanation is too short.");
    if (!ALLOWED_RIGHTS.has(q.rights_status)) errors.push(at + " invalid rights_status.");
    if (!ALLOWED_SOURCE.has(q.source_type)) errors.push(at + " invalid source_type.");
    if (!ALLOWED_REVIEW.has(q.medical_review_status)) errors.push(at + " invalid medical_review_status.");
    if (!ALLOWED_PUBLICATION.has(q.publication_status)) errors.push(at + " invalid publication_status.");
    const stem = normalize(q.q);
    const answer = normalize(q.o?.[q.a]);
    if (stem) {
      const previous = stems.get(stem);
      if (previous) {
        errors.push(at + " duplicate question stem, first used by " + previous.at);
        if (answer && previous.answer && answer !== previous.answer) errors.push(at + " conflicting keyed answer for duplicate stem.");
      } else {
        stems.set(stem, { at, answer });
        checkSimilarQuestion(q, at, stem, answer);
      }
    }
    if (q.source_type === "original" && q.rights_status !== "original") errors.push(at + " original source must have original rights_status.");
    if (q.source_type !== "original" && q.permission_verified === true && !q.license_reference) errors.push(at + " third-party content needs a license_reference before permission can be verified.");
    if (q.publication_status === "published" && q.medical_review_status !== "approved") errors.push(at + " cannot publish without medical_review_status=approved.");
    if (q.publication_status === "published" && (typeof q.medical_reviewer !== "string" || !q.medical_reviewer.trim())) errors.push(at + " cannot publish without a documented medical reviewer.");
    if (q.publication_status === "published" && q.permission_verified !== true) errors.push(at + " cannot publish without verified rights.");
    if (q.rights_status === "permission_pending" || q.rights_status === "restricted") {
      if (q.publication_status === "published") errors.push(at + " restricted/pending-rights item cannot be published.");
    }
    if (/memory.?based|recall.?based|telegram dump|marrow|prepladder|cerebellum|doctutorials|dams qbank|dbmci/i.test([q.q,q.source_reference].join(" "))) {
      errors.push(at + " appears to reference a prohibited recall or proprietary source; manual review required.");
    }
  });
  parsedBatches.push(batch);
}

const files = process.argv.slice(2);
try {
  if (files.length === 1 && files[0] === "--all-files") {
    const directory = path.join(bankDirectory, "batches");
    for (const file of fs.readdirSync(directory).filter(name => name.endsWith(".json")).sort()) validateBatch(path.join(directory, file));
  } else if (files.length) {
    for (const file of files) validateBatch(file);
  } else {
    const manifest = readJson(path.join(bankDirectory, "manifest.json"));
    if (!Array.isArray(manifest.batches)) throw new Error("Manifest batches must be an array.");
    for (const entry of manifest.batches) {
      if (!entry || typeof entry.path !== "string" || !/^question-bank\/batches\/[a-z0-9-]+\.json$/.test(entry.path)) {
        errors.push("Manifest contains an invalid batch path.");
        continue;
      }
      validateBatch(path.resolve(bankDirectory, "..", entry.path), entry);
    }
  }
} catch (error) {
  console.error("Could not validate question bank:", error.message);
  process.exit(2);
}
for (const warning of warnings) console.warn("Review:", warning);
if (errors.length) {
  console.error("Question-bank validation failed:");
  for (const error of errors) console.error(" - " + error);
  process.exit(1);
}
for (const batch of parsedBatches) {
  const publishable = batch.status === "published" && batch.rights_status === "approved" && batch.permission_verified === true;
  console.log("Valid batch:", batch.batch_id, "| Questions:", batch.questions.length, "| Publishable:", publishable ? "YES" : "NO");
}
console.log("Validated", stems.size, "unique stems across", parsedBatches.length, "batches.");

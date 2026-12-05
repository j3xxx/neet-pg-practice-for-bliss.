#!/usr/bin/env node
import fs from "node:fs";

const SUBJECTS = new Set(["Anatomy","Physiology","Biochemistry","Pathology","Pharmacology","Microbiology","Forensic Medicine","Community Medicine","ENT","Ophthalmology","Medicine","Surgery","Obstetrics & Gynaecology","Paediatrics","Orthopaedics","Dermatology","Psychiatry","Anaesthesia","Radiology"]);
const ALLOWED_RIGHTS = new Set(["original","licensed","open_license_verified","public_domain_verified","permission_pending","restricted"]);
const ALLOWED_SOURCE = new Set(["original","licensed","open_license","official_released","public_domain"]);
const ALLOWED_REVIEW = new Set(["pending","approved","rejected","needs_revision"]);
const ALLOWED_PUBLICATION = new Set(["draft","published","retired"]);
const errors = [];
const file = process.argv[2];
if (!file) {
  console.error("Usage: node scripts/validate-question-bank.mjs <batch.json>");
  process.exit(2);
}
let batch;
try { batch = JSON.parse(fs.readFileSync(file, "utf8")); }
catch (e) { console.error("Invalid JSON:", e.message); process.exit(2); }
if (!batch || typeof batch !== "object" || !Array.isArray(batch.questions)) {
  console.error("Batch must be an object with a questions array.");
  process.exit(2);
}
if (!batch.batch_id || !batch.subject || !batch.status || !batch.rights_status) errors.push("Batch metadata is incomplete.");
if (!["draft","published"].includes(batch.status)) errors.push("Batch status must be draft or published.");
if (!["pending","approved"].includes(batch.rights_status)) errors.push("Batch rights_status must be pending or approved.");
if (batch.status === "published" && (batch.rights_status !== "approved" || batch.permission_verified !== true)) errors.push("A published batch must be rights-approved and permission_verified=true.");

const ids = new Set();
const stems = new Set();
batch.questions.forEach((q, i) => {
  const at = "questions[" + i + "]";
  for (const key of ["id","s","t","d","e","q","o","a","x","w","question_type","source_type","source_reference","rights_status","permission_verified","author","medical_review_status","publication_status"]) {
    if (!(key in q)) errors.push(at + " missing " + key);
  }
  if (ids.has(q.id)) errors.push(at + " duplicate id: " + q.id);
  ids.add(q.id);
  if (!SUBJECTS.has(q.s)) errors.push(at + " has unknown subject: " + q.s);
  if (!["Easy","Moderate","Hard"].includes(q.d)) errors.push(at + " difficulty must be Easy, Moderate or Hard.");
  if (!Array.isArray(q.o) || q.o.length !== 4 || q.o.some(v => typeof v !== "string" || !v.trim())) errors.push(at + " must have exactly four non-empty options.");
  if (!Number.isInteger(q.a) || q.a < 0 || q.a > 3) errors.push(at + " answer index must be 0..3.");
  if (!Array.isArray(q.w) || q.w.length !== 3 || q.w.some(v => typeof v !== "string" || v.length < 10)) errors.push(at + " must include three meaningful distractor explanations.");
  if (typeof q.x !== "string" || q.x.length < 30) errors.push(at + " explanation is too short.");
  if (!ALLOWED_RIGHTS.has(q.rights_status)) errors.push(at + " invalid rights_status.");
  if (!ALLOWED_SOURCE.has(q.source_type)) errors.push(at + " invalid source_type.");
  if (!ALLOWED_REVIEW.has(q.medical_review_status)) errors.push(at + " invalid medical_review_status.");
  if (!ALLOWED_PUBLICATION.has(q.publication_status)) errors.push(at + " invalid publication_status.");
  const stem = String(q.q || "").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
  if (stems.has(stem)) errors.push(at + " duplicate question stem.");
  stems.add(stem);
  if (q.source_type === "original" && q.rights_status !== "original") errors.push(at + " original source must have original rights_status.");
  if (q.source_type !== "original" && q.permission_verified === true && !q.license_reference) errors.push(at + " third-party content needs a license_reference before permission can be verified.");
  if (q.publication_status === "published" && q.medical_review_status !== "approved") errors.push(at + " cannot publish without medical_review_status=approved.");
  if (q.publication_status === "published" && q.permission_verified !== true) errors.push(at + " cannot publish without verified rights.");
  if (q.rights_status === "permission_pending" || q.rights_status === "restricted") {
    if (q.publication_status === "published") errors.push(at + " restricted/pending-rights item cannot be published.");
  }
  if (/memory.?based|recall.?based|telegram dump|marrow|prepladder|cerebellum|doctutorials|dams qbank|dbmci/i.test([q.q,q.source_reference].join(" "))) {
    errors.push(at + " appears to reference a prohibited recall or proprietary source; manual review required.");
  }
});
if (errors.length) {
  console.error("Question-bank validation failed:");
  for (const e of errors) console.error(" - " + e);
  process.exit(1);
}
const publishable = batch.status === "published" && batch.rights_status === "approved" && batch.permission_verified === true;
console.log("Valid batch:", batch.batch_id);
console.log("Questions:", batch.questions.length);
console.log("Publishable:", publishable ? "YES" : "NO (draft / rights gate / medical review required)");

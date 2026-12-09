export const subjects = Object.freeze([
  "Anatomy",
  "Physiology",
  "Biochemistry",
  "Pathology",
  "Pharmacology",
  "Microbiology",
  "Forensic Medicine",
  "Community Medicine",
  "ENT",
  "Ophthalmology",
  "Medicine",
  "Surgery",
  "Obstetrics & Gynaecology",
  "Paediatrics",
  "Orthopaedics",
  "Dermatology",
  "Psychiatry",
  "Anaesthesia",
  "Radiology"
]);
export const releaseState = Object.freeze({ mode: "preview", purchasesEnabled: false, publicQuestionBankEnabled: false });
export function filterSubjects(query = "") {
  const term = String(query).trim().toLowerCase();
  return subjects.filter(subject => subject.toLowerCase().includes(term));
}

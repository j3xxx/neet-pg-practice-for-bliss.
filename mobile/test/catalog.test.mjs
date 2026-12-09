import test from "node:test";
import assert from "node:assert/strict";
import {subjects,filterSubjects,releaseState} from "../src/catalog.mjs";
test("19 distinct postgraduate subjects",()=>{assert.equal(subjects.length,19);assert.equal(new Set(subjects).size,19);});
test("search is case-insensitive and handles empty and unmatched values",()=>{assert.deepEqual(filterSubjects("  ANATOMY "),["Anatomy"]);assert.equal(filterSubjects("").length,19);assert.deepEqual(filterSubjects("not a subject"),[]);});
test("preview does not enable content or payments",()=>{assert.equal(releaseState.publicQuestionBankEnabled,false);assert.equal(releaseState.purchasesEnabled,false);});

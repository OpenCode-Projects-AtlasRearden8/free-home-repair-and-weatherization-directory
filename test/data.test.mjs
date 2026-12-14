import test from "node:test";
import assert from "node:assert/strict";
import { programs, CATEGORIES } from "../data/programs.mjs";
import { checklistSections, callLogColumns } from "../data/checklist.mjs";
import { scamWarnings, verificationSteps, emergencyContacts } from "../data/scams.mjs";

test("the directory contains a useful number of programs", () => {
  assert.ok(programs.length >= 10, `expected at least 10 programs, found ${programs.length}`);
});

test("program IDs are unique and URL-safe", () => {
  const ids = programs.map((program) => program.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) {
    assert.match(id, /^[a-z0-9-]+$/);
  }
});

test("every program has complete, non-empty fields", () => {
  for (const program of programs) {
    assert.ok(program.name.length > 5, `${program.id} has a short name`);
    assert.ok(CATEGORIES.includes(program.category), `${program.id} has an unknown category`);
    assert.ok(program.region.length > 5, `${program.id} has a short region`);
    assert.ok(program.funding.length > 3, `${program.id} has a short funding description`);
    assert.ok(program.summary.length >= 80, `${program.id} has a short summary`);
    assert.ok(program.phone === null || typeof program.phone === "string", `${program.id} has an invalid phone`);
    assert.ok(program.phone === null || program.phone.length > 0, `${program.id} has an empty phone`);
    assert.match(program.lastVerified, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(Array.isArray(program.eligibility) && program.eligibility.length >= 3);
    assert.ok(Array.isArray(program.documents) && program.documents.length >= 3);
    assert.ok(Array.isArray(program.steps) && program.steps.length >= 3);
    assert.ok(Array.isArray(program.notes) && program.notes.length >= 1);
    for (const list of [program.eligibility, program.documents, program.steps, program.notes]) {
      for (const item of list) {
        assert.equal(typeof item, "string");
        assert.ok(item.trim().length > 0, `${program.id} has an empty list item`);
      }
    }
  }
});

test("every program has a valid official HTTPS URL", () => {
  for (const program of programs) {
    assert.match(program.url, /^https:\/\//, `${program.id} is not HTTPS`);
    const parsed = new URL(program.url);
    assert.equal(parsed.protocol, "https:");
    assert.ok(parsed.hostname.includes("."), `${program.id} has an invalid hostname`);
  }
});

test("all categories are represented", () => {
  const used = new Set(programs.map((program) => program.category));
  for (const category of CATEGORIES) {
    assert.ok(used.has(category), `no program uses category ${category}`);
  }
});

test("the checklist has sections, fields, and a call log", () => {
  assert.ok(checklistSections.length >= 5);
  assert.ok(callLogColumns.length >= 5);
  for (const section of checklistSections) {
    assert.ok(section.title.length > 3);
    assert.ok(section.intro.length > 20);
    assert.ok(Array.isArray(section.fields) && section.fields.length >= 3);
    for (const field of section.fields) {
      assert.ok(["line", "check"].includes(field.type));
      assert.ok(field.label.length > 3);
    }
  }
});

test("the scam data is complete", () => {
  assert.ok(scamWarnings.length >= 8);
  for (const warning of scamWarnings) {
    assert.ok(warning.title.length > 5);
    assert.ok(warning.detail.length > 60);
  }
  assert.ok(verificationSteps.length >= 5);
  assert.ok(emergencyContacts.length >= 3);
  for (const contact of emergencyContacts) {
    assert.ok(contact.label.length > 5);
    assert.ok(contact.action.length > 10);
  }
});

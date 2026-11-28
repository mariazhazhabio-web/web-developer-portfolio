import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { projects, requirements } from "../lib/projects";
import { profile } from "../lib/profile";

test("every screenshot referenced by a project exists in public/", () => {
  for (const p of projects)
    for (const s of [p.cover, ...p.shots]) {
      assert.ok(fs.existsSync(`public${s.src}`), `${p.slug}: missing ${s.src}`);
      assert.ok(s.alt.length > 10, `${p.slug}: alt text too short for ${s.src}`);
    }
});

test("every case study has all required sections filled in", () => {
  for (const p of projects) {
    for (const k of ["objective", "problem", "tagline", "statusNote", "role"] as const) assert.ok(p[k].length > 20, `${p.slug}.${k}`);
    assert.ok(p.features.length >= 3, `${p.slug}: features`);
    assert.ok(p.challenges.length >= 2, `${p.slug}: challenges`);
    assert.ok(p.results.length >= 1, `${p.slug}: results`);
    assert.ok(p.architecture.diagram.includes("\n"), `${p.slug}: architecture diagram`);
    for (const r of p.proves) assert.ok(r in requirements, `${p.slug}: unknown requirement ${r}`);
  }
});

test("slugs are unique and URL-safe", () => {
  const slugs = projects.map((p) => p.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const s of slugs) assert.match(s, /^[a-z0-9-]+$/);
});

test("every job requirement is backed by at least one project", () => {
  for (const key of Object.keys(requirements)) assert.ok(projects.some((p) => p.proves.includes(key as never)), key);
});

test("private projects never link to source code", () => {
  for (const p of projects.filter((x) => x.codeNote?.includes("private")))
    assert.ok(!p.links.some((l) => l.href.includes("github.com")), p.slug);
});

test("resume PDF and contact details are present", () => {
  assert.ok(fs.existsSync(`public${profile.resumePdf}`), "resume PDF missing; run scripts/make-resume-pdf.mjs");
  assert.match(profile.email, /^[^@\s]+@[^@\s]+\.[a-z]+$/);
  assert.match(profile.github, /^https:\/\/github\.com\//);
});

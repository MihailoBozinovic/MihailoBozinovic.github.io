---
name: "Institut IMS"
order: 7
line: "A website and CMS in three scripts for an institute testing and certifying since 1929."
client: "Institute for Testing of Materials (IMS), Belgrade"
figures:
  - value: "444"
    unit: "documents"
  - value: "292"
    unit: "redirects"
  - value: "3"
    unit: "scripts"
stack: ["React", "TypeScript", "Laravel", "three.js"]
---

## Problem

An institute nearly a century old had a WordPress site that needed auditing, migrating and bringing in line with data-protection law. Editors needed a developer for every new document or job opening.

## What I built

A new site in Serbian Latin, Cyrillic and English, with its own CMS. Cyrillic is generated automatically from the Latin text. 444 documents in 16 categories were migrated, with 292 redirects from the old addresses. Accreditations show by themselves whether they are still valid. It also covers shareholder meetings and a hiring module, from the job opening to the ranking list.

## Security and privacy

The CMS has roles and permissions per unit, drafts and approval, edit history and an audit log protected by a hash chain. Fonts are self-hosted, external media loads only after consent, and IP addresses are stored only as hashes.

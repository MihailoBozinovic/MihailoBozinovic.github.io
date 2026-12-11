---
name: "KaproMES"
order: 4
line: "Running the factory floor, from the log to the finished product, wired to the ERP."
client: "Livprom, wood processing"
figures:
  - value: "704"
    unit: "commits"
  - value: "280"
    unit: "screens"
  - value: "126"
    unit: "data models"
stack: ["React", "Laravel", "MySQL", "Reverb", "Pantheon ERP"]
---

## Problem

In a wood-processing plant, work orders and the plan travelled through cutting, planing, assembly and packing on paper. Where an order stood was known only when someone walked to the floor and asked.

## What I built

A system that follows production from the log to the finished product: work orders and a planner, lots and barcodes, warehouse stock counts, downtime, and a separate screen for every role, from planner to foreman. A cutting optimizer works out how to cut each plank with the least waste.

Alongside it runs KaProLean, an app for 5S audits and fault reports with photos, in four languages, where a worker signs in with a QR card.

## Automation

The system exchanges data with the Pantheon ERP in both directions, so orders and stock move without retyping. Screens on the floor update live.

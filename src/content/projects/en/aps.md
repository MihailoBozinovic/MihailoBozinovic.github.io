---
name: "KaproAPS"
order: 6
line: "Production planning in eight steps, from forecast to weekly schedule, replacing Excel."
client: "A consumer-goods manufacturer"
figures:
  - value: "8"
    unit: "calculation steps"
  - value: "140"
    unit: "products"
  - value: "349"
    unit: "product–machine pairs"
stack: ["React", "TypeScript", "Laravel", "Reverb"]
---

## Problem

Production planning at a consumer-goods plant lived in Excel sheets. Every change to the forecast meant copying numbers by hand through capacity, materials and the weekly schedule.

## What I built

A system that runs the whole calculation chain in eight steps: forecast, inventory optimization, monthly plan, rough capacity check, material requirements, weekly plan, detailed capacity and materials again. It sets safety stock and reorder points by ABC/XYZ class, rounds the monthly plan to pallets, and shows the load on machines and people as a heatmap.

## Automation

Central-bank exchange rates are pulled every half hour, stock is snapshotted every evening, and purchase orders go out as XML straight into the document system.

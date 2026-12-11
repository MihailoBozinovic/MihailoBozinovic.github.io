---
name: "Eclectic"
order: 2
line: "Booking, CRM and bookkeeping for a car wash, with a connector for Claude and ChatGPT."
client: "Eclectic Premium Car Wash, Belgrade"
figures:
  - value: "28"
    unit: "scheduled automations"
  - value: "1,682"
    unit: "commits"
  - value: "86"
    unit: "screens"
stack: ["React", "Laravel", "MCP", "SEF", "SMS"]
url: https://eclectic.rs
---

## Problem

The car wash ran its bookings, shifts and paperwork by hand. A free slot on the website did not know who was working that day, and statements, invoices and wages were handled separately.

## What I built

A public site with online booking and one panel for staff and the owner. Slots follow the shift roster, so the system warns before the roster runs out. The same panel holds customers, vouchers and promo codes, SMS campaigns, invoices, bank-statement import, state e-invoicing, wages, overtime and holidays.

## AI and automation

The system runs 28 scheduled jobs on its own: SMS reminders, review requests, pulling bank statements and e-invoices, a daily report to Telegram and backups. The weather forecast feeds a booking forecast and suggests a rainy-day offer. The owner has an MCP connector for Claude and ChatGPT: ask in plain words, get a report from the system, with personal data removed before anything reaches the AI.

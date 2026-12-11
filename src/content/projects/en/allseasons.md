---
name: "All Seasons Estetik"
order: 3
line: "A salon platform, from the free slot to the e-invoice, deployed for four salons."
client: "All Seasons Estetik, hair and beauty salon"
figures:
  - value: "4"
    unit: "salons"
  - value: "120"
    unit: "data models"
  - value: "3,400"
    unit: "tests"
stack: ["React", "Laravel", "MySQL", "Redis", "MCP", "SEF"]
url: https://allseasonsestetik.com
---

## Problem

A salon does not need one more booking widget. It needs what comes after the booking: the roster, commissions, invoices, stock and messages to clients.

## What I built

A platform with a public bilingual site and a panel with five roles. Free slots are computed from opening hours, the roster, chairs and staff skills, and double booking is prevented in the database itself. Services have phases, so a chair is freed while the colour develops. It also holds client technical cards, state e-invoicing, bank-statement import with automatic matching, a shop and a warehouse.

The same platform now runs four salons: All Seasons Estetik, Lazić Hair, Baby Bar and Femme Space. Each has its own theme, database and domain.

## AI and automation

An MCP server with its own OAuth 2.1 gives the owner eight reports straight in Claude or ChatGPT: occupancy, turnover per worker, stock, top services. Scheduled jobs send reminders, ask for reviews, hand out birthday vouchers, block repeat no-shows and post each morning's free slots as an Instagram story.

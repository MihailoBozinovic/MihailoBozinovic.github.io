---
name: "KaproMES"
order: 4
line: "Vođenje proizvodnje u fabrici, od trupca do gotovog proizvoda, povezano sa ERP-om."
client: "Livprom, drvna industrija"
figures:
  - value: "704"
    unit: "commit-a"
  - value: "280"
    unit: "ekrana"
  - value: "126"
    unit: "modela podataka"
stack: ["React", "Laravel", "MySQL", "Reverb", "Pantheon ERP"]
---

## Problem

U drvnoj industriji radni nalozi i plan išli su kroz krojenje, rendisanje, montažu i pakovanje na papiru. Dokle je koji nalog stigao znalo se tek kad neko ode u halu da pita.

## Šta sam napravio

Sistem koji prati proizvodnju od trupca do gotovog proizvoda: radni nalozi i planer, lotovi i bar-kodovi, popis magacina, zastoji i poseban ekran za svaku ulogu, od planera do poslovođe. Optimizator krojenja računa kako iseći dasku sa najmanje otpada.

Uz njega ide KaProLean, aplikacija za 5S ocene i prijavu kvarova sa fotografijom, na četiri jezika, u koju se radnik prijavljuje QR karticom.

## Automatizacija

Sistem dvosmerno razmenjuje podatke sa Pantheon ERP-om, pa nalozi i stanje putuju bez prekucavanja. Ekrani u hali se osvežavaju uživo.

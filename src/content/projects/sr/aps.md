---
name: "KaproAPS"
order: 6
line: "Planiranje proizvodnje u osam koraka, od prognoze do nedeljnog plana, umesto Excel-a."
client: "Proizvođač robe široke potrošnje"
figures:
  - value: "8"
    unit: "koraka obračuna"
  - value: "140"
    unit: "proizvoda"
  - value: "349"
    unit: "parova proizvod–mašina"
stack: ["React", "TypeScript", "Laravel", "Reverb"]
---

## Problem

Plan proizvodnje u fabrici robe široke potrošnje živeo je u Excel tabelama. Svaka promena prognoze značila je ručno prepisivanje kroz kapacitete, materijal i nedeljni raspored.

## Šta sam napravio

Sistem koji vodi ceo lanac obračuna u osam koraka: prognoza, optimizacija zaliha, mesečni plan, gruba provera kapaciteta, potrebe za materijalom, nedeljni plan, detaljni kapaciteti i ponovo materijal. Sigurnosne zalihe i tačke naručivanja računa po ABC/XYZ klasama, mesečni plan zaokružuje na palete, a opterećenje mašina i ljudi prikazuje kao toplotnu mapu.

## Automatizacija

Kurs Narodne banke se povlači na svakih pola sata, stanje zaliha se snima svake večeri, a narudžbenice odlaze kao XML pravo u sistem za dokumenta.

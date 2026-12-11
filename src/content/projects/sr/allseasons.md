---
name: "All Seasons Estetik"
order: 3
line: "Platforma za salone: od slobodnog termina do e-fakture, postavljena za četiri salona."
client: "All Seasons Estetik, frizersko-kozmetički salon"
figures:
  - value: "4"
    unit: "salona"
  - value: "120"
    unit: "modela podataka"
  - value: "3.400"
    unit: "testova"
stack: ["React", "Laravel", "MySQL", "Redis", "MCP", "SEF"]
url: https://allseasonsestetik.com
---

## Problem

Salonu ne treba još jedan dodatak za zakazivanje. Treba mu ono što dolazi posle termina: raspored, provizije, fakture, magacin i poruke klijentima.

## Šta sam napravio

Platformu sa javnim dvojezičnim sajtom i panelom sa pet uloga. Slobodni termini se računaju iz radnog vremena, rasporeda, stolica i veština zaposlenih, a duplo zakazivanje je sprečeno u samoj bazi. Usluge imaju faze, pa se stolica oslobađa dok boja deluje. Tu su i tehnički kartoni klijenata, SEF e-fakture, uvoz izvoda sa automatskim uparivanjem, prodavnica i magacin.

Ista platforma danas radi za četiri salona: All Seasons Estetik, Lazić Hair, Baby Bar i Femme Space. Svaki ima svoju temu, bazu i domen.

## AI i automatizacija

MCP server sa sopstvenim OAuth 2.1 daje vlasniku osam izveštaja direktno u Claude ili ChatGPT: popunjenost, promet po radniku, zalihe, najtraženije usluge. Zakazani poslovi šalju podsetnike, traže ocene, dele rođendanske vaučere, blokiraju one koji se više puta ne pojave i svakog jutra objave slobodne termine kao Instagram story.

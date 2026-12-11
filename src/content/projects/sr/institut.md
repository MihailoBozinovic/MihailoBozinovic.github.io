---
name: "Institut IMS"
order: 7
line: "Sajt i CMS na tri pisma za institut koji ispituje i sertifikuje od 1929."
client: "Institut za ispitivanje materijala (IMS), Beograd"
figures:
  - value: "444"
    unit: "dokumenta"
  - value: "292"
    unit: "preusmerenja"
  - value: "3"
    unit: "pisma"
stack: ["React", "TypeScript", "Laravel", "three.js"]
---

## Problem

Institut star skoro vek imao je WordPress sajt koji je trebalo pregledati, preseliti i uskladiti sa zakonom o zaštiti podataka. Urednicima je za svaki novi dokument ili konkurs trebao programer.

## Šta sam napravio

Nov sajt na latinici, ćirilici i engleskom, sa sopstvenim CMS-om. Ćirilica se pravi automatski iz latiničnog teksta. Preseljeno je 444 dokumenta u 16 kategorija, uz 292 preusmerenja sa starih adresa. Akreditacije same pokazuju da li još važe. Tu su i skupštine akcionara i modul za zapošljavanje, od konkursa do rang liste.

## Bezbednost i privatnost

CMS ima uloge i dozvole po organizacionoj jedinici, nacrte i odobravanje, istoriju izmena i audit log zaštićen hash lancem. Fontovi su na sopstvenom serveru, spoljni sadržaj se učitava tek uz pristanak, a IP adrese se čuvaju samo kao hash.

---
name: "IMS TSR"
order: 1
line: "AI koji iz GoPro snimaka puta prepoznaje saobraćajne znakove i stavlja ih na mapu."
client: "Institut IMS, Beograd"
figures:
  - value: "333"
    unit: "klase znakova"
  - value: "0,891"
    unit: "mAP50"
  - value: "70"
    unit: "ekrana"
stack: ["Next.js", "Laravel", "FastAPI", "YOLOv8", "RunPod"]
url: https://ims-tsr.com
video: /work/imstsr.mp4
---

## Problem

Znakovi pored puta popisivali su se ručno: neko gleda snimak i kuca šta vidi, a kao položaj se upisuje mesto kamere, ne znaka. Za celu mrežu puteva to su meseci rada i katastar koji zastari čim se završi.

## Šta sam napravio

Platformu koja u GoPro snimcima i fotografijama sama pronalazi znakove, prati svaki kroz kadrove i računa gde on zaista stoji, iz GPS traga, ugla kamere i veličine table. Rezultat je mapa svih znakova po putu i deonici. Dva snimanja istog puta mogu da se uporede, pa se odmah vidi šta nedostaje, šta je oštećeno, a šta pomereno. Svaki klijent vidi samo svoje puteve.

## AI i automatizacija

Model je YOLOv8x doteran na 333 klase znakova i treniran na 6.337 slika. Na validaciji postiže preciznost 0,869 i mAP50 0,891. Obrada radi na iznajmljenim GPU serverima koje sistem sam pali kad stigne posao i gasi kad ga završi. Redom proba više tipova kartica i drži se mesečnog limita troška.

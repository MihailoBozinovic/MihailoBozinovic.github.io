---
name: "Eclectic"
order: 2
line: "Zakazivanje, CRM i knjigovodstvo za auto-perionicu, sa konektorom za Claude i ChatGPT."
client: "Eclectic Premium Car Wash, Beograd"
figures:
  - value: "28"
    unit: "automatizacija"
  - value: "1.682"
    unit: "commit-a"
  - value: "86"
    unit: "ekrana"
stack: ["React", "Laravel", "MCP", "SEF", "SMS"]
url: https://eclectic.rs
---

## Problem

Perionica je termine, smene i papire vodila ručno. Slobodan termin na sajtu nije znao ko tog dana radi, a izvodi, fakture i plate sređivali su se odvojeno.

## Šta sam napravio

Javni sajt sa zakazivanjem i jedan panel za osoblje i vlasnika. Termini zavise od rasporeda smena, pa sistem upozori pre nego što raspored istekne. U istom panelu su kupci, vaučeri i promo kodovi, SMS kampanje, fakture, uvoz izvoda, SEF, plate, prekovremeni rad i praznici.

## AI i automatizacija

Sistem sam odrađuje 28 zakazanih poslova: SMS podsetnike, zahteve za ocenu, povlačenje izvoda i faktura sa SEF-a, dnevni izveštaj u Telegram i rezervne kopije. Vremenska prognoza ulazi u predviđanje gužve i predlaže akciju za kišni dan. Vlasnik ima MCP konektor za Claude i ChatGPT: pita običnim rečima i dobije izveštaj iz sistema, a lični podaci se uklone pre nego što išta ode AI-ju.

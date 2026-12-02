# SuMoS Student Mobility Portal — build spec

Izvor: Figma fajl **SuMoS**, stranica *Student Mobility Portal* (node 927:315).
Pokriva: Style Guide, Components, ekrane 01/01a/01b/01c, 02, 04 Content states, mobilne M01/M01d/M02 i overlay „Change institutions" (desktop modal + mobile bottom sheet).
UI tekstovi su navedeni tačno kako stoje u dizajnu (engleski).

---

## 1. Šta aplikacija radi

Student bira **matičnu (home)** i **odredišnu (destination)** instituciju. Portal zatim prikazuje dva panela sa linkovima ka servisima obe institucije:

- **Outgoing** — servisi matične institucije (plava tema)
- **Incoming** — servisi odredišne institucije (teal tema)

Svaki link otvara servis partnera **u novom tabu**. Ispod panela je baner za **Green Mobility Tool**.

Tok: `Home (izbor institucija)` → `Explore my mobility` → `How can we help you?` (rezultati) → `Swap direction` / `Change institutions` (modal ili bottom sheet).

---

## 2. Tokeni

### 2.1 Boje (Figma varijable „SuMos")

| Token | Hex | Namena |
|---|---|---|
| blue/50 | #EAF1FF | svetla plava pozadina |
| blue/100 | #518EFA | Primary button |
| blue/200 | #455369 | sekundarni tekst |
| blue/300 | #233662 | primarni tekst, naslovi (navy) |
| blue/400 | #2459C8 | Outgoing akcenat |
| teal/50 | #E3F6F6 | teal pozadina |
| teal/300 | #14A3A6 | teal akcenat |
| teal/400 | #0B7377 | Incoming akcenat |
| green/50 | #F1F8E8 | pozadina hero sekcije |
| green/100 | #F9F8D6 | pozadina Green banera |
| green/200 | #B6D989 | ilustracija |
| green/300 | #64A550 | ilustracija, dugme na Green baneru |
| green/400 | #185904 | Green tool tekst |
| gray/25 | #F4F6FA | pozadina sekcija |
| gray/50 | #FFFFFF | površine |
| gray/100 | #E5E7EB | ivice |
| gray/200 | #BFBFBF | placeholder / disabled |
| gray/300 | #444444 | body tekst |
| gray/400 | #000000 | — |
| amber/50 · amber/600 | #FFF5E3 · #9A5B00 | upozorenje (napomena za instituciju van SuMoS-a) |
| red/50 · red/600 | #FDECEA · #B42318 | greška |
| Red | #DC493A | ikonica greške |

Semantika: **plava = outgoing**, **teal = incoming**, **zelena = Green Mobility Tool i ilustracije**.

### 2.2 Tipografija — Gilroy svuda

| Stil | Font · veličina / line-height | Upotreba |
|---|---|---|
| Display / H1 | Bold · 48 / 56 | naslovi stranica |
| H2 | Bold · 32 | naslovi sekcija, baneri |
| H3 | Bold · 24 | naslovi panela |
| Title | Bold · 17 | nazivi servisa, naslovi kartica |
| Lead | Regular · 18 / 24 | uvodni pasusi |
| Body | Medium · 16 | dugmad, polja, body |
| Body S | Medium · 15 | sekundarni tekst |
| Small | Regular · 14 / 20 | opisi |
| Label | SemiBold · 14 | labele polja |
| Caption | Regular · 12.5 | hintovi, meta |
| Overline | SemiBold · 12.5 | kickeri, chipovi |
| Light | Light · 14 | napomene u futeru |

> Gilroy je komercijalni font — proveriti licencu za web (self-host, `font-display: swap`) i dodati fallback stack.

### 2.3 Spacing, radius, elevation

- **Grid:** 8-point. Spacing skala: 4, 8, 12, 16, 20, 24, 32, 40, 56, 64, 80.
- **Layout:** sadržaj širine 1160 px u frameu od 1440 px (140 px bočne margine). Mobilni frame 390 px.
- **Radius:** 8 (dugmad, polja) · 10 (Link button) · 12 (paneli, kartice) · 16 (baner, form kartica) · full (chipovi, bedževi)
- **Senke (boja navy):**
  - Card: `0 6px 20px` navy 6%
  - Form card: `0 12px 32px` navy 8%
  - Dropdown: `0 16px 40px` navy 14%

---

## 3. Komponente

### 3.1 Ikonice
- **Interface (24 px, line):** `out`, `inc`, `bot`, `help`, `swap`, `edit`, `search`, `arrow`, `ext`, `alert`, `check`, `down`, `retry`, `globe`, `arrow-up-right`; u overlayu se koristi i `icon/close`.
- **Services (48 px, navy + teal):** Flaticon „Basic Accent Outline" (Premium licenca): `ai-assistant`, `faq`, `documents`, `course-information`, `contact`, `green-mobility`, `outgoing`, `incoming`. Licenca zahteva atribuciju/uslove Premium naloga — proveriti pre produkcije.

### 3.2 Logotipi institucija
`Logo/FOI`, `Logo/FON`, `Logo/FOV`, `Logo/FRI`, `Logo/ESIEA`, `Logo/Other` (globus). Koriste se u selectu, stavkama menija, route pillovima i zaglavljima panela.

### 3.3 Button
| Varijanta | Izgled | Gde |
|---|---|---|
| Primary | puna plava (blue/100), beli tekst, radius 8 | „Explore my mobility" |
| Ghost | bela pozadina, gray/100 ivica, navy tekst + ikonica | „Swap direction", „Change institutions", „Try again", „Contact home office", „Change destination" |
| On green | zelena (green/300), beli tekst | „Open Green Mobility Tool →" |

Sve varijante imaju opcionu ikonicu levo (ili strelicu desno kod CTA). Potrebna stanja koja **nisu nacrtana**: hover, focus-visible, active, disabled.

### 3.4 Link button (kompaktan, kvadratni, radius 10)
- `tone`: **Outgoing** (plava) / **Incoming** (teal)
- `state`: **Default** (bela pozadina, ivica, obojena strelica `arrow-up-right`) → **Hover** (puna obojena pozadina, bela strelica)
- Renderovati kao `<a target="_blank" rel="noopener noreferrer">` sa `aria-label`, npr. „Open Frequently asked questions at FOV Kranj (opens in a new tab)".

### 3.5 Chip
`tone`: Neutral / Outgoing / Incoming. Overline stil, radius full. Koristi se za „Not available yet" i labele stanja.

### 3.6 Header i navigacija
- **Header (desktop, 88 px):** SuMoS logo + vertikalni separator + „Student Mobility Portal".
- U komponentama postoji i **Header + bar** sa podnaslovom „SuMoS · Erasmus+ project" i navigacijom: `HOME`, `MOBILITY JOURNEY`, `GREEN MOBILITY`, `FAQ`, `RESOURCES`, `CONTACT`.
- **Nav item:** Default (navy tekst) / Active (navy pozadina, beli tekst). Uppercase.
- **Header (mobile, 65 px):** brand + „Student Mobility Portal".

### 3.7 Institution select
- Labela sa ikonicom: „Home institution" (`out`) / „Destination institution" (`inc`).
- Placeholder: „Select where you study now" / „Select where you are going".
- **Stanja:** Default (chevron dole) → Open (plava ivica, chevron gore) → Filled (logo + naziv, npr. „FON Belgrade").
- **Menu item:** logo + naziv („FON Belgrade") + podnaslov („University of Belgrade"). Stanja: Default / Hover (siva pozadina) / Selected (plava pozadina + `check`) / Disabled (izbledelo).
- Dropdown: širina 320, visina do 384, dropdown senka. Stavke: **FOI, FOV, FON, ESIEA, UNIZA, Other**.
- Implementirati kao pristupačni combobox/listbox (tastatura: ↑/↓, Enter, Esc, Home/End; `aria-expanded`, `aria-activedescendant`).

### 3.8 Service row
Matrica: **Outgoing / Incoming × Available / Unavailable**.
- Levo: ikonica u kvadratnom tile-u (u bojama tone-a; kod Unavailable je ikonica izbledela).
- Sredina: Title (Bold 17) + opis (Small 14).
- Desno: **Available** → Link button odgovarajućeg tone-a; **Unavailable** → chip „Not available yet".
- Redovi su razdvojeni gray/100 linijom. Na mobilnom je red uži (komponenta `Service row (mobile)`).

### 3.9 Panel (Outgoing / Incoming)
- Zaglavlje: ikonica tile (`outgoing`/`incoming`), kicker + H3 naslov, logo institucije desno.
  - Outgoing: „Outgoing · services of your home institution" / „Leaving {Home}"
  - Incoming: „Incoming · services of your destination" / „Arriving at {Destination}"
- Telo: lista Service row-ova. Bela kartica, ivica, radius 12.

---

## 4. Ekrani

### 4.1 Home — `01` (desktop) / `M01` (mobile)
- Header → Hero (pozadina green/50 sa organskim „bg shape") → Footer.
- Hero grid: levo intro, desno ilustracija (studenti + globus). Na mobilnom je ilustracija iznad teksta.
- H1: „Your study exchange, all in one place"
- Lead: „Choose where you study now and where you are going. We'll link you to the right assistant, FAQ, documents and contacts of both institutions."
- **Institution form** (bela kartica, radius 16, form senka): dva selecta jedan pored drugog (na mobilnom jedan ispod drugog) + Primary dugme pune širine „Explore my mobility →".
- Varijante: `01` prazna forma · `01a` otvoren home dropdown · `01b` otvoren destination dropdown · `01c` / `M01d` sve popunjeno, spremno.
- Submit vodi na stranicu rezultata za par (home, destination). Preporuka: stanje držati u URL-u (npr. `/services?from=fon&to=fov`) da bi link mogao da se deli i da back dugme radi.

### 4.2 Rezultati — `02 · How can we help you?` / `M02`
1. **Title band** (visina 297 desktop): H1 „How can we help you?", lead „Links to the services of both institutions. Each link opens the partner's own service in a new tab.", zatim **route pills**: `[logo] Home · outgoing / FON Belgrade` → `[logo] Destination · incoming / FOV Kranj`. Desno je fotografija zgrade **odredišne** institucije koja se pretapa u pozadinu.
   - Postoje varijante title banda po kombinaciji: FON → Kranj, FOV Kranj → UNIZA Žilina, FOV Kranj → FOI Varaždin, FOI → ESIEA, FOI → FON. Slika = asset po odredišnoj instituciji.
2. **Actions** (desno poravnato): Ghost „Swap direction" (`swap`) i Ghost „Change institutions" (`edit`).
   - *Swap* menja mesta home i destination i ponovo učitava servise.
   - *Change* otvara overlay (4.4).
3. **Panels:** dva panela u dve kolone (desktop) / jedan ispod drugog (mobile), Outgoing levo.
   Sadržaj za FON → FOV iz dizajna:
   - **Outgoing (FON Belgrade):** AI Mobility Assistant — *Chatbot for outgoing students* (nedostupno) · Frequently asked questions — *Answers for outgoing students* (dostupno) · Documents & resources — *Forms and guides for your application* (nedostupno) · [vidi otvoreno pitanje #1] · Contact Mobility Office — *International relations office at home* (nedostupno)
   - **Incoming (FOV Kranj):** AI Mobility Assistant — *Chatbot for incoming students* · Frequently asked questions — *Answers for incoming students* · Documents & resources — *Application documents for incoming students* · Course information — *Course catalogue for exchange students* · Contact Mobility Office — *International relations office at the destination* (sve dostupno)
4. **Green Mobility Tool baner** (green/100, radius 16): chip „SUMOS GREEN BENCHMARKING", H2 „How green is your exchange?", tekst „Compare your ecological footprint with other students and get tips for travelling, living and studying more sustainably during your mobility.", dugme On green „Open Green Mobility Tool →". Ilustracija desno (na mobilnom iznad teksta).

### 4.3 Content states — `04`
Sva stanja zadržavaju kontekst institucija i nude sledeći korak.

| Stanje | Kada | Prikaz |
|---|---|---|
| **Loading** | odmah posle izbora institucija ili promene kataloga | dva skeleton panela (zaglavlje + 4 reda) iste visine kao pravi — bez pomeranja layouta |
| **Unavailable content** | servis bez linka | red sa chipom „Not available yet" |
| | odredište nije SuMoS partner (izbor „Other") | Incoming panel: „Arriving at your destination", globe ikonica umesto logoa, amber napomena „Contact incoming institution mobility office" / „Your destination is not a SuMoS partner, so its services are not linked here." + Ghost „Change destination" |
| **Empty combination** | za kombinaciju nema nijednog servisa | `search` ikonica, „No services for this combination yet", „Partners have not added links for {Home} to {Destination}. Contact your home mobility office or choose other institutions." + Ghost „Change institutions" i Ghost „Contact home office ↗" |
| **Error** | učitavanje linkova nije uspelo | `alert` ikonica (red), „We couldn't load the services", „Something went wrong while loading links for this combination. Try again in a moment." + Ghost „Try again" (`retry`) |

### 4.4 Overlay „Change institutions"
- **Desktop:** centrirani modal 560 × 386 preko tamnog scrima.
- **Mobile:** bottom sheet 390 × 414 sa grabberom.
- Sadržaj: naslov „Change institutions", opis „Choose a new home and destination institution. The links will update for the new combination.", dugme za zatvaranje (`close`), dva selecta, Primary „Explore my mobility".
- Varijante: empty i filled.
- Ponašanje: focus trap, Esc i klik na scrim zatvaraju, fokus se vraća na dugme koje je otvorilo overlay. Na mobilnom sheet treba da se zatvara i povlačenjem nadole.

### 4.5 Footer
- Gornji deo (gray/25): SuMoS logo, „Co-funded by the Erasmus+ Programme of the European Union" + EU zastava, linkovi „About SuMoS project", „Contact", „Privacy notice", „Cookie Policy".
- Donja traka: „The sole responsibility for the content of this website lies with the authors. It does not necessarily reflect the opinion of the European Union. Copyright © 2025 FOI Varaždin. All Rights Reserved." (Light 14).
- Plutajuće dugme za pristupačnost dole desno (ljubičasti krug) — verovatno widget treće strane, potvrditi koji.

---

## 5. Model podataka (predlog)

```ts
type InstitutionId = 'foi' | 'fov' | 'fon' | 'esiea' | 'uniza' | 'other';

interface Institution {
  id: InstitutionId;
  name: string;            // "FON Belgrade"
  university: string;      // "University of Belgrade"
  logo: string;            // asset path
  heroImage?: string;      // fotografija zgrade za title band
  isPartner: boolean;      // false za 'other'
  mobilityOfficeUrl?: string;
}

type ServiceKind = 'ai-assistant' | 'faq' | 'documents' | 'course-information' | 'contact';
type Direction = 'outgoing' | 'incoming';

interface Service {
  institution: InstitutionId;
  direction: Direction;
  kind: ServiceKind;
  title: string;           // "Frequently asked questions"
  description: string;     // "Answers for incoming students"
  url: string | null;      // null => "Not available yet"
}
```

Outgoing panel = servisi `institution = home, direction = outgoing`; Incoming panel = `institution = destination, direction = incoming`. Iz dizajna („Partners have not added links for FON Belgrade to ESIEA Paris") izgleda da linkovi mogu da zavise i od **para** institucija — potvrditi (otvoreno pitanje #4).

---

## 6. Granični slučajevi

1. **Ista institucija u oba polja** (FON → FON) — stanje nije nacrtano. Predlog: u drugom dropdownu izbor iz prvog polja prikazati kao Disabled.
2. **„Other" kao home institucija** — nacrtan je samo „Other" kao odredište. Treba isti tip napomene u Outgoing panelu.
3. **„Other" u oba polja** — oba panela bez servisa; najverovatnije Empty combination.
4. **Submit sa nepotpunom formom** — iz dizajna nije jasno da li je „Explore my mobility" disabled dok oba polja nisu popunjena ili prikazuje validaciju.
5. **Swap kad destination = Other** — Other postaje home; pokriti slučaj 2.
6. **Dugi nazivi institucija i servisa** — truncation ili prelom u selectu, route pillu i H3 naslovu panela (npr. „UNIZA Žilina", „ESIEA Paris").
7. **Nedostaje slika odredišta** u title bandu — fallback: plain pozadina ili generička ilustracija.
8. **Delimična greška** — jedan panel se učita, drugi ne. Nacrtano je samo greška za celu kombinaciju; predlog je greška po panelu.
9. **Spori odgovori** — skeleton prikazati tek posle ~150 ms da ne treperi; u Loading stanju title band zadržati sa imenima institucija.
10. **Dark scrim na mobilnom** — zaključati scroll pozadine dok je sheet otvoren.

---

## 7. Pristupačnost

Izmereni kontrasti iz tokena (WCAG AA za normalan tekst = 4.5:1):

| Kombinacija | Kontrast | Status |
|---|---|---|
| beli tekst na blue/100 (#518EFA) — Primary button, Medium 16 | 3.18 : 1 | ❌ pada AA |
| beli tekst na green/300 (#64A550) — „Open Green Mobility Tool" | 2.98 : 1 | ❌ pada AA |
| gray/200 (#BFBFBF) na beloj — placeholder/disabled | 1.84 : 1 | ⚠️ placeholder nečitljiv |
| teal/300 (#14A3A6) na beloj — ako se koristi za sitan tekst | 3.08 : 1 | ⚠️ samo za ikonice/veliki tekst |
| beli na blue/400 (#2459C8) — Outgoing hover | 6.29 : 1 | ✅ |
| beli na teal/400 (#0B7377) — Incoming hover | 5.63 : 1 | ✅ |
| gray/300 (#444444) body na beloj | 9.74 : 1 | ✅ |
| amber/600 na amber/50 — napomena | 5.02 : 1 | ✅ |

Predlog: za Primary koristiti blue/400 (#2459C8), a za On green green/400 (#185904) ili tamniju nijansu zelene. To je odluka za dizajn.

Ostalo:
- Linkovi ka spoljnim servisima: vizuelna `arrow-up-right` ikonica plus tekst za screen reader „(opens in a new tab)".
- Chip „Not available yet" ne sme biti jedini signal — red treba da ima `aria-disabled` / tekstualni status.
- Logotipi institucija: `alt` = naziv institucije; u selectu dekorativni (`alt=""`), jer je naziv već u tekstu.
- Ilustracije su dekorativne (`aria-hidden`).
- Focus-visible stanja nisu nacrtana ni za jednu interaktivnu komponentu.

---

## 8. Nedoslednosti u dizajnu i otvorena pitanja

1. **Duplirani red u Outgoing panelu (02 desktop):** „Documents & resources / Forms and guides for your application" pojavljuje se dvaput; drugi red ima ikonicu knjige (`course-information`). Najverovatnije treba da bude **„Course information"**. Na mobilnom M02 Outgoing ima samo 4 reda (bez Course information).
2. **Kickeri u zaglavlju panela se razlikuju:** desktop „Outgoing · services of your home institution" / „Incoming · services of your destination", mobilni „Outgoing · from your home institution" / „Incoming · at your destination". Izabrati jedan oblik ili potvrditi da je razlika namerna.
3. **Chip za nedostupan servis:** desktop „Not available yet", mobilni „Not available".
4. **Zavise li linkovi od para institucija** ili samo od jedne institucije i smera? Tekst Empty stanja sugeriše par.
5. **FRI vs UNIZA:** komponenta logotipa se zove `Logo/FRI` (Faculty of Management Science and Informatics, Univerzitet u Žilini), a stavka u dropdownu `Item/UNIZA` i title band „UNIZA Žilina". Usaglasiti ID i prikazni naziv.
6. **ESIEA naziv:** Empty stanje koristi „ESIEA Paris"; utvrditi kanonske prikazne nazive za sve institucije (npr. „FON Belgrade", „FOV Kranj", „FOI Varaždin").
7. **Navigacija:** komponenta Header + bar ima nav (HOME, MOBILITY JOURNEY, GREEN MOBILITY, FAQ, RESOURCES, CONTACT), ali je nijedan ekran ne koristi. Da li je nav u scope-u i gde vode stavke?
8. **Copyright godina** u futeru je zakucana na 2025 — renderovati dinamički.
9. **Imena instanci:** u Empty i Error stanju dugmad „Contact home office" i „Try again" su instance nazvane `Button/Change institutions` — samo higijena Figma fajla, ali bitno za Code Connect.
10. **Green Mobility Tool:** URL i da li se otvara u novom tabu.
11. **Nedostaju mobilni ekrani** za otvoren dropdown (01a/01b) i za content states. Pretpostavka: dropdown na mobilnom = isti listbox ispod polja; stanja = ista kao desktop, u jednoj koloni.

---

## 9. Predlog redosleda implementacije

1. Tokeni (CSS varijable / Tailwind theme) + Gilroy + ikonice kao SVG sprite.
2. Atomi: Button (3 varijante + stanja), Link button, Chip, Institution logo.
3. Institution select (combobox) + menu item.
4. Service row, Panel, Skeleton panel.
5. Home stranica + forma + rutiranje sa query parametrima.
6. Stranica rezultata: title band, actions (swap/change), paneli, Green baner.
7. Content states (loading/unavailable/empty/error).
8. Overlay: modal (desktop) / bottom sheet (mobile).
9. Header/Footer, responsive prelom 1440 → 390, a11y prolaz (kontrast, fokus, tastatura).

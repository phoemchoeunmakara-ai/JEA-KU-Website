# JEA KU ជាគូ — Khmer Wedding Website

A bilingual (ខ្មែរ / English) website about traditional Khmer wedding ceremonies,
with JEA KU wedding packages and a budget calculator.
Plain **HTML + CSS + JavaScript** — no install. Double-click `index.html`.
(Fonts load from Google Fonts when you are online.)

## Pages

| File | What it is |
|---|---|
| `index.html` | Main website: home, about, 10 ceremonies, timeline, attire, symbols, packages, gallery, blessing wall, contact |
| `slides.html` | Scroll-down slideshow of the 10 ceremonies (↓ ↑ keys or mouse wheel) |

## Folder structure

```
jea-ku-wedding/
├── index.html            ← main website
├── slides.html           ← slideshow
├── manifest.json         ← app name + icons (install on phone)
├── README.md
├── css/
│   ├── style.css         ← website design (colours from the content plan)
│   └── slides.css        ← slideshow design
├── js/
│   ├── data.js           ← ALL content: ceremonies, attire, symbols, gallery, prices, packages
│   ├── main.js           ← website behaviour
│   └── slides.js         ← slideshow behaviour (reads the same data.js)
└── images/
    ├── brand/            ← JEA KU logo, favicon, app icons
    ├── cover/            ← hero photo
    ├── ceremonies/       ← one folder per ceremony, in timeline order
    │   ├── 01-sout-mon/          ពិធីសូត្រមន្ត
    │   ├── 02-bok-leak/          ពិធីបុកល័ក្ត
    │   ├── 03-hae-chumnoun/      ពិធីហែជំនូន
    │   ├── 04-welcoming-gifts/   ពិធីទទួលភ្ញៀវ និងទទួលជំនូន
    │   ├── 05-kae-phka-sla/      ពិធីបំពាក់ផ្កាស្លា
    │   ├── 06-bang-chhat/        ពិធីបាំងឆ័ត្រមាតាបិតា
    │   ├── 07-bangvil-popil/     ពិធីបង្វិលពពិល
    │   ├── 08-sompeas-chong-dai/ ពិធីសំពះផ្ទឹម និងចងដៃ
    │   ├── 09-bach-phka-sla/     ពិធីបាចផ្កាស្លា
    │   └── 10-preah-thong/       ពិធីព្រះថោងតោងស្បៃ
    ├── attire/           ← traditional clothing
    ├── items/            ← wedding objects
    ├── pre-wedding/      ← Angkor pre-wedding photos
    └── reception/        ← reception & decoration
```

## How to edit

- **Text:** everything is in `js/data.js` as `{ km: "…", en: "…" }`.
- **Add a photo:** put it in the right folder with the next number (`04.jpg`),
  then raise `photos:` (ceremonies) or `n:` (gallery) in `js/data.js`.
- **Prices:** change the numbers in `PRICES` in `js/data.js` — every package,
  the recommendation and the calculator update automatically.
- **Contact details:** replace the placeholders in the Contact section of `index.html`.

## Packages (planning estimates, not quotes)

Built from published reference prices (catering ≈ $120/table, attire/hair/makeup $800–$1,200,
flowers ≈ $700, traditional band from $350, photo ≈ $500, video from $800, pre-wedding ≈ $250/day,
Angkor full-day shoot $400). Venue, wedding gift money, monks, Achar, travel and tax not included.

| Package | Tables | Estimate |
|---|---|---|
| Essential | 15 (province) | ≈ $3,450 |
| **Signature ★ recommended** | 30 (city) | ≈ $7,400 |
| Royal | 60 (city) | ≈ $12,050 |

Sources: Focus Cambodia (2020, updated 2023), Travel Through Cambodia, Connect Cambodia (checked Dec 2026).

## Next step: database (from the content plan)

Laravel + MySQL, database `khmer_wedding_db`: `users`, `categories`, `ceremonies`,
`ceremony_steps`, `gallery`, `feedback`. The arrays in `js/data.js` map directly to
the `ceremonies` / `ceremony_steps` / `gallery` tables, and the contact form fields
match the `feedback` table.

## Before publishing publicly

The photos were collected online for a student project. Replace them with your own
photos, or photos you have permission to use, and add credits.

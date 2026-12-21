# DeskScan Chemistry 🧪

**Live website:** https://kingdomofcyber1.github.io/deskscan-chemistry-showcase/

A free bilingual (Arabic/English) chemistry study website by **Ali Zahran** — a third-year Special Chemistry student at Capital University (formerly Helwan University), owner of Kings Shop, and a beginner programmer building with AI assistance.


## 📝 CHM 3101 Interactive Quizzes — Lectures 1–4

Interactive quizzes I built (beginner, AI-assisted) for my classmates to revise **CHM 3101** before the finals. Questions and options stay in English like the exam, with help available when you need it:

| Lecture | Questions | Live quiz |
|---|---:|---|
| **Course hub (Lectures 1–4)** | 54 | [Open the hub](https://kingdomofcyber1.github.io/deskscan-chemistry-showcase/chm3101-quiz-hub/) |
| Lecture 1 | 15 | [Open Lecture 1 quiz](https://kingdomofcyber1.github.io/deskscan-chemistry-showcase/chm3101-lecture1-quiz/) |
| Lecture 2 | 15 | [Open Lecture 2 quiz](https://kingdomofcyber1.github.io/deskscan-chemistry-showcase/chm3101-lecture2-quiz/) |
| Lecture 3 | 16 | [Open Lecture 3 quiz](https://kingdomofcyber1.github.io/deskscan-chemistry-showcase/chm3101-lecture3-quiz/) |
| Lecture 4 | 8 | [Open Lecture 4 quiz](https://kingdomofcyber1.github.io/deskscan-chemistry-showcase/chm3101-lecture4-quiz/) |

**Features in every quiz:**
- 🇬🇧 Questions/options in English only, exactly like the exam
- 📖 Tappable scientific words with Arabic meanings + a glossary button
- 🇬🇧🇪🇬 Explanation + reason for the correct choice and why-not notes in English and Arabic (RTL)
- 🔗 Lectures 1–4 linked together on every quiz, with a quick-reference drawer
- 📌 Static toolbar (scrolls away, never covers questions on mobile)
- 🎨 Topic colours with topic analysis and weakest-topic hint
- ⏱️ 15-minute exam mode (explanations hidden until you submit)
- 📊 Coloured progress bar, autosave/resume, shuffle, review-wrong-only, copy result, print/PDF
- 🌙 Light/dark theme, larger text, keyboard/screen-reader friendly, works on mobile
- ⚡ Single static page, no external libraries — fast even for a whole class

Hub source: [`chm3101-quiz-hub`](chm3101-quiz-hub) · Source folders: [`chm3101-lecture1-quiz`](chm3101-lecture1-quiz) · [`chm3101-lecture2-quiz`](chm3101-lecture2-quiz) · [`chm3101-lecture3-quiz`](chm3101-lecture3-quiz) · [`chm3101-lecture4-quiz`](chm3101-lecture4-quiz)

## Features

- ⚛️ **Periodic table** — all 118 elements, searchable (English/Arabic name, symbol, atomic number) and filterable by category, with element details
- ⚖️ **Molar mass & percent composition** — parentheses, square brackets, and hydrates (e.g. `CuSO4·5H2O`), with significant-figure rounding
- 🔁 **Equation balancer** — everyday equations with an atom-count check
- 🧮 **Study calculators** — dilution (`M1V1 = M2V2`), moles ↔ mass ↔ particles, limiting reagent & percent yield
- 🍋 **pH, acids & bases** — interactive pH slider and pH calculator from `[H+]`
- 💧 **Solubility** — cation/anion checker plus general rules table
- 🧩 **Common ions & compounds** — quick reference tables
- 🃏 **Flashcards & quiz** — flip cards, shuffle, scored quiz (keyboard 1–4 supported)
- 🤖 **AI study prompt builder** — copy a ready-made tutor prompt (always verify AI answers)
- 🌐 Arabic (RTL) / English toggle, 🌙 Dark Mode, responsive and keyboard-accessible

## Accuracy notes

DeskScan is a learning project. Atomic weights are standard values (approximate for synthetic elements); pH formulas assume dilute aqueous solutions near 25 °C; solubility rules are qualitative guides. Always verify results against your textbook or teacher before assessed work.

## Built with

- Plain HTML, CSS, and JavaScript in a single `index.html` — no build step, no backend, no APIs
- Hosted on GitHub Pages

## Run locally

Open `index.html` in any modern browser, or serve the folder with any static file server.

## Roadmap

- [ ] Add screenshots to this README
- [ ] More quiz questions and flashcards per topic
- [ ] Oxidation-state and naming practice
- [ ] Accessibility and mobile testing pass

## About the builder

I am still learning programming and documenting the journey honestly — including AI assistance. No private data, credentials, or customer/supplier information is published in this repository.

Related: [GitHub profile](https://github.com/Kingdomofcyber1) · [Kings Shop](https://github.com/Kingdomofcyber1/Kings-shop) · [Electrochemistry study materials](https://github.com/Kingdomofcyber1/electrochem)

## More study pages

- ⏱️⚡ [Kinetics & Electrochemistry tools](https://kingdomofcyber1.github.io/deskscan-chemistry-showcase/tools.html) — rate law, half-life, Arrhenius, cell potential, Nernst, Faraday
- 📚 [Subject study tools](https://kingdomofcyber1.github.io/deskscan-chemistry-showcase/subjects.html) — spectrophotometry, stereochemistry, transition elements, physical organic, micro analysis, biochemistry, catalysis, nanomaterials, cement, practical physical chemistry, plus flashcards/quiz

All summaries are original, written from generic subject topics. No private course files or personal data are published here.


## Sample outputs (verified on the live site, 2026-12-14) ✅

| Tool | Input | Output |
|---|---|---|
| Molar mass | `H2O` | 18.02 g/mol (H 11.19%, O 88.81%) |
| Equation balancer | `H2 + O2 -> H2O` | `2 H2 + O2 → 2 H2O` |
| pH calculator | `[H+] = 0.001` | pH 3.00 |
| Dilution | M₁=1, V₁=50, M₂=0.25 | V₂ = 200 |
| Ideal gas ([gas.html](https://kingdomofcyber1.github.io/deskscan-chemistry-showcase/gas.html)) | 1 mol, 273.15 K, 1 atm | V = 22.414 L |
| Gibbs energy | ΔH −100 kJ/mol, ΔS −100 J/(mol·K), 298 K | ΔG = −70.20 kJ/mol |
| Cell potential ([tools.html](https://kingdomofcyber1.github.io/deskscan-chemistry-showcase/tools.html)) | Daniell cell | E°cell = 1.10 V |
| Beer–Lambert ([subjects.html](https://kingdomofcyber1.github.io/deskscan-chemistry-showcase/subjects.html)) | A=0.60, ε=12000, l=1 | c = 5.000e-5 mol/L, %T = 25.1% |

**What I built & checked:** I build with AI assistance, then verify each calculator against known textbook values (above) in both Arabic and English before publishing. Automated tests are on the roadmap.

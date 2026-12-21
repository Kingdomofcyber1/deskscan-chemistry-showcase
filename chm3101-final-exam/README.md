# CHM 3101 – Final Exam Simulator

Random final exam from a 128-question mega bank (Final 2026 Form A 45, Final 2025 Form D 28, Mid Term 22, 2nd Exam 14, 3rd Exam AFS 7, Misc/Numerical 12) + 2 essay problems.

- Questions and options shuffle every attempt (Mulberry32 seeded RNG + Fisher–Yates); same seed code reproduces the same exam.
- Timer, category filter, exam/practice modes, bilingual EN/AR explanations, glossary, weak-topic practice (≥3 answered, <70%), wrong-only review, autosave in localStorage; essay answers self-checked against model solutions.
- Toolbar is static (not sticky), answers update in place without refresh.

## Build (Python + CSS + C++)
- `python3 tools/build.py` — validates `data/bank.py`, enriches topics/Arabic/glossary, writes `questions.json` + `audit.json`.
- `style.css` — separate stylesheet.
- `g++ -O2 -std=c++17 -o validator tools/validator.cpp && ./validator questions.json` — independent C++ validation.
- `./validator --shuffle 42 128 10` — reproduces the browser's seeded shuffle exactly.
- Browser runtime is JavaScript because GitHub Pages is static hosting; Python/C++ run at build/validation time, not in the browser.

Audit: 128 questions, 0 errors; one intentional duplicate stem (EDL question appears in both Final 2026 Q3 and Final 2025 Q2, kept as in the papers).

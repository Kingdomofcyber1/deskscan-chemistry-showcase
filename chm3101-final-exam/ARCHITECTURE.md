# Architecture / المعمارية

- HTML5: semantic, accessible exam UI.
- Modern CSS: separate `style.css`, responsive grid, RTL/LTR isolation, dark theme, reduced-motion/contrast support.
- Modern JavaScript (ES2020): seeded Mulberry32 + Fisher-Yates shuffle, timestamp timer, localStorage autosave, in-place card updates. No framework/CDN: faster and reliable on GitHub Pages.
- Python 3: `tools/build.py` validates/dedupes/audits `data/bank.py` and generates `questions.json` + `audit.json`.
- C++17: `tools/validator.cpp` independently validates the JSON bank and reproduces the seeded shuffle.
- JSON + JSON Schema: `questions.json` data and `questions.schema.json` contract.
- Libraries: none vendored/CDN. A chart/search library would add weight; native bars and category filters already cover the need.

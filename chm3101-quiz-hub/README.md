# CHM 3101 – Lectures 1–6 Quiz Hub

Course hub linking the four CHM 3101 interactive quizzes (Lectures 1–6), with unified browser-local progress and weakest-topic aggregation across lectures.

Live: https://kingdomofcyber1.github.io/deskscan-chemistry-showcase/chm3101-quiz-hub/

- Lecture 1 (15): https://kingdomofcyber1.github.io/deskscan-chemistry-showcase/chm3101-lecture1-quiz/
- Lecture 2 (15): https://kingdomofcyber1.github.io/deskscan-chemistry-showcase/chm3101-lecture2-quiz/
- Lecture 3 (16): https://kingdomofcyber1.github.io/deskscan-chemistry-showcase/chm3101-lecture3-quiz/
- Lecture 4 (8): https://kingdomofcyber1.github.io/deskscan-chemistry-showcase/chm3101-lecture4-quiz/

Questions/options stay in English exactly like the exam; explanation and reason for the correct choice, plus why-not notes, are in English and Arabic. Progress is stored only in the student's browser (localStorage, shared key `chm3101-progress-v1`); no backend, analytics or leaderboard.

Built by Ali Zahran, third-year Special Chemistry student at Capital University, beginner programmer, with AI assistance.

## Update 2026-12-21 — dynamic in-place answers
- Answering, glossary and word-meaning clicks now update only that question card in place; score/progress/topic analysis update without rebuilding all questions, reloading, or jumping scroll. Focus is preserved with `preventScroll`.
- Compact dynamic header/toolbar/navigation for mobile: two-column controls, horizontally scrollable topic/lecture chips, static toolbar.
- GitHub libraries considered: Idiomorph and morphdom (DOM morphing), Alpine.js (reactive markup), and htmx (server-driven swaps). None was added: targeted vanilla DOM replacement is smaller, keeps the single-file/offline GitHub Pages design, avoids CDN/rewrite/event-listener risks, and directly fixes the refresh/jump cause.
- Lecture 5: AES/OES, FES, ICP-OES, MIP-AES & LIBS (20 questions).

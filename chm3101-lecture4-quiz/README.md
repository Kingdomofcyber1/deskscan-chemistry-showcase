# CHM 3101 – Lecture 4 Interactive Quiz

Interactive quiz for Lecture 4 (HGAAS, CVAAS, Monochromator & Detectors): 8 exact questions from previously sent exams, each with its source, lecture slide reference, correct answer, and explanation in English with Arabic below.

Live: https://kingdomofcyber1.github.io/deskscan-chemistry-showcase/chm3101-lecture4-quiz/

## Features
- English questions/options only, preserved exactly; explanation and reason for the correct choice in English and Arabic (RTL), plus why-not notes for wrong options in both languages
- Topic colours and analysis: HGAAS (3), CVAAS (1), Monochromator (1), Detectors (1), Vapor Generation (1), Technique Choice (1), weakest-topic hint
- Score, answered count, coloured progress bar with live percentage, completion summary
- Exam mode: 15-minute timer, explanations hidden until submit or time up
- Optional shuffle (original order restorable), next-unanswered, review-wrong-only, reveal all, reset
- Progress saved in the browser (localStorage), light/dark theme, larger text
- Light animation (fade/pop/shake) respecting reduced-motion; accessible, mobile responsive
- Print / save as PDF with explanations, copy-result button
- Tap-a-word meanings in the question and a per-question glossary of key terms (questions themselves stay English only)
- Zero dependencies: plain HTML/CSS/JavaScript, no external library or CDN, works offline after first load and scales easily to 300+ students on GitHub Pages.

Built by Ali Zahran, third-year Special Chemistry student at Capital University, beginner programmer, with AI assistance. Verify explanations against course notes.
- HGAAS vs CVAAS collapsed quick-reference drawer, “why not the others?” distractor notes after answering, cross-links to Lectures 1–3, richer copy-result summary (score by topic + sources to revise)
- RTL/LTR isolation for English/Arabic, keyboard arrows + 1–4 answer shortcuts, ≥44px touch targets with safe-area padding, reduced-motion and higher-contrast support, guarded localStorage (corrupt/unavailable storage never breaks the quiz)
- No service worker on purpose: avoids a stale cached answer key after corrections; no analytics, backend, or leaderboard.

## Update 2026-12-21 — Lectures 1–4 unified
- Questions/options English only verbatim; explanation + reason for the correct choice and why-not notes for wrong options in English and Arabic.
- Cross-links to Lectures 1–4, collapsed quick-reference drawer, richer copy-result summary.
- Static (non-sticky) toolbar that scrolls away; RTL/LTR isolation, keyboard arrows + 1–4, safe-area/44px targets, reduced-motion/contrast, guarded localStorage.

## Update 2026-12-21 — dynamic in-place answers
- Answering, glossary and word-meaning clicks now update only that question card in place; score/progress/topic analysis update without rebuilding all questions, reloading, or jumping scroll. Focus is preserved with `preventScroll`.
- Compact dynamic header/toolbar/navigation for mobile: two-column controls, horizontally scrollable topic/lecture chips, static toolbar.
- GitHub libraries considered: Idiomorph and morphdom (DOM morphing), Alpine.js (reactive markup), and htmx (server-driven swaps). None was added: targeted vanilla DOM replacement is smaller, keeps the single-file/offline GitHub Pages design, avoids CDN/rewrite/event-listener risks, and directly fixes the refresh/jump cause.

## Update 2026-12-21 — Lectures 1–6 unified
- Cross-links/hub/prev-next now include Lecture 5 (20 questions, AES/OES, ICP-OES, MP-AES, LIBS); unified progress and weakest topics across Lectures 1–6.

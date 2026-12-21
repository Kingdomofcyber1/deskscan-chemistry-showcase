# CHM 3101 – Lecture 1 Interactive Quiz

Interactive quiz for Lecture 1 (Introduction to Atomic Spectroscopy): 15 questions
from previously sent exams & MCQs, each with its source, lecture slide reference,
correct answer, reason, and lecture-note explanation.

Live: https://kingdomofcyber1.github.io/deskscan-chemistry-showcase/chm3101-lecture1-quiz/

## Features
- Instant feedback (✓ / ✕, not colour-only) with full explanations
- Score + answered count + progress bar, completion summary
- Optional shuffle (original order restorable), next-unanswered jump,
  review-wrong-only filter, reveal all explanations, reset
- Progress saved in the browser (localStorage), light/dark theme, larger text
- Accessible: fieldset/legend per question, aria-live feedback, visible focus,
  skip link, reduced-motion support, 44px+ touch targets, mobile responsive
- Print / save as PDF with explanations, copy-result button
- Zero dependencies: plain HTML/CSS/JavaScript, works offline after first load.
  Libraries considered (Alpine.js, htmx, tatami-a11y) were not needed for a
  single static quiz page; vanilla keeps it fast and reliable.

Built by Ali Zahran, third-year Special Chemistry student at Capital University,
beginner programmer, with AI assistance. Verify explanations against course notes.

## Update 2026-12-19
- Arabic "سبب الاختيار" and "شرح المحاضرة" beside the exact English reason/explanation for every question (RTL).
- Topic colours: AAS / AES / AFS / IR, with a legend.
- Light animation (fade/pop/shake), respecting reduced-motion.
- Exam mode: 15-minute timer, explanations hidden until submit or time up.
- Result-by-topic analysis with weakest-topic revision hint.
- Coloured progress bar with live answered percentage.
- Tap-a-word meanings in the question and a per-question glossary of key terms (questions stay English only)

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

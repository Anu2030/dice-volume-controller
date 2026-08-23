# Approach Write-Up: Social Media Content Analyzer

## Overview
The **Social Media Content Analyzer** is a high-performance, client-side web application designed to extract, analyze, and optimize post content from uploaded documents (PDFs) and image scans (OCR). It provides real-time engagement feedback, tone breakdown, hashtag recommendations, and interactive previews across major social platforms (LinkedIn, Twitter/X, and Instagram).

---

## Technical Architecture & Approach

### 1. Document & Image Text Extraction Strategy
- **PDF Document Processing:** Built using `pdfjs-dist` to parse structured text across multiple pages locally in the browser, avoiding any server roundtrip latency.
- **Image & Scan OCR:** Leverages `Tesseract.js` Web Workers for client-side Optical Character Recognition. This enables seamless text extraction from images (`.png`, `.jpg`, `.jpeg`, `.webp`) with real-time recognition progress tracking and confidence scores.

### 2. Heuristic Content Analysis Engine
Once text is extracted (or edited manually), it passes through a custom client-side analytics algorithm (`contentAnalyzer.ts`) that measures:
- **Hook Strength:** Evaluates the first 1-2 lines for question openings, curiosity drivers, power words, and optimal length.
- **Engagement Score (0–100):** Weighted metric factoring in hook quality, paragraph spacing, readability, Call-To-Action (CTA) presence, and length.
- **Tone Profile Breakdown:** Computes relative density across four main styles: *Professional*, *Conversational*, *Educational*, and *Promotional*.
- **Readability & Metrics:** Word count, character count, estimated reading time, sentence density, and sentiment classification.
- **AI Hashtag & Recommendation System:** Extracts key topics and suggests high-growth hashtags along with actionable tips to boost reach.

### 3. Dynamic Multi-Platform Feed Simulator
- Displays live previews mimicking **LinkedIn**, **Twitter/X**, and **Instagram** post formats.
- Real-time character limit validation (e.g. 280-character limit warnings for Twitter/X).

---

## User Interface & Aesthetic Design
- **Modern Glassmorphism & Cyberpunk Neon Visuals:** Deep violet aurora background featuring dynamic, animated float orbs, neon glow borders, and gradient typography.
- **Responsive & Interactive:** Built with React 18, Vite, and TailwindCSS for smooth 60fps animations and immediate real-time state feedback.

---

## Setup & Running Locally

1. **Install Dependencies:**
   ```bash
   npm install
   ```
2. **Start Local Development Server:**
   ```bash
   npm run dev
   ```
3. **Build for Production:**
   ```bash
   npm run build
   ```

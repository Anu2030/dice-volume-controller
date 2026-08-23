# 🚀 Social Media Content Analyzer & OCR Optimizer

A powerful, visually stunning web application built to extract text from PDF documents and image scans using client-side OCR, analyze post engagement metrics, and optimize copy for social platforms (LinkedIn, Twitter/X, Instagram).

![App Preview](https://img.shields.io/badge/Status-Complete-brightgreen?style=for-the-badge)
![Tech Stack](https://img.shields.io/badge/React_18-TypeScript-blue?style=for-the-badge&logo=react)
![Styling](https://img.shields.io/badge/TailwindCSS-Vanilla_CSS_Animations-purple?style=for-the-badge&logo=tailwindcss)

---

## ✨ Features

- 📄 **PDF Text Extractor:** Client-side parsing using `pdfjs-dist`.
- 🖼️ **Image OCR Engine:** High-accuracy client-side OCR powered by `Tesseract.js`.
- 📊 **Viral Engagement Scoring (0–100):** Real-time content evaluation with dynamic animated SVG score rings.
- 🎯 **Hook & Tone DNA Profile:** Multi-factor analysis for professional, conversational, educational, and promotional tones.
- #️⃣ **AI Hashtag Recommender:** Topic extraction and one-click hashtag insertion.
- 📱 **Multi-Platform Feed Simulator:** Live side-by-side post preview for LinkedIn, Twitter/X (with character limit warnings), and Instagram.
- 🎨 **Vibrant Cyberpunk/Aurora Interface:** Custom CSS keyframe animations, glowing mesh backdrops, glassmorphism, and responsive design.

---

## 📄 Approach & Architecture Documentation

For a detailed breakdown of the technical approach, text processing strategy, and content scoring algorithm, see [APPROACH_WRITEUP.md](./APPROACH_WRITEUP.md).

---

## 🛠️ Tech Stack

- **Framework:** React 18, Vite, TypeScript
- **Styling:** TailwindCSS, Custom Keyframe Animations, Glassmorphism
- **Text Extraction:** `pdfjs-dist` (PDF text extraction), `Tesseract.js` (Web Worker OCR)
- **Icons:** `lucide-react`

---

## 🚀 Quick Start

### 1. Clone & Install
```bash
git clone <repository-url>
cd social-media
npm install
```

### 2. Run Locally
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 3. Build for Production
```bash
npm run build
```

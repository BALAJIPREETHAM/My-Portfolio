<div align="center">

# Balaji Preetham Danthamala
### Software Engineer · Applied AI / ML & NLP Specialist

[![Live Deployment](https://img.shields.io/badge/Live_Deployment-Firebase_Hosting-FFCA28?style=for-the-badge&logo=firebase&logoColor=10112A)](https://balajipreetham-portfolio.web.app/)
[![Architecture](https://img.shields.io/badge/Architecture-Zero_Framework_ES6+-8B7CFF?style=for-the-badge&logo=javascript&logoColor=white)](https://balajipreetham-portfolio.web.app/)
[![AI Engine](https://img.shields.io/badge/AI_Assistant-Gemini_2.5_+_Fuzzy_NLU-46E39A?style=for-the-badge&logo=googlegemini&logoColor=10112A)](https://balajipreetham-portfolio.web.app/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/danthamala-balaji-preetham-2502a7234)
[![GitHub](https://img.shields.io/badge/GitHub-BALAJIPREETHAM-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/BALAJIPREETHAM)

**[🌐 Live Portfolio](https://balajipreetham-portfolio.web.app/)** · **[📄 Résumé (PDF)](https://balajipreetham-portfolio.web.app/Balaji_Preetham_Resume.pdf)** · **[💼 LinkedIn](https://linkedin.com/in/danthamala-balaji-preetham-2502a7234)** · **[✉️ Contact](mailto:balajipreethamdbp@gmail.com)**

</div>

---

## Executive Summary

A high-performance, framework-free dynamic web application showcasing the software engineering, machine learning, and cloud architecture work of **Balaji Preetham Danthamala** (Integrated M.Tech in Software Engineering, **VIT-AP University**). 

Engineered with **Semantic HTML5**, a **CSS Custom-Property Design System**, and **Modular ES6+ JavaScript**, the platform eliminates third-party runtime bundle overhead while integrating **Firebase Hosting, Realtime Database, Firebase Authentication**, and a **Cloudflare Edge Worker** for real-time telemetry and conversational AI.

---

## System Architecture

```text
┌───────────────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER (Zero-Framework)                     │
│  Semantic HTML5  ·  CSS3 Design Tokens  ·  Modular ES6+  ·  Canvas 2D     │
└──────────────┬───────────────────────────┬────────────────────────────────┘
               │                           │
               ▼                           ▼
┌──────────────────────────────┐  ┌─────────────────────────────────────────┐
│     EDGE AI PROXY LAYER      │  │          FIREBASE CLOUD LAYER           │
│                              │  │                                         │
│  Cloudflare Worker (CORS)    │  │  • Firebase Hosting (Global CDN + SSL)  │
│  └─► Google Gemini 2.5 Flash │  │  • Realtime Database (30-Day Telemetry) │
│      (Secret Key Isolation)  │  │  • Firebase Auth (Owner-Only RBAC)      │
└──────────────────────────────┘  └─────────────────────────────────────────┘
```

---

## Key Technical Highlights

### 1. Hybrid Conversational AI & Fuzzy NLU Engine (`chatbot.js` & `worker.js`)
- **Offline-First Deterministic NLU**: Implements a custom Damerau-Levenshtein edit-distance algorithm, slang normalization, and weighted intent scoring to handle typos, follow-up context, and live type-ahead autocomplete with zero latency.
- **Serverless LLM Escalation**: Routes open-ended technical and behavioral queries through a stateless **Cloudflare Worker** to **Gemini 2.5 Flash**, isolating API credentials in edge environment secrets.
- **Actionable Task Execution**: Supports programmatic page navigation, one-click clipboard actions, direct résumé downloads, and an interactive multi-step professional email composer (`mailto:` + formatted copy).

### 2. Owner-Only 30-Day Telemetry & Analytics Suite (`tracker.js` & `dashboard.js`)
- **Real-Time Presence & Session Tracking**: Uses Firebase Realtime Database `onDisconnect` hooks and session-cached multi-provider IP geolocation (`ipwho.is`, `ipapi.co`, `ipify`) to track active viewers, device/OS/browser fingerprints, and 30-day rolling visit history.
- **Role-Based Access Control (RBAC)**: Strict Firebase Security Rules restrict read access on `visits`, `presence`, and `stats` exclusively to the authenticated owner UID via `visitors.html`.
- **Interactive Visualization**: Renders a 30-day SVG activity trend chart, a custom dot-matrix world map with live coordinate pulses, searchable/filterable visitor drawers, and sanitized CSV exports.

### 3. Performance, Rendering & Accessibility Engineering (`main.js` & `style.css`)
- **Lifecycle-Managed 60fps Graphics**: Runs a `requestAnimationFrame` Canvas particle network and 3D perspective card tilt that automatically pause via `IntersectionObserver` and `visibilitychange` events, while honoring `prefers-reduced-motion`.
- **Client-Side Data Modules**: Powers a 21-record credential repository with full-text search, category filtering, and an accessible modal lightbox, alongside a keyboard-driven Command Palette (`Ctrl/Cmd + K`).
- **Search Engine & Social Optimization**: Configured with `JSON-LD` (`Person` schema), canonical tags, Open Graph metadata, and an XML sitemap (`sitemap.xml`) indexed on Google Search Console.

---

## Featured Engineering Projects

| Project | Domain & Stack | Technical Architecture & Impact | Repository |
| :--- | :--- | :--- | :---: |
| **File Query GPT** | `Python` · `NLP` · `Semantic Search` | Natural-language document retrieval engine combining intent classification with semantic query matching to eliminate rigid keyword dependencies. | [GitHub](https://github.com/BALAJIPREETHAM) |
| **Visual Integrity Checker** | `Python` · `CNN` · `Deep Learning` | Convolutional Neural Network trained to extract spatial pixel-level artifacts and distinguish synthetic AI-generated imagery from authentic photographs. | [GitHub](https://github.com/BALAJIPREETHAM) |
| **MEDMATE** | `Python` · `BiLSTM` · `RecSys` | Session-based medical recommendation system utilizing Bidirectional LSTMs to model forward and backward sequential dependencies across user sessions. | [GitHub](https://github.com/BALAJIPREETHAM) |
| **Developer Portfolio** | `ES6+ JS` · `Firebase` · `Cloudflare` | Production multi-page web platform with real-time RBAC visitor analytics, hybrid NLU/Gemini assistant, interactive Python runner, and 60fps Canvas UI. | [Live](https://balajipreetham-portfolio.web.app/) · [GitHub](https://github.com/BALAJIPREETHAM) |

---

## Experience, Education & Credentials

- **AI with Python Intern — Coincent.ai** *(May 2024 – July 2024 · Hybrid)*  
  Engineered supervised classification and unsupervised clustering pipelines in Python (`Pandas`, `NumPy`), executing end-to-end preprocessing, feature extraction, and metric-driven iterative model releases.
- **Integrated M.Tech in Software Engineering — VIT-AP University** *(Graduated September 2026)*  
  Core coursework in Data Structures & Algorithms, Object-Oriented Programming, Relational DBMS, Operating Systems, Cloud Computing, and Applied Machine Learning.
- **21 Verified Industry Credentials & 4 Forage Simulations**  
  Certified across **Google Analytics 360 & Advanced**, **Google Tag Manager**, **Cognizant AI**, **Infosys Capital Markets**, and **TCS iON**, with verified digital badges on **Google Cloud Skills Boost**, **Microsoft Learn**, and **Cisco Credly**.
- **Developer Communities**: Active contributor and member of **Google Developers Group (GDG)** and the **Computer Society of India (CSI) Club**.

---

## Repository Structure

```text
portfolio/
├── index.html                  # Primary landing page (JSON-LD SEO, hero canvas, engineer.py)
├── about.html                  # Academic timeline, Coincent.ai internship & community roles
├── projects.html               # Technical case studies & 3-stage ML engineering pipeline
├── skills.html                 # Categorized languages, ML frameworks, cloud & CS core
├── certifications.html         # Searchable & filterable 21-credential directory + lightbox
├── contact.html                # Direct contact channels & pre-filled mail composer
├── visitors.html               # Firebase Auth-protected owner analytics dashboard
├── style.css                   # CSS custom-property design system, themes & micro-animations
├── main.js                     # Canvas particle engine, command palette, tilt & toast UI
├── chatbot.js                  # Fuzzy autocomplete NLU, email builder & AI chat interface
├── chatbot-config.js           # Serverless edge endpoint configuration
├── worker.js                   # Cloudflare Worker proxy for Google Gemini API
├── tracker.js                  # Client telemetry, IP geolocation & presence heartbeat
├── dashboard.js                # 30-day SVG analytics, dot-matrix world map & CSV exporter
├── visitors-config.js          # Firebase project credentials & database binding
├── firebase.json               # Firebase Hosting target & deployment rules
├── sitemap.xml                 # XML sitemap for search engine crawlers
└── Balaji_Preetham_Resume.pdf  # Downloadable curriculum vitae
```

---

## Local Development & Deployment

### 1. Run Locally
Because the application uses native ES modules (`import`) for Firebase SDK integration, serve the directory over a local HTTP server:

```bash
# Using Python 3
python -m http.server 8000

# Or using Node.js
npx serve .
```
Navigate to `http://localhost:8000` in your browser.

### 2. Configure Firebase Analytics (`visitors-config.js`)
Populate `visitors-config.js` with your Firebase Web App credentials and ensure Realtime Database rules restrict `.read` on `visits`, `presence`, and `stats` to your authenticated owner UID.

### 3. Enable Live Gemini AI (`worker.js` & `chatbot-config.js`)
1. Deploy `worker.js` to **Cloudflare Workers** and add `GEMINI_API_KEY` under **Settings → Variables and Secrets**.
2. Set the deployed Worker URL inside `chatbot-config.js`:
   ```javascript
   window.CHATBOT_CONFIG = {
     endpoint: "https://<your-worker>.workers.dev"
   };
   ```

### 4. Deploy to Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase deploy
```

---

## Connect & Verify

| Platform | Handle / Link |
| :--- | :--- |
| **Live Portfolio** | [balajipreetham-portfolio.web.app](https://balajipreetham-portfolio.web.app/) |
| **LinkedIn** | [linkedin.com/in/danthamala-balaji-preetham-2502a7234](https://linkedin.com/in/danthamala-balaji-preetham-2502a7234) |
| **GitHub** | [github.com/BALAJIPREETHAM](https://github.com/BALAJIPREETHAM) |
| **Google Cloud Skills** | [Public Skills Profile](https://www.skills.google/public_profiles/21367486-2cab-4f42-9a11-34d364fd7f3b) |
| **Microsoft Learn** | [Credentials Transcript](https://learn.microsoft.com/en-us/users/danthamalabalajipreetham/) |
| **Cisco Credly** | [Verified Digital Badges](https://www.credly.com/users/danthamala-balaji-preetham/badges/credly) |
| **Direct Email** | [balajipreethamdbp@gmail.com](mailto:balajipreethamdbp@gmail.com) |


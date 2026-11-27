<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&height=240&color=0:4547E0,50:7C3AED,100:06B6D4&text=Resume%20AI&fontColor=ffffff&fontSize=72&fontAlignY=38&desc=Score%20%E2%80%A2%20Match%20%E2%80%A2%20Rewrite%20%E2%80%94%20land%20the%20interview&descSize=20&descAlignY=60&animation=fadeIn" alt="Resume AI banner" width="100%"/>

<a href="https://furqanresumeanalyzer.netlify.app/">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&duration=3000&pause=900&color=7C3AED&center=true&vCenter=true&width=720&lines=ATS+scoring+in+seconds;Match+your+CV+to+any+job+description;Stronger+bullet+points%2C+instantly;Runs+fully+offline+%E2%80%94+no+API+key+needed" alt="Typing animation" />
</a>

<br/>

[![Live Demo](https://img.shields.io/badge/%E2%9A%A1_LIVE_DEMO-Open_App-4547E0?style=for-the-badge&logo=netlify&logoColor=white)](https://furqanresumeanalyzer.netlify.app/)
[![Portfolio](https://img.shields.io/badge/Portfolio-Furqan-7C3AED?style=for-the-badge&logo=googlechrome&logoColor=white)](https://furqannewportfolio.netlify.app/)
[![Stars](https://img.shields.io/github/stars/furqanzubair209-cell/furqanresumeanalyzer?style=for-the-badge&logo=github&color=F59E0B)](https://github.com/furqanzubair209-cell/furqanresumeanalyzer/stargazers)
[![Last Commit](https://img.shields.io/github/last-commit/furqanzubair209-cell/furqanresumeanalyzer?style=for-the-badge&color=06B6D4)](https://github.com/furqanzubair209-cell/furqanresumeanalyzer/commits/main)

<br/>

![React](https://img.shields.io/badge/React_18-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite_6-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Node](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![OpenAI](https://img.shields.io/badge/OpenAI-412991?style=flat-square&logo=openai&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white)

</div>

<br/>

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:4547E0,50:7C3AED,100:06B6D4" width="100%"/>

## 📑 Table of Contents

[Overview](#-overview) · [Features](#-features) · [Inside the App](#-inside-the-app) · [How It Works](#%EF%B8%8F-how-it-works) · [Tech Stack](#%EF%B8%8F-tech-stack) · [Project Structure](#-project-structure) · [Getting Started](#-getting-started) · [Configuration](#-configuration) · [API](#-api-reference) · [Deployment](#-deployment) · [Security](#-security) · [Author](#-author)

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:4547E0,50:7C3AED,100:06B6D4" width="100%"/>

## 🔭 Overview

**Resume AI** is a resume analyzer that tells you *why* your CV isn't getting callbacks — and how to fix it. Drop in a PDF, DOCX, or pasted text and get an instant breakdown of ATS compatibility, keyword coverage, role fit, weak bullet points, and how well you match a specific job description.

It is built to **work with zero setup**:

| Mode | Needs | What you get |
| :--- | :--- | :--- |
| ⚡ **Local mode** *(default)* | Nothing | Full deterministic analyzer — scoring, keywords, roles, line fixes, JD match |
| 🤖 **AI mode** | `OPENAI_API_KEY` on the server | Everything above **plus** an AI executive summary and bonus recruiter tips |
| 🗄️ **Vault sync** | `MONGODB_URI` | Saved analyses persisted in MongoDB. Without it, the Vault falls back to browser `localStorage` |

> [!TIP]
> Everything is parsed **in the browser**. Your resume never has to leave your machine in local mode.

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:4547E0,50:7C3AED,100:06B6D4" width="100%"/>

## ✨ Features

<table>
<tr>
<td width="50%" valign="top">

### 📄 Smart Resume Parsing
Upload **PDF** (via `pdf.js`) or **DOCX** (via `mammoth`), or just paste text. Contact details, links, and candidate name are auto-detected.

### 📊 ATS Compatibility Score
A single overall score backed by a visual **score ring**, so you see instantly where you stand.

### 🏷️ ATS Keyword Taxonomy
Your resume is scanned against a curated taxonomy — **Frontend, Backend, Databases, Cloud & DevOps, AI/ML, Testing, Engineering & Leadership** — showing keywords **found** vs **missing**.

</td>
<td width="50%" valign="top">

### 💼 Role Matcher
Ranks the roles your resume is best suited for, using built-in role profiles, so you know what to target.

### ✍️ Line Fixes
Flags weak verbs and vague bullets, then suggests **stronger action-verb rewrites**.

### 🎯 JD Studio
Paste any job description and measure how closely your resume matches it, with the gaps called out.

</td>
</tr>
<tr>
<td colspan="2" valign="top">

### 🗄️ CV Vault
Save, search, star, sort, and delete past analyses. Filter by minimum score or starred, and sort by newest, oldest, highest, or lowest. Backed by **MongoDB** when connected, **localStorage** otherwise.

### 📤 One-Click Export
Download any analysis as a **PDF report** (jsPDF) or raw **JSON**.

</td>
</tr>
</table>

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:4547E0,50:7C3AED,100:06B6D4" width="100%"/>

## 🧭 Inside the App

| Tab | What it does |
| :-- | :-- |
| 🔍 **Analyzer** | Upload / paste a resume, set a target role, run the analysis, see the score |
| 💼 **Role Matcher** | Best-fit roles ranked for your profile |
| 🏷️ **ATS Keywords** | Found vs missing keywords, grouped by category |
| ✅ **Line Fixes** | Weak-verb detection and rewrite suggestions |
| 🎯 **JD Studio** | Resume ↔ job description match |
| 🗃️ **CV Vault** | Saved analyses with search, filters, and star |

Secondary views are **lazy-loaded** with code-splitting, so the first paint stays fast.

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:4547E0,50:7C3AED,100:06B6D4" width="100%"/>

## ⚙️ How It Works

```mermaid
flowchart LR
    A["📄 Upload PDF / DOCX<br/>or paste text"] --> B["🧩 Parse in browser<br/>pdf.js · mammoth"]
    B --> C["⚡ Local analyzer<br/>score · keywords · roles · fixes"]
    C --> D{"JD provided?"}
    D -- Yes --> E["🎯 JD match"]
    D -- No --> F["📊 Results"]
    E --> F
    F --> G["🤖 Optional AI summary<br/>/api/ai-enhance → OpenAI"]
    F --> H["🗃️ Save to Vault<br/>MongoDB or localStorage"]
    F --> I["📤 Export PDF / JSON"]
```

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:4547E0,50:7C3AED,100:06B6D4" width="100%"/>

## 🛠️ Tech Stack

| Layer | Technology |
| :-- | :-- |
| **Frontend** | React 18, Vite 6, Tailwind CSS 4, Lucide Icons |
| **Parsing** | `pdfjs-dist`, `mammoth` |
| **Export** | `jsPDF` |
| **Backend** | Node.js, Express 4, CORS, dotenv |
| **Database** | MongoDB + Mongoose *(optional)* |
| **AI** | OpenAI `gpt-4o-mini` *(optional)* |
| **Hosting** | Netlify |

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:4547E0,50:7C3AED,100:06B6D4" width="100%"/>

## 📂 Project Structure

```text
furqanresumeanalyzer/
├── 📁 src/
│   ├── 📁 components/        # Navbar, AnalyzerView, RolesView, KeywordsView,
│   │                         # ImprovementsView, JdMatchView, VaultView, ScoreRing
│   ├── 📁 data/              # knowledgeBase.js — keyword taxonomy, roles, verb swaps
│   ├── 📁 services/          # api.js — backend client with localStorage fallback
│   ├── 📁 utils/             # analyzer.js, fileParser.js, exportUtils.js
│   ├── App.jsx
│   └── main.jsx
├── 📁 server/
│   ├── 📁 models/            # CvRecord.js (Mongoose schema)
│   ├── 📁 routes/            # cvRoutes.js (CRUD)
│   └── index.js              # Express app + /api/ai-enhance
├── .env.example
├── vite.config.js
└── package.json
```

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:4547E0,50:7C3AED,100:06B6D4" width="100%"/>

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ and **npm**
- *(Optional)* a MongoDB URI and/or an OpenAI API key

### Installation

```bash
git clone https://github.com/furqanzubair209-cell/furqanresumeanalyzer.git
cd furqanresumeanalyzer
npm install
```

### Run in development

```bash
npm run dev
```

This starts both processes together:

| Process | URL |
| :-- | :-- |
| 🎨 Vite client | `http://localhost:5173` |
| 🖥️ Express server | `http://localhost:5000` |

Vite proxies `/api` to the Express server automatically.

### Production build

```bash
npm run build     # outputs to /dist
npm start         # Express serves /dist and the API
```

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:4547E0,50:7C3AED,100:06B6D4" width="100%"/>

## 🔑 Configuration

Copy the example file and fill in only what you need:

```bash
cp .env.example .env
```

```env
# Optional — enables the CV Vault in MongoDB (falls back to localStorage if unset)
MONGODB_URI=mongodb://127.0.0.1:27017/resumeai

# Server port
PORT=5000

# Optional — enables AI summary + tips
OPENAI_API_KEY=
```

> [!IMPORTANT]
> Never prefix the OpenAI key with `VITE_`. Vite exposes `VITE_*` variables to the browser. The key must stay server-side only.

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:4547E0,50:7C3AED,100:06B6D4" width="100%"/>

## 📡 API Reference

| Method | Endpoint | Description |
| :-: | :-- | :-- |
| `GET` | `/api/health` | Server, MongoDB, and AI-configuration status |
| `GET` | `/api/cvs` | List records — supports `q`, `minScore`, `starred`, `sort`, `limit` |
| `GET` | `/api/cvs/:id` | Fetch one record |
| `POST` | `/api/cvs` | Save an analysis |
| `PATCH` | `/api/cvs/:id` | Update a record (e.g. star it) |
| `DELETE` | `/api/cvs/:id` | Delete a record |
| `POST` | `/api/ai-enhance` | AI summary + 3 tips (returns `mode: "local"` if no key is set) |

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:4547E0,50:7C3AED,100:06B6D4" width="100%"/>

## 🌐 Deployment

The frontend deploys to **Netlify** as a static single-page app (SPA routing is handled by `_redirects`).

| Setting | Value |
| :-- | :-- |
| Build command | `npm run build` |
| Publish directory | `dist` |

> [!NOTE]
> A static Netlify deploy has no Express server, so it runs in **local mode** and the Vault uses **localStorage**. To get MongoDB persistence and AI mode, host the Express server (Render, Railway, a VPS, etc.) and point `/api` at it.

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:4547E0,50:7C3AED,100:06B6D4" width="100%"/>

## 🔒 Security

- 🔐 Keep `OPENAI_API_KEY` and `MONGODB_URI` in `.env` or your host's environment variables, **never** in source code
- 🚫 `.env` is git-ignored — never commit it
- ♻️ If a credential is ever exposed, **rotate it immediately**

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:4547E0,50:7C3AED,100:06B6D4" width="100%"/>

## 🗺️ Roadmap

- [ ] Resume ↔ JD side-by-side highlighting
- [ ] Multiple resume templates scoring
- [ ] Dark mode
- [ ] Multi-language resume support

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:4547E0,50:7C3AED,100:06B6D4" width="100%"/>

## 👨‍💻 Author

<div align="center">

### **Muhammad Furqan**
*Frontend Engineer · AI/ML Builder · CS @ The Superior University, Lahore*

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/furqanzubair209-cell)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/muhammad-furqan-228807304/)
[![Portfolio](https://img.shields.io/badge/Portfolio-7C3AED?style=for-the-badge&logo=googlechrome&logoColor=white)](https://furqannewportfolio.netlify.app/)

<br/>

⭐ **If Resume AI helped you, drop a star — it means a lot!** ⭐

<img src="https://capsule-render.vercel.app/api?type=waving&height=140&color=0:06B6D4,50:7C3AED,100:4547E0&section=footer" width="100%"/>

</div>

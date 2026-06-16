# 🚀 Pathfinder AI: AI Career Roadmap Generator

Pathfinder AI is a premium, interactive client-side Single Page Application (SPA) designed to analyze skill gaps, calculate personalized study timelines, and generate actionable learning roadmaps. 

Users can specify their target role (or enter a custom niche title), list their current technical competencies, and define their weekly study availability to get a tailored training path.

---

## 🎨 Visual Preview

Here is a preview of the main dashboard, featuring progress indicators, vertical timeline milestones, and skill gap visualizations:

![Pathfinder AI Dashboard Mockup](screenshots/dashboard.png)

---

## ✨ Key Features

- **Multi-Step Onboarding Form**: A modern, glassmorphic questionnaire wizard capturing target paths, experience levels, current skills, study pacing, and resource preferences.
- **Interactive Autocomplete Tagging**: Dynamic dropdown suggestions matching typing against a comprehensive knowledge base of 50+ developer competencies.
- **Dynamic Skill Gap Engine**: Compares the user's current skills against standard requirements, categorizing competencies into *Acquired Skills* and *Gaps to Close*.
- **Fuzzy Fallback for Custom Careers**: For niche inputs (e.g. *"Solidity Smart Contract Developer"*), the generator parses the title, extracts keywords, and structures a 3-phase curriculum dynamically.
- **Interactive Visual Timeline**: Chronological learning cards split into Foundations, Core, and Advanced phases. Mark nodes complete to instantly update metrics.
- **Dynamic Study Tracker & Logs**: Record study hours and write session notes. Metrics like target completion dates and remaining hours update in real-time.
- **Theme Switcher**: Fully functional Light and Dark modes with persistent storage state.
- **Print & PDF Export**: Customized `@media print` style overrides ensuring cleanly formatted resumes and roadmaps when printed or saved.

---

## 🛠️ Technology Stack

- **Structure**: Semantic HTML5 markup
- **Styling**: Vanilla CSS3 Custom Properties (variables), Glassmorphic layouts, keyframes, transitions
- **Logic**: Vanilla ES6+ Javascript (DOM manipulation, states, dynamic estimations)
- **Database**: Local structured career data definitions (`database.js`)
- **Persistence**: Browser `localStorage` for checklist states and study logs
- **Dependencies**: None (Zero libraries, zero installations, zero framework build setups)

---

## 📂 Project Structure

```text
ai-career-roadmap/
├── index.html          # HTML structure, modal controls, and tab layouts
├── style.css           # Design tokens, styling themes, and timelines
├── database.js         # Curriculums, resources, projects, and skills taxonomy
├── app.js              # State manager, dynamic generators, and tracking handlers
├── screenshots/
│   └── dashboard.png   # Dashboard visual preview screenshot
└── README.md           # Project documentation and publishing guide
```

---

## 🚀 Getting Started

Since Pathfinder AI is a pure client-side application with zero external dependencies, running it is simple:

### Option 1: Direct File Launch
Double-click `index.html` or open the file directly in any modern web browser.

### Option 2: Local Web Server (Recommended)
To prevent potential browser restrictions regarding local storage or script modules, run a local web server:

**Using Python:**
```bash
python -m http.server 8000
```
Open [http://localhost:8000](http://localhost:8000) in your web browser.

**Using Node.js:**
```bash
npx http-server -p 8000
```
Open [http://localhost:8000](http://localhost:8000) in your web browser.

---

## 📄 License
This project is open-source and licensed under the [MIT License](LICENSE).

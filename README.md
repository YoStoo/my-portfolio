# Shervin Wilkinson: Portfolio

Personal portfolio site of Shervin Wilkinson, who builds projects in tech and AI in Indiana. He has CompTIA A+ and is a student in TripleTen's AI/ML bootcamp.

**Live site:** [yostoo.github.io/my-portfolio](https://yostoo.github.io/my-portfolio/)

![The portfolio homepage, with the name, a short intro, and skill tiles for Python, the Claude API, evals, and JavaScript](images/portfolio-desktop.png)

## What's on the site

- **About, skills, experience, and education.** Skills across IT, hardware, and AI, plus work history, CompTIA certifications, and TripleTen training.
- **Projects.** The projects are listed in this order:
  - **[Auto-Sorting IT Ticket Triage Dashboard](https://github.com/YoStoo/it-ticket-triage-dashboard).** A help desk dashboard that sorts incoming tickets by category, priority, and team, and drafts a first reply.
  - **[IT Help Desk RAG Bot](https://github.com/YoStoo/it-helpdesk-rag-bot).** An IT help desk assistant that answers support questions from IT manuals and shows the exact passages behind each answer.
  - **[Local AI Speed & Accuracy Tester](https://github.com/YoStoo/local-ai-benchmark-tester).** A Python command-line tool that tests the speed and accuracy of AI models running locally in Ollama or LM Studio.
- **Other projects.**
  - **[Bitaxe Radar](https://bitaxeradar.com).** A live price tracker for home Bitcoin miners, with a Claude chat that uses tool calling and an automatic eval set. Code: [YoStoo/bitaxe-radar](https://github.com/YoStoo/bitaxe-radar).
  - **[Insurance Cost Neural Net](https://github.com/YoStoo/insurance-cost-neural-net).** A Keras neural network that estimates medical insurance bills (test MAE `$2,359`, R² 0.863), about 71% lower error than guessing the median bill.
  - **[Titanic Survival API](https://github.com/YoStoo/titanic-survival-api).** A Random Forest model (81.6% accuracy) served with FastAPI, shipped as a Docker image on [Docker Hub](https://hub.docker.com/r/stoo14/titanic-survival-api), with Kubernetes manifests, automated tests, and CI.
  - **[House Price Prediction API](https://github.com/YoStoo/house-price-api).** A FastAPI service that serves a pre-trained Random Forest house-price model.
  - **This portfolio site.** Built in July 2026 with Cursor, as a TripleTen project to learn AI coding agents.
  - **Earlier TripleTen data projects.** A prepaid-plan revenue analysis (Megaline) and an Instacart shopping-habits EDA.

## Tech stack

- HTML and CSS (no framework)
- [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) and [Manrope](https://fonts.google.com/specimen/Manrope) from Google Fonts
- Hosted on [GitHub Pages](https://yostoo.github.io/my-portfolio/)

## How it was built

I built this site in July 2026 with [Cursor](https://cursor.com), as a TripleTen project to practice directing an AI coding agent. The design (layout, colors, type, and motion) is from that first build. Later updates keep that design and refresh the content so it matches my current projects.

## Run locally

```bash
git clone https://github.com/YoStoo/my-portfolio.git
cd my-portfolio
python3 -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080).

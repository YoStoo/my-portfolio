# Shervin Wilkinson: Portfolio

Personal portfolio site of Shervin Wilkinson, an AI and data engineer in McCordsville, IN. He completed TripleTen AI/ML Engineering in December 2026 and is open to relocation or remote US roles.

**Live site:** [yostoo.github.io/my-portfolio](https://yostoo.github.io/my-portfolio/)

![The portfolio homepage, with the name, an AI and data intro, and skill tiles for Python, the Claude API, evals, and XGBoost](images/portfolio-desktop.png)

## What's on the site

- **About, skills, experience, and education.** AI and data focus, current skills, recent work history, TripleTen completion, and certifications.
- **Featured projects.**
  - **[AI Missed-Call & SMS Booking Agent](https://ringbackdemo.apps.grok.bot/demo).** Missed-call text-back and two-way SMS appointment booking, with grounded calendar slots, guardrails, and a live Claude eval suite.
  - **[Customer Churn Copilot](https://github.com/YoStoo/customer-churn-copilot).** XGBoost churn model on the IBM Telco dataset (0.8477 ROC-AUC, 0.6310 F1) with a Claude Haiku 4.5 retention copilot, FastAPI, MLflow, tests, Docker, and CI.
  - **[AI Sales Agent QA & A/B Eval Dashboard](https://quote-eval.apps.grok.bot).** Automated QA and A/B evaluation that raised Prompt B pass rates from 36.7% to 96.7%.
  - **[Revenue Funnel Drop-off Analyzer](https://revenue-funnel.apps.grok.bot).** Interactive funnel analyzer covering 1,640 leads and a 13.7% conversion rate.
- **Additional AI & data projects.**
  - **[Student Dropout MLOps Pipeline](https://github.com/YoStoo/student-dropout-mlops).** Dropout prediction pipeline with DVC, MLflow, pytest, GitHub Actions, and Evidently.
  - **[Local AI Speed & Accuracy Tester](https://github.com/YoStoo/local-ai-benchmark-tester).** Python CLI that benchmarks local Ollama and LM Studio models and builds HTML reports.

## Tech stack

- HTML and CSS (no framework)
- [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) and [Manrope](https://fonts.google.com/specimen/Manrope) from Google Fonts
- Hosted on [GitHub Pages](https://yostoo.github.io/my-portfolio/)

## How it was built

I built this site in July 2026 with [Cursor](https://cursor.com), as a TripleTen project to practice directing an AI coding agent. The design (layout, colors, type, and motion) is from that first build. Later updates keep that design and refresh the content so it matches my current AI and data projects.

## Run locally

```bash
git clone https://github.com/YoStoo/my-portfolio.git
cd my-portfolio
python3 -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080).

# Shervin Wilkinson: Portfolio

Personal portfolio site of Shervin Wilkinson, an AI and data engineer in McCordsville, IN. He completed TripleTen AI/ML Engineering in December 2026 and is open to relocation or remote US roles.

**Live site:** [yostoo.github.io/my-portfolio](https://yostoo.github.io/my-portfolio/)

![The portfolio homepage, with the name, an AI and data intro, and skill tiles for Python, the Claude API, evals, and XGBoost](images/portfolio-desktop.png)

## What's on the site

- **About, skills, experience, and education.** AI and data focus, current skills, recent work history, TripleTen completion, and certifications.
- **Featured projects.**
  - **[AI Missed-Call & SMS Booking Agent](https://ringbackdemo.apps.grok.bot/demo).** Texts a customer after a missed call and helps them book, change, or cancel an appointment.
  - **[Customer Churn Copilot](https://github.com/YoStoo/customer-churn-copilot).** Lets someone describe a customer in plain English and see how likely they are to cancel, plus why.
  - **[AI Sales Agent QA & A/B Eval Dashboard](https://quote-eval.apps.grok.bot).** Checks whether an AI sales assistant follows company rules, and compares two versions side by side.
  - **[Revenue Funnel Drop-off Analyzer](https://revenue-funnel.apps.grok.bot).** Shows where sales leads drop off before they become customers.
  - **[Bitaxe Radar](https://bitaxeradar.com).** Live site that compares home Bitcoin miner prices across shops and answers price questions in chat. Code: [YoStoo/bitaxe-radar](https://github.com/YoStoo/bitaxe-radar).
- **Additional projects.**
  - **[Student Dropout MLOps Pipeline](https://github.com/YoStoo/student-dropout-mlops).** Predicts which students may drop out and keeps that system tested and monitored over time.
  - **[IT Help Desk RAG Bot](https://github.com/YoStoo/it-helpdesk-rag-bot).** Answers support questions from company manuals and shows the pages it used. Live demo: [it-helpdesk.apps.grok.bot](https://it-helpdesk.apps.grok.bot).
  - **[Local AI Speed & Accuracy Tester](https://github.com/YoStoo/local-ai-benchmark-tester).** Tests AI models on your own computer for speed and accuracy, then builds a report.
  - **[Auto-Sorting Ticket Triage Dashboard](https://github.com/YoStoo/it-ticket-triage-dashboard).** Sorts incoming support tickets by topic, urgency, and team, and drafts a first reply. Live demo: [ticket-triage.apps.grok.bot](https://ticket-triage.apps.grok.bot).
  - **[House Price Prediction API](https://github.com/YoStoo/house-price-api).** Estimates a home price from details like bedrooms, bathrooms, and square footage.
  - **[Insurance Cost Neural Network](https://github.com/YoStoo/insurance-cost-neural-net).** Estimates a yearly medical insurance bill from details like age, BMI, and smoking.
  - **[Titanic Survival Prediction API](https://github.com/YoStoo/titanic-survival-api).** Predicts whether a Titanic passenger would have survived, and can be run as a packaged app.

## Tech stack

- HTML, CSS, and a small amount of JavaScript for motion and navigation
- [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) and [Manrope](https://fonts.google.com/specimen/Manrope) from Google Fonts
- Hosted on [GitHub Pages](https://yostoo.github.io/my-portfolio/)

## How it was built

I built this site in July 2026 as a TripleTen project. The design (layout, colors, type, and motion) is from that first build. Later updates keep that design and refresh the content so it matches my current AI and data projects.

## Run locally

```bash
git clone https://github.com/YoStoo/my-portfolio.git
cd my-portfolio
python3 -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080).

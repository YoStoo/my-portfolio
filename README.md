# Shervin Wilkinson: Portfolio

Personal portfolio site of Shervin Wilkinson, an AI and data engineer in McCordsville, IN. He completed TripleTen AI/ML Engineering in December 2026 and is open to relocation or remote US roles.

**Live site:** [yostoo.github.io/my-portfolio](https://yostoo.github.io/my-portfolio/)

![The portfolio homepage, with the name, an AI and data intro, and skill tiles for Python, the Claude API, evals, and XGBoost](images/portfolio-desktop.png)

## What's on the site

- **About, skills, experience, and education.** AI and data focus, current skills, recent work history, TripleTen completion, and certifications.
- **Featured projects.**
  - **[AI Appointment Booking Agent](https://github.com/YoStoo/ai-appointment-booking-agent).** AI texting and voice agent that books roofing appointments. Real-model test: 35/36 text conversations and 9/10 voice calls passed, zero fallback replies.
  - **[AI Sales Agent A/B Eval Dashboard](https://github.com/YoStoo/ai-sales-agent-eval-dashboard).** Tests two versions of an AI sales agent's prompt on 30 scenarios and scores them. Live run: Prompt A 25/30, Prompt B 28/30. The difference was not statistically significant yet.
  - **[Customer Churn Copilot](https://github.com/YoStoo/customer-churn-copilot).** Describe a customer in plain English, get a churn risk score from a trained XGBoost model (ROC-AUC 0.8477) and a next step. Copilot test: 30/30.
  - **[Ask Your Data](https://github.com/YoStoo/ask-your-data).** Ask business questions in plain English; it writes safe read-only SQL, shows a chart and explains. Test: 30/30 correct answers, 6/6 unsafe requests refused. Live demo: [ask-your-data.apps.grok.bot](https://ask-your-data.apps.grok.bot).
- **Additional projects.**
  - **[Student Dropout MLOps Pipeline](https://github.com/YoStoo/student-dropout-mlops).** Predicts which students may drop out and keeps that system tested and monitored over time.
  - **[House Price Prediction API](https://github.com/YoStoo/house-price-api).** Estimates a home price from details like bedrooms, bathrooms, and square footage.
  - **[Insurance Cost Neural Network](https://github.com/YoStoo/insurance-cost-neural-net).** Estimates a yearly medical insurance bill from details like age, BMI, and smoking.
  - **[Titanic Survival Prediction API](https://github.com/YoStoo/titanic-survival-api).** Predicts whether a Titanic passenger would have survived, and can be run as a packaged app.
  - **[AI Missed-Call & SMS Booking Agent](https://ringbackdemo.apps.grok.bot/demo).** Texts a customer after a missed call and helps them book, change, or cancel an appointment.
  - **[Revenue Funnel Drop-off Analyzer](https://revenue-funnel.apps.grok.bot).** Shows where sales leads drop off before they become customers.
  - **[IT Help Desk RAG Bot](https://github.com/YoStoo/it-helpdesk-rag-bot).** Answers support questions from company manuals and shows the pages it used. Live demo: [it-helpdesk.apps.grok.bot](https://it-helpdesk.apps.grok.bot).
  - **[Local AI Speed & Accuracy Tester](https://github.com/YoStoo/local-ai-benchmark-tester).** Tests AI models on your own computer for speed and accuracy, then builds a report.
  - **[Auto-Sorting Ticket Triage Dashboard](https://github.com/YoStoo/it-ticket-triage-dashboard).** Sorts incoming support tickets by topic, urgency, and team, and drafts a first reply. Live demo: [ticket-triage.apps.grok.bot](https://ticket-triage.apps.grok.bot).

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

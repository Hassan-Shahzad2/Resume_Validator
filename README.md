# 🤖 AI-Powered HR Resume Screening System

An intelligent, automated **AI-powered resume screening system** designed to streamline the initial recruitment process.

The system allows candidates to submit their information and upload a PDF resume. An automated workflow then extracts the resume content, analyzes the candidate against the selected job role using AI, generates a structured evaluation, stores the results in a database, and automatically sends a personalized response.

The project also includes an **HR Admin Dashboard** that allows recruiters to monitor and manage candidates throughout the recruitment pipeline.

---

## 🚀 Live Demo

🔗 **Candidate Portal:** https://resume-validator-0wgp.onrender.com/

🔗 **HR Admin Dashboard:** [separate repository](https://github.com/Hassan-Shahzad2/Admin_HR)

🎥 **Project Demo / Screen Recording:** https://www.linkedin.com/posts/muhammad-hassan-182439388_artificialintelligence-ai-resumescreening-activity-7480897267533561857-cgvn?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAF914LIB8r7OodhiAc7WnBV5OE94-QfOb6c

---

# 📸 Project Overview

The system automates the initial stages of the recruitment process.

Instead of manually reviewing every resume, recruiters can allow the system to:

1. Receive candidate applications.
2. Extract information from PDF resumes.
3. Analyze candidates using an AI model.
4. Generate an evaluation and screening score.
5. Store application data in the database.
6. Automatically shortlist or reject candidates.
7. Send personalized emails.
8. Allow HR teams to manage candidates through an admin dashboard.

---

# 👨‍💻 Candidate Portal

The Candidate Portal provides a modern and responsive interface where applicants can:

* 👤 Enter their name.
* 📧 Provide their email address.
* 📝 Explain why they want to join the organization.
* 📄 Upload their resume in PDF format.
* 📤 Submit their application securely.
* 🤖 Have their resume automatically analyzed by AI.
* 📬 Receive an automated email based on the screening result.

### Additional Features

* Drag-and-drop PDF upload.
* File validation.
* Maximum file size validation.
* Email validation.
* Interactive error messages.
* Animated UI elements.
* Loading states.
* Success confirmation modal.
* Responsive design.
* Accessibility improvements.

---

# ⚙️ AI Screening Workflow

The complete recruitment workflow is automated using **n8n**.

```text
Candidate
    │
    ▼
🌐 Candidate Portal
    │
    ▼
🔗 Secure Webhook
    │
    ▼
📄 PDF Resume Processing
    │
    ▼
🧠 AI Resume Analysis
    │
    ▼
📊 Candidate Score & Evaluation
    │
    ▼
🗄️ Supabase Database
    │
    ├───────────────┐
    ▼               ▼
✅ Shortlisted    ❌ Rejected
    │               │
    ▼               ▼
📧 Automated Email Notification
    │
    ▼
👨‍💼 HR Admin Dashboard
```

---

# 🧠 AI-Powered Resume Analysis

The system uses the **Groq LLM API** to evaluate candidates against the job role they are applying for.

The AI analyzes the candidate's resume and generates structured information such as:

* Candidate skills.
* Experience summary.
* Job-role relevance.
* Screening score.
* AI evaluation.
* Selection recommendation.

The workflow then uses predefined criteria to determine whether the candidate should move forward in the recruitment process.

---

# 👨‍💼 HR Admin Dashboard

To extend the project beyond the basic requirements, a separate **HR Admin Portal** was developed.

The dashboard allows recruiters to:

* 🔐 Securely log in using authentication.
* 👥 View candidate applications.
* 🔍 Search candidates.
* 🎯 Filter candidates based on their status.
* 📊 Monitor shortlisted and rejected candidates.
* 📈 View recruitment statistics.
* 🧮 Monitor average AI screening scores.
* 📝 Update candidate status.

Example statuses include:

```text
Applied
   ↓
Shortlisted
   ↓
Interview Scheduled
   ↓
Interviewed
   ↓
Selected / Rejected
```

This allows HR teams to maintain complete visibility over the recruitment pipeline while the initial screening process remains automated.

---

# 🛠️ Tech Stack

## Frontend

* React 19 + TypeScript
* Vite 8
* Tailwind CSS 4
* Motion (animations) + Lucide icons

## AI & Automation

* n8n
* Groq LLM API
* AI-powered candidate evaluation

## Backend & Database

* Supabase
* PostgreSQL
* Supabase Authentication
* Row Level Security (RLS)

## Integrations

* REST APIs
* Webhooks
* PDF Processing
* Gmail API

## Deployment

* Render

---

# 📂 Project Architecture

```text
AI Resume Screening System
│
├── 🌐 Candidate Portal
│   ├── Candidate Information Form
│   ├── Resume Upload
│   ├── Validation
│   └── Webhook Integration
│
├── ⚙️ n8n Automation
│   ├── Receive Application
│   ├── Extract Resume Content
│   ├── AI Evaluation
│   ├── Generate Score
│   ├── Decision Logic
│   ├── Store Data
│   └── Send Email
│
├── 🗄️ Supabase
│   ├── PostgreSQL Database
│   ├── Authentication
│   └── Row Level Security
│
└── 👨‍💼 HR Admin Dashboard
    ├── Candidate Management
    ├── Search & Filtering
    ├── Statistics
    └── Status Updates
```

---

# 🔄 Application Workflow

### Step 1 — Candidate Submission

The candidate enters their information and uploads a PDF resume.

### Step 2 — Webhook Trigger

The application data is sent to the n8n workflow through a webhook.

### Step 3 — Resume Processing

The uploaded PDF is processed and its content is extracted.

### Step 4 — AI Evaluation

The Groq LLM analyzes the candidate's resume against the provided job role.

### Step 5 — Structured Screening Result

The AI generates a structured evaluation containing candidate information, skills, score, and recommendation.

### Step 6 — Database Storage

The application and AI evaluation results are stored in Supabase.

### Step 7 — Automated Decision

Based on predefined screening criteria, the candidate is either shortlisted or rejected.

### Step 8 — Email Notification

The system automatically sends a personalized email to the candidate.

### Step 9 — HR Management

Recruiters can access the HR Admin Dashboard to monitor candidates and update their recruitment status.

---

# ✨ Key Features

* 🤖 AI-powered resume screening.
* 📄 Automated PDF resume processing.
* 🎯 Job-role-based candidate evaluation.
* 📊 AI-generated screening scores.
* ⚡ Automated workflow using n8n.
* 🗄️ PostgreSQL database integration.
* 🔐 Authentication and Row Level Security.
* 📧 Automated candidate emails.
* 👨‍💼 HR Admin Dashboard.
* 🔎 Candidate search and filtering.
* 📈 Recruitment statistics and analytics.
* 📝 Candidate status management.
* 🌐 Responsive user interface.
* 🚀 Cloud deployment.

---

# 🔒 Security

The project implements security practices using:

* Supabase Authentication.
* Row Level Security (RLS).
* Controlled database access.
* Client-side file validation.
* PDF file restrictions.
* Maximum file size validation.

> ⚠️ **Important:** API keys, authentication credentials, and sensitive environment variables should never be committed to the repository.

---

# ⚙️ Local Setup

```bash
git clone https://github.com/Hassan-Shahzad2/Resume_Validator.git
cd Resume_Validator
npm install
npm run dev        # http://localhost:5173
```

The portal posts to the production n8n webhook by default. To use your own workflow, create `.env.local`:

```bash
VITE_WEBHOOK_URL=https://your-n8n-instance/webhook/HR
```

The webhook receives `multipart/form-data` with `name`, `email`, `why_join` and `resume` (PDF, max 10 MB).

> ⚠️ Do not expose private API keys or credentials in frontend code — keep Groq, Supabase and Gmail credentials inside n8n.

## Build & deploy

```bash
npm run build      # static files in ./dist
```

On **Render** (Static Site): build command `npm install && npm run build`, publish directory `dist`.

## Project structure

```
├── index.html          # Vite entry
├── src/
│   ├── App.tsx         # hero, application form, upload, toasts, success dialog
│   ├── main.tsx
│   └── index.css       # Tailwind theme + background animations
└── vite.config.ts
```

---

# 📊 Database

Candidate applications and AI screening results are stored in **Supabase PostgreSQL**.

The database can contain information such as:

```text
Candidate Name
Email
Job Role
Resume Information
AI Evaluation
Screening Score
Selection Status
Application Status
Created At
```

---

# 🎯 Learning Outcomes

This project provided hands-on experience with:

* Artificial Intelligence integration.
* LLM APIs.
* Prompt engineering.
* Workflow automation.
* n8n.
* REST APIs.
* Webhooks.
* PostgreSQL databases.
* Supabase.
* Authentication.
* Row Level Security.
* PDF processing.
* Automated email workflows.
* Full-stack application development.
* Cloud deployment.

---

# 🔮 Future Improvements

Possible future improvements include:

* Resume ranking against multiple candidates.
* Job description management.
* Recruiter feedback system.
* Interview scheduling integration.
* Calendar integration.
* Advanced analytics.
* Candidate skill visualization.
* Resume similarity detection.
* Multi-language resume support.
* Role-based access control.
* Downloadable recruitment reports.

---

# 👨‍💻 Author

**Muhammad Hassan Shahzad**

AI Systems Developer · AI & Automation

* 💼 LinkedIn: https://www.linkedin.com/in/muhammad-hassan-shahzad-182439388
* 🐙 GitHub: https://github.com/Hassan-Shahzad2

---

# 🙏 Acknowledgments

Special thanks to **Farzeen Ali** and **The Techzeen** for their mentorship, guidance, and support throughout this project.

---

## ⭐ Support

If you found this project interesting or helpful, consider giving the repository a **star ⭐**!

It motivates me to continue building and sharing more projects.

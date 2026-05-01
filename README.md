# AI Lead Qualification Workflow (n8n Playground)

A lightweight automation playground exploring how AI can be integrated into workflow orchestration using **n8n as an orchestration layer**.

This project demonstrates how external LLM APIs can be combined with conditional logic to build real-time decision pipelines.

---

## What it does

- Accepts inbound lead data via webhook (`name`, `company`)
- Enriches input using an LLM (via OpenRouter)
- Generates:
  - Lead quality score (1–10)
  - Personalized outreach message
- Parses structured JSON responses from the model
- Routes leads using conditional logic:
  - 🔥 High-value leads
  - 🧊 Low-priority leads
- Handles external API failures with graceful fallback responses
- Displays results via a minimal React UI

---

## Architecture
```text
Webhook → HTTP (LLM API) → Parse JSON → IF (score) → Response
                ↘ (error) → fallback
```


---

## ⚙️ Tech Stack

- **n8n** — workflow orchestration
- **OpenRouter** — LLM API (free models)
- **React + Vite + Tailwind** — frontend UI

---

## Demo (Local)

### 1. Run n8n

```bash
npx n8n
```

Activate the workflow and note the production webhook:
```text
http://localhost:5678/webhook/text
```

### 2. Run frontend
```bash
npm install
npm run dev
```

### 3. Test

Enter:

Name

Company

Click Qualify Lead to trigger the workflow.
---
## Workflow

The full n8n workflow is included:
```text
workflow.json
```

Import it into n8n to reproduce the setup.
---
## Example Output
```json
{
  "status": "HOT_LEAD",
  "message": "🔥 HIGH VALUE LEAD\n\nHey Paarth, let's chat about Google's next big thing!"
}
```
---
## Key Concepts Explored

- Using **n8n as an orchestration layer**
- Integrating external APIs via HTTP nodes
- Prompt engineering for structured JSON outputs
- Parsing and validating LLM responses
- Conditional routing (IF nodes)
- Graceful degradation when APIs fail

---
## Why do this?

This project was built to explore how AI can be embedded into automation workflows for real-time decision-making.

Instead of treating LLMs as standalone tools, this focuses on:
- integrating them into pipelines
- enforcing structured outputs
- routing decisions programmatically

The goal was to understand how tools like n8n can act as a bridge between APIs, logic, and AI systems.

Curiosity :)
  
---
## 📌 Notes

This is a sandbox / playground project and not intended for production use.

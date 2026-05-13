# SLFRS Sustainability Reporting Assistant

AI-powered guidance and validation tool that helps employees prepare
sustainability disclosures in line with SLFRS S1 and S2.

This repository is a starter scaffold:

- A **Next.js (App Router, TypeScript, Tailwind, shadcn/ui)** frontend with the
  full app shell — Dashboard, Section selector, Report Workspace (Guidance /
  Upload / Validation / Sample content) and a docked Chat assistant panel.
- A **dummy FastAPI backend** that returns hardcoded SLFRS S1 / S2 mock
  responses so the frontend is fully wired without any real LLM or vector DB.
  The RAG pipeline replaces this backend later.

## Repo layout

```
sustainability-reporting-assistant/
  frontend/      # Next.js + shadcn/ui
  backend/       # FastAPI (dummy)
  README.md
```

## Prerequisites

- Node.js 18.18+ (Node 20+ recommended)
- npm 10+
- Python 3.11+

## Running locally

Open two terminals.

### 1. Backend (port 8000)

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

- API: <http://localhost:8000>
- OpenAPI docs: <http://localhost:8000/docs>

### 2. Frontend (port 3000)

```bash
cd frontend
cp .env.local.example .env.local   # optional, defaults to localhost:8000
npm install                         # already installed if scaffolded
npm run dev
```

- App: <http://localhost:3000>

## What you can do

- **Dashboard** (`/`) — see stats, per-section progress and recent activity.
- **Sections** (`/sections`) — pick one of the four SLFRS sections.
- **Workspace** (`/workspace/[sectionId]`)
  - Guidance tab — rules and disclosure checklist for the section.
  - Upload tab — drag-and-drop files (sent to the API, fake `file_id`
    returned).
  - Validation tab — runs `/validate` and shows missing / warning /
    satisfied issues with a score.
  - Sample tab — generates a sample disclosure paragraph with citations.
  - Assistant — docked chat panel that calls `/chat` with section context.

## What's not real yet

This scaffold has no LLM, no vector database, no auth and no persistent
storage. The backend just returns shape-correct mock data. The RAG
architecture described in the project plan (embedding SLFRS rules into a
vector store and retrieving them for a real LLM) replaces this backend.

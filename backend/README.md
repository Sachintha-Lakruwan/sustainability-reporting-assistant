# Backend — SLFRS Sustainability Reporting Assistant (dummy)

Dummy FastAPI service that returns hardcoded SLFRS S1 / S2 guidance, validation
and sample-content responses so the frontend can be fully wired before the
real RAG pipeline is built.

## Requirements

- Python 3.11+

## Setup

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

## Run

```bash
uvicorn app.main:app --reload --port 8000
```

Once running:

- API root: <http://localhost:8000>
- OpenAPI docs: <http://localhost:8000/docs>
- Health: `GET /health`

## Endpoints

| Method | Path                     | Description                                  |
| ------ | ------------------------ | -------------------------------------------- |
| GET    | `/health`                | Liveness probe                               |
| GET    | `/sections`              | List SLFRS report sections                   |
| GET    | `/sections/{section_id}` | Get a single section                         |
| GET    | `/dashboard`             | Dashboard stats, progress and recent activity|
| GET    | `/guidance/{section_id}` | Rules and checklist for a section            |
| POST   | `/upload`                | Multipart file upload (returns fake file_id) |
| POST   | `/validate`              | Validate uploaded data against rules         |
| POST   | `/samples`               | Generate a sample disclosure paragraph       |
| POST   | `/chat`                  | Chat with the (dummy) assistant              |

## Layout

```
backend/
  app/
    main.py
    routers/
      sections.py
      guidance.py
      upload.py
      validate.py
      samples.py
      chat.py
    schemas/
      models.py
    data/
      mock_data.py
  requirements.txt
```

## Notes

This service has no database, no auth, and no LLM. Uploaded file bytes are
read into memory and discarded after a fake `file_id` is generated.

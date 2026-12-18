
# AeroMind Intelligence – Development Setup

## Project Overview

AeroMind Intelligence is an AI-powered airline intelligence
and decision-support platform.

## Development Environment

- Operating System: Windows
- IDE: Visual Studio Code
- Backend: Python 3.12
- API Framework: FastAPI
- Validation: Pydantic v2
- ORM: SQLAlchemy 2
- Migrations: Alembic
- Database: PostgreSQL 17
- Frontend: React + TypeScript
- Build Tool: Vite
- Styling: Tailwind CSS
- Routing: React Router
- Server State: TanStack Query
- Client State: Zustand
- Charts: Recharts
- Icons: Lucide React

## Local Services

| Service | Address |
|---|---|
| Frontend | http://127.0.0.1:5173 |
| Backend | http://127.0.0.1:8000 |
| Swagger | http://127.0.0.1:8000/docs |
| PostgreSQL | localhost:5432 |

## Backend Setup

From the project root:

```powershell
.\backend\.venv\Scripts\Activate.ps1
$env:PYTHONPATH = "$PWD\backend"
python -m uvicorn app.main:app --reload --app-dir backend --host 127.0.0.1 --port 8000
```

## Frontend Setup

```powershell
cd frontend
npm install
npm run dev
```

## Backend Tests

From the project root:

```powershell
$env:PYTHONPATH = "$PWD\backend"
python -m pytest backend/tests -v
```

## Frontend Tests

```powershell
cd frontend
npm run test
npm run build
npm run lint
```

## Database Migrations

Run from the backend directory:

```powershell
python -m alembic current
python -m alembic upgrade head
python -m alembic history
```

## Environment Variables

- Backend secrets belong in the project-root `.env`.
- Frontend public configuration belongs in `frontend/.env`.
- Never commit real credentials or API keys.
- `.env.example` files contain placeholders only.

## Infrastructure Decision

PostgreSQL runs locally during development.

Docker and deployment configuration are intentionally
deferred until the core product is developed.

## Architecture Principle

Start with a modular monolith. Maintain clear domain
boundaries and introduce distributed services only
when justified by actual product requirements.

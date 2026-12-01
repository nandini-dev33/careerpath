# CareerPath FastAPI backend

This is the first real backend milestone for the CareerPath Next.js frontend.

## 1. Run locally

```bash
cd backend
python -m venv .venv
# Windows PowerShell: .venv\\Scripts\\Activate.ps1
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```

Open http://localhost:8000/docs to try the API. The backend loads settings from `backend/.env`. By default it uses a local SQLite database (`careerpath.db`). To use PostgreSQL, first create a database (for example, `careerpath_db`) in pgAdmin, then set `DATABASE_URL` in `.env` to `postgresql+psycopg://postgres:YOUR_PASSWORD@localhost:5432/careerpath_db`. Replace `YOUR_PASSWORD` with the password you chose during PostgreSQL installation. If the password contains URL-special characters such as `@`, `#`, `/`, or `:`, URL-encode them before placing it in the connection string. The included `psycopg` driver supports this connection.

## 2. Available endpoints

- `POST /api/auth/signup` — create student/invigilator account
- `POST /api/auth/login` — get a bearer token
- `GET /api/auth/me` — current signed-in account
- `GET /api/student/state` — career selections, completed modules and assessment results
- `PUT /api/student/careers` — save primary/exploration career
- `POST /api/student/modules/complete` — persist completed module
- `POST /api/student/results` — persist assessment score
- `GET /api/invigilator/overview` — class roster and student activity summary

For protected endpoints, use `Authorization: Bearer <access_token>`.

## 3. Important security notes

- Change `SECRET_KEY` to a long random secret before deployment.
- Configure `FRONTEND_ORIGINS` to your deployed frontend URL.
- This initial version creates tables on startup for a college prototype. Use Alembic migrations before production use.
- Invigilator overview currently scopes students by matching class name. A proper institution/class assignment workflow and stricter authorization should be added before real institutional use.
- Never commit `.env`, database passwords, AI keys, or real student information.

# CareerPath deployment: Vercel + Render + Neon

## Architecture
- Frontend: existing Next.js app on Vercel.
- API: FastAPI service on Render (`backend/`).
- Database: managed PostgreSQL on Neon.

## Deploy the API on Render
1. Push this repository to a GitHub repository you control. Do not commit `.env` files or secrets.
2. Create a Neon project and copy its pooled connection string. Use the connection string exactly as supplied; the backend normalizes `postgres://` and `postgresql://` to psycopg v3.
3. In Render, choose **New -> Blueprint**, connect the GitHub repository, and let Render read `render.yaml`.
4. Set `DATABASE_URL` to the Neon connection string. Set `FRONTEND_ORIGINS` to the exact Vercel site origin (for example `https://careerpath-yourname.vercel.app`, with no trailing slash).
5. Deploy. Check `https://YOUR-RENDER-SERVICE.onrender.com/health` and `/docs`.

## Deploy the frontend on Vercel
1. Import the same GitHub repository into Vercel. The project root is the repository root.
2. Add `NEXT_PUBLIC_API_URL` with the Render service origin, e.g. `https://careerpath-api.onrender.com` (no trailing slash).
3. Deploy.
4. After deployment, update Render's `FRONTEND_ORIGINS` to the exact live Vercel origin and redeploy the API.

## Important current scope
- Signup/login are being moved to FastAPI JWT authentication. Student career choices, module completions and assessment results have API persistence endpoints.
- The current frontend still contains local UI state and sample data in some screens. Those must be replaced before calling the full system production-complete.
- Public self-registration for the invigilator role is disabled. An operator can create an authorized account with `cd backend` then `python create_invigilator.py` against the configured database. The invigilator overview is scoped by both institution and class name.
- AI practice currently uses a mock question engine. A provider integration and server-side secret are still required.
- The current ORM uses `create_all` for prototype initialization. Add Alembic migrations before real production use.
- Render free instances may sleep when idle; first request after inactivity can be delayed.
- Never put Neon credentials, JWT secrets or AI provider keys in frontend `NEXT_PUBLIC_*` variables.

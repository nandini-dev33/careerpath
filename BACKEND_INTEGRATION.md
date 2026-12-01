# CareerPath implementation plan

## Current milestone: FastAPI backend foundation

The original Next.js app is preserved. A separate FastAPI service now exists in `backend/` with:

- User registration and login using hashed passwords and JWT bearer tokens
- Student profile endpoint
- Persistent primary/exploration career selection
- Persistent completed learning modules
- Persistent assessment results
- Initial invigilator class overview endpoint
- SQLite for immediate local testing; PostgreSQL via `DATABASE_URL`
- CORS configuration for the Next.js frontend

## Important current limitation

The Next.js UI still uses its original browser-local store (`lib/store.tsx`). The new FastAPI service is not yet wired into those screens. Until the frontend integration milestone is completed, the existing demo UI continues to use browser storage and demo data. The FastAPI endpoints can be tested independently at `/docs`.

## Next implementation milestones

1. Add a typed frontend API client and replace demo login/signup with FastAPI authentication.
2. Persist career selections, module completion, and quiz results through the API.
3. Replace invigilator sample data with the authenticated overview endpoint and add explicit class membership management.
4. Replace mock AI generation/feedback with a server-side AI provider integration; keep API keys only in backend environment variables.
5. Add tests, database migrations, deployment configuration, and end-to-end verification.

## Suggested local ports

- Next.js: `http://localhost:3000`
- FastAPI: `http://localhost:8000`

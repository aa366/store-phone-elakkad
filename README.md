# Store Phone El-Akkad

Arabic RTL phone-store migration built with Next.js, Tailwind CSS, shadcn/ui, and Flask.

## Structure

- `frontend/`: Next.js App Router storefront
- `backend/`: Flask API and SQLite database
- `old-files/`: read-only legacy prototype reference
- `AGENTS.md`: implementation rules, completion levels, and AI context rules
- `CLAUDE.md`: short Claude Code entry point
- `.github/copilot-instructions.md`: short GitHub Copilot entry point

## Run locally

Start the backend:

```bash
cd backend
python -m pip install -r requirements.txt
python app.py
```

Start the frontend in a second terminal:

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

Open `http://localhost:3000`. The API is available at `http://127.0.0.1:5000`.

## Documentation

- [Frontend README](frontend/README.md)
- [Backend README](backend/README.md)
- [Project and migration rules](AGENTS.md)

## Completion levels

The project progress and verification requirements are tracked in [AGENTS.md](AGENTS.md). Levels 1–5 are implemented; levels 6–7 remain pending final content review and end-to-end quality verification.

## AI file-reading limits

Do not search or read dependency, build, cache, binary, or generated directories such as `node_modules/`, `.next/`, `out/`, `coverage/`, `__pycache__/`, virtual environments, lockfiles unrelated to dependency work, or `old-files/ol.pkt`. Follow the scope and path rules in [AGENTS.md](AGENTS.md).

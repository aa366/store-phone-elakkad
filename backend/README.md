# Store Phone El-Akkad Backend

Flask and SQLite backend preserving the legacy Store Phone El-Akkad API.

## Setup

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
python app.py
```

The API runs on `http://127.0.0.1:5000` by default.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/api/orders` | Create an order in SQLite and `orders.json` |
| `GET` | `/api/orders` | Return SQLite orders newest first |
| `GET` | `/api/sales` | Return order and product sales totals |

## Files

- `app.py`: Flask routes and SQLite operations
- `store.db`: copied production candidate database
- `orders.json`: legacy order mirror, created automatically
- `.env.example`: environment configuration template

## Verification

```bash
python -m compileall app.py
python app.py
```

Do not modify `old-files/store.db` or `old-files/app.py` as part of normal migration work.

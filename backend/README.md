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

## Production

Set environment variables before starting the deployed service:

```text
CORS_ORIGINS=https://your-frontend-domain.example
FLASK_HOST=0.0.0.0
FLASK_PORT=5000
FLASK_DEBUG=false
STORE_DB_FILE=/absolute/path/to/store.db
ORDERS_JSON_FILE=/absolute/path/to/orders.json
```

On Linux hosting, start Flask through Gunicorn:

```bash
gunicorn --bind 0.0.0.0:$PORT app:app
```

The configured database and JSON files should be on persistent storage. A disposable container filesystem will lose order changes after restart.

Do not modify `old-files/store.db` or `old-files/app.py` as part of normal migration work.

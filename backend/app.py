import json
import os
import sqlite3
from datetime import datetime
from pathlib import Path

from dotenv import load_dotenv
from flask import Flask, jsonify, request
from flask_cors import CORS

BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")


def resolve_data_path(environment_name, default_path):
    configured = os.getenv(environment_name)
    if not configured:
        return default_path
    path = Path(configured).expanduser()
    return path if path.is_absolute() else (BASE_DIR / path).resolve()


DATA_FILE = resolve_data_path("ORDERS_JSON_FILE", BASE_DIR / "orders.json")
DB_FILE = resolve_data_path("STORE_DB_FILE", BASE_DIR / "store.db")

app = Flask(__name__)
CORS(
    app,
    resources={
        r"/api/*": {
            "origins": [
                origin.strip()
                for origin in os.getenv(
                    "CORS_ORIGINS", "http://localhost:3000"
                ).split(",")
                if origin.strip()
            ]
        }
    },
)


def load_orders():
    if DATA_FILE.exists():
        with DATA_FILE.open("r", encoding="utf-8") as file:
            return json.load(file)
    return []


def save_orders(orders):
    DATA_FILE.parent.mkdir(parents=True, exist_ok=True)
    with DATA_FILE.open("w", encoding="utf-8") as file:
        json.dump(orders, file, ensure_ascii=False, indent=4)


def get_db():
    DB_FILE.parent.mkdir(parents=True, exist_ok=True)
    connection = sqlite3.connect(DB_FILE)
    connection.row_factory = sqlite3.Row
    return connection


def init_db():
    with get_db() as database:
        database.execute(
            """CREATE TABLE IF NOT EXISTS orders (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                created_at TEXT,
                product_name TEXT,
                price REAL,
                selected_option TEXT
            )"""
        )


init_db()


@app.route("/api/orders", methods=["POST"])
def receive_order():
    data = request.get_json(silent=True)
    if not data:
        return jsonify({"success": False, "message": "لم يتم إرسال بيانات"}), 400

    orders = load_orders()
    new_order = {
        "id": len(orders) + 1,
        "productName": data.get("productName"),
        "price": data.get("price"),
        "selectedOption": data.get("selectedOption"),
    }
    orders.append(new_order)
    save_orders(orders)

    try:
        price = float(data.get("price") or 0)
    except (ValueError, TypeError):
        price = 0

    with get_db() as database:
        database.execute(
            """INSERT INTO orders
               (created_at, product_name, price, selected_option)
               VALUES (?, ?, ?, ?)""",
            (
                datetime.now().strftime("%Y-%m-%d %H:%M"),
                data.get("productName"),
                price,
                data.get("selectedOption"),
            ),
        )

    return jsonify(
        {
            "success": True,
            "message": "تم الاستلام والحفظ",
            "order": new_order,
        }
    ), 201


@app.route("/api/orders", methods=["GET"])
def get_orders():
    with get_db() as database:
        rows = database.execute(
            "SELECT * FROM orders ORDER BY id DESC"
        ).fetchall()
    return jsonify([dict(row) for row in rows])


@app.route("/api/sales", methods=["GET"])
def sales_report():
    with get_db() as database:
        rows = database.execute(
            """SELECT product_name,
                      COUNT(*) AS sold,
                      SUM(price) AS revenue
               FROM orders
               GROUP BY product_name
               ORDER BY sold DESC"""
        ).fetchall()
        total = database.execute(
            "SELECT COUNT(*) AS n, COALESCE(SUM(price), 0) AS t FROM orders"
        ).fetchone()

    return jsonify(
        {
            "total_orders": total["n"],
            "total_revenue": total["t"],
            "products": [dict(row) for row in rows],
        }
    )


if __name__ == "__main__":
    host = os.getenv("FLASK_HOST", "127.0.0.1")
    port = int(os.getenv("FLASK_PORT", "5000"))
    debug = os.getenv("FLASK_DEBUG", "false").lower() in {"1", "true", "yes"}
    app.run(host=host, port=port, debug=debug)

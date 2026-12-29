from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import os
import sqlite3
from datetime import datetime

app = Flask(__name__)
CORS(app)

DATA_FILE = 'orders.json'
DB_FILE = 'store.db'

# ---------- ملف JSON القديم ----------
def load_orders():
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, 'r', encoding='utf-8') as f:
            return json.load(f)
    return []

def save_orders(orders):
    with open(DATA_FILE, 'w', encoding='utf-8') as f:
        json.dump(orders, f, ensure_ascii=False, indent=4)

# ---------- قاعدة البيانات ----------
def get_db():
    conn = sqlite3.connect(DB_FILE)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    with get_db() as db:
        db.execute('''CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            created_at TEXT,
            product_name TEXT,
            price REAL,
            selected_option TEXT)''')
    
init_db()

# ---------- استقبال طلب جديد ----------
@app.route('/api/orders', methods=['POST'])
def receive_order():
    data = request.get_json()
    if not data:
        return jsonify({"success": False, "message": "لم يتم إرسال بيانات"}), 400

    # 1) الحفظ في ملف JSON (زي ما كان)
    orders = load_orders()
    new_order = {
        "id": len(orders) + 1,
        "productName": data.get('productName'),
        "price": data.get('price'),
        "selectedOption": data.get('selectedOption')
    }
    orders.append(new_order)
    save_orders(orders)

    # 2) الحفظ في قاعدة البيانات
    try:
        price = float(data.get('price') or 0)
    except (ValueError, TypeError):
        price = 0

    with get_db() as db:
        db.execute(
            "INSERT INTO orders (created_at, product_name, price, selected_option) VALUES (?,?,?,?)",
            (datetime.now().strftime('%Y-%m-%d %H:%M'),
             data.get('productName'),
             price,
             data.get('selectedOption')))

    print(f"📦 طلب جديد وصل وتم حفظه: {new_order}")
    return jsonify({"success": True, "message": "تم الاستلام والحفظ", "order": new_order}), 201

# ---------- جلب كل الطلبات ----------
@app.route('/api/orders', methods=['GET'])
def get_orders():
    with get_db() as db:
        rows = db.execute("SELECT * FROM orders ORDER BY id DESC").fetchall()
    return jsonify([dict(r) for r in rows])

# ---------- تقرير المبيعات ----------
@app.route('/api/sales', methods=['GET'])
def sales_report():
    with get_db() as db:
        rows = db.execute('''SELECT product_name,
                COUNT(*) AS sold,
                SUM(price) AS revenue
            FROM orders
            GROUP BY product_name
            ORDER BY sold DESC''').fetchall()
        total = db.execute("SELECT COUNT(*) AS n, COALESCE(SUM(price),0) AS t FROM orders").fetchone()
    return jsonify({
        "total_orders": total["n"],
        "total_revenue": total["t"],
        "products": [dict(r) for r in rows]
    })

if __name__ == '__main__':
    print("🚀 الخادم يعمل الآن على: http://127.0.0.1:5000")
    app.run(debug=True, port=5000)
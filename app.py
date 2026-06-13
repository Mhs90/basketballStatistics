from flask import Flask, jsonify, request
from flask_cors import CORS
import mysql.connector as sql

app = Flask(__name__)
CORS(app)

# ---------------- DB CONNECTION ----------------
def connectSQL():
    return sql.connect(
        host='localhost',
        user='root',
        password='',
        database='basketballStatistics'
    )

# ---------------- GET USERS ----------------
@app.route("/users")
def users():
    conn = connectSQL()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM statistics")
    result = cursor.fetchall()

    users_list = []

    for row in result:
        users_list.append({
            "eff": row[0],
            "per": row[1],
            "ts": row[2],
            "efg": row[3],
            "ast_to": row[4],
            "pts": row[5],
            "ast": row[6],
            "reb": row[7],
            "stl": row[8],
            "blk": row[9],
            "fg": row[10],
            "ft": row[11]
        })

    cursor.close()
    conn.close()

    return jsonify(users_list)

# ---------------- ADD USER ----------------
@app.route("/add", methods=["POST"])
def add_user():
    data = request.get_json() or {}

    eff = data["eff"]
    per = data["per"]
    ts = data["ts"]
    efg = data["efg"]
    ast_to = data["ast_to"]
    pts = data["pts"]
    ast = data["ast"]
    reb = data["reb"]
    stl = data["stl"]
    blk = data["blk"]
    fg = data["fg"]
    ft = data["ft"]

    conn = connectSQL()
    cursor = conn.cursor()

    cursor.execute(
        """
        INSERT INTO Statistics (eff, per, ts, efg, ast_to, pts, ast, reb, stl, blk, fg, ft)
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
        """,
        (eff, per, ts, efg, ast_to, pts, ast, reb, stl, blk, fg, ft)
    )

    conn.commit()

    cursor.close()
    conn.close()

    return jsonify({"message": "added"})

# ---------------- RUN SERVER ----------------
if __name__ == "__main__":
    app.run(debug=True)

from pathlib import Path
from flask import Flask, jsonify, render_template, request
from jobfeed.feed import load, search

app = Flask(__name__)

BASE_DIR = Path(__file__).resolve().parent
DATA_FILE = BASE_DIR / "data" / "jobs.json"

jobs = load(DATA_FILE)


# Home page
@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Job Feed API is running!",
        "endpoint": "/jobs"
    })


# Frontend page
@app.route("/search", methods=["GET"])
def search_page():
    return render_template("index.html")


# Jobs API
@app.route("/jobs", methods=["GET"])
def get_jobs():

    city = request.args.get("city")
    keyword = request.args.get("q")

    fresher_param = request.args.get(
        "fresher_only", "true"
    ).lower()

    if fresher_param not in ("true", "false"):
        return jsonify({
            "error": "fresher_only must be true or false"
        }), 400

    results = search(
        jobs,
        city=city,
        role_contains=keyword,
        fresher_only=(fresher_param == "true")
    )

    return jsonify({
        "total": len(results),
        "jobs": results
    })


if __name__ == "__main__":
    app.run(debug=True, port=5000)
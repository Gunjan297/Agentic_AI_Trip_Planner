import json
from flask import Flask, request, jsonify
from flask_cors import CORS
from workflow import TravelPlanWorkflow
from agents.elderly_agent import ElderlyAgent
from dotenv import load_dotenv
load_dotenv()

app = Flask(__name__)
CORS(app, origins=["http://localhost:3000", "http://127.0.0.1:3000"])

# Ensure CORS headers on every response (including OPTIONS and errors)
@app.after_request
def add_cors(resp):
    origin = request.headers.get("Origin")
    if origin in ("http://localhost:3000", "http://127.0.0.1:3000"):
        resp.headers["Access-Control-Allow-Origin"] = origin
        resp.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
        resp.headers["Access-Control-Allow-Headers"] = "Content-Type, Accept"
    return resp

workflow = TravelPlanWorkflow()

elderly_agent = ElderlyAgent()

@app.route("/api/plan_travel", methods=["OPTIONS", "POST"])
def Home():
    if request.method == "OPTIONS":
        return "", 204
    print("POST /api/plan_travel hit", flush=True)
    try:
        data = request.get_json()
        user_input = data.get('user_input')

        if not user_input:
            return jsonify({"error":"User input is required"}), 400

        result = workflow.plan_travel(user_input)

        if result.get('error'):
            return jsonify({"error":result['error']}), 500

        return jsonify(result), 200

    except Exception as e:
        return jsonify({'error':str(e)}), 500


@app.route("/api/plan_elderly_travel", methods=["OPTIONS", "POST"])
def elderly_travel():
    if request.method == "OPTIONS":
        return "", 204

    try:
        data = request.get_json()
        user_input = data.get("user_input")

        if not user_input:
            return jsonify({"error": "User input is required"}), 400

        print("👴 Elderly travel request:", user_input)

        result = elderly_agent.create_elderly_plan(user_input)

        print("✅ RESULT:", result)

        return jsonify(result), 200

    except Exception as e:
        print("❌ ELDERLY API ERROR:", str(e))  # 🔥 IMPORTANT
        return jsonify({"error": str(e)}), 500


if __name__ == '__main__':
    app.run(debug=True, port=5000)
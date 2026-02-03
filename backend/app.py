from flask import Flask, jsonify, request
import requests
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  

API_KEY = "07f4658edab12d2b45adf78536afa643"  

@app.route("/weather")
def get_weather():
    city = request.args.get("city")
    if not city:
        return jsonify({"error": "City is required"}), 400

    url = f"http://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric"
    response = requests.get(url)
    data = response.json()

  
    if response.status_code != 200:
        return jsonify({"error": data.get("message", "Error fetching weather")}), response.status_code

   
    return jsonify({
        "city": data.get("name"),
        "temperature": data["main"].get("temp") if "main" in data else None,
        "description": data["weather"][0].get("description") if "weather" in data else None,
        "icon": data["weather"][0].get("icon") if "weather" in data else None
    })

if __name__ == "__main__":
    app.run(debug=True)


from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
import joblib
import numpy as np

app = Flask(__name__)
CORS(app)

# Load model
model = joblib.load('noise_health_model.pkl')

# ✅ ADD THIS ROUTE
@app.route('/')
def home():
    return render_template('index.html')

import pandas as pd

@app.route('/data')
def get_data():
    df = pd.read_csv('urban_noise_levels.csv')
    return df.to_json(orient='records')

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()

        # ✅ Get correct inputs
        decibel = float(data['decibel'])
        traffic = float(data['traffic'])
        hour = float(data['hour'])
        population = float(data['population'])

        # ✅ Match EXACT training format
        features = np.array([[decibel, traffic, hour, population]])

        prediction = model.predict(features)[0]

        # Convert to category
        if prediction < 0.3:
            result = "Low Noise Complaints"
        elif prediction < 0.7:
            result = "Moderate Noise Complaints"
        else:
            result = "High Noise Complaints"

        return jsonify({
            "prediction": round(prediction, 2),
            "category": result
        })

    except Exception as e:
        return jsonify({'error': str(e)})
    
if __name__ == '__main__':
    app.run(debug=True)
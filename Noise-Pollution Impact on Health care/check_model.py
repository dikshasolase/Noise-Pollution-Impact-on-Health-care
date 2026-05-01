import joblib

# Load model
model = joblib.load('noise_health_model.pkl')

# Print model type
print("Model Type:", type(model))

# Print full model details
print(model)
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import joblib
import numpy as np
from fastapi.middleware.cors import CORSMiddleware
import time
import logging
from typing import List

logging.basicConfig(level=logging.INFO)

app = FastAPI(title="Thalassemia Prediction API")

# Enable CORS for your frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load ML model
try:
    with open("model/mdl.pkl", "rb") as f:
        model = joblib.load(f)
    logging.info("Model loaded successfully.")
except Exception as e:
    logging.error(f"Failed to load ML model: {e}")
    raise RuntimeError(f"Failed to load ML model: {e}")

# ====================
# Request Schemas
# ====================
class ThalInput(BaseModel):
    hba2: float
    hbf: float
    hb: float
    mcv: float
    mch: float

class Location(BaseModel):
    latitude: float
    longitude: float
    address: str

class AlphaAlert(BaseModel):
    patientId: str
    name: str
    hemoglobinLevel: float
    thalassemiaType: str
    lastTransfusionDate: str
    location: Location
    alertLevel: str  # "Urgency", "Moderate", "Normal"

# In-memory storage (replace with DB in production)
alpha_alerts: List[dict] = []

# ====================
# Prediction Endpoint
# ====================
@app.post("/predict")
async def predict_thal(input: ThalInput):
    try:
        features = np.array([[input.hba2, input.hbf, input.hb, input.mcv, input.mch]])
        start_time = time.time()
        prediction_label = model.predict(features)[0]
        elapsed = time.time() - start_time
        logging.info(f"Prediction took {elapsed:.3f} seconds")

        # Boolean alert if alpha carrier
        alert_flag = str(prediction_label).strip().lower() == "alpha carrier"

        return {
            "prediction": str(prediction_label),  # original label
            "alert": alert_flag,                  # boolean True/False
            "time_seconds": elapsed
        }

    except Exception as e:
        logging.error(f"Prediction failed: {e}")
        raise HTTPException(status_code=500, detail=f"Prediction failed: {e}")

# ====================
# Alpha Carrier Alert API
# ====================
@app.post("/hospital-alert")
async def hospital_alert(alert: AlphaAlert):
    """
    Store alert for alpha thalassemia patients to be viewed in hospital dashboard.
    """
    try:
        alpha_alerts.append(alert.dict())
        logging.info(f"New alpha alert: {alert.dict()}")
        return {"message": "Alert received", "total_alerts": len(alpha_alerts)}
    except Exception as e:
        logging.error(f"Failed to store alert: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/hospital-alerts")
async def get_alerts():
    """
    Fetch all alpha thalassemia alerts for hospital dashboard.
    """
    return alpha_alerts

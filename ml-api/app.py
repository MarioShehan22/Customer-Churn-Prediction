from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import numpy as np

app = FastAPI()

model = joblib.load("../churn_model.joblib")

class ChurnInput(BaseModel):
    n_invoices: int
    total_spend: float
    avg_basket_size: float
    n_products: int


@app.post("/predict")
def predict(data: ChurnInput):
    features = np.array([[
        data.n_invoices,
        data.total_spend,
        data.avg_basket_size,
        data.n_products
    ]])

    prediction = model.predict(features)[0]

    return {
        "churn": int(prediction),
        "status": "Churned" if prediction == 1 else "Active"
    }

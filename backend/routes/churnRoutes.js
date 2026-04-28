import express from "express";
import axios from "axios";
import Prediction from "../models/Prediction.js";

const router = express.Router();

/*
 POST /api/churn/predict
 Send data to Python FastAPI model
*/

router.post("/predict", async (req, res) => {
  try {
    const { n_invoices, total_spend, avg_basket_size, n_products } = req.body;

    const response = await axios.post("http://127.0.0.1:8000/predict", {
      n_invoices,
      total_spend,
      avg_basket_size,
      n_products
    });

    const saved = await Prediction.create({
      n_invoices,
      total_spend,
      avg_basket_size,
      n_products,
      churn_prediction: response.data.churn,
      status: response.data.status
    });

    res.status(200).json({
      success: true,
      prediction: response.data
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Prediction failed",
      error: error.message
    });
  }
});

export default router;
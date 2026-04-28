import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import churnRoutes from "./routes/churnRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((error) => console.log("MongoDB connection error:", error));

app.use("/api/churn", churnRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
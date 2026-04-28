import mongoose from "mongoose";

const predictionSchema = new mongoose.Schema({

    n_invoices:{
        type:Number,
        required:true
    },

    total_spend:{
        type:Number,
        required:true
    },

    avg_basket_size:{
        type:Number,
        required:true
    },

    n_products:{
        type:Number,
        required:true
    },

    churn_prediction:{
        type:Number
    },

    status:{
        type:String
    }

},{
    timestamps:true
});

export default mongoose.model(
    "Prediction",
    predictionSchema
);
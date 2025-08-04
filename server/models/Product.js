import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true }
});

const Product = mongoose.model("Product", productSchema);
export default Product;

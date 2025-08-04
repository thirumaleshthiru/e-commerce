import express from "express";
import {
    createProduct,
    deleteProduct,
    updateProduct,
    getProductById,
    getUserProducts,
    getAllProducts
} from "../controllers/productController.js";

import checkAuth from "../middleware/checkAuth.js";

const router = express.Router();

// Public routes
router.get("/all", getAllProducts);                 
router.get("/:id", getProductById);                

// Protected routes
router.post("/", checkAuth, createProduct);       
router.delete("/:id", checkAuth, deleteProduct);    
router.put("/:id", checkAuth, updateProduct);       
router.get("/user/all", checkAuth, getUserProducts);  

export default router;

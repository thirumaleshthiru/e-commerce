import Product from "../models/Product.js";

 
const createProduct = async (req, res) => {
    const { title, description, price } = req.body;

    try {
        const product = new Product({
            user_id: req.userId,
            title,
            description,
            price
        });

        await product.save();
        res.status(201).json({ message: "Product created", product });
    } catch (err) {
        res.status(500).json({ message: "Failed to create product", error: err.message });
    }
};

 
const deleteProduct = async (req, res) => {
    const { id } = req.params;

    try {
        const product = await Product.findOneAndDelete({ _id: id, user_id: req.userId });
        if (!product) return res.status(404).json({ message: "Product not found or unauthorized" });

        res.status(200).json({ message: "Product deleted" });
    } catch (err) {
        res.status(500).json({ message: "Failed to delete product", error: err.message });
    }
};
 
const updateProduct = async (req, res) => {
    const { id } = req.params;
    const { title, description, price } = req.body;

    try {
        const product = await Product.findOneAndUpdate(
            { _id: id, user_id: req.userId },
            { title, description, price },
            { new: true }
        );

        if (!product) return res.status(404).json({ message: "Product not found or unauthorized" });

        res.status(200).json({ message: "Product updated", product });
    } catch (err) {
        res.status(500).json({ message: "Failed to update product", error: err.message });
    }
};

 
const getProductById = async (req, res) => {
    const { id } = req.params;

    try {
        const product = await Product.findById(id).populate("user_id", "name email");
        if (!product) return res.status(404).json({ message: "Product not found" });

        res.status(200).json({ product });
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch product", error: err.message });
    }
};

 
const getUserProducts = async (req, res) => {
    try {
        const products = await Product.find({ user_id: req.userId });
        res.status(200).json({ products });
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch your products", error: err.message });
    }
};

 
const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find().populate("user_id", "name email");
        res.status(200).json({ products });
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch products", error: err.message });
    }
};

export {
    createProduct,
    deleteProduct,
    updateProduct,
    getProductById,
    getUserProducts,
    getAllProducts
};

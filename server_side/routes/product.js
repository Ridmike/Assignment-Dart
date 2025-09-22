const express = require('express');
const router = express.Router();
const Product = require('../models/product');


// Create a new product
router.post("/", async (req, res) => {
    try {
        const product = new Product(req.body);
        await product.save();
        res.status(201).json(product);
    } catch (error) {
        res.status(500).json({ error: "Failed to create product" });
    }
});


// Get all products
router.get("/", async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ error: "Failed to retrieve products" });
    }
});


// Get a product by ID
router.get("/:id", async(req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product){
            return res.status(404).json({ error: "Product not found" });
        }
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ error: "Failed to retrieve product" });
    }
})


// Update a product by ID
router.put("/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )
        if (!product) {
            return res.status(404).json({ error: "Product not found" });
        }
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ error: "Failed to update product" });
    }
});


// Delete a product by ID
router.delete("/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) {
            return res.status(404).json({ error: "Product not found" });
        }
        res.status(200).json({ message: "Product deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: "Failed to delete product" });
    }
});


// Recommend products based on category and tags
router.get("/:id/recommendations", async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ error: "Product not found" });
        }
        const recommendations = await Product.find({
            _id: { $ne: product._id },
            $or: [
                { category: product.category },
                { tags: { $in: product.tags } },
                { price: { $gte: product.price * 0.8, $lte: product.price * 1.2 } },
            ]
        }).limit(5);
        res.status(200).json(recommendations);
    } catch (error) {
        res.status(500).json({ error: "Failed to retrieve recommendations" });
    }
});

module.exports = router;
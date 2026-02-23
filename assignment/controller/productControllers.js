const productService = require("../services/productService");

const createProduct = async (req, res) => {
    try {
        const { product_name, product_price, product_category, product_stock } = req.body;

        if (!product_name || !product_price || !product_category || !product_stock) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const product = await productService.addProduct(req.body);

        res.status(201).json({
            message: "Product added successfully",
            data: product
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createProduct };


const Product = require("../models/Product");
const mongoose = require("mongoose");

// REQUEST BODY VALIDATION
const isValidBody = (body) => {
    return body !== null &&
        typeof body === "object" &&
        !Array.isArray(body);
};

// STRING FIELD VALIDATION
const validateStringFields = (data) => {
    const stringFields = ["name", "sku", "category", "description"];

    return stringFields.every((field) =>
        !(field in data) || typeof data[field] === "string"
    );
};

// CREATE PRODUCT
const createProduct = async (req, res) => {
    try {
        if (!isValidBody(req.body)) {
            return res.status(400).json({
                success: false,
                message: "Request body must be a valid JSON object"
            });
        }

        const { name, sku, category, price, quantity, description } = req.body;

        if (!name || !sku || !category ||
            price === undefined || quantity === undefined) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields"
            });
        }

        if (!validateStringFields(req.body)) {
            return res.status(400).json({
                success: false,
                message: "Name, SKU, category and description must be strings"
            });
        }

        if (!Number.isFinite(price) || price < 0 ||
            !Number.isInteger(quantity) || quantity < 0) {
            return res.status(400).json({
                success: false,
                message: "Price must be non-negative and quantity must be a non-negative integer"
            });
        }

        const product = await Product.create({
            name,
            sku,
            category,
            price,
            quantity,
            description
        });

        return res.status(201).json({
            success: true,
            message: "Product created successfully",
            product
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "A product with this SKU already exists"
            });
        }

        if (error.name === "ValidationError" || error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        console.error("Create product error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to create product"
        });
    }
};

// GET ALL PRODUCTS
const getProducts = async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: products.length,
            products
        });

    } catch (error) {
        console.error("Get products error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch products"
        });
    }
};

// GET SINGLE PRODUCT
const getProductById = async (req, res) => {
    try {
        if (!mongoose.isObjectIdOrHexString(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product ID"
            });
        }

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        return res.status(200).json({
            success: true,
            product
        });

    } catch (error) {
        console.error("Get product error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch product"
        });
    }
};

// UPDATE PRODUCT
const updateProduct = async (req, res) => {
    try {
        if (!mongoose.isObjectIdOrHexString(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product ID"
            });
        }

        if (!isValidBody(req.body)) {
            return res.status(400).json({
                success: false,
                message: "Request body must be a valid JSON object"
            });
        }

        const allowedFields = [
            "name", "sku", "category",
            "price", "quantity", "description"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid fields provided for update"
            });
        }

        if (!validateStringFields(updates)) {
            return res.status(400).json({
                success: false,
                message: "Name, SKU, category and description must be strings"
            });
        }

        if ("price" in updates &&
            (!Number.isFinite(updates.price) || updates.price < 0)) {
            return res.status(400).json({
                success: false,
                message: "Price must be a non-negative number"
            });
        }

        if ("quantity" in updates &&
            (!Number.isInteger(updates.quantity) || updates.quantity < 0)) {
            return res.status(400).json({
                success: false,
                message: "Quantity must be a non-negative integer"
            });
        }

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Product updated successfully",
            product
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "This SKU is already used by another product"
            });
        }

        if (error.name === "ValidationError" || error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        console.error("Update product error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update product"
        });
    }
};

// DELETE PRODUCT
const deleteProduct = async (req, res) => {
    try {
        if (!mongoose.isObjectIdOrHexString(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product ID"
            });
        }

        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Product deleted successfully"
        });

    } catch (error) {
        console.error("Delete product error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to delete product"
        });
    }
};

module.exports = {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct
};

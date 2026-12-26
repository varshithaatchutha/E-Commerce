
const Product = require("../models/productmodel");

// Allowed update fields
const allowedFields = [
  "name",
  "price",
  "brand",
  "category",
  "color",
  "warranty",
  "image"
];

// GET RANDOM PRODUCTS
const getRandomProducts = async (req, res) => {
  try {
    const requestedLimit = Number.parseInt(req.query.limit, 10) || 42;
    const limit = Math.min(Math.max(requestedLimit, 1), 100);

    const randomProducts = await Product.aggregate([
      { $sample: { size: limit } }
    ]);

    res.status(200).json(randomProducts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL PRODUCTS
const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET PRODUCT BY ID
const getProductById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const product = await Product.findOne({ productId: id });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET PRODUCTS BY CATEGORY
const getProductsByCategory = async (req, res) => {
  try {
    const category = req.params.category;

    const products = await Product.find({
      category: {
        $regex: `^${category.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`,
        $options: "i"
      }
    });

    return res.status(200).json({
      totalProducts: products.length,
      products
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

// SEARCH PRODUCTS BY NAME OR BRAND
const searchProducts = async (req, res) => {
  try {
    const { name, brand } = req.query;

    if (
      (!name || !name.trim()) &&
      (!brand || !brand.trim())
    ) {
      return res.status(400).json({
        message: "Please provide a product name or brand"
      });
    }

    const conditions = [];

    if (name && name.trim()) {
      conditions.push({
        name: {
          $regex: name.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
          $options: "i"
        }
      });
    }

    if (brand && brand.trim()) {
      conditions.push({
        brand: {
          $regex: brand.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
          $options: "i"
        }
      });
    }

    const products = await Product.find({
      $or: conditions
    });

    return res.status(200).json({
      totalProducts: products.length,
      products
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

// CREATE PRODUCT
const createProduct = async (req, res) => {
  try {
    const {
      productId, name, price, brand,
      category, color, warranty, image
    } = req.body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      price === undefined ||
      price === null ||
      price === ""
    ) {
      return res.status(400).json({
        message: "Product name and price are required"
      });
    }

    if (!Number.isFinite(Number(price)) || Number(price) < 0) {
      return res.status(400).json({ message: "Invalid price" });
    }

    if (productId !== undefined) {
      if (
        !Number.isSafeInteger(Number(productId)) ||
        Number(productId) <= 0
      ) {
        return res.status(400).json({ message: "Invalid product ID" });
      }

      const existingProduct = await Product.findOne({
        productId: Number(productId)
      });

      if (existingProduct) {
        return res.status(409).json({
          message: "Product ID already exists"
        });
      }
    }

    const newProduct = new Product({
      productId: productId === undefined ? undefined : Number(productId),
      name: name.trim(),
      price: Number(price),
      brand,
      category,
      color,
      warranty,
      image
    });

    const savedProduct = await newProduct.save();

    res.status(201).json({
      message: "Product created successfully",
      product: savedProduct
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE PRODUCT
const updateProduct = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const updateData = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        message: "No valid fields provided"
      });
    }

    if (updateData.name !== undefined) {
      if (
        typeof updateData.name !== "string" ||
        !updateData.name.trim()
      ) {
        return res.status(400).json({ message: "Invalid product name" });
      }

      updateData.name = updateData.name.trim();
    }

    if (updateData.price !== undefined) {
      if (
        updateData.price === "" ||
        !Number.isFinite(Number(updateData.price)) ||
        Number(updateData.price) < 0
      ) {
        return res.status(400).json({ message: "Invalid price" });
      }

      updateData.price = Number(updateData.price);
    }

    const updatedProduct = await Product.findOneAndUpdate(
      { productId: id },
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({
      message: "Product updated successfully",
      product: updatedProduct
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE PRODUCT
const deleteProduct = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const deletedProduct = await Product.findOneAndDelete({
      productId: id
    });

    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({
      message: "Product deleted successfully",
      product: deletedProduct
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// EXPORT ALL CONTROLLERS
module.exports = {
  getRandomProducts,
  getAllProducts,
  getProductById,
  getProductsByCategory,
  searchProducts,
  createProduct,
  updateProduct,
  deleteProduct
};




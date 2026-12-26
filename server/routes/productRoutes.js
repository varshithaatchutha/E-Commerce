
const express = require("express");
const multer = require("multer");

const router = express.Router();
const upload = multer();

// Import product controllers
const {
  getRandomProducts,
  getAllProducts,
  getProductById,
  getProductsByCategory,
  searchProducts,
  createProduct,
  updateProduct,
  deleteProduct
} = require("../controllers/product_controller");

// GET APIs
router.get("/random", getRandomProducts);
router.get("/search", searchProducts);
router.get("/category/:category", getProductsByCategory);
router.get("/", getAllProducts);
router.get("/:id", getProductById);

// CREATE PRODUCT
router.post("/", upload.none(), createProduct);

// UPDATE PRODUCT
router.put("/:id", updateProduct);

// DELETE PRODUCT
router.delete("/:id", deleteProduct);

module.exports = router;

const mongoose = require("mongoose");

// Product Schema
const productSchema = new mongoose.Schema(
  {
    productId: {
      type: Number,
      unique: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    brand: {
      type: String,
      trim: true
    },
    category: {
      type: String,
      trim: true
    },
    color: {
      type: String
    },
    warranty: {
      type: String
    },
    image: {
      type: String
    }
  },
  { timestamps: true }
);


// Export Model
const Product = mongoose.model("Product", productSchema);

module.exports = Product;


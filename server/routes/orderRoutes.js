
const express = require("express");
const router = express.Router();

const {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus
} = require("../controllers/order_controller");

const { protect, admin } = require("../middleware/authmiddleware");

// CREATE ORDER
router.post("/create", protect, createOrder);

// GET MY ORDERS
router.get("/myorders", protect, getMyOrders);

// GET ALL ORDERS (ADMIN ONLY)
router.get("/all", protect, admin, getAllOrders);

// UPDATE ORDER STATUS (ADMIN ONLY)
router.put("/update-status/:id", protect, admin, updateOrderStatus);

module.exports = router;

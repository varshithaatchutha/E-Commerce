const express = require("express");
const router = express.Router();

const { createOrder } = require("../controllers/order_controller");
const { protect } = require("../middleware/authmiddleware");

router.post("/create", protect, createOrder);

module.exports = router;
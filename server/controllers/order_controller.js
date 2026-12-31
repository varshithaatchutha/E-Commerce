
const Cart = require("../models/cartmodel");
const Order = require("../models/ordermodel");

// CREATE ORDER
const createOrder = async (req, res) => {
  try {
    const userId = req.user._id;
    const { deliveryAddress, phone } = req.body;

    // CHECK DELIVERY ADDRESS
    if (!deliveryAddress || !deliveryAddress.trim()) {
      return res.status(400).json({
        message: "Delivery address is required"
      });
    }

    // CHECK PHONE NUMBER
    if (!phone || !/^[0-9]{10}$/.test(phone.trim())) {
      return res.status(400).json({
        message: "Please enter a valid 10-digit phone number"
      });
    }

    // GET USER CART
    const cart = await Cart.findOne({
      user: userId
    }).populate("items.product");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        message: "Your cart is empty"
      });
    }

    // PREPARE ORDER ITEMS
    const orderItems = [];

    for (const item of cart.items) {
      if (!item.product) {
        return res.status(400).json({
          message: "One or more products are no longer available"
        });
      }

      orderItems.push({
        product: item.product._id,
        name: item.product.name,
        quantity: item.quantity,
        price: item.product.price
      });
    }

    // CALCULATE TOTAL
    const totalAmount = orderItems.reduce(
      (total, item) =>
        total + item.quantity * item.price,
      0
    );

    // CREATE ORDER
    const newOrder = new Order({
      user: userId,
      items: orderItems,
      totalAmount,
      deliveryAddress: deliveryAddress.trim(),
      phone: phone.trim(),
      paymentMethod: "COD",
      orderStatus: "Pending"
    });

    const savedOrder = await newOrder.save();

    // CLEAR CART
    cart.items = [];
    cart.totalPrice = 0;
    await cart.save();

    return res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order: savedOrder
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

// GET MY ORDERS
const getMyOrders = async (req, res) => {
  try {
    const userId = req.user._id;

    const orders = await Order.find({
      user: userId
    })
      .populate("items.product", "name image")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      orders
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

// GET ALL ORDERS (ADMIN)
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email phone")
      .populate("items.product", "name image")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

// UPDATE ORDER STATUS (ADMIN)
const updateOrderStatus = async (req, res) => {
  try {
    const { orderStatus } = req.body;
    const { id } = req.params;

    const allowedStatuses = [
      "Pending",
      "Confirmed",
      "Shipped",
      "Delivered",
      "Cancelled"
    ];

    if (!orderStatus || !allowedStatuses.includes(orderStatus)) {
      return res.status(400).json({
        message: "Invalid order status"
      });
    }

    const order = await Order.findById(id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    order.orderStatus = orderStatus;

    const updatedOrder = await order.save();

    return res.status(200).json({
      success: true,
      message: "Order status updated successfully",
      order: updatedOrder
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

// EXPORT FUNCTIONS
module.exports = {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus
};

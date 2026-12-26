const Cart = require("../models/cartmodel");
const Order = require("../models/ordermodel");

// CREATE ORDER
const createOrder = async (req, res) => {
  try {
    const userId = req.user._id;
    const { deliveryAddress } = req.body;

    // CHECK DELIVERY ADDRESS
    if (!deliveryAddress || !deliveryAddress.trim()) {
      return res.status(400).json({
        message: "Delivery address is required"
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

    // CALCULATE TOTAL AMOUNT
    const totalAmount = orderItems.reduce(
      (total, item) => total + item.quantity * item.price,
      0
    );

    // CREATE NEW ORDER
    const newOrder = new Order({
      user: userId,
      items: orderItems,
      totalAmount,
      deliveryAddress: deliveryAddress.trim(),
      paymentMethod: "COD",
      orderStatus: "Pending"
    });

    const savedOrder = await newOrder.save();

    // CLEAR CART AFTER ORDER CREATION
    cart.items = [];
    cart.totalPrice = 0;
    await cart.save();

    return res.status(201).json({
      message: "Order placed successfully",
      order: savedOrder
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  createOrder
};
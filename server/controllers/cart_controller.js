
const Cart = require("../models/cartmodel");
const Product = require("../models/productmodel");

// 1. Add Product to Cart
const addToCart = async (req, res) => {
  try {
    const userId = req.user._id;

    // Convert single product into an array
    const items = Array.isArray(req.body.items)
      ? req.body.items
      : [{
          productId: req.body.productId,
          quantity: req.body.quantity
        }];

    if (items.length === 0) {
      return res.status(400).json({
        message: "Please provide at least one product"
      });
    }

    // Validate all products
    const validatedItems = [];

    for (const item of items) {
      const productId = item.productId || item._id;
      const quantity = item.quantity;

      if (!productId || !Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({
          message: "Invalid product ID or quantity"
        });
      }

      const product = await Product.findById(productId);

      if (!product) {
        return res.status(404).json({
          message: `Product not found: ${productId}`
        });
      }

      validatedItems.push({
        product: product._id,
        quantity,
        price: product.price
      });
    }

    // Find or create cart
    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
      cart = new Cart({
        user: userId,
        items: []
      });
    }

    // Add all products
    for (const item of validatedItems) {
      const existingItem = cart.items.find(
        i => i.product.toString() === item.product.toString()
      );

      if (existingItem) {
        existingItem.quantity += item.quantity;
      } else {
        cart.items.push(item);
      }
    }

    // Calculate total price
    cart.totalPrice = cart.items.reduce(
      (total, item) => total + item.quantity * item.price,
      0
    );

    await cart.save();

    const updatedCart = await Cart.findById(cart._id)
      .populate("items.product");

    return res.status(200).json({
      success: true,
      message: "Product(s) added to cart successfully",
      totalItems: updatedCart.items.length,
      totalPrice: updatedCart.totalPrice,
      cart: updatedCart
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};



// 2. Get Cart
const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id })
      .populate("items.product");

    if (!cart) {
      return res.status(404).json({
        message: "Cart is empty"
      });
    }

    res.status(200).json(cart);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// 3. Update Cart Quantity
const updateCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    if (!Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({
        message: "Invalid quantity"
      });
    }

    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found"
      });
    }

    const item = cart.items.find(
      item => item.product.toString() === productId
    );

    if (!item) {
      return res.status(404).json({
        message: "Product not found in cart"
      });
    }

    item.quantity = quantity;

    cart.totalPrice = cart.items.reduce(
      (total, item) => total + item.quantity * item.price,
      0
    );

    await cart.save();

    res.status(200).json({
      message: "Cart updated",
      cart
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// 4. Remove Product from Cart
const removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params;

    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found"
      });
    }

    cart.items = cart.items.filter(
      item => item.product.toString() !== productId
    );

    cart.totalPrice = cart.items.reduce(
      (total, item) => total + item.quantity * item.price,
      0
    );

    await cart.save();

    res.status(200).json({
      message: "Product removed",
      cart
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// 5. Clear Cart
const clearCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found"
      });
    }

    cart.items = [];
    cart.totalPrice = 0;

    await cart.save();

    res.status(200).json({
      message: "Cart cleared",
      cart
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


module.exports = {
  addToCart,
  getCart,
  updateCart,
  removeFromCart,
  clearCart
};

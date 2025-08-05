const User = require('../models/User');
const Product = require('../models/Product');

exports.addToCart = async (req, res) => {
  try {
    console.log("addToCart triggered");
    console.log("req.user:", req.user);

    const user = await User.findById(req.user._id);
    if (!user) {
      console.log("User not found.");
      return res.status(404).send("User not found");
    }

    const productId = req.params.productId;
    console.log("Adding product:", productId);

    // Check if product is already in cart
    const alreadyInCart = user.cart.some(
      (item) => item.product && item.product.toString() === productId
    );

    if (alreadyInCart) {
      console.log("Product already in cart.");
      req.flash("info_msg", "Product is already in your cart.");
      return res.redirect("/products/home");
    }

    // ✅ Push in correct schema format
    user.cart.push({ product: productId });
    await user.save();

    console.log("Cart after update:", user.cart);
    req.flash("success_msg", "Product added to cart.");
    res.redirect("/products/home");
  } catch (err) {
    console.error("Error adding to cart:", err);
    res.status(500).send("Server error");
  }
};

exports.viewCart = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate("cart.product");
    if (!user) {
      return res.status(404).send("User not found");
    }
    
    
    // Get distinct product categories for navbar
    const categories = await Product.distinct('category');

    // Filter out any cart items with missing products
    const cartItems = user.cart.filter(item => item.product);

    res.render("cart/view", { categories, cartItems, user: req.user});
  } catch (err) {
    console.error("Error loading cart:", err);
    res.status(500).send("Server error");
  }
};

exports.removeFromCart = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).send("User not found");
    }

    const productId = req.params.productId;

    // Make sure item.product exists before calling .toString()
    user.cart = user.cart.filter(
      (item) => item.product && item.product.toString() !== productId
    );

    await user.save();
    req.flash("success_msg", "Product removed from cart.");
    res.redirect("/cart");
  } catch (err) {
    console.error("Error removing from cart:", err);
    res.status(500).send("Server error");
  }
};
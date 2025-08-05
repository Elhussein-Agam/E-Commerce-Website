const jwt = require('jsonwebtoken');
const User = require('../models/User')

exports.verifyToken =  async function (req, res, next) {
  const token = req.cookies.accessToken;
  if (!token) return res.redirect('/login');

  try {
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
     // Fetch full user including cart from DB
    const user = await User.findById(decoded.id).populate('cart.product');

    if (!user) {
      req.user = null;
    } else {
      req.user = user; // Now req.user contains full user with cart
    }
    next();
  } catch (err) {
    return res.redirect('/login');
  }
};
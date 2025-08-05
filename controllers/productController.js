const Product = require('../models/Product');

exports.getHome = async (req, res) => {
    const products = await Product.aggregate([{ $sample: { size: 8 } }]);
    const categories = await Product.distinct('category');
    
    res.render('home', { user: req.user, products, categories, csrfToken: req.csrfToken() });
};

exports.getProduct = async (req, res) => {
    const product = await Product.findById(req.params.id);
    const related = await Product.aggregate([
        { $match: { category: product.category, _id: { $ne: product._id } } },
        { $sample: { size: 4 } }
    ]);
    const categories = await Product.distinct('category');
    res.render('product', { product, related, categories, user: req.user, csrfToken: req.csrfToken() });
};

exports.getCategory = async (req, res) => {
    const products = await Product.find({ category: req.params.name });
    const categories = await Product.distinct('category');
    res.render('category', { category: req.params.name, products, categories, user: req.user, csrfToken: req.csrfToken() });
};

exports.searchProduct = async (req, res) => {
    const query = req.query.q;
    const product = await Product.findOne({ name: { $regex: new RegExp(query, 'i') } });
    if (product) return res.redirect('/products/' + product._id);
    req.flash('error_msg', 'No matching product found');
    res.redirect('/products/home');
};
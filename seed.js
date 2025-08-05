// seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("DB Connected. Seeding products...");

    await Product.deleteMany();

    await Product.insertMany([
      {
        name: "Wireless Mouse",
        image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=400&q=80",
        description: "Ergonomic wireless mouse with adjustable DPI.",
        price: 25.99,
        category: "Electronics"
      },
      {
        name: "Bluetooth Headphones",
        image: "https://images.unsplash.com/photo-1585386959984-a415522e3f9b?auto=format&fit=crop&w=400&q=80",
        description: "Noise cancelling over-ear Bluetooth headphones.",
        price: 79.99,
        category: "Electronics"
      },
      {
        name: "Smartphone Stand",
        image: "https://images.unsplash.com/photo-1588689652108-7c9caa7694ac?auto=format&fit=crop&w=400&q=80",
        description: "Adjustable smartphone stand for desks and tables.",
        price: 14.99,
        category: "Electronics"
      },
      {
        name: "Running Shoes",
        image: "https://images.unsplash.com/photo-1618354691417-c8c21c1d8b3f?auto=format&fit=crop&w=400&q=80",
        description: "Comfortable running shoes for everyday use.",
        price: 49.99,
        category: "Clothing"
      },
      {
        name: "Classic T-shirt",
        image: "https://images.unsplash.com/photo-1627896301225-bc1f77d6be41?auto=format&fit=crop&w=400&q=80",
        description: "100% cotton round-neck t-shirt.",
        price: 19.99,
        category: "Clothing"
      },
      {
        name: "Winter Jacket",
        image: "https://images.unsplash.com/photo-1602810312791-88cd077f903f?auto=format&fit=crop&w=400&q=80",
        description: "Insulated waterproof jacket for cold weather.",
        price: 99.99,
        category: "Clothing"
      },
      {
        name: "Notebook",
        image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80",
        description: "Classic ruled notebook, 200 pages.",
        price: 5.99,
        category: "Stationery"
      },
      {
        name: "Ballpoint Pens",
        image: "https://images.unsplash.com/photo-1588776814546-21c0d89b45a0?auto=format&fit=crop&w=400&q=80",
        description: "Pack of 10 smooth-writing pens.",
        price: 3.49,
        category: "Stationery"
      },
      {
        name: "Leather Wallet",
        image: "https://images.unsplash.com/photo-1622446639857-326ba401bb3c?auto=format&fit=crop&w=400&q=80",
        description: "Compact leather wallet with multiple slots.",
        price: 29.99,
        category: "Accessories"
      },
      {
        name: "Backpack",
        image: "https://images.unsplash.com/photo-1585386959986-53ff30a9f6e1?auto=format&fit=crop&w=400&q=80",
        description: "Durable backpack with laptop compartment.",
        price: 45.00,
        category: "Accessories"
      }
    ]);

    console.log("Seeding complete.");
    process.exit();
  })
  .catch(err => console.error("Seeding failed:", err));
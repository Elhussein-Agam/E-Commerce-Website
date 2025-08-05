# E-Commerce Website 🛒

A full-stack E-commerce website built with **Node.js, Express.js, MongoDB, EJS, and Bootstrap**. The application features a complete authentication system, JWT-based session management, secure password hashing, and role-based access controls. Users can browse products, add items to their cart, and simulate a purchase flow.

---

## 🚀 Features
- User Registration & Login (JWT Authentication with Refresh Tokens)
- Password Hashing with bcrypt
- Product Listing with Categories & Search
- Cart Functionality (Add, View, Remove items)
- Flash Messages for Feedback
- Role-Based Navbar UI (Guest vs. Logged-in User)
- CSRF Protection & Secure Cookies
- Fully Responsive UI with Bootstrap

---

## 🗂️ Technologies Used
- Node.js + Express.js
- MongoDB + Mongoose
- EJS Templating
- Bootstrap 5
- JWT (Access & Refresh Tokens)
- bcrypt for Password Hashing
- CSRF Protection with csurf
- Flash Messages (connect-flash)
- Morgan Logger

---

## ⚙️ Setup Instructions
1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/ecommerce-website.git
   cd ecommerce-website
2. Install dependencies:
npm install

3.Create a .env file:
MONGO_URI=mongodb://localhost:27017/E_COMMERCE
ACCESS_TOKEN_SECRET=youraccesstokensecret
REFRESH_TOKEN_SECRET=yourrefreshtokensecret
COOKIE_SECRET=yourcookiesecret

4.Seed Initial Data (Optional):
node seed.js

5.Run the Application:
npm start

6.Visit in Browser:
http://localhost:3000/





Folder Structure:
/controllers
/models
/routes
/middlewares
/services
/views (EJS Templates)
/public (Static files - CSS/JS)
/config
.env
app.js



✨ Future Improvements
Payment Gateway Integration (Stripe/PayPal)

Order History & Tracking

Admin Dashboard for Product Management

REST API version for frontend frameworks

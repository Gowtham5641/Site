# 🐠 Guppy Paradise - Premium Guppy E-Commerce Store

A full-featured, premium e-commerce website for selling guppies with customer storefront, admin panel, payment processing, and comprehensive security features.

## ✨ Features

### Customer Features
- 🏪 **Beautiful Storefront** - Modern, responsive design with stunning UI
- 🔍 **Product Search & Filters** - Search by name, filter by category, color, and price
- 🛒 **Shopping Cart** - Full cart functionality with quantity management
- 💳 **Secure Checkout** - Multi-step checkout with payment processing
- 📦 **Order Tracking** - View order history and status
- 👤 **User Accounts** - Registration, login, and profile management

### Admin Panel
- 📊 **Analytics Dashboard** - Sales statistics, order metrics, and insights
- 📦 **Product Management** - Full CRUD operations for products
- 📈 **Stock Management** - Update stock levels, low stock alerts
- 🛍️ **Order Management** - View orders, update status, manage fulfillment
- 🔐 **Secure Access** - Role-based access control

### Security Features
- 🔒 **Password Hashing** - Secure password storage
- 🛡️ **Input Sanitization** - XSS prevention
- 🔑 **Session Management** - Secure sessions with timeout
- ✅ **Form Validation** - Client-side validation for all forms
- 💳 **Payment Validation** - Credit card validation using Luhn algorithm
- 🔐 **Encrypted Storage** - Encrypted localStorage for sensitive data

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## 👤 Default Login Credentials

### Admin Account
- **Username:** `admin`
- **Password:** `Admin@123`

You can create customer accounts through the registration page.

## 📁 Project Structure

```
guppy-site/
├── public/              # Static assets (images)
├── src/
│   ├── components/      # Reusable React components
│   ├── context/         # React Context (Auth, Cart)
│   ├── pages/          # Page components
│   │   ├── admin/      # Admin panel pages
│   │   ├── Home.jsx
│   │   ├── Shop.jsx
│   │   ├── Cart.jsx
│   │   └── ...
│   ├── services/       # Business logic & data services
│   ├── utils/          # Utility functions (security)
│   ├── App.jsx         # Main app component with routing
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── index.html          # HTML entry point
├── package.json
└── vite.config.js
```

## 🛠️ Technology Stack

- **Frontend Framework:** React 18
- **Routing:** React Router v6
- **Build Tool:** Vite
- **Styling:** Vanilla CSS with CSS Custom Properties
- **State Management:** React Context API
- **Data Persistence:** Encrypted localStorage

## 🎨 Design Features

- 🌙 **Modern Dark Theme** - Eye-friendly dark color scheme
- 🎨 **Gradient Effects** - Beautiful gradients throughout
- ✨ **Smooth Animations** - Micro-animations for better UX
- 📱 **Fully Responsive** - Works on all devices
- 🎯 **Glassmorphism** - Modern translucent design elements

## 🔒 Security Notes

> **Important:** This is a frontend-only implementation using localStorage for demonstration purposes.

For production use, you must implement:
- **Backend API** - For database operations and business logic
- **Real Payment Gateway** - Stripe, PayPal, Razorpay, etc.
- **Server-side Validation** - Never trust client-side validation alone
- **SSL/TLS** - Always use HTTPS in production
- **Environment Variables** - For API keys and sensitive data

**Never store credit card information client-side or in localStorage!**

## 📦 Sample Data

The application comes pre-loaded with:
- 8 sample guppy products
- 1 admin account
- Various guppy categories (Moscow, Dragon, Cobra, etc.)

## 🎯 Key Pages

- `/` - Home page with featured products
- `/shop` - Product catalog with filters
- `/product/:id` - Product detail page
- `/cart` - Shopping cart
- `/checkout` - Checkout flow
- `/payment` - Payment page
- `/orders` - Order history (customer)
- `/admin` - Admin dashboard
- `/admin/products` - Product management
- `/admin/orders` - Order management

## 🐛 Development Notes

- All data is stored in encrypted localStorage
- Session timeout is set to 30 minutes
- Payment processing is simulated (no real charges)
- Images are included in the `/public` folder

## 📝 License

This project is created for educational/demonstration purposes.

## 🙏 Credits

Developed with React, Vite, and modern web technologies.

---

**Enjoy exploring Guppy Paradise! 🐠✨**

# Quick Start Guide

## 🚀 Setup & Run Commands

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env  # Edit .env with your MongoDB URI
npm run seed           # Create admin and user accounts
npm run dev            # Start backend server (port 5001)
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev            # Start frontend (port 3000)
```

## 🔐 Login Credentials

### Admin Login
- **URL:** http://localhost:3000/login
- **Email:** `admin@example.com`
- **Password:** `admin123`
- **After login:** Redirects to Admin Dashboard (`/admin`)

### User Login
- **URL:** http://localhost:3000/login
- **Email:** `user@example.com`
- **Password:** `user123`
- **After login:** Redirects to User Dashboard (`/dashboard`)

## 👤 User Capabilities

Once logged in as **USER**, you can:
- ✅ View active product catalog
- ✅ See upsell suggestions when clicking on products
- ✅ Add products to cart
- ✅ Place orders
- ✅ View your own order history

## 👨‍💼 Admin Capabilities

Once logged in as **ADMIN**, you can:
- ✅ Create, update, and delete products
- ✅ Activate/deactivate products
- ✅ Define upsell relationships between products
- ✅ View all orders from all users
- ✅ Update order status (PENDING → COMPLETED)

## 📝 Important Notes

1. **First Time Setup:** Run `npm run seed` in the backend directory to create the default users
2. **Port Conflict:** If port 5000 is busy, the backend uses port 5001 (already configured)
3. **MongoDB:** Make sure your MongoDB connection string in `.env` is correct
4. **Security:** These are default credentials for development only. Change them in production!

## 🛠️ Troubleshooting

- **Port already in use:** Check if another instance is running or change PORT in `.env`
- **Can't login:** Make sure you ran `npm run seed` to create users
- **Connection errors:** Verify MongoDB URI in `.env` file


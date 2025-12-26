# Catalog & Order Management System

A full-stack role-based catalog and order management system built with React, Node.js, Express, and MongoDB. The system supports two roles: ADMIN and USER, with JWT-based authentication and server-side role enforcement.

> 📖 **Quick Start:** See [QUICK_START.md](./QUICK_START.md) for a concise guide on setup, login credentials, and commands.

## Features

### Admin Capabilities
- Login with admin credentials
- Create, update, delete, and activate/deactivate catalog products
- Define upsell relationships between products
- View all orders placed by users
- Update order status from PENDING to COMPLETED
- All admin routes are protected by backend middleware

### User Capabilities
- Login with user credentials
- View active product catalog
- See upsell suggestions when selecting a product
- Place orders
- View personal order history
- Users cannot access admin APIs or pages

## Tech Stack

### Backend
- Node.js (latest version)
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- CORS enabled

### Frontend
- React 18 with functional components and hooks
- Vite for build tooling
- React Router v6 for routing
- Context API for state management
- Axios for API communication

## Project Structure

```
project-sanity/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   └── orderController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   └── orderRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProductCatalog.jsx
│   │   │   ├── UpsellSuggestions.jsx
│   │   │   ├── ManageCatalog.jsx
│   │   │   ├── UserOrders.jsx
│   │   │   └── AdminOrders.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── UserDashboard.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── routes/
│   │   │   └── ProtectedRoute.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (latest version)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```
PORT=5001
MONGODB_URI=mongodb://localhost:27017/catalog-order-system
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

**Note:** Port 5000 is often used by macOS ControlCenter. If you encounter `EADDRINUSE` errors, use port 5001 or any other available port.

5. Start the backend server:
```bash
npm start
# or for development with auto-reload:
npm run dev
```

The backend will run on `http://localhost:5001` (or the port specified in your .env file)

6. (Optional) Seed initial users:
```bash
npm run seed
```

This will create:
- Admin user: `admin@example.com` / `admin123`
- Regular user: `user@example.com` / `user123`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login (returns JWT token)

### Products
- `GET /api/products/active` - Get all active products (public)
- `GET /api/products` - Get all products (admin only)
- `GET /api/products/:id` - Get single product (admin only)
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Orders
- `POST /api/orders` - Create order (authenticated users)
- `GET /api/orders/my-orders` - Get user's orders (authenticated users)
- `GET /api/orders/all` - Get all orders (admin only)
- `PUT /api/orders/:id/status` - Update order status (admin only)

## Security Features

- All passwords are hashed using bcrypt
- JWT tokens for stateless authentication
- Server-side role-based access control (RBAC)
- Protected routes with authentication middleware
- Frontend route guards (additional layer, not relied upon)
- CORS configured for frontend communication

## Future Enhancements

The system is designed to be easily extendable for:
- Payment integration
- Analytics and reporting
- Email notifications
- Product images
- Inventory management
- Advanced search and filtering
- Order tracking
- User profiles

## License

ISC


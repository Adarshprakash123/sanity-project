import express from 'express';
import {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus
} from '../controllers/orderController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// User routes
router.post('/', authenticate, authorize('USER', 'ADMIN'), createOrder);
router.get('/my-orders', authenticate, authorize('USER', 'ADMIN'), getMyOrders);

// Admin routes
router.get('/all', authenticate, authorize('ADMIN'), getAllOrders);
router.put('/:id/status', authenticate, authorize('ADMIN'), updateOrderStatus);

export default router;


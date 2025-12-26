import express from 'express';
import {
  getActiveProducts,
  getAllProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
} from '../controllers/productController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// Public route - get active products (for users)
router.get('/active', getActiveProducts);

// Admin routes - require authentication and admin role
router.get('/', authenticate, authorize('ADMIN'), getAllProducts);
router.get('/:id', authenticate, authorize('ADMIN'), getProduct);
router.post('/', authenticate, authorize('ADMIN'), createProduct);
router.put('/:id', authenticate, authorize('ADMIN'), updateProduct);
router.delete('/:id', authenticate, authorize('ADMIN'), deleteProduct);

export default router;


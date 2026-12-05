import { Router } from 'express';
import {
  createProduct,
  getProducts,
  removeProduct,
} from '../controllers/product.controller';
import { verifyToken } from '../middlewares/auth.middleware';
import { authorizeRoles } from '../middlewares/role.middleware';

const router = Router();

// Public: Anyone visiting the storefront can see published/deleted updates
router.get('/', getProducts);

// Admin only: Publish or delete products
router.post('/', verifyToken, authorizeRoles('ADMIN'), createProduct);
router.delete('/:id', verifyToken, authorizeRoles('ADMIN'), removeProduct);

export default router;

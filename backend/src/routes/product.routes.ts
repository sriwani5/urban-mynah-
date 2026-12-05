import { Router } from 'express';
import {
  createProduct,
  getProducts,
  removeProduct,
} from '../controllers/product.controller';
import { verifyToken } from '../middlewares/auth.middleware';
import { authorizeRoles } from '../middlewares/role.middleware';

const router = Router();

router.get('/', getProducts);

router.post('/', verifyToken, authorizeRoles('ADMIN'), createProduct);
router.delete('/:id', verifyToken, authorizeRoles('ADMIN'), removeProduct);

export default router;

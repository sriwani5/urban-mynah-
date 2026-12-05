import { Request, Response } from 'express';
import {
  CategoryType,
  addCustomProduct,
  deleteCatalogProduct,
  getCatalogChanges,
} from '../models/product.model';
import { AuthRequest } from '../types/auth.types';

const VALID_CATEGORIES: CategoryType[] = [
  'WALL HANGING',
  'CANVAS PAINTING',
  'ACCESORIES',
  'BOOKMARKS',
  'MISCELLANEOUS',
];

export const getProducts = (_req: Request, res: Response): void => {
  const changes = getCatalogChanges();
  res.status(200).json({
    success: true,
    data: changes,
  });
};

export const createProduct = (req: AuthRequest, res: Response): void => {
  const { name, price, description, category, image, tag, dimensions, materials } =
    req.body;

  if (!name || price === undefined || !description || !category) {
    res.status(400).json({
      success: false,
      message: 'Name, price, description, and category are required.',
    });
    return;
  }

  const numericPrice = Number(price);
  if (Number.isNaN(numericPrice) || numericPrice <= 0) {
    res.status(400).json({
      success: false,
      message: 'Price must be a valid positive number.',
    });
    return;
  }

  if (!VALID_CATEGORIES.includes(category)) {
    res.status(400).json({
      success: false,
      message: `Invalid category. Allowed: ${VALID_CATEGORIES.join(', ')}`,
    });
    return;
  }

  const created = addCustomProduct({
    name,
    price: numericPrice,
    description,
    category,
    image,
    tag,
    dimensions,
    materials,
  });

  res.status(201).json({
    success: true,
    message: 'Product published to website successfully.',
    data: created,
  });
};

export const removeProduct = (req: AuthRequest, res: Response): void => {
  const id = String(req.params.id);
  deleteCatalogProduct(id);

  res.status(200).json({
    success: true,
    message: 'Product deleted from website.',
  });
};

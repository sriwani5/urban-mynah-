import { Request, Response } from 'express';
import {
  CategoryType,
  addCustomProduct,
  deleteCatalogProduct,
  getCatalogChanges,
  updateCustomProduct,
} from '../models/product.model';
import { AuthRequest } from '../types/auth.types';

const VALID_CATEGORIES: CategoryType[] = [
  'WALL HANGING',
  'CANVAS PAINTING',
  'ACCESORIES',
  'BOOKMARKS',
  'MISCELLANEOUS',
];

export const getProducts = async (
  _req: Request,
  res: Response
): Promise<void> => {
  try {
    const changes = await getCatalogChanges();
    res.status(200).json({
      success: true,
      data: changes,
    });
  } catch {
    res.status(500).json({
      success: false,
      message: 'Failed to load products.',
    });
  }
};

export const createProduct = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const {
      name,
      price,
      description,
      category,
      image,
      tag,
      dimensions,
      materials,
    } = req.body;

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

    const created = await addCustomProduct({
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
  } catch {
    res.status(500).json({
      success: false,
      message: 'Failed to publish product.',
    });
  }
};

export const updateProduct = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const id = String(req.params.id);
    const { name, price, description, category, tag, inStock } = req.body;

    const updates: Record<string, unknown> = {};
    if (name !== undefined) updates.name = String(name).trim();
    if (description !== undefined)
      updates.description = String(description).trim();
    if (inStock !== undefined) updates.inStock = Boolean(inStock);
    if (tag !== undefined) updates.tag = tag;

    if (price !== undefined) {
      const numericPrice = Number(price);
      if (Number.isNaN(numericPrice) || numericPrice <= 0) {
        res.status(400).json({
          success: false,
          message: 'Price must be a valid positive number.',
        });
        return;
      }
      updates.price = numericPrice;
    }

    if (category !== undefined) {
      if (!VALID_CATEGORIES.includes(category)) {
        res.status(400).json({
          success: false,
          message: `Invalid category. Allowed: ${VALID_CATEGORIES.join(', ')}`,
        });
        return;
      }
      updates.category = category;
    }

    const updated = await updateCustomProduct(id, updates);
    if (!updated) {
      res.status(404).json({
        success: false,
        message: 'Custom product not found.',
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Product updated successfully.',
      data: updated,
    });
  } catch {
    res.status(500).json({
      success: false,
      message: 'Failed to update product.',
    });
  }
};

export const removeProduct = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const id = String(req.params.id);
    await deleteCatalogProduct(id);

    res.status(200).json({
      success: true,
      message: 'Product deleted from website.',
    });
  } catch {
    res.status(500).json({
      success: false,
      message: 'Failed to delete product.',
    });
  }
};

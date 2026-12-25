import { Request, Response } from 'express';
import { readStore } from '../config/db.js';

export function getAllProducts(req: Request, res: Response): void {
  const store = readStore();
  const category = req.query.category as string | undefined;

  if (category && category !== 'ALL') {
    const filtered = store.products.filter((item) => item.category === category);
    res.json({ success: true, count: filtered.length, products: filtered });
    return;
  }

  res.json({ success: true, count: store.products.length, products: store.products });
}

export function getProductById(req: Request, res: Response): void {
  const store = readStore();
  const product = store.products.find((item) => item.id === req.params.id);

  if (!product) {
    res.status(404).json({ success: false, message: 'Product not found' });
    return;
  }

  res.json({ success: true, product });
}

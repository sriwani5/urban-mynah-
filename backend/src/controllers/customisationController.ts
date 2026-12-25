import { Request, Response } from 'express';
import { readStore, writeStore } from '../config/db.js';
import { CustomisationRequest } from '../models/customisationModel.js';

export function getCustomisations(_req: Request, res: Response): void {
  const store = readStore();
  res.json({
    success: true,
    count: store.customisations.length,
    customisations: store.customisations
  });
}

export function createCustomisation(req: Request, res: Response): void {
  const { productName, category, details, note } = req.body as {
    productName?: string;
    category?: string;
    details?: Record<string, string>;
    note?: string;
  };

  if (!productName || !category) {
    res.status(400).json({ success: false, message: 'Product name and category are required' });
    return;
  }

  const newRequest: CustomisationRequest = {
    id: `CUST-${Date.now()}`,
    productName,
    category,
    details: details || {},
    note: note || '',
    status: 'NEW',
    createdAt: new Date().toISOString()
  };

  const store = readStore();
  store.customisations.push(newRequest);
  writeStore(store);

  res.status(201).json({ success: true, customisation: newRequest });
}

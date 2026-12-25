import { Request, Response } from 'express';
import { readStore, writeStore } from '../config/db.js';
import { Order, OrderItem } from '../models/orderModel.js';

export function getOrders(_req: Request, res: Response): void {
  const store = readStore();
  res.json({ success: true, count: store.orders.length, orders: store.orders });
}

export function createOrder(req: Request, res: Response): void {
  const { items, paymentMethod } = req.body as {
    items?: OrderItem[];
    paymentMethod?: string;
  };

  if (!items || !Array.isArray(items) || items.length === 0) {
    res.status(400).json({ success: false, message: 'Cart items are required' });
    return;
  }

  const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const newOrder: Order = {
    id: `ORD-${Date.now()}`,
    items,
    totalAmount,
    paymentMethod: paymentMethod || 'UPI',
    paymentStatus: 'PAID',
    createdAt: new Date().toISOString()
  };

  const store = readStore();
  store.orders.push(newOrder);
  writeStore(store);

  res.status(201).json({ success: true, order: newOrder });
}

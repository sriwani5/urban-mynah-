import { Request, Response } from 'express';
import { readStore, writeStore } from '../config/db.js';
import { Subscriber } from '../models/newsletterModel.js';

export function subscribeEmail(req: Request, res: Response): void {
  const { email } = req.body as { email?: string };

  if (!email || !email.includes('@')) {
    res.status(400).json({ success: false, message: 'Valid email is required' });
    return;
  }

  const store = readStore();
  const existing = store.subscribers.find(
    (sub) => sub.email.toLowerCase() === email.toLowerCase()
  );

  if (existing) {
    res.json({ success: true, message: 'Already subscribed', subscriber: existing });
    return;
  }

  const newSubscriber: Subscriber = {
    id: `SUB-${Date.now()}`,
    email: email.trim().toLowerCase(),
    subscribedAt: new Date().toISOString()
  };

  store.subscribers.push(newSubscriber);
  writeStore(store);

  res.status(201).json({ success: true, subscriber: newSubscriber });
}

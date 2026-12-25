import fs from 'fs';
import path from 'path';
import { INITIAL_PRODUCTS, Product } from '../models/productModel.js';
import { Order } from '../models/orderModel.js';
import { CustomisationRequest } from '../models/customisationModel.js';
import { Subscriber } from '../models/newsletterModel.js';

export interface StoreData {
  products: Product[];
  orders: Order[];
  customisations: CustomisationRequest[];
  subscribers: Subscriber[];
}

const dataDir = path.resolve(process.cwd(), 'data');
const storeFile = path.join(dataDir, 'store.json');

function ensureStoreFile(): void {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (!fs.existsSync(storeFile)) {
    const initialData: StoreData = {
      products: INITIAL_PRODUCTS,
      orders: [],
      customisations: [],
      subscribers: []
    };
    fs.writeFileSync(storeFile, JSON.stringify(initialData, null, 2), 'utf-8');
  }
}

export function readStore(): StoreData {
  ensureStoreFile();
  const raw = fs.readFileSync(storeFile, 'utf-8');
  return JSON.parse(raw) as StoreData;
}

export function writeStore(data: StoreData): void {
  ensureStoreFile();
  fs.writeFileSync(storeFile, JSON.stringify(data, null, 2), 'utf-8');
}

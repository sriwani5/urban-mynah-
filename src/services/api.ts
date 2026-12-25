import { Product } from '../models/productModel';

const API_BASE = 'http://localhost:5000/api';

export async function fetchProductsFromApi(): Promise<Product[] | null> {
  try {
    const response = await fetch(`${API_BASE}/products`);
    if (!response.ok) return null;
    const data = await response.json();
    return Array.isArray(data.products) ? data.products : null;
  } catch {
    return null;
  }
}

export async function createOrderApi(
  items: { productId: string; name: string; price: number; quantity: number }[],
  paymentMethod = 'UPI'
): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items, paymentMethod })
    });
    return response.ok;
  } catch {
    return false;
  }
}

export async function createCustomisationApi(payload: {
  productName: string;
  category: string;
  details: Record<string, string>;
  note: string;
}): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE}/customisations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return response.ok;
  } catch {
    return false;
  }
}

export async function subscribeNewsletterApi(email: string): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE}/newsletter`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    return response.ok;
  } catch {
    return false;
  }
}

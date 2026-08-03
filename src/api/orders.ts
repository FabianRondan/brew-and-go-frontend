import api from './client';
import type { Order } from '../types';

interface CreateOrderInput {
  items: {
    productId: string;
    variantId: string;
    quantity: number;
  }[];
}

export async function createOrder(input: CreateOrderInput): Promise<Order> {
  const { data } = await api.post<Order>('/orders', input);
  return data;
}

export async function getMyOrders(): Promise<Order[]> {
  const { data } = await api.get<Order[]>('/orders/me');
  return data;
}
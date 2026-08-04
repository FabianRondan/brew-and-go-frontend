import api from './client';
import type { Product, Category } from '../types';

export async function getProducts(): Promise<Product[]> {
  const { data } = await api.get<Product[]>('/products');
  return data;
}

export async function getCategories(): Promise<Category[]> {
  const { data } = await api.get<Category[]>('/categories');
  return data;
}

interface CreateProductInput {
  name: string;
  description: string;
  categoryId: string;
  imageUrl?: string;
}

interface CreateVariantInput {
  name: string;
  price: number;
  stock: number;
}

export async function createProduct(input: CreateProductInput) {
  const { data } = await api.post('/products', input);
  return data;
}

export async function createVariant(productId: string, input: CreateVariantInput) {
  const { data } = await api.post(`/products/${productId}/variants`, input);
  return data;
}

export async function createCategory(name: string) {
  const { data } = await api.post('/categories', { name });
  return data;
}
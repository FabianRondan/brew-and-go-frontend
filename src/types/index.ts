export interface User {
  id: string;
  name: string;
  email: string;
  role: 'CLIENTE' | 'EMPLEADO' | 'ADMIN';
}

export interface ProductVariant {
  id: string;
  name: string;
  price: number;
  stock: number;
  productId: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  imageUrl: string | null;
  active: boolean;
  categoryId: string;
  category?: Category;
  variants: ProductVariant[];
}

export interface OrderItem {
  id: string;
  quantity: number;
  price: number;
  productId: string;
  variantId: string | null;
  product?: Product;
  variant?: ProductVariant;
}

export type OrderStatus = 'PENDIENTE' | 'PREPARANDO' | 'LISTO' | 'ENTREGADO' | 'CANCELADO';

export interface Order {
  id: string;
  status: OrderStatus;
  total: number;
  createdAt: string;
  items: OrderItem[];
}

export interface Table {
  id: string;
  number: number;
  capacity: number;
}

export type ReservationStatus = 'PENDIENTE' | 'CONFIRMADA' | 'CANCELADA' | 'COMPLETADA';

export interface Reservation {
  id: string;
  date: string;
  people: number;
  status: ReservationStatus;
  table?: Table;
}

export interface CartItem {
  productId: string;
  productName: string;
  variantId: string;
  variantName: string;
  price: number;
  quantity: number;
  stock: number;
  imageUrl?: string | null;
}
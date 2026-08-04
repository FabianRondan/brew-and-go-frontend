import api from './client';
import type { Table, Reservation } from '../types';

export async function getTables(): Promise<Table[]> {
  const { data } = await api.get<Table[]>('/tables');
  return data;
}

export async function createReservation(tableId: string, date: string, people: number): Promise<Reservation> {
  const { data } = await api.post<Reservation>('/reservations', { tableId, date, people });
  return data;
}

export async function getMyReservations(): Promise<Reservation[]> {
  const { data } = await api.get<Reservation[]>('/reservations/me');
  return data;
}
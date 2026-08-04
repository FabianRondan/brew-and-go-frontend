import { useEffect, useState } from 'react';
import { getAllOrders, updateOrderStatus } from '../../api/orders';
import type { Order, OrderStatus } from '../../types';

const STATUS_OPTIONS: OrderStatus[] = ['PENDIENTE', 'PREPARANDO', 'LISTO', 'ENTREGADO', 'CANCELADO'];

const STATUS_COLORS: Record<OrderStatus, string> = {
  PENDIENTE: 'bg-yellow-100 text-yellow-800',
  PREPARANDO: 'bg-blue-100 text-blue-800',
  LISTO: 'bg-green-100 text-green-800',
  ENTREGADO: 'bg-gray-100 text-gray-800',
  CANCELADO: 'bg-red-100 text-red-800',
};

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    loadOrders();
  }, []);

  async function loadOrders() {
    try {
      const data = await getAllOrders();
      setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusChange(orderId: string, newStatus: string) {
    setUpdatingId(orderId);
    try {
      await updateOrderStatus(orderId, newStatus);
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: newStatus as OrderStatus } : o))
      );
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingId(null);
    }
  }

  if (loading) {
    return <div className="text-center py-16 text-amber-700">Cargando pedidos...</div>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-amber-900 mb-4">Todos los pedidos</h2>

      {orders.length === 0 ? (
        <p className="text-amber-700">No hay pedidos todavía.</p>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-xl shadow-sm p-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <p className="font-mono text-xs text-amber-500">#{order.id.slice(0, 8)}</p>
                  <p className="text-sm text-amber-700">
                    {(order as any).user?.name ?? 'Cliente'} — ₲{order.total.toLocaleString('es-PY')}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${STATUS_COLORS[order.status]}`}>
                    {order.status}
                  </span>

                  <select
                    value={order.status}
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    disabled={updatingId === order.id}
                    className="border border-amber-200 rounded-lg px-2 py-1 text-sm"
                  >
                    {STATUS_OPTIONS.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-2 pt-2 border-t border-amber-50 space-y-0.5">
                {order.items.map((item) => (
                  <p key={item.id} className="text-xs text-amber-600">
                    {item.quantity}x {item.product?.name ?? 'Producto'}
                    {item.variant ? ` (${item.variant.name})` : ''}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
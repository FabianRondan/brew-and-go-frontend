import type { Order, OrderStatus } from '../types';

const STATUS_LABELS: Record<OrderStatus, string> = {
  PENDIENTE: 'Pendiente',
  PREPARANDO: 'Preparando',
  LISTO: 'Listo',
  ENTREGADO: 'Entregado',
  CANCELADO: 'Cancelado',
};

const STATUS_COLORS: Record<OrderStatus, string> = {
  PENDIENTE: 'bg-yellow-100 text-yellow-800',
  PREPARANDO: 'bg-blue-100 text-blue-800',
  LISTO: 'bg-green-100 text-green-800',
  ENTREGADO: 'bg-gray-100 text-gray-800',
  CANCELADO: 'bg-red-100 text-red-800',
};

export default function OrderCard({ order }: { order: Order }) {
  const date = new Date(order.createdAt).toLocaleString('es-PY', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="bg-white rounded-xl shadow-md p-4">
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-sm text-amber-600">Pedido</p>
          <p className="font-mono text-xs text-amber-500">#{order.id.slice(0, 8)}</p>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${STATUS_COLORS[order.status]}`}
        >
          {STATUS_LABELS[order.status]}
        </span>
      </div>

      <div className="space-y-1 mb-3">
        {order.items.map((item) => (
          <div key={item.id} className="flex justify-between text-sm text-amber-800">
            <span>
              {item.quantity}x {item.product?.name ?? 'Producto'}
              {item.variant ? ` (${item.variant.name})` : ''}
            </span>
            <span>₲{(item.price * item.quantity).toLocaleString('es-PY')}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-amber-100">
        <span className="text-xs text-amber-500">{date}</span>
        <span className="font-semibold text-amber-900">
          ₲{order.total.toLocaleString('es-PY')}
        </span>
      </div>
    </div>
  );
}
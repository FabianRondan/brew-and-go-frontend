import { useEffect, useState } from 'react';
import { useSocket } from '../../context/SocketContext';
import { Clock, ChefHat, CheckCircle2, PackageCheck, XCircle, PackageOpen } from 'lucide-react';
import { getAllOrders, updateOrderStatus } from '../../api/orders';
import type { Order, OrderStatus } from '../../types';

const STATUS_OPTIONS: OrderStatus[] = ['PENDIENTE', 'PREPARANDO', 'LISTO', 'ENTREGADO', 'CANCELADO'];

const STATUS_CONFIG: Record<OrderStatus, { label: string; badge: string; bar: string; icon: typeof Clock }> = {
  PENDIENTE: { label: 'Pendiente', badge: 'bg-yellow-100 text-yellow-800', bar: 'bg-yellow-400', icon: Clock },
  PREPARANDO: { label: 'Preparando', badge: 'bg-blue-100 text-blue-800', bar: 'bg-blue-400', icon: ChefHat },
  LISTO: { label: 'Listo', badge: 'bg-green-100 text-green-800', bar: 'bg-green-500', icon: CheckCircle2 },
  ENTREGADO: { label: 'Entregado', badge: 'bg-gray-100 text-gray-700', bar: 'bg-gray-400', icon: PackageCheck },
  CANCELADO: { label: 'Cancelado', badge: 'bg-red-100 text-red-800', bar: 'bg-red-400', icon: XCircle },
};

type FilterOption = 'TODOS' | OrderStatus;

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterOption>('TODOS');
  const socket = useSocket();
const [newOrderAlert, setNewOrderAlert] = useState(false);

  useEffect(() => {
    loadOrders();
  }, []);

  useEffect(() => {
  if (!socket) return;

  function handleNewOrder(order: any) {
    setOrders((prev) => [order, ...prev]);
    setNewOrderAlert(true);
    setTimeout(() => setNewOrderAlert(false), 4000);
  }

  socket.on('order:created', handleNewOrder);

  return () => {
    socket.off('order:created', handleNewOrder);
  };
}, [socket]);

  async function loadOrders() {
    try {
      const data = await getAllOrders();
      setOrders(data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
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
    return <div className="text-center py-12 text-amber-700">Cargando pedidos...</div>;
  }

  const counts = STATUS_OPTIONS.reduce((acc, status) => {
    acc[status] = orders.filter((o) => o.status === status).length;
    return acc;
  }, {} as Record<OrderStatus, number>);

  const activeCount = counts.PENDIENTE + counts.PREPARANDO + counts.LISTO;
  const totalRevenue = orders
  .filter((o) => o.status !== 'CANCELADO')
  .reduce((sum, o) => sum + Number(o.total), 0);

  const filteredOrders = filter === 'TODOS' ? orders : orders.filter((o) => o.status === filter);

  return (
    <div>
      {/* Resumen */}

    {newOrderAlert && (
  <div className="bg-green-50 border border-green-200 text-green-800 text-sm px-4 py-3 rounded-xl mb-4 flex items-center gap-2 animate-in fade-in">
    🔔 ¡Nuevo pedido recibido!
  </div>
)}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-amber-100 p-4">
          <p className="text-xs text-amber-500 font-medium">Pedidos activos</p>
          <p className="text-2xl font-bold text-amber-900 mt-1">{activeCount}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-amber-100 p-4">
          <p className="text-xs text-amber-500 font-medium">Total pedidos</p>
          <p className="text-2xl font-bold text-amber-900 mt-1">{orders.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-amber-100 p-4 col-span-2 sm:col-span-1">
          <p className="text-xs text-amber-500 font-medium">Ingresos</p>
          <p className="text-2xl font-bold text-amber-900 mt-1">₲{totalRevenue.toLocaleString('es-PY')}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-amber-100 p-4">
          <p className="text-xs text-amber-500 font-medium">Cancelados</p>
          <p className="text-2xl font-bold text-amber-900 mt-1">{counts.CANCELADO}</p>
        </div>
      </div>

      {/* Filtros */}
      <div className="flex gap-2 mb-5 flex-wrap">
        <button
          onClick={() => setFilter('TODOS')}
          className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition ${
            filter === 'TODOS'
              ? 'bg-amber-900 text-amber-50'
              : 'bg-white text-amber-900 border border-amber-200 hover:border-amber-400'
          }`}
        >
          Todos ({orders.length})
        </button>
        {STATUS_OPTIONS.map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition ${
              filter === status
                ? 'bg-amber-900 text-amber-50'
                : 'bg-white text-amber-900 border border-amber-200 hover:border-amber-400'
            }`}
          >
            {STATUS_CONFIG[status].label} ({counts[status]})
          </button>
        ))}
      </div>

      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-amber-100 py-14 px-6 text-center">
          <PackageOpen className="mx-auto text-amber-200" size={40} />
          <p className="text-amber-700 mt-3">No hay pedidos en este filtro.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredOrders.map((order) => {
            const config = STATUS_CONFIG[order.status];
            const Icon = config.icon;
            const date = new Date(order.createdAt).toLocaleString('es-PY', {
              day: '2-digit',
              month: 'short',
              hour: '2-digit',
              minute: '2-digit',
            });

            return (
              <div
                key={order.id}
                className="bg-white rounded-xl shadow-sm border border-amber-100 overflow-hidden flex"
              >
                <div className={`w-1.5 shrink-0 ${config.bar}`} />

                <div className="p-4 flex-1">
                  <div className="flex items-center justify-between flex-wrap gap-3 mb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-amber-400">#{order.id.slice(0, 8)}</span>
                        <span className="text-xs text-amber-400">·</span>
                        <span className="text-xs text-amber-500">{date}</span>
                      </div>
                      <p className="text-sm font-medium text-amber-900 mt-0.5">
                        {(order as any).user?.name ?? 'Cliente'}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${config.badge}`}
                      >
                        <Icon size={13} />
                        {config.label}
                      </span>

                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        disabled={updatingId === order.id}
                        className="border border-amber-200 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 disabled:opacity-50"
                      >
                        {STATUS_OPTIONS.map((status) => (
                          <option key={status} value={status}>
                            {STATUS_CONFIG[status].label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1 pt-3 border-t border-amber-50">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="text-amber-700">
                          <span className="text-amber-400 font-medium">{item.quantity}×</span>{' '}
                          {item.product?.name ?? 'Producto'}
                          {item.variant ? <span className="text-amber-400"> · {item.variant.name}</span> : null}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center pt-2 mt-1">
                    <span className="text-xs text-amber-400">Total</span>
                    <span className="font-bold text-amber-900">₲{Number(order.total).toLocaleString('es-PY')}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
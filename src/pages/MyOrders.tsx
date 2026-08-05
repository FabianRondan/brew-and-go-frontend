import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PackageOpen, Coffee, ClipboardList } from 'lucide-react';
import { getMyOrders } from '../api/orders';
import type { Order } from '../types';
import OrderCard from '../components/OrderCard';
import { useSocket } from '../context/SocketContext';

const ACTIVE_STATUSES = ['PENDIENTE', 'PREPARANDO', 'LISTO'];

export default function MyOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tab, setTab] = useState<'activos' | 'historial'>('activos');
  const socket = useSocket();

  useEffect(() => {
    async function loadOrders() {
      try {
        const data = await getMyOrders();
        setOrders(data);
      } catch (err) {
        setError('No se pudieron cargar tus pedidos.');
      } finally {
        setLoading(false);
      }
    }

    loadOrders();
  }, []);

  useEffect(() => {
  if (!socket) return;

  function handleStatusUpdate(updatedOrder: any) {
    setOrders((prev) =>
      prev.map((o) => (o.id === updatedOrder.id ? { ...o, status: updatedOrder.status } : o))
    );
  }

  socket.on('order:statusUpdated', handleStatusUpdate);

  return () => {
    socket.off('order:statusUpdated', handleStatusUpdate);
  };
}, [socket]);

  const activeOrders = orders.filter((o) => ACTIVE_STATUSES.includes(o.status));
  const historyOrders = orders.filter((o) => !ACTIVE_STATUSES.includes(o.status));
  const visibleOrders = tab === 'activos' ? activeOrders : historyOrders;

  return (
    <div>
{/* Header */}
      <div className="relative py-10 px-4 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=80"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-amber-950/85 to-amber-900/75" />

        <div className="relative max-w-2xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-amber-50/15 backdrop-blur-sm flex items-center justify-center shrink-0">
              <ClipboardList size={22} className="text-amber-50" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-amber-50">Mis pedidos</h1>
              <p className="text-amber-200 text-sm mt-0.5">
                {loading
                  ? 'Cargando...'
                  : orders.length === 0
                  ? 'Todavía no hiciste ningún pedido'
                  : `${orders.length} pedido${orders.length !== 1 ? 's' : ''} registrado${orders.length !== 1 ? 's' : ''}`}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contenido con fondo degradado suave */}
      <div className="bg-gradient-to-b from-cream-dark to-cream min-h-[60vh]">
        <div className="max-w-2xl mx-auto px-4 py-8">
          {!loading && !error && orders.length > 0 && (
            <div className="flex gap-2 mb-6">
              <button
                onClick={() => setTab('activos')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition flex items-center gap-2 ${
                  tab === 'activos'
                    ? 'bg-amber-900 text-amber-50'
                    : 'bg-white text-amber-900 border border-amber-200 hover:border-amber-400'
                }`}
              >
                Activos
                {activeOrders.length > 0 && (
                  <span
                    className={`text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center ${
                      tab === 'activos' ? 'bg-amber-50 text-amber-900' : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {activeOrders.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => setTab('historial')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  tab === 'historial'
                    ? 'bg-amber-900 text-amber-50'
                    : 'bg-white text-amber-900 border border-amber-200 hover:border-amber-400'
                }`}
              >
                Historial
              </button>
            </div>
          )}

          {loading ? (
            <div className="text-center py-16">
              <Coffee className="mx-auto text-amber-300 animate-pulse" size={40} />
              <p className="text-amber-700 mt-3">Cargando tus pedidos...</p>
            </div>
          ) : error ? (
            <div className="text-center py-16 text-red-600">{error}</div>
          ) : orders.length === 0 ? (
            <div className="bg-white rounded-2xl border border-amber-100 shadow-sm py-16 px-6 text-center">
              <PackageOpen className="mx-auto text-amber-200" size={48} />
              <p className="text-amber-700 mt-3 mb-5">Cuando hagas tu primer pedido, va a aparecer acá.</p>
              <Link
                to="/menu"
                className="inline-block bg-amber-900 text-amber-50 px-6 py-2.5 rounded-lg font-medium hover:bg-amber-800 transition"
              >
                Ver el menú
              </Link>
            </div>
          ) : visibleOrders.length === 0 ? (
            <div className="bg-white rounded-2xl border border-amber-100 shadow-sm py-14 px-6 text-center">
              <PackageOpen className="mx-auto text-amber-200" size={40} />
              <p className="text-amber-700 mt-3">
                {tab === 'activos'
                  ? 'No tenés pedidos en curso ahora mismo.'
                  : 'Todavía no tenés pedidos en tu historial.'}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {visibleOrders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
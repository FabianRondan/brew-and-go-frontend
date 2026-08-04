import { useState } from 'react';
import { ClipboardList, Package, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import AdminOrders from './AdminOrders';
import AdminProducts from './AdminProducts';

type Tab = 'pedidos' | 'productos';

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState<Tab>('pedidos');
  const { user } = useAuth();

  return (
    <div>
      {/* Header */}
      <div className="relative py-10 px-4 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1600&q=80"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-amber-950/88 to-amber-900/80" />

        <div className="relative max-w-5xl mx-auto flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-amber-50/15 backdrop-blur-sm flex items-center justify-center shrink-0">
            <LayoutDashboard size={22} className="text-amber-50" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-amber-50">Panel de administración</h1>
            <p className="text-amber-200 text-sm mt-0.5">
              Hola {user?.name?.split(' ')[0]}, gestioná pedidos y el catálogo desde acá
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-b from-cream-dark to-cream min-h-[70vh]">
        <div className="max-w-5xl mx-auto px-4 py-8">
          {/* Tabs */}
          <div className="flex gap-1 mb-6 bg-white rounded-xl p-1 border border-amber-100 w-fit shadow-sm">
            <button
              onClick={() => setActiveTab('pedidos')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === 'pedidos'
                  ? 'bg-amber-900 text-amber-50 shadow-sm'
                  : 'text-amber-700 hover:bg-amber-50'
              }`}
            >
              <ClipboardList size={16} />
              Pedidos
            </button>

            <button
              onClick={() => setActiveTab('productos')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === 'productos'
                  ? 'bg-amber-900 text-amber-50 shadow-sm'
                  : 'text-amber-700 hover:bg-amber-50'
              }`}
            >
              <Package size={16} />
              Productos
            </button>
          </div>

          {activeTab === 'pedidos' && <AdminOrders />}
          {activeTab === 'productos' && <AdminProducts />}
        </div>
      </div>
    </div>
  );
}
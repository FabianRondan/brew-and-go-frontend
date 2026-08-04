import { useState } from 'react';
import AdminOrders from './AdminOrders';
import AdminProducts from './AdminProducts';

type Tab = 'pedidos' | 'productos';

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState<Tab>('pedidos');

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-amber-900 mb-6">Panel de administración</h1>

      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab('pedidos')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
            activeTab === 'pedidos'
              ? 'bg-amber-900 text-amber-50'
              : 'bg-white text-amber-900 border border-amber-200'
          }`}
        >
          Pedidos
        </button>

        <button
          onClick={() => setActiveTab('productos')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
            activeTab === 'productos'
              ? 'bg-amber-900 text-amber-50'
              : 'bg-white text-amber-900 border border-amber-200'
          }`}
        >
          Productos
        </button>
      </div>

      {activeTab === 'pedidos' && <AdminOrders />}
      {activeTab === 'productos' && <AdminProducts />}
    </div>
  );
}
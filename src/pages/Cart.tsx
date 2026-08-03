import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Trash2, Minus, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createOrder } from '../api/orders';

export default function Cart() {
  const { items, updateQuantity, removeItem, clearCart, total } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleCheckout() {
    if (!user) {
      navigate('/login');
      return;
    }

    setError('');
    setLoading(true);

    try {
      await createOrder({
        items: items.map((item) => ({
          productId: item.productId,
          variantId: item.variantId,
          quantity: item.quantity,
        })),
      });

      clearCart();
      navigate('/mis-pedidos');
    } catch (err: any) {
      const message = err.response?.data?.error || 'Error al confirmar el pedido';
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold text-amber-900 mb-4">Tu carrito está vacío</h1>
        <Link
          to="/menu"
          className="inline-block bg-amber-900 text-amber-50 px-6 py-2 rounded-lg font-medium hover:bg-amber-800 transition"
        >
          Ver el menú
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-amber-900 mb-6">Tu carrito</h1>

      {error && (
        <div className="bg-red-50 text-red-700 text-sm px-4 py-2 rounded-lg mb-4">
          {error}
        </div>
      )}

      <div className="bg-white rounded-xl shadow-md divide-y divide-amber-100">
        {items.map((item) => (
          <div key={item.variantId} className="p-4 flex items-center justify-between gap-4">
            <div className="flex-1">
              <p className="font-medium text-amber-900">{item.productName}</p>
              <p className="text-sm text-amber-600">{item.variantName}</p>
              <p className="text-sm text-amber-700 mt-1">
                ₲{item.price.toLocaleString('es-PY')} c/u
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                className="w-7 h-7 flex items-center justify-center rounded-full border border-amber-300 text-amber-900 hover:bg-amber-50"
              >
                <Minus size={14} />
              </button>
              <span className="w-6 text-center">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                disabled={item.quantity >= item.stock}
                className="w-7 h-7 flex items-center justify-center rounded-full border border-amber-300 text-amber-900 hover:bg-amber-50 disabled:opacity-30"
              >
                <Plus size={14} />
              </button>
            </div>

            <p className="font-medium text-amber-900 w-24 text-right">
              ₲{(item.price * item.quantity).toLocaleString('es-PY')}
            </p>

            <button
              onClick={() => removeItem(item.variantId)}
              className="text-red-500 hover:text-red-700"
              aria-label="Eliminar"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-white rounded-xl shadow-md p-4 flex items-center justify-between">
        <span className="text-lg font-semibold text-amber-900">Total</span>
        <span className="text-2xl font-bold text-amber-900">
          ₲{total.toLocaleString('es-PY')}
        </span>
      </div>

      <button
        onClick={handleCheckout}
        disabled={loading}
        className="mt-4 w-full bg-amber-900 text-amber-50 py-3 rounded-lg font-medium hover:bg-amber-800 transition disabled:opacity-50"
      >
        {loading ? 'Confirmando pedido...' : user ? 'Confirmar pedido' : 'Iniciá sesión para continuar'}
      </button>
    </div>
  );
}
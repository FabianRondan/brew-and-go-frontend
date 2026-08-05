import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createOrder } from '../api/orders';
import ConfirmModal from '../components/ConfirmModal';

export default function Cart() {
  const { items, updateQuantity, removeItem, clearCart, total } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [itemToDelete, setItemToDelete] = useState<{ variantId: string; name: string } | null>(null);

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

  return (
    <div>
      {/* Header */}
      <div className="relative py-10 px-4 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1600&q=80"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-amber-950/85 to-amber-900/75" />

        <div className="relative max-w-2xl mx-auto flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-amber-50/15 backdrop-blur-sm flex items-center justify-center shrink-0">
            <ShoppingCart size={22} className="text-amber-50" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-amber-50">Tu carrito</h1>
            <p className="text-amber-200 text-sm mt-0.5">
              {items.length === 0
                ? 'Todavía no agregaste nada'
                : `${items.length} producto${items.length !== 1 ? 's' : ''} en tu carrito`}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-b from-cream-dark to-cream min-h-[60vh]">
        <div className="max-w-2xl mx-auto px-4 py-8">
          {items.length === 0 ? (
            <div className="bg-white rounded-2xl border border-amber-100 shadow-sm py-16 px-6 text-center">
              <ShoppingBag className="mx-auto text-amber-200" size={48} />
              <p className="text-amber-700 mt-3 mb-5">
                Explorá el menú y agregá algo rico para empezar tu pedido.
              </p>
              <Link
                to="/menu"
                className="inline-block bg-amber-900 text-amber-50 px-6 py-2.5 rounded-lg font-medium hover:bg-amber-800 transition"
              >
                Ver el menú
              </Link>
            </div>
          ) : (
            <>
              {error && (
                <div className="bg-red-50 text-red-700 text-sm px-4 py-2 rounded-lg mb-4">{error}</div>
              )}

              <div className="bg-white rounded-2xl shadow-sm border border-amber-100 divide-y divide-amber-50 overflow-hidden">
                {items.map((item) => (
                  <div key={item.variantId} className="p-4 flex items-center gap-4">
                    <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center shrink-0 overflow-hidden">
                      {item.imageUrl ? (
                        <img src={item.imageUrl} alt={item.productName} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-lg">☕</span>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-amber-900 truncate">{item.productName}</p>
                      <p className="text-sm text-amber-500">{item.variantName}</p>
                      <p className="text-sm text-amber-600 mt-0.5">
                        ₲{item.price.toLocaleString('es-PY')} c/u
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 bg-amber-50 rounded-full p-1">
                      <button
                        onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                        className="w-7 h-7 flex items-center justify-center rounded-full bg-white text-amber-900 shadow-sm hover:bg-amber-100 transition"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="w-6 text-center text-sm font-medium text-amber-900">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                        disabled={item.quantity >= item.stock}
                        className="w-7 h-7 flex items-center justify-center rounded-full bg-white text-amber-900 shadow-sm hover:bg-amber-100 transition disabled:opacity-30"
                      >
                        <Plus size={13} />
                      </button>
                    </div>

                    <p className="font-semibold text-amber-900 w-20 text-right shrink-0">
                      ₲{(item.price * item.quantity).toLocaleString('es-PY')}
                    </p>

                    <button
                      onClick={() => setItemToDelete({ variantId: item.variantId, name: item.productName })}
                      className="text-amber-300 hover:text-red-500 transition shrink-0"
                      aria-label="Eliminar"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                ))}
              </div>

              {/* Resumen */}
              <div className="mt-6 bg-white rounded-2xl shadow-sm border border-amber-100 p-5">
                <h3 className="font-semibold text-amber-900 mb-3">Resumen del pedido</h3>

                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-amber-600">
                    <span>Subtotal</span>
                    <span>₲{total.toLocaleString('es-PY')}</span>
                  </div>
                  <div className="flex justify-between text-amber-500 text-xs">
                    <span>Se paga al retirar / en el local</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 mt-3 border-t border-amber-100">
                  <span className="font-semibold text-amber-900">Total</span>
                  <span className="text-2xl font-bold text-amber-900">
                    ₲{total.toLocaleString('es-PY')}
                  </span>
                </div>

                <button
                  onClick={handleCheckout}
                  disabled={loading}
                  className="mt-4 w-full bg-amber-900 text-amber-50 py-3 rounded-lg font-medium hover:bg-amber-800 transition disabled:opacity-50"
                >
                  {loading
                    ? 'Confirmando pedido...'
                    : user
                    ? 'Confirmar pedido'
                    : 'Iniciá sesión para continuar'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <ConfirmModal
        open={itemToDelete !== null}
        title="Eliminar producto"
        message={`¿Seguro que querés sacar "${itemToDelete?.name}" del carrito?`}
        onConfirm={() => {
          if (itemToDelete) removeItem(itemToDelete.variantId);
          setItemToDelete(null);
        }}
        onCancel={() => setItemToDelete(null)}
      />
    </div>
  );
}
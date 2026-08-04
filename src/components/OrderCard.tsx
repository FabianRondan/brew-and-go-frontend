import { Clock, ChefHat, CheckCircle2, PackageCheck, XCircle } from 'lucide-react';
import type { Order, OrderStatus } from '../types';

const STATUS_CONFIG: Record<OrderStatus, { label: string; color: string; icon: typeof Clock }> = {
  PENDIENTE: { label: 'Pendiente', color: 'bg-yellow-100 text-yellow-800 border-yellow-200', icon: Clock },
  PREPARANDO: { label: 'Preparando', color: 'bg-blue-100 text-blue-800 border-blue-200', icon: ChefHat },
  LISTO: { label: 'Listo', color: 'bg-green-100 text-green-800 border-green-200', icon: CheckCircle2 },
  ENTREGADO: { label: 'Entregado', color: 'bg-gray-100 text-gray-700 border-gray-200', icon: PackageCheck },
  CANCELADO: { label: 'Cancelado', color: 'bg-red-100 text-red-800 border-red-200', icon: XCircle },
};

const STEPS: OrderStatus[] = ['PENDIENTE', 'PREPARANDO', 'LISTO', 'ENTREGADO'];

export default function OrderCard({ order }: { order: Order }) {
  const config = STATUS_CONFIG[order.status];
  const Icon = config.icon;
  const currentStep = STEPS.indexOf(order.status);
  const isCancelled = order.status === 'CANCELADO';

  const date = new Date(order.createdAt).toLocaleString('es-PY', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-amber-100 overflow-hidden">
      <div className="p-5">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-xs text-amber-400 font-mono">#{order.id.slice(0, 8)}</p>
            <p className="text-xs text-amber-500 mt-0.5">{date}</p>
          </div>

          <span
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${config.color}`}
          >
            <Icon size={13} />
            {config.label}
          </span>
        </div>

        {/* Timeline de progreso */}
        {!isCancelled && (
          <div className="flex items-center mb-5">
            {STEPS.map((step, i) => (
              <div key={step} className="flex items-center flex-1 last:flex-none">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    i <= currentStep ? 'bg-amber-800' : 'bg-amber-100'
                  }`}
                >
                  {i <= currentStep && <div className="w-2 h-2 rounded-full bg-amber-50" />}
                </div>
                {i < STEPS.length - 1 && (
                  <div
                    className={`h-0.5 flex-1 transition-colors ${
                      i < currentStep ? 'bg-amber-800' : 'bg-amber-100'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        )}

        <div className="space-y-1.5 mb-4">
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between text-sm">
              <span className="text-amber-800">
                <span className="text-amber-500 font-medium">{item.quantity}×</span>{' '}
                {item.product?.name ?? 'Producto'}
                {item.variant ? (
                  <span className="text-amber-500"> · {item.variant.name}</span>
                ) : null}
              </span>
              <span className="text-amber-700 font-medium">
                ₲{(item.price * item.quantity).toLocaleString('es-PY')}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-amber-100">
          <span className="text-sm text-amber-600">Total</span>
          <span className="text-lg font-bold text-amber-900">
            ₲{order.total.toLocaleString('es-PY')}
          </span>
        </div>
      </div>
    </div>
  );
}
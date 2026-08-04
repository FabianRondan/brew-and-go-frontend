import { useState } from 'react';
import { Plus, Check } from 'lucide-react';
import type { Product } from '../types';

interface Props {
  product: Product;
  onAddToCart: (productId: string, variantId: string, quantity: number) => void;
}

export default function ProductCard({ product, onAddToCart }: Props) {
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0]?.id ?? ''
  );
  const [justAdded, setJustAdded] = useState(false);

  const selectedVariant = product.variants.find((v) => v.id === selectedVariantId);
  const outOfStock = !selectedVariant || selectedVariant.stock === 0;

  function handleAdd() {
    if (outOfStock) return;
    onAddToCart(product.id, selectedVariantId, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  }

  return (
    <div className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col border border-amber-100">
      <div className="relative h-44 bg-gradient-to-br from-amber-100 to-amber-200 overflow-hidden">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-4xl opacity-30">☕</span>
          </div>
        )}

        {selectedVariant && (
          <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-amber-900 text-sm font-semibold px-3 py-1 rounded-full shadow-sm">
            ₲{selectedVariant.price.toLocaleString('es-PY')}
          </span>
        )}

        {outOfStock && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-white text-amber-900 text-xs font-bold px-3 py-1.5 rounded-full">
              Sin stock
            </span>
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-amber-900 leading-tight">{product.name}</h3>
        <p className="text-sm text-amber-600 mt-1 flex-1 line-clamp-2">{product.description}</p>

        {product.variants.length > 0 && (
          <div className="mt-3 flex items-center gap-2">
            <select
              value={selectedVariantId}
              onChange={(e) => setSelectedVariantId(e.target.value)}
              className="flex-1 border border-amber-200 rounded-lg px-2 py-2 text-sm text-amber-900 bg-amber-50/50 focus:outline-none focus:ring-2 focus:ring-amber-400"
            >
              {product.variants.map((variant) => (
                <option key={variant.id} value={variant.id}>
                  {variant.name}
                </option>
              ))}
            </select>

            <button
              onClick={handleAdd}
              disabled={outOfStock}
              className={`shrink-0 w-10 h-10 rounded-lg flex items-center justify-center transition-all disabled:opacity-30 disabled:cursor-not-allowed ${
                justAdded
                  ? 'bg-green-600 text-white'
                  : 'bg-amber-900 text-amber-50 hover:bg-amber-800'
              }`}
              aria-label="Agregar al carrito"
            >
              {justAdded ? <Check size={18} /> : <Plus size={18} />}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
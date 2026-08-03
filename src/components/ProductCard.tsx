import { useState } from 'react';
import type { Product } from '../types';

interface Props {
  product: Product;
  onAddToCart: (productId: string, variantId: string, quantity: number) => void;
}

export default function ProductCard({ product, onAddToCart }: Props) {
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0]?.id ?? ''
  );

  const selectedVariant = product.variants.find((v) => v.id === selectedVariantId);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col">
      <div className="h-40 bg-amber-100 flex items-center justify-center text-amber-400">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
        ) : (
          <span className="text-sm">Sin imagen</span>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-amber-900">{product.name}</h3>
        <p className="text-sm text-amber-700 mt-1 flex-1">{product.description}</p>

        {product.variants.length > 0 && (
          <>
            <select
              value={selectedVariantId}
              onChange={(e) => setSelectedVariantId(e.target.value)}
              className="mt-3 border border-amber-200 rounded-lg px-2 py-1 text-sm"
            >
              {product.variants.map((variant) => (
                <option key={variant.id} value={variant.id}>
                  {variant.name} — ₲{variant.price.toLocaleString('es-PY')}
                </option>
              ))}
            </select>

            <button
              onClick={() => onAddToCart(product.id, selectedVariantId, 1)}
              disabled={!selectedVariant || selectedVariant.stock === 0}
              className="mt-3 bg-amber-900 text-amber-50 py-2 rounded-lg font-medium hover:bg-amber-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {selectedVariant && selectedVariant.stock === 0 ? 'Sin stock' : 'Agregar al carrito'}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
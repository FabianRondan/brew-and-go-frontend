import { useEffect, useState } from 'react';
import { getProducts, getCategories } from '../api/products';
import type { Product, Category } from '../types';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';

export default function Menu() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('TODAS');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadData() {
      try {
        const [productsData, categoriesData] = await Promise.all([
          getProducts(),
          getCategories(),
        ]);
        setProducts(productsData);
        setCategories(categoriesData);
      } catch (err) {
        setError('No se pudo cargar el menú. Verificá que el servidor esté corriendo.');
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

const { addItem } = useCart();

function handleAddToCart(productId: string, variantId: string, quantity: number) {
  const product = products.find((p) => p.id === productId);
  const variant = product?.variants.find((v) => v.id === variantId);

  if (!product || !variant) return;

  addItem({
    productId: product.id,
    productName: product.name,
    variantId: variant.id,
    variantName: variant.name,
    price: Number(variant.price),
    quantity,
    stock: variant.stock,
  });
}

  const filteredProducts =
    selectedCategory === 'TODAS'
      ? products
      : products.filter((p) => p.categoryId === selectedCategory);

  if (loading) {
    return <div className="text-center py-16 text-amber-700">Cargando menú...</div>;
  }

  if (error) {
    return <div className="text-center py-16 text-red-600">{error}</div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-amber-900 mb-6">Menú</h1>

      <div className="flex gap-2 mb-6 flex-wrap">
        <button
          onClick={() => setSelectedCategory('TODAS')}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
            selectedCategory === 'TODAS'
              ? 'bg-amber-900 text-amber-50'
              : 'bg-white text-amber-900 border border-amber-200'
          }`}
        >
          Todas
        </button>

        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              selectedCategory === cat.id
                ? 'bg-amber-900 text-amber-50'
                : 'bg-white text-amber-900 border border-amber-200'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {filteredProducts.length === 0 ? (
        <p className="text-amber-700">No hay productos en esta categoría.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
          ))}
        </div>
      )}
    </div>
  );
}
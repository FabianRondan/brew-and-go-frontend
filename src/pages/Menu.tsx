import { useEffect, useState } from 'react';
import { Search, Coffee } from 'lucide-react';
import { getProducts, getCategories } from '../api/products';
import type { Product, Category } from '../types';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';

export default function Menu() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('TODAS');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { addItem } = useCart();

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
      imageUrl: product.imageUrl,
    });
  }

  const filteredProducts = products
    .filter((p) => selectedCategory === 'TODAS' || p.categoryId === selectedCategory)
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  if (loading) {
    return (
      <div className="text-center py-24">
        <Coffee className="mx-auto text-amber-300 animate-pulse" size={40} />
        <p className="text-amber-700 mt-3">Cargando menú...</p>
      </div>
    );
  }

  if (error) {
    return <div className="text-center py-16 text-red-600">{error}</div>;
  }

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

        <div className="relative max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-amber-50">Nuestro menú</h1>
          <p className="text-amber-200 mt-1">Elegí tus favoritos y agregalos al carrito</p>

          <div className="relative mt-5 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-400" size={18} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar producto..."
              className="w-full bg-amber-50 text-amber-900 rounded-lg pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-amber-400 placeholder:text-amber-400"
            />z
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Categorías */}
        <div className="flex gap-2 mb-8 flex-wrap sticky top-0 bg-cream/95 backdrop-blur-sm py-3 z-10 -mx-4 px-4 sm:mx-0 sm:px-0">
          <button
            onClick={() => setSelectedCategory('TODAS')}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              selectedCategory === 'TODAS'
                ? 'bg-amber-900 text-amber-50 shadow-sm'
                : 'bg-white text-amber-900 border border-amber-200 hover:border-amber-400'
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
                  ? 'bg-amber-900 text-amber-50 shadow-sm'
                  : 'bg-white text-amber-900 border border-amber-200 hover:border-amber-400'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-16">
            <Coffee className="mx-auto text-amber-200" size={48} />
            <p className="text-amber-700 mt-3">No encontramos productos con esos filtros.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
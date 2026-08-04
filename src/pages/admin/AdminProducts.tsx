import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { getProducts, getCategories, createProduct, createVariant, createCategory } from '../../api/products';
import type { Product, Category } from '../../types';

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [variantName, setVariantName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');

  const [newCategoryName, setNewCategoryName] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const [productsData, categoriesData] = await Promise.all([getProducts(), getCategories()]);
      setProducts(productsData);
      setCategories(categoriesData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleCreateCategory(e: FormEvent) {
    e.preventDefault();
    if (!newCategoryName.trim()) return;

    try {
      await createCategory(newCategoryName);
      setNewCategoryName('');
      await loadData();
    } catch (err: any) {
      setError(err.response?.data?.error || 'Error al crear categoría');
    }
  }

  async function handleCreateProduct(e: FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!categoryId) {
      setError('Elegí una categoría');
      return;
    }

    try {
      const product = await createProduct({ name, description, categoryId });
      await createVariant(product.id, {
        name: variantName,
        price: Number(price),
        stock: Number(stock),
      });

      setSuccess(`Producto "${name}" creado con éxito`);
      setName('');
      setDescription('');
      setVariantName('');
      setPrice('');
      setStock('');
      await loadData();
    } catch (err: any) {
      setError(err.response?.data?.error || 'Error al crear el producto');
    }
  }

  if (loading) {
    return <div className="text-center py-8 text-amber-700">Cargando...</div>;
  }

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl shadow-sm p-4">
        <h3 className="font-semibold text-amber-900 mb-3">Nueva categoría</h3>
        <form onSubmit={handleCreateCategory} className="flex gap-2">
          <input
            type="text"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            placeholder="Ej: Postres"
            className="flex-1 border border-amber-200 rounded-lg px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="bg-amber-900 text-amber-50 px-4 py-2 rounded-lg text-sm font-medium hover:bg-amber-800"
          >
            Agregar
          </button>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-4">
        <h3 className="font-semibold text-amber-900 mb-3">Nuevo producto</h3>

        {error && (
          <div className="bg-red-50 text-red-700 text-sm px-3 py-2 rounded-lg mb-3">{error}</div>
        )}
        {success && (
          <div className="bg-green-50 text-green-700 text-sm px-3 py-2 rounded-lg mb-3">{success}</div>
        )}

        <form onSubmit={handleCreateProduct} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nombre del producto"
              required
              className="border border-amber-200 rounded-lg px-3 py-2 text-sm"
            />

            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              required
              className="border border-amber-200 rounded-lg px-3 py-2 text-sm"
            >
              <option value="">Elegí categoría</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Descripción"
            required
            rows={2}
            className="w-full border border-amber-200 rounded-lg px-3 py-2 text-sm"
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              value={variantName}
              onChange={(e) => setVariantName(e.target.value)}
              placeholder="Variante (ej: Grande)"
              required
              className="border border-amber-200 rounded-lg px-3 py-2 text-sm"
            />
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Precio"
              required
              min={0}
              className="border border-amber-200 rounded-lg px-3 py-2 text-sm"
            />
            <input
              type="number"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              placeholder="Stock"
              required
              min={0}
              className="border border-amber-200 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            className="bg-amber-900 text-amber-50 px-4 py-2 rounded-lg text-sm font-medium hover:bg-amber-800"
          >
            Crear producto
          </button>
        </form>
      </div>

      <div>
        <h3 className="font-semibold text-amber-900 mb-3">Productos existentes ({products.length})</h3>
        <div className="space-y-2">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-sm p-3 text-sm">
              <p className="font-medium text-amber-900">{product.name}</p>
              <p className="text-amber-600 text-xs">{product.category?.name}</p>
              <p className="text-amber-700 text-xs mt-1">
                {product.variants.map((v) => `${v.name}: ₲${v.price.toLocaleString('es-PY')}`).join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Tag, Type, FolderOpen, FileText, Link2, Layers, DollarSign, Boxes, Package, ImageOff, AlertTriangle } from 'lucide-react';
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
  const [imageUrl, setImageUrl] = useState('');
  const [variantName, setVariantName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');

  const [newCategoryName, setNewCategoryName] = useState('');
  const [categoryError, setCategoryError] = useState('');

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
    setCategoryError('');
    if (!newCategoryName.trim()) return;

    try {
      await createCategory(newCategoryName);
      setNewCategoryName('');
      await loadData();
    } catch (err: any) {
      setCategoryError(err.response?.data?.error || 'Error al crear categoría');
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
      const product = await createProduct({ name, description, categoryId, imageUrl: imageUrl || undefined });
      await createVariant(product.id, {
        name: variantName,
        price: Number(price),
        stock: Number(stock),
      });

      setSuccess(`Producto "${name}" creado con éxito`);
      setName('');
      setDescription('');
      setImageUrl('');
      setVariantName('');
      setPrice('');
      setStock('');
      await loadData();
    } catch (err: any) {
      setError(err.response?.data?.error || 'Error al crear el producto');
    }
  }

  if (loading) {
    return <div className="text-center py-12 text-amber-700">Cargando...</div>;
  }

  const totalVariants = products.reduce((sum, p) => sum + p.variants.length, 0);
  const lowStockCount = products.reduce(
    (sum, p) => sum + p.variants.filter((v) => v.stock === 0).length,
    0
  );

  return (
    <div>
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-amber-100 p-4">
          <p className="text-xs text-amber-500 font-medium">Productos</p>
          <p className="text-2xl font-bold text-amber-900 mt-1">{products.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-amber-100 p-4">
          <p className="text-xs text-amber-500 font-medium">Categorías</p>
          <p className="text-2xl font-bold text-amber-900 mt-1">{categories.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-amber-100 p-4">
          <p className="text-xs text-amber-500 font-medium">Variantes</p>
          <p className="text-2xl font-bold text-amber-900 mt-1">{totalVariants}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-amber-100 p-4">
          <p className="text-xs text-amber-500 font-medium">Sin stock</p>
          <p className={`text-2xl font-bold mt-1 ${lowStockCount > 0 ? 'text-red-600' : 'text-amber-900'}`}>
            {lowStockCount}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Columna de formularios */}
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-white rounded-2xl shadow-sm border border-amber-100 p-5">
            <h3 className="flex items-center gap-2 font-semibold text-amber-900 mb-3">
              <Tag size={16} />
              Nueva categoría
            </h3>

            {categoryError && (
              <div className="bg-red-50 text-red-700 text-sm px-3 py-2 rounded-lg mb-3">{categoryError}</div>
            )}

            <form onSubmit={handleCreateCategory} className="flex gap-2">
              <input
                type="text"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="Ej: Postres"
                className="flex-1 border border-amber-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
              <button
                type="submit"
                className="bg-amber-900 text-amber-50 px-4 py-2 rounded-lg text-sm font-medium hover:bg-amber-800 transition shrink-0"
              >
                Agregar
              </button>
            </form>

            {categories.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {categories.map((cat) => (
                  <span
                    key={cat.id}
                    className="bg-amber-50 text-amber-700 text-xs px-2.5 py-1 rounded-full border border-amber-100"
                  >
                    {cat.name}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-amber-100 p-5 lg:sticky lg:top-20">
            <h3 className="flex items-center gap-2 font-semibold text-amber-900 mb-4">
              <Package size={16} />
              Nuevo producto
            </h3>

            {error && (
              <div className="bg-red-50 text-red-700 text-sm px-3 py-2 rounded-lg mb-3">{error}</div>
            )}
            {success && (
              <div className="bg-green-50 text-green-700 text-sm px-3 py-2 rounded-lg mb-3">{success}</div>
            )}

            <form onSubmit={handleCreateProduct} className="space-y-3.5">
              <div>
                <label className="flex items-center gap-1.5 text-xs font-medium text-amber-700 mb-1">
                  <Type size={12} />
                  Nombre
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej: Cappuccino"
                  required
                  className="w-full border border-amber-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-medium text-amber-700 mb-1">
                  <FolderOpen size={12} />
                  Categoría
                </label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  required
                  className="w-full border border-amber-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                >
                  <option value="">Elegí categoría</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-medium text-amber-700 mb-1">
                  <FileText size={12} />
                  Descripción
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Breve descripción del producto"
                  required
                  rows={2}
                  className="w-full border border-amber-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none"
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-medium text-amber-700 mb-1">
                  <Link2 size={12} />
                  URL de imagen (opcional)
                </label>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full border border-amber-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="flex items-center gap-1 text-xs font-medium text-amber-700 mb-1">
                    <Layers size={12} />
                    Variante
                  </label>
                  <input
                    type="text"
                    value={variantName}
                    onChange={(e) => setVariantName(e.target.value)}
                    placeholder="Grande"
                    required
                    className="w-full border border-amber-200 rounded-lg px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-1 text-xs font-medium text-amber-700 mb-1">
                    <DollarSign size={12} />
                    Precio
                  </label>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="0"
                    required
                    min={0}
                    className="w-full border border-amber-200 rounded-lg px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-1 text-xs font-medium text-amber-700 mb-1">
                    <Boxes size={12} />
                    Stock
                  </label>
                  <input
                    type="number"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    placeholder="0"
                    required
                    min={0}
                    className="w-full border border-amber-200 rounded-lg px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-amber-900 text-amber-50 py-2.5 rounded-lg text-sm font-medium hover:bg-amber-800 transition"
              >
                Crear producto
              </button>
            </form>
          </div>
        </div>

        {/* Columna de listado */}
        <div className="lg:col-span-3">
          <h3 className="flex items-center gap-2 font-semibold text-amber-900 mb-4">
            <Package size={16} />
            Productos existentes
            <span className="text-amber-400 font-normal">({products.length})</span>
          </h3>

          {products.length === 0 ? (
            <div className="bg-white rounded-2xl border border-amber-100 py-14 px-6 text-center">
              <Package className="mx-auto text-amber-200" size={40} />
              <p className="text-amber-700 mt-3">Todavía no cargaste productos.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {products.map((product) => {
                const hasOutOfStock = product.variants.some((v) => v.stock === 0);

                return (
                  <div
                    key={product.id}
                    className="group bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-amber-100 overflow-hidden flex"
                  >
                    <div className="w-24 shrink-0 bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center overflow-hidden">
                      {product.imageUrl ? (
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <ImageOff className="text-amber-400/60" size={22} />
                      )}
                    </div>

                    <div className="p-3 flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-medium text-amber-900 truncate">{product.name}</p>
                        {hasOutOfStock && (
                          <AlertTriangle size={14} className="text-red-400 shrink-0 mt-0.5" />
                        )}
                      </div>
                      <span className="inline-block text-xs text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full mt-1">
                        {product.category?.name}
                      </span>

                      <div className="mt-2 space-y-1">
                        {product.variants.map((v) => (
                          <div key={v.id} className="flex justify-between items-center text-xs">
                            <span className="text-amber-600">{v.name}</span>
                            <div className="flex items-center gap-1.5">
                              {v.stock === 0 ? (
                                <span className="text-red-600 bg-red-50 px-1.5 py-0.5 rounded text-[10px] font-medium">
                                  Sin stock
                                </span>
                              ) : v.stock <= 5 ? (
                                <span className="text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded text-[10px] font-medium">
                                  {v.stock} u.
                                </span>
                              ) : null}
                              <span className="font-semibold text-amber-900">
                                ₲{Number(v.price).toLocaleString('es-PY')}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
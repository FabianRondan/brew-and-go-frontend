import { Link } from 'react-router-dom';
import { Coffee, ShoppingCart, User, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-amber-900 text-amber-50 shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold">
          <Coffee size={24} />
          brew&go
        </Link>

        <div className="flex items-center gap-6">
          <Link to="/menu" className="hover:text-amber-200 transition">
            Menú
          </Link>

          {user && (
            <Link to="/mis-pedidos" className="hover:text-amber-200 transition">
              Mis pedidos
            </Link>
          )}

          {(user?.role === 'ADMIN' || user?.role === 'EMPLEADO') && (
            <Link to="/admin" className="hover:text-amber-200 transition">
              Panel admin
            </Link>
          )}

          <Link to="/carrito" className="hover:text-amber-200 transition">
            <ShoppingCart size={22} />
          </Link>

          {user ? (
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 text-sm">
                <User size={18} />
                {user.name}
              </span>
              <button
                onClick={logout}
                className="hover:text-amber-200 transition"
                aria-label="Cerrar sesión"
              >
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="bg-amber-50 text-amber-900 px-4 py-1.5 rounded-lg font-medium hover:bg-amber-100 transition"
            >
              Ingresar
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
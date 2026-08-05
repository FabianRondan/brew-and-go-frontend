import { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Coffee, ShoppingCart, User, LogOut, Menu, X, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import ConfirmModal from './ConfirmModal';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  function handleLogout() {
    logout();
    setUserMenuOpen(false);
    setMobileOpen(false);
    setShowLogoutConfirm(false);
    navigate('/');
  }

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition ${
      isActive ? 'bg-amber-800 text-amber-50' : 'text-amber-100 hover:bg-amber-800/60'
    }`;

  return (
    <nav className="bg-amber-900 sticky top-0 z-50 shadow-md">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-amber-50 shrink-0">
            <Coffee size={24} />
            brew&go
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            <NavLink to="/menu" className={linkClass}>
              Menú
            </NavLink>
            {user && (
              <NavLink to="/mis-pedidos" className={linkClass}>
                Mis pedidos
              </NavLink>
            )}
            {user && (
              <NavLink to="/reservas" className={linkClass}>
                Reservas
              </NavLink>
            )}
            {(user?.role === 'ADMIN' || user?.role === 'EMPLEADO') && (
              <NavLink to="/admin" className={linkClass}>
                Panel admin
              </NavLink>
            )}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/carrito"
              className="relative p-2 rounded-lg text-amber-100 hover:bg-amber-800/60 transition"
            >
              <ShoppingCart size={20} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold rounded-full h-4.5 w-4.5 min-w-[18px] h-[18px] flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen((v) => !v)}
                  className="flex items-center gap-1.5 pl-2 pr-1 py-1.5 rounded-lg text-amber-50 hover:bg-amber-800/60 transition"
                >
                  <div className="w-7 h-7 rounded-full bg-amber-100 text-amber-900 flex items-center justify-center text-xs font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm font-medium max-w-[100px] truncate">{user.name}</span>
                  <ChevronDown size={14} className={`transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {userMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setUserMenuOpen(false)} />
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg py-1.5 z-20 border border-amber-100">
                      <div className="px-4 py-2 border-b border-amber-50">
                        <p className="text-sm font-medium text-amber-900 truncate">{user.name}</p>
                        <p className="text-xs text-amber-500 truncate">{user.email}</p>
                      </div>
                      <button
                        onClick={() => setShowLogoutConfirm(true)}
                        className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition"
                      >
                        <LogOut size={15} />
                        Cerrar sesión
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="bg-amber-50 text-amber-900 px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-amber-100 transition"
              >
                Ingresar
              </Link>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden p-2 text-amber-50"
            aria-label="Menú"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-amber-900 border-t border-amber-800 px-4 py-3 space-y-1">
          <NavLink to="/menu" className={linkClass} onClick={() => setMobileOpen(false)}>
            Menú
          </NavLink>
          {user && (
            <NavLink to="/mis-pedidos" className={linkClass} onClick={() => setMobileOpen(false)}>
              Mis pedidos
            </NavLink>
          )}
          {user && (
            <NavLink to="/reservas" className={linkClass} onClick={() => setMobileOpen(false)}>
              Reservas
            </NavLink>
          )}
          {(user?.role === 'ADMIN' || user?.role === 'EMPLEADO') && (
            <NavLink to="/admin" className={linkClass} onClick={() => setMobileOpen(false)}>
              Panel admin
            </NavLink>
          )}
          <NavLink to="/carrito" className={linkClass} onClick={() => setMobileOpen(false)}>
            Carrito {itemCount > 0 ? `(${itemCount})` : ''}
          </NavLink>

          <div className="pt-2 mt-2 border-t border-amber-800">
            {user ? (
              <div className="space-y-1">
                <div className="px-3 py-1 flex items-center gap-2 text-amber-100">
                  <User size={16} />
                  <span className="text-sm">{user.name}</span>
                </div>
                <button
                  onClick={() => setShowLogoutConfirm(true)}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-red-300 hover:bg-amber-800/60"
                >
                  <LogOut size={15} />
                  Cerrar sesión
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="block bg-amber-50 text-amber-900 text-center px-4 py-2 rounded-lg text-sm font-medium"
              >
                Ingresar
              </Link>
            )}
          </div>
        </div>
      )}

      <ConfirmModal
        open={showLogoutConfirm}
        title="Cerrar sesión"
        message="¿Seguro que querés salir de tu cuenta?"
        confirmLabel="Cerrar sesión"
        onConfirm={handleLogout}
        onCancel={() => setShowLogoutConfirm(false)}
      />
    </nav>
  );
}
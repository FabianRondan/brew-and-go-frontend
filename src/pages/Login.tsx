import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Coffee, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/');
    } catch (err: any) {
      const message = err.response?.data?.error || 'Error al iniciar sesión';
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[calc(100vh-64px)] grid grid-cols-1 lg:grid-cols-2">
      {/* Panel de imagen */}
      <div className="hidden lg:block relative">
        <img
          src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=80"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-amber-950/90 via-amber-950/30 to-amber-950/10" />

        <div className="relative h-full flex flex-col justify-end p-10 text-amber-50">
          <Coffee size={36} className="mb-4" />
          <h2 className="text-3xl font-bold mb-2">Bienvenido de nuevo</h2>
          <p className="text-amber-200 max-w-sm">
            Ingresá para hacer tu pedido, seguir tus compras y reservar tu mesa favorita.
          </p>
        </div>
      </div>

      {/* Panel de formulario */}
      <div className="flex items-center justify-center px-4 py-16 bg-cream">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-2 text-2xl font-bold text-amber-900 mb-8 justify-center">
            <Coffee size={26} />
            brew&go
          </div>

          <h1 className="text-2xl font-bold text-amber-900 mb-1">Ingresar</h1>
          <p className="text-amber-600 text-sm mb-6">Ingresá tus datos para continuar</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-50 text-red-700 text-sm px-4 py-2.5 rounded-lg">{error}</div>
            )}

            <div>
              <label className="block text-sm font-medium text-amber-900 mb-1.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-400" size={17} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="tu@email.com"
                  className="w-full border border-amber-200 rounded-lg pl-10 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-amber-900 mb-1.5">Contraseña</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-400" size={17} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full border border-amber-200 rounded-lg pl-10 pr-10 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-amber-400 hover:text-amber-600"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-amber-900 text-amber-50 py-2.5 rounded-lg font-medium hover:bg-amber-800 transition disabled:opacity-50 mt-2"
            >
              {loading ? 'Ingresando...' : 'Ingresar'}
            </button>

            <p className="text-sm text-center text-amber-600">
              ¿No tenés cuenta?{' '}
              <Link to="/registro" className="font-medium text-amber-900 underline">
                Registrate
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
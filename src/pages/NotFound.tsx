import { Link } from 'react-router-dom';
import { Coffee, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 bg-cream">
      <div className="text-center">
        <div className="w-20 h-20 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-5">
          <Coffee className="text-amber-600" size={36} />
        </div>
        <h1 className="text-6xl font-bold text-amber-900 mb-2">404</h1>
        <p className="text-amber-700 mb-1">Esta página se nos derramó por el camino.</p>
        <p className="text-amber-500 text-sm mb-8">No encontramos lo que buscabas.</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-amber-900 text-amber-50 px-6 py-2.5 rounded-lg font-medium hover:bg-amber-800 transition"
        >
          <Home size={16} />
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
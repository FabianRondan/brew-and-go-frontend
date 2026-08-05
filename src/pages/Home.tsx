import { Link } from 'react-router-dom';
import { Coffee, Clock, MapPin, Star } from 'lucide-react';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[480px] flex items-center justify-center text-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=80"
          alt="Cafetería brew&go"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-amber-950/60" />

        <div className="relative z-10 px-4">
          <h1 className="text-5xl font-bold text-amber-50 mb-4">brew&go</h1>
          <p className="text-lg text-amber-100 mb-8 max-w-xl mx-auto">
            Café de especialidad, comida casera y buena onda. Pedí online o reservá tu mesa.
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/menu"
              className="bg-amber-50 text-amber-900 px-6 py-3 rounded-lg font-medium hover:bg-amber-100 transition"
            >
              Ver el menú
            </Link>
            <Link
              to="/reservas"
              className="bg-transparent border-2 border-amber-50 text-amber-50 px-6 py-3 rounded-lg font-medium hover:bg-amber-50 hover:text-amber-900 transition"
            >
              Reservar mesa
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div>
            <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Coffee className="text-amber-800" size={26} />
            </div>
            <h3 className="font-semibold text-amber-900 mb-1">Café de especialidad</h3>
            <p className="text-sm text-amber-700">
              Granos seleccionados, tostados en pequeños lotes cada semana.
            </p>
          </div>

          <div>
            <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Clock className="text-amber-800" size={26} />
            </div>
            <h3 className="font-semibold text-amber-900 mb-1">Pedí y retirá rápido</h3>
            <p className="text-sm text-amber-700">
              Hacé tu pedido online y te avisamos cuando esté listo.
            </p>
          </div>

          <div>
            <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <MapPin className="text-amber-800" size={26} />
            </div>
            <h3 className="font-semibold text-amber-900 mb-1">Reservá tu mesa</h3>
            <p className="text-sm text-amber-700">
              Elegí día y horario, nosotros te guardamos el lugar.
            </p>
          </div>
        </div>
      </section>

      {/* Destacado */}
      <section className="bg-cream-dark py-14">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <img
            src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=800&q=80"
            alt="Café con leche"
            className="rounded-2xl shadow-lg w-full h-72 object-cover"
          />

          <div>
            <div className="flex items-center gap-1 text-amber-500 mb-2">
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
            </div>
            <h2 className="text-2xl font-bold text-amber-900 mb-3">
              Hecho con dedicación, todos los días
            </h2>
            <p className="text-amber-700 mb-6">
              Desde el primer café de la mañana hasta la última mesa de la noche, cuidamos cada
              detalle para que tu visita sea siempre una buena experiencia.
            </p>
            <Link
              to="/menu"
              className="inline-block bg-amber-900 text-amber-50 px-6 py-2.5 rounded-lg font-medium hover:bg-amber-800 transition"
            >
              Explorar el menú
            </Link>
          </div>
        </div>
      </section>
        <Footer />
    </div>
  );
}
import { Coffee, MapPin, Clock, Mail, ArrowRight } from 'lucide-react';
import { FaInstagram, FaFacebookF } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-amber-950 to-[#1a0f08] text-amber-200">
      <div className="border-b border-amber-900/60">
        <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-amber-50 text-xl font-semibold tracking-tight">
              Sumate a la comunidad brew&go
            </h3>
            <p className="text-amber-400/70 text-sm mt-1">
              Novedades, lanzamientos y promociones exclusivas.
            </p>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="flex w-full md:w-auto max-w-sm">
            <input
              type="email"
              placeholder="tu@email.com"
              className="flex-1 bg-amber-950/60 border border-amber-800 rounded-l-full px-5 py-2.5 text-sm text-amber-50 placeholder:text-amber-500 focus:outline-none focus:border-amber-500 transition"
            />
            <button className="bg-amber-500 hover:bg-amber-400 text-amber-950 rounded-r-full px-4 flex items-center justify-center transition">
              <ArrowRight size={17} />
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-full border border-amber-600 flex items-center justify-center">
              <Coffee size={17} className="text-amber-400" />
            </div>
            <span className="text-amber-50 text-lg font-semibold tracking-tight">brew&go</span>
          </div>
          <p className="text-sm text-amber-400/70 leading-relaxed">
            Café de especialidad, comida casera y buena onda, en el corazón de Asunción.
          </p>
        </div>

        <div>
          <h4 className="text-amber-50 text-xs font-semibold mb-4 uppercase tracking-[0.15em] relative inline-block">
            Explorar
            <span className="absolute -bottom-2 left-0 w-6 h-px bg-amber-500" />
          </h4>
          <ul className="space-y-2.5 text-sm mt-5">
            <li><Link to="/menu" className="text-amber-300/80 hover:text-amber-50 transition">Menú</Link></li>
            <li><Link to="/reservas" className="text-amber-300/80 hover:text-amber-50 transition">Reservar mesa</Link></li>
            <li><Link to="/login" className="text-amber-300/80 hover:text-amber-50 transition">Ingresar</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-amber-50 text-xs font-semibold mb-4 uppercase tracking-[0.15em] relative inline-block">
            Horarios
            <span className="absolute -bottom-2 left-0 w-6 h-px bg-amber-500" />
          </h4>
          <ul className="space-y-2.5 text-sm mt-5 text-amber-300/80">
            <li className="flex items-center gap-2">
              <Clock size={13} className="text-amber-500 shrink-0" />
              Lunes a Viernes — 7:00 a 20:00
            </li>
            <li className="flex items-center gap-2">
              <Clock size={13} className="text-amber-500 shrink-0" />
              Sábado y Domingo — 8:00 a 22:00
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-amber-50 text-xs font-semibold mb-4 uppercase tracking-[0.15em] relative inline-block">
            Contacto
            <span className="absolute -bottom-2 left-0 w-6 h-px bg-amber-500" />
          </h4>
          <ul className="space-y-2.5 text-sm mt-5 text-amber-300/80">
            <li className="flex items-center gap-2">
              <MapPin size={13} className="text-amber-500 shrink-0" />
              Asunción, Paraguay
            </li>
            <li className="flex items-center gap-2">
              <Mail size={13} className="text-amber-500 shrink-0" />
              hola@brewandgo.com
            </li>
          </ul>
          <div className="flex gap-2.5 mt-5">
            
            <a href="https://instagram.com/n_fabiann"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-amber-800 flex items-center justify-center text-amber-400 hover:bg-amber-500 hover:text-amber-950 hover:border-amber-500 transition"
            >
              <FaInstagram size={15} />
            </a>
            
            <a  href="https://facebook.com/fabian.shaggy.3"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-amber-800 flex items-center justify-center text-amber-400 hover:bg-amber-500 hover:text-amber-950 hover:border-amber-500 transition"
            >
              <FaFacebookF size={14} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-amber-900/60">
        <div className="max-w-6xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-amber-500/70">
          <span>© {new Date().getFullYear()} brew&go. Todos los derechos reservados.</span>
          <span>Proyecto de portfolio desarrollado por Nelson Fabián Rondán</span>
        </div>
      </div>
    </footer>
  );
}
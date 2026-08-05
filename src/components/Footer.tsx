import { Coffee, AtSign, Share2, MapPin, Clock, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-amber-950 text-amber-200">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 text-xl font-bold text-amber-50 mb-3">
            <Coffee size={22} />
            brew&go
          </div>
          <p className="text-sm text-amber-300/80 leading-relaxed">
            Café de especialidad, comida casera y buena onda, en el corazón de Asunción.
          </p>
        </div>

        <div>
          <h4 className="text-amber-50 font-semibold mb-3 text-sm uppercase tracking-wide">Explorar</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/menu" className="hover:text-amber-50 transition">Menú</Link></li>
            <li><Link to="/reservas" className="hover:text-amber-50 transition">Reservar mesa</Link></li>
            <li><Link to="/login" className="hover:text-amber-50 transition">Ingresar</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-amber-50 font-semibold mb-3 text-sm uppercase tracking-wide">Horarios</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <Clock size={14} />
              Lun a Vie: 7:00 - 20:00
            </li>
            <li className="flex items-center gap-2">
              <Clock size={14} />
              Sáb y Dom: 8:00 - 22:00
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-amber-50 font-semibold mb-3 text-sm uppercase tracking-wide">Contacto</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <MapPin size={14} />
              Asunción, Paraguay
            </li>
            <li className="flex items-center gap-2">
              <Mail size={14} />
              hola@brewandgo.com
            </li>
          </ul>
          <div className="flex gap-3 mt-4">
  <a href="#" className="w-8 h-8 rounded-full bg-amber-900 flex items-center justify-center hover:bg-amber-800 transition">
    <AtSign size={15} />
  </a>
  <a href="#" className="w-8 h-8 rounded-full bg-amber-900 flex items-center justify-center hover:bg-amber-800 transition">
    <Share2 size={15} />
  </a>
</div>
        </div>
      </div>

      <div className="border-t border-amber-900 py-4 text-center text-xs text-amber-400">
        © {new Date().getFullYear()} brew&go — Proyecto de portfolio desarrollado por Nelson Fabián Rondán
      </div>
    </footer>
  );
}
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { CalendarDays, Users, Armchair, Clock, CalendarX } from 'lucide-react';
import { getTables, createReservation, getMyReservations } from '../api/reservations';
import type { Table, Reservation } from '../types';

const STATUS_CONFIG: Record<string, { label: string; badge: string; bar: string }> = {
  PENDIENTE: { label: 'Pendiente', badge: 'bg-yellow-100 text-yellow-800', bar: 'bg-yellow-400' },
  CONFIRMADA: { label: 'Confirmada', badge: 'bg-green-100 text-green-800', bar: 'bg-green-500' },
  CANCELADA: { label: 'Cancelada', badge: 'bg-red-100 text-red-800', bar: 'bg-red-400' },
  COMPLETADA: { label: 'Completada', badge: 'bg-gray-100 text-gray-700', bar: 'bg-gray-400' },
};

export default function Reservations() {
  const [tables, setTables] = useState<Table[]>([]);
  const [myReservations, setMyReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  const [tableId, setTableId] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [people, setPeople] = useState('2');

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const [tablesData, reservationsData] = await Promise.all([
        getTables(),
        getMyReservations(),
      ]);
      setTables(tablesData);
      setMyReservations(
        reservationsData.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      );
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!tableId || !date || !time) {
      setError('Completá todos los campos');
      return;
    }

    const isoDate = new Date(`${date}T${time}:00`).toISOString();

    setSubmitting(true);
    try {
      await createReservation(tableId, isoDate, Number(people));
      setSuccess('¡Reserva creada con éxito!');
      setTableId('');
      setDate('');
      setTime('');
      setPeople('2');
      await loadData();
    } catch (err: any) {
      setError(err.response?.data?.error || 'Error al crear la reserva');
    } finally {
      setSubmitting(false);
    }
  }

  const today = new Date().toISOString().split('T')[0];
  const now = new Date();
  const upcoming = myReservations.filter((r) => new Date(r.date) >= now);
  const past = myReservations.filter((r) => new Date(r.date) < now);

  function ReservationCard({ r }: { r: Reservation }) {
    const config = STATUS_CONFIG[r.status] ?? STATUS_CONFIG.PENDIENTE;
    const d = new Date(r.date);

    return (
      <div className="bg-white rounded-xl shadow-sm border border-amber-100 overflow-hidden flex">
        <div className={`w-1.5 shrink-0 ${config.bar}`} />
        <div className="flex items-center gap-4 p-4 flex-1">
          <div className="w-14 h-14 rounded-xl bg-amber-50 border border-amber-100 flex flex-col items-center justify-center shrink-0">
            <span className="text-[10px] font-bold text-amber-500 uppercase leading-none">
              {d.toLocaleDateString('es-PY', { month: 'short' })}
            </span>
            <span className="text-xl font-bold text-amber-900 leading-tight">{d.getDate()}</span>
          </div>

          <div className="flex-1 min-w-0">
            <p className="font-semibold text-amber-900">Mesa {r.table?.number}</p>
            <div className="flex items-center gap-3 text-sm text-amber-500 mt-0.5">
              <span className="flex items-center gap-1">
                <Clock size={13} />
                {d.toLocaleTimeString('es-PY', { hour: '2-digit', minute: '2-digit' })}
              </span>
              <span className="flex items-center gap-1">
                <Users size={13} />
                {r.people}
              </span>
            </div>
          </div>

          <span className={`shrink-0 px-3 py-1 rounded-full text-xs font-semibold ${config.badge}`}>
            {config.label}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header con imagen */}
      <div className="relative py-14 px-4 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1600&q=80"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-amber-950/80 to-amber-900/70" />

        <div className="relative max-w-3xl mx-auto flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-amber-50/15 backdrop-blur-sm flex items-center justify-center shrink-0">
            <Armchair size={22} className="text-amber-50" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-amber-50">Reservar mesa</h1>
            <p className="text-amber-200 text-sm mt-0.5">Elegí mesa, fecha y horario para tu visita</p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-b from-cream-dark to-cream min-h-[60vh]">
        <div className="max-w-3xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Formulario */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-md border border-amber-100 p-5 lg:sticky lg:top-20">
              <h2 className="font-semibold text-amber-900 mb-4">Nueva reserva</h2>

              {error && (
                <div className="bg-red-50 text-red-700 text-sm px-3 py-2 rounded-lg mb-3">{error}</div>
              )}
              {success && (
                <div className="bg-green-50 text-green-700 text-sm px-3 py-2 rounded-lg mb-3">{success}</div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="flex items-center gap-1.5 text-sm font-medium text-amber-900 mb-1.5">
                    <Armchair size={14} />
                    Mesa
                  </label>
                  <select
                    value={tableId}
                    onChange={(e) => setTableId(e.target.value)}
                    className="w-full border border-amber-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                  >
                    <option value="">Elegí una mesa</option>
                    {tables.map((table) => (
                      <option key={table.id} value={table.id}>
                        Mesa {table.number} · hasta {table.capacity} personas
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="flex items-center gap-1.5 text-sm font-medium text-amber-900 mb-1.5">
                      <CalendarDays size={14} />
                      Fecha
                    </label>
                    <input
                      type="date"
                      value={date}
                      min={today}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full border border-amber-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-1.5 text-sm font-medium text-amber-900 mb-1.5">
                      <Clock size={14} />
                      Hora
                    </label>
                    <input
                      type="time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full border border-amber-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-sm font-medium text-amber-900 mb-1.5">
                    <Users size={14} />
                    Personas
                  </label>
                  <input
                    type="number"
                    value={people}
                    onChange={(e) => setPeople(e.target.value)}
                    min={1}
                    className="w-full border border-amber-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-amber-900 text-amber-50 py-2.5 rounded-lg font-medium hover:bg-amber-800 transition disabled:opacity-50"
                >
                  {submitting ? 'Reservando...' : 'Confirmar reserva'}
                </button>
              </form>
            </div>
          </div>

          {/* Lista de reservas */}
          <div className="lg:col-span-3 space-y-6">
            {loading ? (
              <p className="text-amber-700 text-sm">Cargando...</p>
            ) : myReservations.length === 0 ? (
              <div className="bg-white rounded-2xl border border-amber-100 shadow-sm py-14 px-6 text-center">
                <CalendarX className="mx-auto text-amber-200" size={40} />
                <p className="text-amber-700 mt-3">Todavía no tenés reservas.</p>
              </div>
            ) : (
              <>
                {upcoming.length > 0 && (
                  <div>
                    <h2 className="font-semibold text-amber-900 mb-3">
                      Próximas <span className="text-amber-400 font-normal">({upcoming.length})</span>
                    </h2>
                    <div className="space-y-3">
                      {upcoming.map((r) => (
                        <ReservationCard key={r.id} r={r} />
                      ))}
                    </div>
                  </div>
                )}

                {past.length > 0 && (
                  <div>
                    <h2 className="font-semibold text-amber-900 mb-3">
                      Pasadas <span className="text-amber-400 font-normal">({past.length})</span>
                    </h2>
                    <div className="space-y-3 opacity-60">
                      {past.map((r) => (
                        <ReservationCard key={r.id} r={r} />
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
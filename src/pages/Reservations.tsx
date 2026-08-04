import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { getTables, createReservation, getMyReservations } from '../api/reservations';
import type { Table, Reservation } from '../types';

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
      setMyReservations(reservationsData);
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

  if (loading) {
    return <div className="text-center py-16 text-amber-700">Cargando...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-amber-900 mb-6">Reservar mesa</h1>

      {error && (
        <div className="bg-red-50 text-red-700 text-sm px-4 py-2 rounded-lg mb-4">{error}</div>
      )}
      {success && (
        <div className="bg-green-50 text-green-700 text-sm px-4 py-2 rounded-lg mb-4">{success}</div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-6 space-y-4 mb-8">
        <div>
          <label className="block text-sm font-medium text-amber-900 mb-1">Mesa</label>
          <select
            value={tableId}
            onChange={(e) => setTableId(e.target.value)}
            className="w-full border border-amber-200 rounded-lg px-3 py-2"
          >
            <option value="">Elegí una mesa</option>
            {tables.map((table) => (
              <option key={table.id} value={table.id}>
                Mesa {table.number} (hasta {table.capacity} personas)
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-amber-900 mb-1">Fecha</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full border border-amber-200 rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-amber-900 mb-1">Hora</label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full border border-amber-200 rounded-lg px-3 py-2"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-amber-900 mb-1">Personas</label>
          <input
            type="number"
            value={people}
            onChange={(e) => setPeople(e.target.value)}
            min={1}
            className="w-full border border-amber-200 rounded-lg px-3 py-2"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-amber-900 text-amber-50 py-2 rounded-lg font-medium hover:bg-amber-800 transition disabled:opacity-50"
        >
          {submitting ? 'Reservando...' : 'Reservar'}
        </button>
      </form>

      <h2 className="text-xl font-semibold text-amber-900 mb-3">Mis reservas</h2>

      {myReservations.length === 0 ? (
        <p className="text-amber-700">No tenés reservas todavía.</p>
      ) : (
        <div className="space-y-2">
          {myReservations.map((r) => (
            <div key={r.id} className="bg-white rounded-lg shadow-sm p-3 flex justify-between items-center">
              <div>
                <p className="font-medium text-amber-900">
                  Mesa {r.table?.number} — {r.people} personas
                </p>
                <p className="text-sm text-amber-600">
                  {new Date(r.date).toLocaleString('es-PY', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
              <span className="text-xs px-3 py-1 rounded-full bg-amber-100 text-amber-800">
                {r.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
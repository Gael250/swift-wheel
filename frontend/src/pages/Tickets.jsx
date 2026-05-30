import { useEffect, useState } from 'react'
import api from '../api'
import { Link } from 'react-router-dom'

function Tickets() {
  const [tickets, setTickets] = useState([])
  const [schedules, setSchedules] = useState([])
  const [form, setForm] = useState({ customer_name: '', sch_id: '', seat_number: '' })
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetchAll()
    api.get('/schedules').then(r => setSchedules(r.data))
  }, [])

  const fetchAll = async () => {
    const res = await api.get('/tickets')
    setTickets(res.data)
  }

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async e => {
    e.preventDefault()
    const res = await api.post('/tickets', form)
    setMessage(res.data.message)
    setForm({ customer_name: '', sch_id: '', seat_number: '' })
    fetchAll()
  }

  const remove = async (id) => {
    await api.delete(`/tickets/${id}`)
    fetchAll()
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white px-4 py-8">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold">🎫 Book a Ticket</h1>
          <Link to="/dashboard" className="text-sm text-blue-400 hover:underline">← Dashboard</Link>
        </div>

        {/* Message */}
        {message && (
          <p className={`text-sm mb-4 ${message === 'Ticket booked successfully' ? 'text-green-400' : 'text-red-400'}`}>
            {message}
          </p>
        )}

        {/* Form */}
        <form onSubmit={submit} className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-8 space-y-4">
          <h2 className="font-semibold text-gray-300">New Booking</h2>

          <input
            name="customer_name" placeholder="Customer Name"
            value={form.customer_name} onChange={handle} required
            className="w-full bg-gray-800 text-white placeholder-gray-500 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
          />

          <select name="sch_id" value={form.sch_id} onChange={handle} required
            className="w-full bg-gray-800 text-white border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500">
            <option value="">Select Schedule</option>
            {schedules.map(s => (
              <option key={s.sch_id} value={s.sch_id}>
                {s.source} → {s.destination} | {new Date(s.departure_time).toLocaleString()} | {s.price} RWF
              </option>
            ))}
          </select>

          <input
            name="seat_number" type="number" placeholder="Seat Number"
            value={form.seat_number} onChange={handle} required
            className="w-full bg-gray-800 text-white placeholder-gray-500 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
          />

          <button className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-xl font-semibold transition">
            Book Ticket
          </button>
        </form>

        {/* Table */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-800 text-gray-400">
              <tr>
                <th className="px-4 py-3 text-left">#</th>
                <th className="px-4 py-3 text-left">Customer</th>
                <th className="px-4 py-3 text-left">Route</th>
                <th className="px-4 py-3 text-left">Bus</th>
                <th className="px-4 py-3 text-left">Seat</th>
                <th className="px-4 py-3 text-left">Departure</th>
                <th className="px-4 py-3 text-left">Price</th>
                <th className="px-4 py-3 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((t, i) => (
                <tr key={t.ticket_id} className="border-t border-gray-800 hover:bg-gray-800 transition">
                  <td className="px-4 py-3">{i + 1}</td>
                  <td className="px-4 py-3">{t.customer_name}</td>
                  <td className="px-4 py-3">{t.source} → {t.destination}</td>
                  <td className="px-4 py-3">{t.plate_number}</td>
                  <td className="px-4 py-3">{t.seat_number}</td>
                  <td className="px-4 py-3">{new Date(t.departure_time).toLocaleString()}</td>
                  <td className="px-4 py-3">{t.price} RWF</td>
                  <td className="px-4 py-3">
                    <button onClick={() => remove(t.ticket_id)}
                      className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded-lg text-xs transition">
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  )
}

export default Tickets
import { useEffect, useState } from 'react'
import api from '../api'
import { Link } from 'react-router-dom'

function Schedules() {
  const [schedules, setSchedules] = useState([])
  const [buses, setBuses] = useState([])
  const [routes, setRoutes] = useState([])
  const [form, setForm] = useState({ bus_id: '', route_id: '', departure_time: '' })
  const [editId, setEditId] = useState(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetchAll()
    api.get('/buses').then(r => setBuses(r.data))
    api.get('/routes').then(r => setRoutes(r.data))
  }, [])

  const fetchAll = async () => {
    const res = await api.get('/schedules')
    setSchedules(res.data)
  }

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async e => {
    e.preventDefault()
    if (editId) {
      await api.put(`/schedules/${editId}`, form)
      setEditId(null)
    } else {
      await api.post('/schedules', form)
    }
    setForm({ bus_id: '', route_id: '', departure_time: '' })
    setMessage(editId ? 'Schedule updated!' : 'Schedule added!')
    fetchAll()
  }

  const edit = (s) => {
    setEditId(s.sch_id)
    setForm({ bus_id: s.bus_id, route_id: s.route_id, departure_time: s.departure_time })
  }

  const remove = async (id) => {
    await api.delete(`/schedules/${id}`)
    fetchAll()
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white px-4 py-8">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold">🗓️ Manage Schedules</h1>
          <Link to="/dashboard" className="text-sm text-blue-400 hover:underline">← Dashboard</Link>
        </div>

        {message && <p className="text-green-400 text-sm mb-4">{message}</p>}

        {/* Form */}
        <form onSubmit={submit} className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-8 space-y-4">
          <h2 className="font-semibold text-gray-300">{editId ? 'Edit Schedule' : 'Add New Schedule'}</h2>

          <select name="bus_id" value={form.bus_id} onChange={handle} required
            className="w-full bg-gray-800 text-white border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500">
            <option value="">Select Bus</option>
            {buses.map(b => (
              <option key={b.bus_id} value={b.bus_id}>{b.plate_number}</option>
            ))}
          </select>

          <select name="route_id" value={form.route_id} onChange={handle} required
            className="w-full bg-gray-800 text-white border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500">
            <option value="">Select Route</option>
            {routes.map(r => (
              <option key={r.route_id} value={r.route_id}>{r.source} → {r.destination}</option>
            ))}
          </select>

          <input name="departure_time" type="datetime-local"
            value={form.departure_time} onChange={handle} required
            className="w-full bg-gray-800 text-white border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
          />

          <button className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-xl font-semibold transition">
            {editId ? 'Update Schedule' : 'Add Schedule'}
          </button>
        </form>

        {/* Table */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-800 text-gray-400">
              <tr>
                <th className="px-4 py-3 text-left">#</th>
                <th className="px-4 py-3 text-left">Bus</th>
                <th className="px-4 py-3 text-left">Route</th>
                <th className="px-4 py-3 text-left">Price</th>
                <th className="px-4 py-3 text-left">Departure</th>
                <th className="px-4 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {schedules.map((s, i) => (
                <tr key={s.sch_id} className="border-t border-gray-800 hover:bg-gray-800 transition">
                  <td className="px-4 py-3">{i + 1}</td>
                  <td className="px-4 py-3">{s.plate_number}</td>
                  <td className="px-4 py-3">{s.source} → {s.destination}</td>
                  <td className="px-4 py-3">{s.price} RWF</td>
                  <td className="px-4 py-3">{new Date(s.departure_time).toLocaleString()}</td>
                  <td className="px-4 py-3 flex gap-2">
                    <button onClick={() => edit(s)}
                      className="bg-yellow-600 hover:bg-yellow-700 px-3 py-1 rounded-lg text-xs transition">
                      Edit
                    </button>
                    <button onClick={() => remove(s.sch_id)}
                      className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded-lg text-xs transition">
                      Delete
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

export default Schedules
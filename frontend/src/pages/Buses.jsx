import { useEffect, useState } from 'react'
import api from '../api'
import { useNavigate, Link } from 'react-router-dom'

function Buses() {
  const navigate = useNavigate()
  const [buses, setBuses] = useState([])
  const [form, setForm] = useState({ plate_number: '', total_seats: '' })
  const [editId, setEditId] = useState(null)
  const [message, setMessage] = useState('')

  useEffect(() => { fetchBuses() }, [])

  const fetchBuses = async () => {
    const res = await api.get('/buses')
    setBuses(res.data)
  }

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async e => {
    e.preventDefault()
    if (editId) {
      await api.put(`/buses/${editId}`, form)
      setEditId(null)
    } else {
      await api.post('/buses', form)
    }
    setForm({ plate_number: '', total_seats: '' })
    setMessage(editId ? 'Bus updated!' : 'Bus added!')
    fetchBuses()
  }

  const edit = (bus) => {
    setEditId(bus.bus_id)
    setForm({ plate_number: bus.plate_number, total_seats: bus.total_seats })
  }

  const remove = async (id) => {
    await api.delete(`/buses/${id}`)
    fetchBuses()
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white px-4 py-8">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold">🚌 Manage Buses</h1>
          <Link to="/dashboard" className="text-sm text-blue-400 hover:underline">← Dashboard</Link>
        </div>

        {/* Message */}
        {message && <p className="text-green-400 text-sm mb-4">{message}</p>}

        {/* Form */}
        <form onSubmit={submit} className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-8 space-y-4">
          <h2 className="font-semibold text-gray-300">{editId ? 'Edit Bus' : 'Add New Bus'}</h2>

          <input
            name="plate_number" placeholder="Plate Number"
            value={form.plate_number} onChange={handle} required
            className="w-full bg-gray-800 text-white placeholder-gray-500 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
          />
          <input
            name="total_seats" type="number" placeholder="Total Seats"
            value={form.total_seats} onChange={handle} required
            className="w-full bg-gray-800 text-white placeholder-gray-500 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
          />

          <button className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-xl font-semibold transition">
            {editId ? 'Update Bus' : 'Add Bus'}
          </button>
        </form>

        {/* Table */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-800 text-gray-400">
              <tr>
                <th className="px-4 py-3 text-left">#</th>
                <th className="px-4 py-3 text-left">Plate Number</th>
                <th className="px-4 py-3 text-left">Total Seats</th>
                <th className="px-4 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {buses.map((b, i) => (
                <tr key={b.bus_id} className="border-t border-gray-800 hover:bg-gray-800 transition">
                  <td className="px-4 py-3">{i + 1}</td>
                  <td className="px-4 py-3">{b.plate_number}</td>
                  <td className="px-4 py-3">{b.total_seats}</td>
                  <td className="px-4 py-3 flex gap-2">
                    <button onClick={() => edit(b)}
                      className="bg-yellow-600 hover:bg-yellow-700 px-3 py-1 rounded-lg text-xs transition">
                      Edit
                    </button>
                    <button onClick={() => remove(b.bus_id)}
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

export default Buses
import { useEffect, useState } from 'react'
import api from '../api'
import { Link } from 'react-router-dom'

function Routes() {
  const [routes, setRoutes] = useState([])
  const [form, setForm] = useState({ source: '', destination: '', price: '' })
  const [editId, setEditId] = useState(null)
  const [message, setMessage] = useState('')

  useEffect(() => { fetchRoutes() }, [])

  const fetchRoutes = async () => {
    const res = await api.get('/routes')
    setRoutes(res.data)
  }

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async e => {
    e.preventDefault()
    if (editId) {
      await api.put(`/routes/${editId}`, form)
      setEditId(null)
    } else {
      await api.post('/routes', form)
    }
    setForm({ source: '', destination: '', price: '' })
    setMessage(editId ? 'Route updated!' : 'Route added!')
    fetchRoutes()
  }

  const edit = (r) => {
    setEditId(r.route_id)
    setForm({ source: r.source, destination: r.destination, price: r.price })
  }

  const remove = async (id) => {
    await api.delete(`/routes/${id}`)
    fetchRoutes()
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white px-4 py-8">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold">🗺️ Manage Routes</h1>
          <Link to="/dashboard" className="text-sm text-blue-400 hover:underline">← Dashboard</Link>
        </div>

        {/* Message */}
        {message && <p className="text-green-400 text-sm mb-4">{message}</p>}

        {/* Form */}
        <form onSubmit={submit} className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-8 space-y-4">
          <h2 className="font-semibold text-gray-300">{editId ? 'Edit Route' : 'Add New Route'}</h2>

          <input
            name="source" placeholder="Source"
            value={form.source} onChange={handle} required
            className="w-full bg-gray-800 text-white placeholder-gray-500 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
          />
          <input
            name="destination" placeholder="Destination"
            value={form.destination} onChange={handle} required
            className="w-full bg-gray-800 text-white placeholder-gray-500 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
          />
          <input
            name="price" type="number" placeholder="Price (RWF)"
            value={form.price} onChange={handle} required
            className="w-full bg-gray-800 text-white placeholder-gray-500 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
          />

          <button className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-xl font-semibold transition">
            {editId ? 'Update Route' : 'Add Route'}
          </button>
        </form>

        {/* Table */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-800 text-gray-400">
              <tr>
                <th className="px-4 py-3 text-left">#</th>
                <th className="px-4 py-3 text-left">Source</th>
                <th className="px-4 py-3 text-left">Destination</th>
                <th className="px-4 py-3 text-left">Price (RWF)</th>
                <th className="px-4 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {routes.map((r, i) => (
                <tr key={r.route_id} className="border-t border-gray-800 hover:bg-gray-800 transition">
                  <td className="px-4 py-3">{i + 1}</td>
                  <td className="px-4 py-3">{r.source}</td>
                  <td className="px-4 py-3">{r.destination}</td>
                  <td className="px-4 py-3">{r.price}</td>
                  <td className="px-4 py-3 flex gap-2">
                    <button onClick={() => edit(r)}
                      className="bg-yellow-600 hover:bg-yellow-700 px-3 py-1 rounded-lg text-xs transition">
                      Edit
                    </button>
                    <button onClick={() => remove(r.route_id)}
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

export default Routes
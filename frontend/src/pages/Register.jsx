import { useState } from 'react'
import api from '../api'
import { useNavigate, Link } from 'react-router-dom'

function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    fullname: '', email: '', phone: '', password: '', role: 'Customer'
  })
  const [message, setMessage] = useState('')

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async e => {
    e.preventDefault()
    const res = await api.post('/auth/register', form)
    setMessage(res.data.message)
    if (res.data.message === 'Registered successfully') navigate('/') 
  }

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 w-full max-w-md shadow-xl">

        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-white">🚌 SwiftWheel</h1>
          <p className="text-gray-400 mt-1 text-sm">Create your account</p>
        </div>

        {/* Message */}
        {message && (
          <p className="text-center text-sm text-red-400 mb-4">{message}</p>
        )}

        {/* Form */}
        <form onSubmit={submit} className="space-y-4">

          <input
            name="fullname" placeholder="Full Name"
            onChange={handle} required
            className="w-full bg-gray-800 text-white placeholder-gray-500 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
          />

          <input
            name="email" type="email" placeholder="Email"
            onChange={handle} required
            className="w-full bg-gray-800 text-white placeholder-gray-500 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
          />

          <input
            name="phone" placeholder="Phone Number"
            onChange={handle} required
            className="w-full bg-gray-800 text-white placeholder-gray-500 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
          />

          <input
            name="password" type="password" placeholder="Password"
            onChange={handle} required
            className="w-full bg-gray-800 text-white placeholder-gray-500 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
          />

          <select
            name="role" onChange={handle}
            className="w-full bg-gray-800 text-white border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
          >
            <option value="Customer">Customer</option>
            <option value="Driver">Driver</option>
            <option value="Fleet manager">Fleet manager</option>
          </select>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition"
          >
            Register
          </button>

        </form>

        {/* Footer */}
        <p className="text-center text-gray-500 text-sm mt-6">
          Already have an account?{' '}
          <Link to="/" className="text-blue-400 hover:underline">Login</Link>
        </p>

      </div>
    </div>
  )
}

export default Register
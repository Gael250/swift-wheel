import { useState } from 'react'
import api from '../api'
import { useNavigate, Link } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [message, setMessage] = useState('')

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async e => {
    e.preventDefault()
    const res = await api.post('/auth/login', form)
    setMessage(res.data.message)
    if (res.data.message === 'Login successful') {
      const role = res.data.user.role
      navigate('/dashboard')
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 w-full max-w-md shadow-xl">

        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-white">🚌 SwiftWheel</h1>
          <p className="text-gray-400 mt-1 text-sm">Login to your account</p>
        </div>

        {/* Message */}
        {message && (
          <p className="text-center text-sm text-red-400 mb-4">{message}</p>
        )}

        {/* Form */}
        <form onSubmit={submit} className="space-y-4">

          <input
            name="email" type="email" placeholder="Email"
            onChange={handle} required
            className="w-full bg-gray-800 text-white placeholder-gray-500 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
          />

          <input
            name="password" type="password" placeholder="Password"
            onChange={handle} required
            className="w-full bg-gray-800 text-white placeholder-gray-500 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition"
          >
            Login
          </button>

        </form>

        {/* Footer */}
        <p className="text-center text-gray-500 text-sm mt-6">
          No account yet?{' '}
          <Link to="/register" className="text-blue-400 hover:underline">Register</Link>
        </p>

      </div>
    </div>
  )
}

export default Login
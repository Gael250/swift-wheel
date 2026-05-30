import { useEffect, useState } from 'react'
import api from '../api'
import { useNavigate, Link } from 'react-router-dom'

function Dashboard() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)

  useEffect(() => {
    api.get('/auth/me').then(res => {
      if (res.data.message === 'Not logged in') navigate('/')
      else setUser(res.data)
    })
  }, [])

  const logout = async () => {
    await api.post('/auth/logout')
    navigate('/')
  }

  if (!user) return <p className="text-white text-center mt-10">Loading...</p>

  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* Navbar */}
      <div className="bg-gray-900 border-b border-gray-800 px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">🚌 SwiftWheel</h1>
        <div className="flex items-center gap-4">
          <span className="text-gray-400 text-sm">👤 {user.fullname}</span>
          <span className="bg-blue-600 text-xs px-3 py-1 rounded-full">{user.role}</span>
          <button
            onClick={logout}
            className="bg-red-600 hover:bg-red-700 text-sm px-4 py-1.5 rounded-lg transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto mt-12 px-4">
        <h2 className="text-2xl font-bold mb-2">Welcome, {user.fullname} 👋</h2>
        <p className="text-gray-400 mb-10">What would you like to do today?</p>

        {/* Cards */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">

          {/* Customer sees these */}
          <Link to="/schedules"
            className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-blue-500 transition text-center">
            <p className="text-3xl mb-2">🗓️</p>
            <p className="font-semibold">Schedules</p>
          </Link>

          <Link to="/tickets"
            className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-blue-500 transition text-center">
            <p className="text-3xl mb-2">🎫</p>
            <p className="font-semibold">My Tickets</p>
          </Link>

          {/* Fleet manager only */}
          {user.role === 'Fleet manager' && <>
            <Link to="/buses"
              className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-blue-500 transition text-center">
              <p className="text-3xl mb-2">🚌</p>
              <p className="font-semibold">Buses</p>
            </Link>

            <Link to="/routes"
              className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-blue-500 transition text-center">
              <p className="text-3xl mb-2">🗺️</p>
              <p className="font-semibold">Routes</p>
            </Link>
          </>}

        </div>
      </div>
    </div>
  )
}

export default Dashboard
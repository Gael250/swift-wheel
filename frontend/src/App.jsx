import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Buses from './pages/Buses'
import Routes_ from './pages/Routes'
import Schedules from './pages/Schedules'
import Tickets from './pages/Tickets'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"          element={<Login />} />
        <Route path="/register"  element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/buses"     element={<Buses />} />
        <Route path="/routes"    element={<Routes_ />} />
        <Route path="/schedules" element={<Schedules />} />
        <Route path="/tickets"   element={<Tickets />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
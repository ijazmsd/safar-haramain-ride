import { SITE } from '../config/site'
import { useState } from 'react'

export default function AdminDashboard() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [password, setPassword] = useState('')

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-emerald-950 flex items-center justify-center">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
          <h1 className="text-2xl font-display font-bold text-emerald-950 mb-6 text-center">Admin Login</h1>
          <p className="text-xs text-amber-600 mb-4 text-center">Development sample – replace with real ASP.NET Identity</p>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-xl px-4 py-3 mb-4"
          />
          <button
            onClick={() => password === 'admin123' && setIsLoggedIn(true)}
            className="btn-primary w-full"
          >
            Login
          </button>
          <p className="text-xs text-gray-500 mt-3 text-center">Demo password: admin123</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-emerald-950 text-white p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="font-display text-xl">{SITE.name} Admin</h1>
          <button onClick={() => setIsLoggedIn(false)} className="text-sm hover:text-gold-400">Logout</button>
        </div>
      </header>
      <main className="max-w-7xl mx-auto p-6">
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          {['Total Bookings', 'Pending', 'Confirmed', 'Completed'].map((stat) => (
            <div key={stat} className="card p-6 text-center">
              <p className="text-sm text-gray-500">{stat}</p>
              <p className="text-3xl font-bold text-emerald-700">0</p>
            </div>
          ))}
        </div>
        <div className="card p-6">
          <h2 className="font-semibold text-lg mb-4">Recent Booking Requests</h2>
          <p className="text-gray-500 text-sm">No bookings yet. Connect to ASP.NET Core API in Phase 2.</p>
        </div>
        <div className="mt-6 grid md:grid-cols-3 gap-4">
          <div className="card p-4"><h3 className="font-medium">Partner Management</h3><p className="text-xs text-gray-500 mt-1">Verify TGA licenses</p></div>
          <div className="card p-4"><h3 className="font-medium">WhatsApp Settings</h3><p className="text-xs text-gray-500 mt-1">Set business number</p></div>
          <div className="card p-4"><h3 className="font-medium">Route & Pricing</h3><p className="text-xs text-gray-500 mt-1">Admin-controlled</p></div>
        </div>
      </main>
    </div>
  )
}

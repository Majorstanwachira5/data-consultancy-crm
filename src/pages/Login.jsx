import React, { useState } from 'react'
import { setToken } from '../utils/auth'
import api from '../api'
import { Link } from 'react-router-dom'
import { LogIn, Lock, Mail } from 'lucide-react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setLoading(true)
    setErr('')
    try {
      const res = await api.post('/auth/login', { email, password })
      setToken(res.data.token)
      window.location = '/'
    } catch (error) {
      setErr(error.response?.data?.error || 'Authentication failed. Please check credentials.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-zinc-50 font-sans p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-indigo-600 rounded-2xl text-white mb-4 shadow-xl rotate-3">
            <LogIn size={28} strokeWidth={2.5} />
          </div>
          <h1 className="text-3xl font-black tracking-tight text-gray-900">Admin Gateway</h1>
          <p className="text-sm font-medium text-gray-500 mt-2">Secure access for authorized personnel only.</p>
        </div>

        <div className="card p-8 md:p-10">
          <form onSubmit={submit} className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="email"
                  className="input pl-12"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="admin@oohokay.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="password"
                  className="input pl-12"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button
              className="btn btn-primary w-full py-4 text-base shadow-lg shadow-indigo-600/20 mt-4 disabled:opacity-50"
              type="submit"
              disabled={loading}
            >
              {loading ? 'Authenticating...' : 'Sign In to Dashboard'}
            </button>

            {err && (
              <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl text-rose-600 text-sm font-bold text-center animate-shake">
                {err}
              </div>
            )}
          </form>

          <div className="mt-8 pt-8 border-t border-gray-100 text-center">
            <p className="text-sm font-medium text-gray-500">
              Don't have an administrative account? <br />
              <Link to="/signup" className="text-indigo-600 font-bold hover:underline underline-offset-4 decoration-2">Request access here</Link>
            </p>
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 font-medium mt-10 tracking-wide uppercase">
          Property of Consultancy System © 2026
        </p>
      </div>
    </div>
  )
}

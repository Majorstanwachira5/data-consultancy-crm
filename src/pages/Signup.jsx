import React, { useState } from 'react'
import api from '../api'
import { Link } from 'react-router-dom'
import { UserPlus, Lock, Mail, User } from 'lucide-react'

export default function Signup() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    })
    const [err, setErr] = useState('')
    const [success, setSuccess] = useState(false)
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    async function submit(e) {
        e.preventDefault()
        if (formData.password !== formData.confirmPassword) {
            return setErr('Passwords do not match')
        }

        setLoading(true)
        setErr('')
        try {
            await api.post('/auth/signup', formData)
            setSuccess(true)
        } catch (error) {
            setErr(error.response?.data?.error || 'Registration failed')
        } finally {
            setLoading(false)
        }
    }

    if (success) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-zinc-50 p-6">
                <div className="card max-w-md w-full text-center p-12">
                    <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <UserPlus size={40} />
                    </div>
                    <h2 className="text-3xl font-black text-gray-900 mb-2 tracking-tight">Request Received</h2>
                    <p className="text-gray-500 font-medium mb-8">Your administrative account request has been submitted for review. You will be notified once active.</p>
                    <Link to="/login" className="btn btn-primary inline-block">Return to Login</Link>
                </div>
            </div>
        )
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-zinc-50 font-sans p-6">
            <div className="w-full max-w-md">
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-indigo-600 rounded-2xl text-white mb-4 shadow-xl -rotate-3">
                        <UserPlus size={28} strokeWidth={2.5} />
                    </div>
                    <h1 className="text-3xl font-black tracking-tight text-gray-900">Request Access</h1>
                    <p className="text-sm font-medium text-gray-500 mt-2">Join the administrative board of OohOkay.</p>
                </div>

                <div className="card p-8 md:p-10">
                    <form onSubmit={submit} className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    name="name"
                                    className="input pl-12"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="John Doe"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    type="email"
                                    name="email"
                                    className="input pl-12"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="admin@oohokay.com"
                                    required
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    className="input"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Confirm</label>
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    className="input"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                        </div>

                        <button
                            className="btn btn-primary w-full py-4 text-base shadow-lg shadow-indigo-600/20 mt-6"
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? 'Submitting...' : 'Create Admin Account'}
                        </button>

                        {err && (
                            <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl text-rose-600 text-sm font-bold text-center">
                                {err}
                            </div>
                        )}
                    </form>

                    <div className="mt-8 pt-8 border-t border-gray-100 text-center">
                        <p className="text-sm font-medium text-gray-500">
                            Already have an account? <br />
                            <Link to="/login" className="text-indigo-600 font-bold hover:underline underline-offset-4 decoration-2">Sign in here instead</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

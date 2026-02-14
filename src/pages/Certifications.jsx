import React, { useEffect, useState } from 'react'
import api from '../api'
import { Award, Shield, Calendar, User, Save, Trash2, Plus, Info } from 'lucide-react';

export default function Certifications() {
  const [list, setList] = useState([])
  const [form, setForm] = useState({ title: '', body: '', issued_by: '', valid_until: '' })
  const [loading, setLoading] = useState(false)

  useEffect(() => load(), [])
  function load() { api.get('/certifications').then(r => setList(r.data)).catch(() => { }) }

  function save() {
    if (!form.title || !form.issued_by) return;
    setLoading(true)
    api.post('/certifications', form).then(() => {
      setForm({ title: '', body: '', issued_by: '', valid_until: '' });
      load();
    }).finally(() => setLoading(false))
  }

  return (
    <div>
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Validation Registry</h1>
          <p className="text-gray-500 font-medium mt-1">Authenticating professional certifications and compliance.</p>
        </div>
        <div className="flex gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-2xl border border-emerald-100 items-center font-bold text-sm">
          <Shield size={18} />
          System Secure
        </div>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-12 gap-10'>
        <div className='lg:col-span-4'>
          <div className="card sticky top-10 border-t-4 border-indigo-600">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                <Plus size={20} strokeWidth={3} />
              </div>
              <div>
                <h3 className="text-lg font-black text-gray-900">Issue Certificate</h3>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Entry Protocol</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Certification Title</label>
                <div className="relative">
                  <Award size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    placeholder='ISO 27001 Compliance'
                    value={form.title}
                    onChange={e => setForm({ ...form, title: e.target.value })}
                    className="input pl-12"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Issuing Authority</label>
                <div className="relative">
                  <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    placeholder='Global Security Board'
                    value={form.issued_by}
                    onChange={e => setForm({ ...form, issued_by: e.target.value })}
                    className="input pl-12"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Expiration Date</label>
                <div className="relative">
                  <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="date"
                    value={form.valid_until}
                    onChange={e => setForm({ ...form, valid_until: e.target.value })}
                    className="input pl-12"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Validation Metadata</label>
                <textarea
                  placeholder='Notes regarding certification scope...'
                  value={form.body}
                  onChange={e => setForm({ ...form, body: e.target.value })}
                  className="input min-h-[120px] resize-none"
                />
              </div>

              <button
                className="btn btn-primary w-full py-4 shadow-xl shadow-indigo-600/20 flex items-center justify-center gap-2"
                onClick={save}
                disabled={loading}
              >
                <Save size={20} />
                {loading ? 'Recording...' : 'Register Validation'}
              </button>

              <div className="p-4 bg-zinc-50 rounded-2xl flex gap-3 border border-zinc-100">
                <Info size={18} className="text-zinc-400 shrink-0 mt-0.5" />
                <p className="text-xs font-medium text-gray-500 leading-relaxed">
                  Issued validations are immutable once verified by the blockchain bridge.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className='lg:col-span-8'>
          <div className="card !p-0 overflow-hidden">
            <div className="p-6 border-b border-gray-100 bg-gray-50/50">
              <h3 className="text-xl font-bold text-gray-900">Registered Validations</h3>
              <p className="text-sm font-medium text-gray-500 mt-0.5">Verified certificates in active registry.</p>
            </div>

            <div className="table-container border-none rounded-none">
              <table>
                <thead>
                  <tr>
                    <th className="!bg-white">Title</th>
                    <th className="!bg-white">Authority</th>
                    <th className="!bg-white">Status</th>
                    <th className="!bg-white">Execution Date</th>
                    <th className="!bg-white text-right px-8">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {list.map(r => (
                    <tr key={r.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
                            <Award size={18} />
                          </div>
                          <div className="font-bold text-gray-900">{r.title}</div>
                        </div>
                      </td>
                      <td className="text-sm font-bold text-emerald-600">{r.issued_by}</td>
                      <td>
                        <span className="px-3 py-1.5 rounded-lg text-[10px] font-black tracking-widest bg-emerald-50 text-emerald-600 uppercase border border-emerald-100">
                          Active
                        </span>
                      </td>
                      <td className="text-sm font-semibold text-gray-500">
                        {r.valid_until || 'Indefinite'}
                      </td>
                      <td className="text-right px-8">
                        <button className="p-2 text-gray-300 hover:text-rose-600 transition-all">
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {list.length === 0 && (
                    <tr>
                      <td colSpan="5" className="py-24 text-center">
                        <div className="flex flex-col items-center gap-3 opacity-30">
                          <Award size={48} />
                          <p className="text-sm font-bold uppercase tracking-widest">No Validations Recorded</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

import React, { useEffect, useState } from 'react'
import api from '../api'
import { FileEdit, Globe, Layout, Save, Trash2, Plus, Info, Clock, CheckCircle, AlertCircle } from 'lucide-react';

export default function ContentManager() {
  const [list, setList] = useState([])
  const [form, setForm] = useState({ title: '', slug: '', body: '', status: 'draft' })
  const [loading, setLoading] = useState(false)

  useEffect(() => load(), [])
  function load() { api.get('/contents').then(r => setList(r.data)).catch(() => { }) }

  function save() {
    if (!form.title || !form.slug) return;
    setLoading(true)
    api.post('/contents', form).then(() => {
      setForm({ title: '', slug: '', body: '', status: 'draft' });
      load();
    }).finally(() => setLoading(false))
  }

  return (
    <div>
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Content Ecosystem</h1>
          <p className="text-gray-500 font-medium mt-1">Orchestrating digital assets and publication cycles.</p>
        </div>
        <div className="flex gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-2xl border border-indigo-100 items-center font-bold text-sm">
          <Globe size={18} />
          Edge Delivery Active
        </div>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-12 gap-10'>
        <div className='lg:col-span-5'>
          <div className="card border-t-4 border-indigo-600">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                <Plus size={20} strokeWidth={3} />
              </div>
              <div>
                <h3 className="text-lg font-black text-gray-900">Compose Article</h3>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Digital Publication</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Publication Title</label>
                <input
                  placeholder='The Future of Consultancy...'
                  value={form.title}
                  onChange={e => setForm({ ...form, title: e.target.value })}
                  className="input"
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">URL Slug</label>
                  <input
                    placeholder='future-consultancy'
                    value={form.slug}
                    onChange={e => setForm({ ...form, slug: e.target.value })}
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Release Status</label>
                  <select
                    value={form.status}
                    onChange={e => setForm({ ...form, status: e.target.value })}
                    className="input appearance-none bg-white"
                  >
                    <option value='draft'>Internal Draft</option>
                    <option value='published'>Live Production</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Manifest Content (Markdown)</label>
                <textarea
                  placeholder='Entry start here...'
                  value={form.body}
                  onChange={e => setForm({ ...form, body: e.target.value })}
                  className="input min-h-[300px] resize-none font-mono text-sm"
                />
              </div>

              <button
                className="btn btn-primary w-full py-4 shadow-xl shadow-indigo-600/20 flex items-center justify-center gap-2"
                onClick={save}
                disabled={loading}
              >
                <Save size={20} />
                {loading ? 'Deploying...' : 'Execute Publication'}
              </button>

              <div className="p-4 bg-amber-50 rounded-2xl flex gap-3 border border-amber-100">
                <AlertCircle size={18} className="text-amber-500 shrink-0 mt-0.5" />
                <p className="text-xs font-medium text-amber-700 leading-relaxed">
                  Publishing will trigger a cache invalidation across all edge nodes.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className='lg:col-span-7'>
          <div className="card !p-0 overflow-hidden">
            <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-900">Archive Management</h3>
                <p className="text-sm font-medium text-gray-500 mt-0.5">Historical and active digital assets.</p>
              </div>
            </div>

            <div className="table-container border-none rounded-none">
              <table>
                <thead>
                  <tr>
                    <th className="!bg-white">Asset Identity</th>
                    <th className="!bg-white">State</th>
                    <th className="!bg-white">Synchronization</th>
                    <th className="!bg-white text-right px-8">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {list.map(r => (
                    <tr key={r.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                            <FileEdit size={18} />
                          </div>
                          <div>
                            <div className="font-bold text-gray-900">{r.title}</div>
                            <div className="text-[10px] font-black tracking-widest text-gray-400 uppercase mt-0.5">slug: {r.slug}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className={`px-3 py-1.5 rounded-lg text-[10px] font-black tracking-widest uppercase border ${r.status === 'published'
                            ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
                            : 'bg-zinc-100 text-zinc-500 border-zinc-200'
                          }`}>
                          {r.status}
                        </span>
                      </td>
                      <td className="text-sm font-semibold text-gray-400">
                        <div className="flex items-center gap-2">
                          <Clock size={14} />
                          {new Date(r.updated_at).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="text-right px-8">
                        <div className="flex items-center justify-end gap-2">
                          <button className="p-2 text-gray-300 hover:text-indigo-600 transition-all">
                            <Layout size={18} />
                          </button>
                          <button className="p-2 text-gray-300 hover:text-rose-600 transition-all">
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {list.length === 0 && (
                    <tr>
                      <td colSpan="4" className="py-24 text-center">
                        <div className="flex flex-col items-center gap-3 opacity-30">
                          <Layout size={48} />
                          <p className="text-sm font-bold uppercase tracking-widest">No Content Entities Detected</p>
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

import React, { useEffect, useState } from 'react'
import api from '../api'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend, Cell } from 'recharts'
import { BarChart3, TrendingUp, Calendar, Zap, Download, Info } from 'lucide-react';

export default function AnalyticsPage() {
  const [series, setSeries] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/analytics').then(r => {
      const groups = {}
      r.data.forEach(it => {
        const day = it.created_at.split('T')[0]
        if (!groups[day]) groups[day] = { day }
        groups[day][it.event] = (groups[day][it.event] || 0) + it.value
      });
      setSeries(Object.values(groups))
      setLoading(false)
    }).catch(() => { setLoading(false) })
  }, [])

  return (
    <div>
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Intelligence Metrics</h1>
          <p className="text-gray-500 font-medium mt-1">Extracting actionable insights from system interactions.</p>
        </div>
        <div className="flex gap-4">
          <button className="btn bg-white border border-gray-200 text-gray-700 shadow-sm flex items-center gap-2"> <Download size={18} /> Export Data </button>
          <button className="btn btn-primary shadow-xl shadow-indigo-600/20">Analyze Trends</button>
        </div>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-4 gap-8 mb-10'>
        <div className="card text-center !p-10 border-t-4 border-indigo-600">
          <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Aggregate Visits</h4>
          <p className="text-4xl font-black text-gray-900">{series.reduce((acc, curr) => acc + (curr.visits || 0), 0).toLocaleString()}</p>
        </div>
        <div className="card text-center !p-10 border-t-4 border-violet-500">
          <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Total Leads</h4>
          <p className="text-4xl font-black text-gray-900">{series.reduce((acc, curr) => acc + (curr.leads || 0), 0).toLocaleString()}</p>
        </div>
        <div className="card text-center !p-10 border-t-4 border-emerald-500">
          <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Conversion Rate</h4>
          <p className="text-4xl font-black text-gray-900">
            {series.length > 0 ? ((series.reduce((acc, curr) => acc + (curr.leads || 0), 0) / series.reduce((acc, curr) => acc + (curr.visits || 0), 0)) * 100).toFixed(1) : 0}%
          </p>
        </div>
        <div className="card text-center !p-10 border-t-4 border-amber-500">
          <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Peak Period</h4>
          <p className="text-2xl font-black text-gray-900 uppercase tracking-tighter">
            {series.length > 0 ? series.sort((a, b) => (b.visits || 0) - (a.visits || 0))[0].day : 'N/A'}
          </p>
        </div>
      </div>

      <div className='card mb-10'>
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
              <BarChart3 size={24} />
            </div>
            <div>
              <h3 className='text-2xl font-black text-gray-900 tracking-tight'>Distribution Analysis</h3>
              <p className="text-sm font-medium text-gray-500">Daily performance segmentation.</p>
            </div>
          </div>

          <div className="flex items-center bg-zinc-50 rounded-2xl p-1 border border-zinc-100">
            <button className="px-5 py-2 text-xs font-black tracking-widest uppercase bg-white shadow-sm rounded-xl text-indigo-600">Daily</button>
            <button className="px-5 py-2 text-xs font-black tracking-widest uppercase text-gray-400 hover:text-gray-600">Weekly</button>
          </div>
        </div>

        <div style={{ height: 450 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={series} barGap={12}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
                dy={12}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.98)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid #f1f5f9',
                  borderRadius: '20px',
                  boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)',
                  padding: '16px'
                }}
                cursor={{ fill: '#f8fafc', radius: 10 }}
              />
              <Legend verticalAlign="top" align="right" wrapperStyle={{ paddingBottom: '30px', fontWeight: 700 }} />
              <Bar
                dataKey="visits"
                fill="#6366f1"
                radius={[8, 8, 0, 0]}
                barSize={32}
                name="System Traffic"
              />
              <Bar
                dataKey="leads"
                fill="#8b5cf6"
                radius={[8, 8, 0, 0]}
                barSize={32}
                name="Operational Leads"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card bg-gray-900 border-none relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 bg-indigo-500/20 blur-[100px] rounded-full"></div>
        <div className="relative z-10 flex gap-6 items-center">
          <div className="w-16 h-16 bg-indigo-500/20 text-indigo-400 rounded-3xl flex items-center justify-center border border-indigo-500/30">
            <TrendingUp size={32} />
          </div>
          <div className="flex-1">
            <h4 className="text-xl font-black text-white">Advanced Forecasting</h4>
            <p className="text-indigo-200/60 font-medium">Neural processing is currently analyzing past cycles to predict upcoming lead surge periods.</p>
          </div>
          <button className="btn bg-indigo-600 text-white hover:bg-indigo-500 px-8">Enable Insights</button>
        </div>
      </div>
    </div>
  )
}

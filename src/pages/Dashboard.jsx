import React, { useEffect, useState } from 'react'
import api from '../api'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Area, AreaChart } from 'recharts'
import { BookOpen, Award, FileText, Users, DollarSign, TrendingUp, Calendar, Zap } from 'lucide-react';

import StatCard from '../components/StatCard';

const RecentActivityTable = ({ data }) => (
  <div className='card mt-10'>
    <div className='flex items-center justify-between mb-8'>
      <div>
        <h3 className='text-xl font-bold text-gray-900'>System Activity</h3>
        <p className='text-sm text-gray-500 font-medium'>Latest synchronization logs</p>
      </div>
      <button className="text-sm font-bold text-indigo-600 hover:text-indigo-700 underline-offset-4 hover:underline decoration-2">View Audit Trail</button>
    </div>
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Identity</th>
            <th>Operation</th>
            <th>Timestamp</th>
            <th>Outcome</th>
          </tr>
        </thead>
        <tbody>
          {data.map((activity, index) => (
            <tr key={index}>
              <td className="font-bold text-gray-900">{activity.user}</td>
              <td className="text-gray-600 font-medium">{activity.action}</td>
              <td className='text-gray-400 font-medium text-sm'>{activity.date}</td>
              <td>
                <span className={`px-3 py-1.5 rounded-full text-xs font-black tracking-tight uppercase ${activity.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                  {activity.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);


export default function Dashboard() {
  const [summary, setSummary] = useState({})
  const [series, setSeries] = useState([])
  const [revenue] = useState({ value: '$12,540', trend: { direction: 'up', value: '15%' } });
  const [leads] = useState({ value: '1,230', trend: { direction: 'down', value: '3%' } });
  const [recentActivity] = useState([
    { user: 'Alex', action: 'Uploaded new resource', date: '2025-11-24', status: 'Completed' },
    { user: 'Jordan', action: 'Updated certification', date: '2025-11-23', status: 'Completed' },
    { user: 'Taylor', action: 'Created new content', date: '2025-11-22', status: 'In Progress' },
    { user: 'Casey', action: 'Followed up on lead', date: '2025-11-21', status: 'Completed' },
  ]);


  useEffect(() => {
    api.get('/dashboard').then(r => setSummary(r.data)).catch(() => { })
    api.get('/analytics').then(r => {
      const groups = {}
      r.data.forEach(it => {
        const day = it.created_at.split('T')[0]
        if (!groups[day]) groups[day] = { day }
        groups[day][it.event] = (groups[day][it.event] || 0) + it.value
      });
      setSeries(Object.values(groups))
    }).catch(() => { })
  }, [])

  return (
    <div>
      <div className="flex items-center justify-between mb-10">
        <div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">Executive Dashboard</h2>
          <p className="text-gray-500 font-medium flex items-center gap-2"> <Calendar size={16} /> Real-time intelligence report </p>
        </div>
        <div className="flex gap-4">
          <button className="btn bg-white border border-gray-200 text-gray-700 shadow-sm flex items-center gap-2"> <Zap size={18} /> Quick Action </button>
          <button className="btn btn-primary shadow-lg shadow-indigo-600/20">Generate Report</button>
        </div>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
        <StatCard title="Revenue Flow" value={revenue.value} icon={<DollarSign size={24} />} trend={revenue.trend} color="blue" />
        <StatCard title="Total Leads" value={leads.value} icon={<Users size={24} />} trend={leads.trend} color="indigo" />
        <StatCard title="Resources" value={summary.resources || 0} icon={<BookOpen size={24} />} color="green" />
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-8 mt-8'>
        <StatCard title="Certifications" value={summary.certifications || 0} icon={<Award size={24} />} color="yellow" />
        <StatCard title="Contents" value={summary.contents || 0} icon={<FileText size={24} />} color="purple" />
      </div>

      <div className='card mt-10'>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className='text-2xl font-black text-gray-900 tracking-tight'>Strategic Growth</h3>
            <p className="text-sm font-medium text-gray-500">Visitor & Lead conversion analytics</p>
          </div>
          <div className="flex items-center gap-4 bg-zinc-50 p-2 rounded-2xl border border-zinc-100">
            <span className="flex items-center gap-2 text-xs font-bold text-indigo-600 px-3 py-1.5 rounded-xl bg-white shadow-sm ring-1 ring-zinc-200"> <TrendingUp size={14} /> 12.4% Increase </span>
          </div>
        </div>

        <div style={{ height: 400 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={series}>
              <defs>
                <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
                dy={10}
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
                itemStyle={{ fontWeight: 700, fontSize: '12px' }}
                labelStyle={{ fontWeight: 800, color: '#18181b', marginBottom: '8px', fontSize: '14px' }}
              />
              <Area
                type="monotone"
                dataKey="visits"
                stroke="#6366f1"
                strokeWidth={4}
                fillOpacity={1}
                fill="url(#colorVisits)"
                name="System Visits"
              />
              <Area
                type="monotone"
                dataKey="leads"
                stroke="#8b5cf6"
                strokeWidth={4}
                fillOpacity={1}
                fill="url(#colorLeads)"
                name="Conversion Leads"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      <RecentActivityTable data={recentActivity} />
    </div>
  )
}

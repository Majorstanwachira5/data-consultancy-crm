import React from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';

const StatCard = ({ title, value, icon, trend, color, onClick }) => {
  // Mapping color names to actual hex or Tailwind classes for the new system
  const colorMap = {
    blue: 'indigo',
    indigo: 'indigo',
    green: 'emerald',
    yellow: 'amber',
    purple: 'violet'
  };

  const systemColor = colorMap[color] || 'indigo';

  return (
    <div
      className="card stat-card cursor-pointer group"
      onClick={onClick}
    >
      <div className='flex justify-between items-start mb-6'>
        <div>
          <h3 className='text-xs font-bold text-gray-500 uppercase tracking-widest'>{title}</h3>
          <p className='text-4xl font-black text-gray-900 mt-2 tracking-tighter'>{value}</p>
        </div>
        <div className={`p-4 rounded-2xl bg-${systemColor}-50 text-${systemColor}-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 shadow-sm`}>
          {icon}
        </div>
      </div>

      {trend && (
        <div className='flex items-center text-sm font-bold'>
          <span className={`flex items-center ${trend.direction === 'up' ? 'text-emerald-500' : 'text-rose-500'} bg-${trend.direction === 'up' ? 'emerald' : 'rose'}-50 px-3 py-1.5 rounded-full`}>
            {trend.direction === 'up' ? <ArrowUp size={14} className="mr-1" /> : <ArrowDown size={14} className="mr-1" />}
            {trend.value}
          </span>
          <span className='ml-3 text-gray-400 font-medium'>period increase</span>
        </div>
      )}
    </div>
  );
};

export default StatCard;

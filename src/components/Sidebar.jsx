import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, FileText, BookOpen, Award, BarChart2, Settings, User, LogOut } from 'lucide-react';
import { logout } from '../utils/auth';

const Sidebar = () => {
    const linkClass = ({ isActive }) =>
        `nav-link ${isActive ? 'active' : ''}`;

    return (
        <aside className="sidebar">
            <div className="flex items-center gap-3 mb-10 px-4">
                <div className="w-10 h-10 bg-primary rounded-2xl flex items-center justify-center text-white font-extrabold text-xl shadow-lg rotate-3">
                    C
                </div>
                <span className="text-2xl font-black tracking-tighter text-white">Consult.</span>
            </div>

            <div className="text-xs font-extra-bold text-gray-500 uppercase tracking-widest px-4 mb-4">Core</div>
            <nav className="flex-1 space-y-1">
                <NavLink to="/" className={linkClass}>
                    <LayoutDashboard size={20} />
                    <span>Overview</span>
                </NavLink>
                <NavLink to="/content" className={linkClass}>
                    <FileText size={20} />
                    <span>Management</span>
                </NavLink>
                <NavLink to="/resources" className={linkClass}>
                    <BookOpen size={20} />
                    <span>Resources</span>
                </NavLink>
                <NavLink to="/certifications" className={linkClass}>
                    <Award size={20} />
                    <span>Validation</span>
                </NavLink>
                <NavLink to="/analytics" className={linkClass}>
                    <BarChart2 size={20} />
                    <span>Metrics</span>
                </NavLink>

                <div className="text-xs font-extra-bold text-gray-500 uppercase tracking-widest px-4 mb-4 mt-8">System</div>
                <NavLink to="/settings" className={linkClass}>
                    <Settings size={20} />
                    <span>Preferences</span>
                </NavLink>
            </nav>

            <div className="mt-auto">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10 mb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold border border-primary/30">
                            AD
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-white truncate">Admin User</p>
                            <p className="text-xs text-gray-500 truncate">Core Member</p>
                        </div>
                    </div>
                </div>
                <button
                    onClick={logout}
                    className="flex items-center gap-3 w-full px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-all"
                >
                    <LogOut size={18} />
                    <span className="font-bold text-sm">Sign Out</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;

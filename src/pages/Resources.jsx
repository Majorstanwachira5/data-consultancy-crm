import React, { useEffect, useState } from 'react'
import api from '../api'
import { Upload, Plus, FileText, Link as LinkIcon, Tag, Trash2, Search, Filter, ChevronLeft, ChevronRight, MoreVertical } from 'lucide-react';

export default function Resources() {
    const [list, setList] = useState([])
    const [form, setForm] = useState({ title: '', type: 'pdf', url: '', category: '' })
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    useEffect(() => load(), [])
    function load() { api.get('/resources').then(r => setList(r.data)).catch(() => { }) }

    function save() {
        if (!form.title || !form.url) return;
        api.post('/resources', form).then(() => {
            setForm({ title: '', type: 'pdf', url: '', category: '' });
            setIsFormOpen(false);
            load()
        })
    }

    function deleteResource(id) {
        if (window.confirm('Confirm permanent deletion of this resource?')) {
            api.delete(`/resources/${id}`).then(load);
        }
    }

    const filteredList = list.filter(r =>
        r.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Pagination logic
    const totalPages = Math.ceil(filteredList.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedList = filteredList.slice(startIndex, startIndex + itemsPerPage);

    const goToPage = (page) => {
        if (page >= 1 && page <= totalPages) setCurrentPage(page);
    };

    return (
        <div>
            <div className="flex justify-between items-end mb-10">
                <div>
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight">Resource Center</h1>
                    <p className="text-gray-500 font-medium mt-1">Strategic asset management and distribution.</p>
                </div>
                <button
                    onClick={() => setIsFormOpen(!isFormOpen)}
                    className="btn btn-primary shadow-xl shadow-indigo-600/20 flex items-center gap-2"
                >
                    <Plus size={20} strokeWidth={3} />
                    Initialize Asset
                </button>
            </div>

            {isFormOpen && (
                <div className="card mb-10 animate-fade-in-down border-t-4 border-indigo-600">
                    <h3 className="text-xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                        <Upload size={22} className="text-indigo-600" />
                        Upload New Protocol
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-6">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Asset Designation</label>
                                <div className="relative">
                                    <FileText size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                    <input
                                        placeholder='Operational Guideline...'
                                        value={form.title}
                                        onChange={e => setForm({ ...form, title: e.target.value })}
                                        className="input pl-12"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Source URL / Destination</label>
                                <div className="relative">
                                    <LinkIcon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                    <input
                                        placeholder='https://s3.aws.docs/...'
                                        value={form.url}
                                        onChange={e => setForm({ ...form, url: e.target.value })}
                                        className="input pl-12"
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Asset Type</label>
                                    <select
                                        value={form.type}
                                        onChange={e => setForm({ ...form, type: e.target.value })}
                                        className="input appearance-none bg-white"
                                    >
                                        <option value="pdf">Portable Document (PDF)</option>
                                        <option value="doc">Rich Text (DOCX)</option>
                                        <option value="link">External Linkage</option>
                                        <option value="video">Multimeida (Video)</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Classification</label>
                                    <div className="relative">
                                        <Tag size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                        <input
                                            placeholder='Compliance'
                                            value={form.category}
                                            onChange={e => setForm({ ...form, category: e.target.value })}
                                            className="input pl-12"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-4 mt-2">
                                <button onClick={() => setIsFormOpen(false)} className="btn bg-gray-100 text-gray-700 flex-1">
                                    Abort
                                </button>
                                <button onClick={save} className="btn btn-primary flex-1">
                                    Finalize Upload
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="card !p-0 overflow-hidden">
                <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="relative flex-1 max-w-md w-full">
                        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            placeholder="Search by designation or category..."
                            className="input pl-12 !py-3 !rounded-2xl border-transparent"
                            value={searchTerm}
                            onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                        />
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="flex items-center gap-2 px-6 py-3 bg-white shadow-sm border border-gray-200 rounded-2xl text-sm font-bold text-gray-600 hover:bg-gray-50 transition-all">
                            <Filter size={18} />
                            Advanced Filtering
                        </button>
                    </div>
                </div>

                <div className="table-container border-none rounded-none">
                    <table>
                        <thead>
                            <tr>
                                <th className="!bg-white">Asset Details</th>
                                <th className="!bg-white">Technical Type</th>
                                <th className="!bg-white text-center">Classification</th>
                                <th className="!bg-white">Registry Date</th>
                                <th className="!bg-white px-8 text-right">Execution</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedList.map(r => (
                                <tr key={r.id}>
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 flex items-center justify-center bg-indigo-50 text-indigo-600 rounded-2xl">
                                                <FileText size={20} strokeWidth={2.5} />
                                            </div>
                                            <div>
                                                <div className="font-bold text-gray-900">{r.title}</div>
                                                <div className="text-xs font-medium text-gray-400 truncate max-w-[200px] mt-0.5">{r.url}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <span className="px-3 py-1.5 rounded-lg text-[10px] font-black tracking-widest bg-zinc-100 text-zinc-600 uppercase border border-zinc-200">
                                            {r.type}
                                        </span>
                                    </td>
                                    <td className="text-center">
                                        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-gray-600 px-3 py-1 bg-gray-50 rounded-full ring-1 ring-gray-200">
                                            <Tag size={14} className="text-gray-400" />
                                            {r.category || 'General'}
                                        </span>
                                    </td>
                                    <td className="text-sm font-semibold text-gray-500">
                                        {new Date(r.created_at || Date.now()).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                    </td>
                                    <td className="px-8 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button className="p-2.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
                                                <MoreVertical size={18} />
                                            </button>
                                            <button
                                                onClick={() => deleteResource(r.id)}
                                                className="p-2.5 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {paginatedList.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="py-24 text-center">
                                        <div className="flex flex-col items-center gap-4">
                                            <div className="w-20 h-20 bg-zinc-50 rounded-full flex items-center justify-center border border-zinc-100">
                                                <BookOpen size={40} className="text-zinc-200" />
                                            </div>
                                            <div>
                                                <h4 className="text-lg font-bold text-gray-900">No assets detected</h4>
                                                <p className="text-gray-500 font-medium">Clear your search parameters or initialize a new asset.</p>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {totalPages > 1 && (
                    <div className="p-6 border-t border-gray-100 flex items-center justify-between bg-gray-50/20">
                        <p className="text-sm font-bold text-gray-500">
                            Showing <span className="text-gray-900">{startIndex + 1}</span> to <span className="text-gray-900">{Math.min(startIndex + itemsPerPage, filteredList.length)}</span> of <span className="text-gray-900">{filteredList.length}</span> results
                        </p>
                        <div className="pagination">
                            <button
                                onClick={() => goToPage(currentPage - 1)}
                                disabled={currentPage === 1}
                                className={`page-btn ${currentPage === 1 ? 'opacity-30 cursor-not-allowed' : 'hover:border-indigo-600 hover:text-indigo-600'}`}
                            >
                                <ChevronLeft size={20} />
                            </button>

                            {[...Array(totalPages)].map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => goToPage(i + 1)}
                                    className={`page-btn font-bold text-sm ${currentPage === i + 1 ? 'active' : 'hover:border-indigo-600 hover:text-indigo-600'}`}
                                >
                                    {i + 1}
                                </button>
                            ))}

                            <button
                                onClick={() => goToPage(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                className={`page-btn ${currentPage === totalPages ? 'opacity-30 cursor-not-allowed' : 'hover:border-indigo-600 hover:text-indigo-600'}`}
                            >
                                <ChevronRight size={20} />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

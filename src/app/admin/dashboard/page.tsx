'use client'

import { useEffect, useState } from 'react';
import { getRegistrations, deleteRegistration, updateRegistration, createRegistration, logoutAdmin } from '@/app/actions/admin';
import { Search, LogOut, Check, X, RefreshCw, Trash2, Edit2, MoreVertical, Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';
import RegistrationModal from '@/components/admin/RegistrationModal';

export default function AdminDashboard() {
    const router = useRouter();
    const [data, setData] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState<any>(null);
    const itemsPerPage = 8;

    useEffect(() => {
        loadData();
    }, []);

    async function loadData() {
        setLoading(true);
        const res = await getRegistrations();
        if (res.data) {
            setData(res.data);
        }
        setLoading(false);
    }

    // handlers
    const handleAdd = () => {
        setSelectedStudent(null);
        setIsModalOpen(true);
    };

    const handleEdit = (student: any) => {
        setSelectedStudent(student);
        setIsModalOpen(true);
    };

    const handleSave = async (formData: any) => {
        if (selectedStudent) {
            await updateRegistration(selectedStudent.id, formData);
        } else {
            await createRegistration(formData);
        }
        loadData();
        return Promise.resolve();
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure? This cannot be undone.')) return;
        await deleteRegistration(id);
        setIsModalOpen(false);
        loadData();
    }

    // Filter
    const filteredData = data.filter(item =>
        item.fullName?.toLowerCase().includes(search.toLowerCase()) ||
        item.email?.toLowerCase().includes(search.toLowerCase())
    );

    // Pagination
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const currentData = filteredData.slice((page - 1) * itemsPerPage, page * itemsPerPage);

    const handleLogout = async () => {
        await logoutAdmin();
    }

    if (loading) return <div className="min-h-screen bg-black flex items-center justify-center text-white">Loading Dashboard...</div>;

    return (
        <div className="min-h-screen bg-black text-white">
            <RegistrationModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                student={selectedStudent}
                onSave={handleSave}
                onDelete={handleDelete}
            />

            {/* Header */}
            <header className="border-b border-white/10 bg-zinc-900/50 backdrop-blur-md sticky top-0 z-10">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="bg-primary/20 p-2 rounded-lg text-primary font-bold">Admin</div>
                        <h1 className="text-lg font-semibold hidden md:block">Skillup Dashboard</h1>
                    </div>

                    <div className="flex items-center gap-4">
                        <button onClick={handleAdd} className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 rounded-lg text-sm font-bold transition-colors">
                            <Plus className="w-4 h-4" /> Add Student
                        </button>
                        <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
                            <LogOut className="w-4 h-4" /> Log Out
                        </button>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8">
                {/* Stats / Controls */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                    <div>
                        <h2 className="text-3xl font-bold">{filteredData.length} Registrations</h2>
                        <p className="text-gray-400 text-sm">Manage your student enrollments.</p>
                    </div>

                    <div className="flex gap-3 w-full md:w-auto">
                        <div className="relative flex-grow md:flex-grow-0">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                            <input
                                type="text"
                                placeholder="Search students..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full md:w-64 bg-zinc-900 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-primary"
                            />
                        </div>
                        <button onClick={loadData} className="p-2 bg-zinc-900 border border-white/10 rounded-lg hover:bg-zinc-800 transition-colors">
                            <RefreshCw className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Table */}
                <div className="bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden shadow-xl">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-gray-400">
                            <thead className="bg-white/5 text-gray-300 uppercase text-xs font-medium">
                                <tr>
                                    <th className="px-6 py-4">Student</th>
                                    <th className="px-6 py-4">Program</th>
                                    <th className="px-6 py-4">Contact</th>
                                    <th className="px-6 py-4">Joined</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {currentData.length > 0 ? currentData.map((item) => (
                                    <tr
                                        key={item.id}
                                        className="hover:bg-white/[0.02] transition-colors cursor-pointer group"
                                        onClick={() => handleEdit(item)}
                                    >
                                        <td className="px-6 py-4">
                                            <div className="font-semibold text-white text-base group-hover:text-primary transition-colors">{item.fullName}</div>
                                            <div className="text-xs opacity-70">{item.gender} • {item.ageRange}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${item.program === 'ai-web' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                                                item.program === 'wordpress' ? 'bg-purple-500/10 text-purple-400 border-purple-500/20' :
                                                    'bg-pink-500/10 text-pink-400 border-pink-500/20'
                                                }`}>
                                                {item.program}
                                            </span>
                                            <div className="mt-1 text-xs">{item.schedule}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-white">{item.phone}</div>
                                            <div className="text-xs">{item.email}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {new Date(item.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                                            <button
                                                onClick={() => handleDelete(item.id)}
                                                className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                                                title="Delete"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                                            No registrations found.
                                            <div className="mt-2 text-xs">
                                                (Also check if "npm run dev" shows "Found X documents" in terminal)
                                            </div>
                                            <div className="mt-4">
                                                <button onClick={handleAdd} className="text-primary hover:underline">Add one manually?</button>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex justify-center mt-6 gap-2">
                        <button
                            onClick={() => setPage(p => Math.max(1, p - 1))}
                            disabled={page === 1}
                            className="px-4 py-2 rounded-lg bg-zinc-900 border border-white/10 text-sm disabled:opacity-50"
                        >
                            Previous
                        </button>
                        <span className="px-4 py-2 text-sm text-gray-400">Page {page} of {totalPages}</span>
                        <button
                            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                            disabled={page === totalPages}
                            className="px-4 py-2 rounded-lg bg-zinc-900 border border-white/10 text-sm disabled:opacity-50"
                        >
                            Next
                        </button>
                    </div>
                )}
            </main>
        </div>
    );
}

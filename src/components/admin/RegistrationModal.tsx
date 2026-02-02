'use client'

import { useState, useEffect } from 'react';
import { X, Save, Trash2 } from 'lucide-react';

export default function RegistrationModal({ isOpen, onClose, student, onSave, onDelete }: any) {
    const [formData, setFormData] = useState<any>({});
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (student) {
            setFormData({ ...student });
        } else {
            setFormData({}); // Reset for create mode
        }
    }, [student, isOpen]);

    if (!isOpen) return null;

    const handleChange = (e: any) => {
        const { name, value } = e.target;
        setFormData((prev: any) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        setLoading(true);
        await onSave(formData);
        setLoading(false);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="bg-zinc-900 border border-white/10 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col">

                {/* Header */}
                <div className="p-6 border-b border-white/10 flex justify-between items-center sticky top-0 bg-zinc-900 z-10">
                    <h2 className="text-xl font-bold text-white">
                        {student ? 'Student Details' : 'New Registration'}
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                        <X className="w-5 h-5 text-gray-400" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-6">

                    {/* Status & ID (Read onlyish) */}
                    {student && (
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-black/40 rounded-xl border border-white/5">
                                <label className="text-xs text-gray-500 uppercase">ID</label>
                                <div className="text-gray-300 font-mono text-xs">{student.id}</div>
                            </div>
                            <div className="p-4 bg-black/40 rounded-xl border border-white/5">
                                <label className="text-xs text-gray-500 uppercase">Registered</label>
                                <div className="text-gray-300">{new Date(student.createdAt).toLocaleString()}</div>
                            </div>
                        </div>
                    )}

                    {/* Personal Info */}
                    <div className="space-y-4">
                        <h3 className="text-primary font-semibold text-sm uppercase tracking-wider">Personal Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input label="Full Name" name="fullName" value={formData.fullName || ''} onChange={handleChange} />
                            <Input label="Email" name="email" type="email" value={formData.email || ''} onChange={handleChange} />
                            <Input label="Phone" name="phone" value={formData.phone || ''} onChange={handleChange} />
                            <Input label="City" name="city" value={formData.city || ''} onChange={handleChange} />
                            <Select label="Gender" name="gender" value={formData.gender || ''} onChange={handleChange} options={['Male', 'Female', 'Other']} />
                            <Select label="Age Range" name="ageRange" value={formData.ageRange || ''} onChange={handleChange} options={['18-24', '25-34', '35-44', '45+']} />
                        </div>
                    </div>

                    {/* Course Info */}
                    <div className="space-y-4 pt-4 border-t border-white/5">
                        <h3 className="text-accent-purple font-semibold text-sm uppercase tracking-wider">Course Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Select label="Program" name="program" value={formData.program || ''} onChange={handleChange} options={['ai-web', 'wordpress', 'design']} />
                            <Select label="Schedule" name="schedule" value={formData.schedule || ''} onChange={handleChange} options={['Morning (10am - 12pm)', 'Evening (6pm - 8pm)', 'Weekend']} />
                            <Select label="Skill Level" name="skillLevel" value={formData.skillLevel || ''} onChange={handleChange} options={['Beginner', 'Intermediate', 'Advanced']} />
                            <Select label="Payment Method" name="paymentMethod" value={formData.paymentMethod || ''} onChange={handleChange} options={['Mobile Money', 'Bank Transfer', 'Cash']} />
                        </div>
                    </div>

                    {/* Tech Check */}
                    <div className="space-y-4 pt-4 border-t border-white/5">
                        <h3 className="text-accent-blue font-semibold text-sm uppercase tracking-wider">Requirements</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Select label="Has Laptop?" name="laptop" value={formData.laptop || ''} onChange={handleChange} options={['Yes', 'No']} />
                            <Select label="Has Internet?" name="internet" value={formData.internet || ''} onChange={handleChange} options={['Yes', 'No']} />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm text-gray-400">Project Idea</label>
                            <textarea
                                name="projectIdea"
                                value={formData.projectIdea || ''}
                                onChange={handleChange}
                                className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary h-24"
                            />
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex justify-between items-center pt-8 border-t border-white/10">
                        {student ? (
                            <button
                                type="button"
                                onClick={() => onDelete(student.id)}
                                className="px-4 py-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors flex items-center gap-2"
                            >
                                <Trash2 className="w-4 h-4" /> Delete Student
                            </button>
                        ) : (
                            <div></div>
                        )}

                        <div className="flex gap-4">
                            <button type="button" onClick={onClose} className="px-6 py-2 text-gray-400 hover:text-white transition-colors">
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={loading}
                                className="px-8 py-2 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl shadow-lg shadow-primary/20 flex items-center gap-2"
                            >
                                <Save className="w-4 h-4" />
                                {loading ? 'Saving...' : 'Save Changes'}
                            </button>
                        </div>
                    </div>

                </form>
            </div>
        </div>
    );
}

// Helper Components
function Input({ label, ...props }: any) {
    return (
        <div className="space-y-1">
            <label className="text-xs text-gray-500 font-medium ml-1">{label}</label>
            <input
                {...props}
                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary transition-colors"
            />
        </div>
    )
}

function Select({ label, options, ...props }: any) {
    return (
        <div className="space-y-1">
            <label className="text-xs text-gray-500 font-medium ml-1">{label}</label>
            <select
                {...props}
                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary transition-colors appearance-none"
            >
                <option value="">Select...</option>
                {options.map((opt: string) => (
                    <option key={opt} value={opt}>{opt}</option>
                ))}
            </select>
        </div>
    )
}

'use client'

import { useState, useEffect } from 'react';
import { X, Save, Trash2, User, Mail, Phone, MapPin, Calendar, Laptop, Wifi, Target, Lightbulb, CreditCard, Layers } from 'lucide-react';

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
            <div className="bg-zinc-900 border border-white/10 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col custom-scrollbar">

                {/* Header */}
                <div className="p-6 border-b border-white/10 flex justify-between items-center sticky top-0 bg-zinc-900 z-10 backdrop-blur-md bg-opacity-95">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        {student ? <User className="text-primary" /> : <Layers className="text-primary" />}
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
                        <h3 className="text-primary font-semibold text-sm uppercase tracking-wider flex items-center gap-2">
                            <User className="w-4 h-4" /> Personal Information
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input label="Full Name" name="fullName" value={formData.fullName || ''} onChange={handleChange} icon={<User className="w-4 h-4" />} />
                            <Input label="Email" name="email" type="email" value={formData.email || ''} onChange={handleChange} icon={<Mail className="w-4 h-4" />} />
                            <Input label="Phone" name="phone" value={formData.phone || ''} onChange={handleChange} icon={<Phone className="w-4 h-4" />} />
                            <Input label="City" name="city" value={formData.city || ''} onChange={handleChange} icon={<MapPin className="w-4 h-4" />} />
                            <Select label="Gender" name="gender" value={formData.gender || ''} onChange={handleChange}
                                options={[
                                    { label: 'Male', value: 'male' },
                                    { label: 'Female', value: 'female' }
                                ]}
                            />
                            <Select label="Age Range" name="ageRange" value={formData.ageRange || ''} onChange={handleChange}
                                options={[
                                    { label: '15-18', value: '15-18' },
                                    { label: '19-25', value: '19-25' },
                                    { label: '26-35', value: '26-35' },
                                    { label: '36+', value: '36+' }
                                ]}
                            />
                        </div>
                    </div>

                    {/* Course Info */}
                    <div className="space-y-4 pt-4 border-t border-white/5">
                        <h3 className="text-accent-purple font-semibold text-sm uppercase tracking-wider flex items-center gap-2">
                            <Laptop className="w-4 h-4" /> Course Details
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Select label="Program" name="program" value={formData.program || ''} onChange={handleChange}
                                icon={<Layers className="w-4 h-4" />}
                                options={[
                                    { label: 'AI Web Builder', value: 'ai-web' },
                                    { label: 'WordPress Launch', value: 'wordpress' },
                                    { label: 'Brand Design', value: 'design' }
                                ]}
                            />
                            <Select label="Schedule" name="schedule" value={formData.schedule || ''} onChange={handleChange}
                                icon={<Calendar className="w-4 h-4" />}
                                options={[
                                    { label: 'Weekday Evenings', value: 'weekday' },
                                    { label: 'Weekends', value: 'weekend' },
                                    { label: 'Flexible', value: 'flexible' }
                                ]}
                            />
                            <Select label="Skill Level" name="skillLevel" value={formData.skillLevel || ''} onChange={handleChange}
                                icon={<Target className="w-4 h-4" />}
                                options={[
                                    { label: 'Beginner', value: 'beginner' },
                                    { label: 'Intermediate', value: 'intermediate' }
                                ]}
                            />
                            <Select label="Payment Method" name="paymentMethod" value={formData.paymentMethod || ''} onChange={handleChange}
                                icon={<CreditCard className="w-4 h-4" />}
                                options={[
                                    { label: 'Mobile Money', value: 'mobile_money' },
                                    { label: 'Bank Transfer', value: 'bank_transfer' },
                                    { label: 'Other', value: 'other' }
                                ]}
                            />
                        </div>
                    </div>

                    {/* Tech Check */}
                    <div className="space-y-4 pt-4 border-t border-white/5">
                        <h3 className="text-accent-blue font-semibold text-sm uppercase tracking-wider flex items-center gap-2">
                            <Wifi className="w-4 h-4" /> Requirements
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Select label="Has Laptop?" name="laptop" value={formData.laptop || ''} onChange={handleChange}
                                options={[
                                    { label: 'Yes', value: 'yes' },
                                    { label: 'No', value: 'no' }
                                ]}
                            />
                            <Select label="Has Internet?" name="internet" value={formData.internet || ''} onChange={handleChange}
                                options={[
                                    { label: 'Good', value: 'good' },
                                    { label: 'Average', value: 'average' },
                                    { label: 'Limited', value: 'limited' }
                                ]}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm text-gray-400 flex items-center gap-2"><Target className="w-3 h-3" /> Goals (comma separated)</label>
                            <input
                                name="goal"
                                value={typeof formData.goal === 'string' ? formData.goal : (formData.goal || []).join(', ')}
                                onChange={(e) => setFormData({ ...formData, goal: e.target.value.split(',').map((s: string) => s.trim()) })}
                                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary transition-colors"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm text-gray-400 flex items-center gap-2"><Lightbulb className="w-3 h-3" /> Project Idea</label>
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

// Helper Components with Icons
function Input({ label, icon, ...props }: any) {
    return (
        <div className="space-y-1">
            <label className="text-xs text-gray-500 font-medium ml-1 flex items-center gap-1">
                {icon && <span className="text-gray-400 scale-75">{icon}</span>}
                {label}
            </label>
            <div className="relative">
                <input
                    {...props}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary transition-colors"
                />
            </div>
        </div>
    )
}

function Select({ label, options, icon, ...props }: any) {
    return (
        <div className="space-y-1">
            <label className="text-xs text-gray-500 font-medium ml-1 flex items-center gap-1">
                {icon && <span className="text-gray-400 scale-75">{icon}</span>}
                {label}
            </label>
            <div className="relative">
                <select
                    {...props}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary transition-colors appearance-none"
                >
                    <option value="">Select...</option>
                    {options.map((opt: any) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500 text-xs">
                    ▼
                </div>
            </div>
        </div>
    )
}

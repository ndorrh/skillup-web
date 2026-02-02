'use client'

import { useActionState } from 'react';
import { submitRegistration, ActionState } from '@/app/actions';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, AlertCircle } from 'lucide-react';

const initialState: ActionState = {
    message: '',
    error: '',
    success: false
};

export default function RegistrationForm() {
    const searchParams = useSearchParams();
    const defaultProgram = searchParams.get('program') || '';

    const [state, formAction, isPending] = useActionState(submitRegistration, initialState);

    if (state?.success) {
        return (
            <div className="max-w-2xl mx-auto py-20 px-4 text-center">
                <div className="p-8 rounded-3xl bg-green-500/10 border border-green-500/20 mb-8">
                    <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h2 className="text-3xl font-bold text-white mb-2">Registration Successful!</h2>
                    <p className="text-gray-300">Thank you for enrolling. Our team will contact you on WhatsApp within 24 hours to confirm your seat and payment details.</p>
                </div>
                <Link href="/" className="inline-flex items-center justify-center px-8 py-3 text-sm font-semibold text-white bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors">
                    Return Home
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto py-12 px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                Join the Next Cohort
            </h1>

            {state?.error && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-200 flex items-center gap-3 mb-8">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    {state.error}
                </div>
            )}

            <form action={formAction} className="space-y-8">

                {/* Section A: Personal Info */}
                <div className="p-6 md:p-8 rounded-3xl bg-surface border border-white/5">
                    <h3 className="text-xl font-bold text-accent-blue mb-6 border-b border-white/5 pb-2">1. Personal Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-400">Full Name *</label>
                            <input type="text" name="fullName" required className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors" placeholder="John Doe" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-400">Email Address *</label>
                            <input type="email" name="email" required className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors" placeholder="john@example.com" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-400">WhatsApp Number *</label>
                            <input type="tel" name="phone" required className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors" placeholder="+123 456 7890" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-400">City / Country *</label>
                            <input type="text" name="city" required className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors" placeholder="Lagos, Nigeria" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-400">Gender</label>
                            <div className="relative">
                                <select name="gender" className="w-full appearance-none bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors cursor-pointer">
                                    <option value="">Select...</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                </select>
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">▼</div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-400">Age Range</label>
                            <div className="relative">
                                <select name="ageRange" className="w-full appearance-none bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors cursor-pointer">
                                    <option value="15-18">15-18</option>
                                    <option value="19-25">19-25</option>
                                    <option value="26-35">26-35</option>
                                    <option value="36+">36+</option>
                                </select>
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">▼</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Section B: Training Selection */}
                <div className="p-6 md:p-8 rounded-3xl bg-surface border border-white/5">
                    <h3 className="text-xl font-bold text-accent-blue mb-6 border-b border-white/5 pb-2">2. Select Program</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-400">Program Track *</label>
                            <div className="relative">
                                <select name="program" defaultValue={defaultProgram} required className="w-full appearance-none bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors cursor-pointer">
                                    <option value="" disabled>Choose a program...</option>
                                    <option value="ai-web">AI Web Builder Bootcamp ($100)</option>
                                    <option value="wordpress">WordPress Website Launch ($80)</option>
                                    <option value="design">Brand Design Studio ($80)</option>
                                </select>
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">▼</div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-400">Preferred Schedule *</label>
                            <div className="relative">
                                <select name="schedule" required className="w-full appearance-none bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors cursor-pointer">
                                    <option value="weekday">Weekday Evenings</option>
                                    <option value="weekend">Weekends</option>
                                    <option value="flexible">Flexible</option>
                                </select>
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">▼</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Section C: Background */}
                <div className="p-6 md:p-8 rounded-3xl bg-surface border border-white/5">
                    <h3 className="text-xl font-bold text-accent-blue mb-6 border-b border-white/5 pb-2">3. Background & Devices</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-400">Current Skill Level *</label>
                            <div className="relative">
                                <select name="skillLevel" required className="w-full appearance-none bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors">
                                    <option value="beginner">Beginner</option>
                                    <option value="intermediate">Intermediate</option>
                                </select>
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">▼</div>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-400">Do you have a laptop? *</label>
                            <div className="relative">
                                <select name="laptop" required className="w-full appearance-none bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors">
                                    <option value="yes">Yes</option>
                                    <option value="no">No</option>
                                </select>
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">▼</div>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-400">Internet Access *</label>
                            <div className="relative">
                                <select name="internet" required className="w-full appearance-none bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors">
                                    <option value="good">Good</option>
                                    <option value="average">Average</option>
                                    <option value="limited">Limited</option>
                                </select>
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">▼</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Section D: Objectives */}
                <div className="p-6 md:p-8 rounded-3xl bg-surface border border-white/5">
                    <h3 className="text-xl font-bold text-accent-blue mb-6 border-b border-white/5 pb-2">4. Objectives</h3>
                    <div className="space-y-6">
                        <div className="space-y-3">
                            <label className="text-sm font-medium text-gray-400 block">What is your goal? (Select all that apply)</label>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {['Start freelancing', 'Build my business website', 'Get a job / Internship', 'Build a portfolio', 'Learn a new skill'].map((goal) => (
                                    <label key={goal} className="flex items-center gap-3 p-3 rounded-xl bg-black/30 border border-white/10 cursor-pointer hover:bg-white/5 transition-colors">
                                        <input type="checkbox" name="goal" value={goal} className="w-5 h-5 accent-primary rounded" />
                                        <span className="text-sm text-gray-300">{goal}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-400">What project do you want to build by Day 14? *</label>
                            <textarea name="projectIdea" required className="w-full min-h-[100px] bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors" placeholder="E.g. A portfolio for my photography..."></textarea>
                        </div>
                    </div>
                </div>

                {/* Section E: Payment */}
                <div className="p-6 md:p-8 rounded-3xl bg-surface border border-white/5">
                    <h3 className="text-xl font-bold text-accent-blue mb-6 border-b border-white/5 pb-2">5. Payment & Confirmation</h3>
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-400">Payment Method Preference *</label>
                            <div className="relative">
                                <select name="paymentMethod" required className="w-full appearance-none bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors">
                                    <option value="mobile_money">Mobile Money</option>
                                    <option value="bank_transfer">Bank Transfer</option>
                                    <option value="other">Other</option>
                                </select>
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">▼</div>
                            </div>
                        </div>

                        <div className="pt-4">
                            <label className="flex items-start gap-3 cursor-pointer">
                                <input type="checkbox" required className="mt-1 w-5 h-5 accent-primary rounded flex-shrink-0" />
                                <span className="text-sm text-gray-300">I understand this is a practical training and I must complete assignments to graduate.</span>
                            </label>
                        </div>
                    </div>
                </div>

                <button type="submit" disabled={isPending} className="w-full py-4 rounded-full bg-gradient-to-r from-primary to-accent-purple text-white font-bold text-lg hover:shadow-[0_0_30px_rgba(79,70,229,0.4)] transition-all disabled:opacity-50 disabled:cursor-not-allowed">
                    {isPending ? 'Submitting Registration...' : 'Complete Registration'}
                </button>
            </form>
        </div>
    );
}

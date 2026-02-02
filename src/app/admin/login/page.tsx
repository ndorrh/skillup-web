'use client'

import { useActionState } from 'react';
import { loginAdmin } from '@/app/actions/admin';
import { Lock } from 'lucide-react';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
    const router = useRouter();
    const [state, formAction, isPending] = useActionState(loginAdmin, null);

    useEffect(() => {
        if (state?.success) {
            router.push('/admin/dashboard');
        }
    }, [state, router]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-black p-4">
            <div className="w-full max-w-md p-8 rounded-3xl bg-zinc-900 border border-white/10 shadow-2xl">
                <div className="text-center mb-8">
                    <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                        <Lock className="w-6 h-6" />
                    </div>
                    <h1 className="text-2xl font-bold text-white">Admin Access</h1>
                    <p className="text-gray-400 text-sm mt-2">Enter your credentials to continue</p>
                </div>

                <form action={formAction} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-400">Username</label>
                        <input
                            name="username"
                            type="text"
                            required
                            className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-400">Password</label>
                        <input
                            name="password"
                            type="password"
                            required
                            className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                        />
                    </div>

                    {state?.error && (
                        <div className="text-red-400 text-sm text-center bg-red-500/10 py-2 rounded-lg">
                            {state.error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isPending}
                        className="w-full py-3 rounded-xl bg-primary text-white font-bold hover:bg-primary/90 transition-all disabled:opacity-50"
                    >
                        {isPending ? 'Verifying...' : 'Login'}
                    </button>
                </form>
            </div>
        </div>
    );
}

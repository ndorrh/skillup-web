import Link from 'next/link';
import { Sparkles, Menu } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 py-4 bg-background/80 backdrop-blur-md border-b border-white/5">
            <div className="container mx-auto px-4 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight">
                    <div className="p-1.5 bg-primary/20 rounded-lg">
                        <Sparkles className="w-5 h-5 text-primary" />
                    </div>
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                        Skillup Academy
                    </span>
                </Link>

                <div className="hidden md:flex items-center gap-8">
                    <Link href="/#why-us" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Why Us</Link>
                    <Link href="/#programs" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Programs</Link>
                    <Link href="/#how-it-works" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Process</Link>
                    <Link href="/#pricing" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Pricing</Link>
                </div>

                <div className="flex items-center gap-4">
                    <Link href="/register" className="hidden md:inline-flex items-center justify-center px-5 py-2 text-sm font-semibold text-white transition-all duration-200 bg-primary rounded-full hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(79,70,229,0.3)]">
                        Enroll Now
                    </Link>
                    <button className="md:hidden p-2 text-gray-400">
                        <Menu className="w-6 h-6" />
                    </button>
                </div>
            </div>
        </nav>
    );
}

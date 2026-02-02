import { Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="py-12 bg-black border-t border-white/10">
            <div className="container mx-auto px-4 flex flex-col items-center text-center gap-6">
                <div className="flex flex-col items-center gap-2">
                    <div className="font-bold text-2xl text-white tracking-tighter">Skillup Academy</div>
                    <p className="text-gray-500 text-sm max-w-sm">Empowering the next generation of creators and developers with practical skills.</p>
                </div>

                <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-400">
                    <span>WhatsApp: <a href="#" className="hover:text-white transition-colors">+123 456 7890</a></span>
                    <span>Email: <a href="mailto:hello@skillup.academy" className="hover:text-white transition-colors">hello@skillup.academy</a></span>
                </div>

                <div className="flex gap-6">
                    <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-gray-400 hover:text-white">
                        <Facebook className="w-5 h-5" />
                    </a>
                    <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-gray-400 hover:text-white">
                        <Instagram className="w-5 h-5" />
                    </a>
                    <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-gray-400 hover:text-white">
                        <Twitter className="w-5 h-5" />
                    </a>
                </div>

                <div className="text-xs text-gray-600 mt-4">
                    © {new Date().getFullYear()} Skillup Academy. All rights reserved.
                </div>
            </div>
        </footer>
    );
}

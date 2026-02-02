import Link from 'next/link';
import { ArrowRight, CheckCircle2, Download } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 blur-[100px] rounded-full -z-10 animate-pulse-slow" />

            <div className="container mx-auto px-4 text-center max-w-4xl relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-accent-blue">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                    Next Cohort Starts Soon
                </div>

                <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                    Go From Zero to a <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent-purple">Real Website</span>
                    <span className="text-white"> in 14 Days</span>
                </h1>

                <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                    No prior experience needed. Learn with <span className="text-white font-semibold">AI prompt engineering</span>, <span className="text-white font-semibold">WordPress</span>, or <span className="text-white font-semibold">Graphic Design</span>—then graduate with a working project you can show clients.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                    <Link href="/register" className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-white transition-all duration-200 bg-gradient-to-r from-primary to-accent-purple rounded-full hover:shadow-[0_0_30px_rgba(79,70,229,0.5)] hover:bg-white hover:text-primary">
                        Enroll Now
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-white transition-all duration-200 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 backdrop-blur-sm">
                        <Download className="w-4 h-4" />
                        Download Syllabus
                    </button>
                </div>

                <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-sm text-gray-500 font-medium">
                    {["Live Online Training", "Beginner Friendly", "Practical Projects", "Certified"].map((item) => (
                        <div key={item} className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-primary" />
                            {item}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

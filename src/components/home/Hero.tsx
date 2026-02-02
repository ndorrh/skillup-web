'use client'

import Link from 'next/link';
import { ArrowRight, CheckCircle2, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import ParticlesBackground from './ParticlesBackground';

export default function Hero() {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden bg-background isolate">
            <ParticlesBackground />
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 blur-[100px] rounded-full -z-10 animate-pulse-slow" />

            <div className="container mx-auto px-4 text-center max-w-5xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-accent-blue"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                    Next Cohort Starts Soon
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-5xl md:text-8xl font-bold mb-8 tracking-tight"
                >
                    Go From Zero to a <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-500 to-pink-500">Real Website</span>
                    <span className="text-white"> in 14 Days</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed"
                >
                    No prior experience needed. Learn with <span className="text-white font-semibold">AI prompt engineering</span>, <span className="text-white font-semibold">WordPress</span>, or <span className="text-white font-semibold">Graphic Design</span> then graduate with a working project you can show clients.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
                >
                    <Link href="/register" className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-5 text-lg font-bold text-white transition-all duration-300 bg-gradient-to-r from-primary to-accent-purple rounded-full hover:shadow-[0_0_40px_rgba(79,70,229,0.5)] hover:scale-105 active:scale-95">
                        Enroll Now
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-5 text-lg font-bold text-white transition-all duration-300 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:border-white/20 backdrop-blur-sm">
                        <Download className="w-5 h-5" />
                        Download Syllabus
                    </button>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="flex flex-wrap justify-center gap-8 md:gap-16 text-sm text-gray-500 font-medium border-t border-white/5 pt-12"
                >
                    {["Live Online Training", "Beginner Friendly", "Practical Projects", "Certificate of Completion"].map((item) => (
                        <div key={item} className="flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-green-500/80" />
                            {item}
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

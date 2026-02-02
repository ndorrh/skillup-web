'use client'

import { Calendar, Hammer, Rocket, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
    {
        icon: <Calendar className="w-6 h-6 text-white" />,
        color: "bg-blue-600",
        shadow: "shadow-blue-500/50",
        days: 'Day 1–2',
        title: 'Foundations',
        desc: 'Basics, tools setup, goal definition, and quick wins to get you started immediately.'
    },
    {
        icon: <Hammer className="w-6 h-6 text-white" />,
        color: "bg-purple-600",
        shadow: "shadow-purple-500/50",
        days: 'Day 3–6',
        title: 'Build Phase',
        desc: 'Hands-on creation. You will start building your website pages or designing your first real assets with assignments.'
    },
    {
        icon: <Rocket className="w-6 h-6 text-white" />,
        color: "bg-pink-600",
        shadow: "shadow-pink-500/50",
        days: 'Day 7–10',
        title: 'Upgrade Phase',
        desc: 'Optimization, branding, structure, and adding that professional polish that separates amateurs from pros.'
    },
    {
        icon: <Award className="w-6 h-6 text-white" />,
        color: "bg-yellow-500",
        shadow: "shadow-yellow-500/50",
        days: 'Day 11–14',
        title: 'Final Project + Presentation',
        desc: 'Finalize your project, receive instructor feedback, and graduate with a portfolio-ready outcome.'
    }
];

export default function Journey() {
    return (
        <section id="how-it-works" className="py-32 bg-zinc-950/50">
            <div className="container mx-auto px-4 max-w-5xl">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-bold text-center mb-24"
                >
                    Your 14-Day Learning Journey
                </motion.h2>

                <div className="relative pl-8 md:pl-0">
                    {/* Vertical Line */}
                    <div className="absolute top-0 bottom-0 left-8 md:left-1/2 w-px bg-gradient-to-b from-primary/50 via-purple-500/30 to-transparent -translate-x-1/2 md:block hidden" />
                    <div className="absolute top-0 bottom-0 left-8 w-px bg-white/10 -translate-x-1/2 md:hidden" />

                    <div className="space-y-16">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.6 }}
                                className={`relative flex flex-col md:flex-row gap-8 items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                            >

                                {/* Content Side */}
                                <div className="flex-1 md:text-right w-full">
                                    <div className={`p-8 rounded-3xl bg-zinc-900 border border-white/5 hover:border-white/10 transition-colors ${index % 2 === 0 ? '' : 'md:text-left'}`}>
                                        <div className={`inline-flex items-center justify-center px-4 py-1.5 rounded-full text-xs font-bold text-white mb-4 ${step.color} bg-opacity-20`}>
                                            {step.days}
                                        </div>
                                        <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                                        <p className="text-gray-400 text-base leading-relaxed">{step.desc}</p>
                                    </div>
                                </div>

                                {/* Center Icon */}
                                <div className={`absolute left-0 md:left-1/2 -translate-x-1/2 flex items-center justify-center w-16 h-16 rounded-full border-4 border-zinc-950 shadow-2xl z-10 ${step.color} ${step.shadow}`}>
                                    {step.icon}
                                </div>

                                {/* Empty Side for balance */}
                                <div className="flex-1 hidden md:block" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

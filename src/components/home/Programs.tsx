'use client'

import Link from 'next/link';
import { Check, ArrowRight, Code, LayoutTemplate, PenTool } from 'lucide-react';
import { motion } from 'framer-motion';

const programs = [
    {
        id: 'ai-web',
        title: 'AI Web Builder',
        badge: 'No Code Required',
        icon: <Code className="w-6 h-6" />,
        color: 'from-blue-500 to-cyan-400',
        pitch: 'Build websites using AI prompt engineering without writing code.',
        skills: [
            'Prompt engineering for web layout',
            'AI-assisted website planning',
            'Automated copywriting & images',
            'SEO setup & publishing'
        ],
        duration: '2 weeks',
        price: '$100',
        regFee: '+$20 reg',
        cta: 'Join AI Web Builder'
    },
    {
        id: 'wordpress',
        title: 'WordPress Launch',
        badge: 'Most Popular',
        icon: <LayoutTemplate className="w-6 h-6" />,
        color: 'from-primary to-purple-500',
        pitch: 'Learn WordPress the right way—launch modern sites with themes & plugins.',
        skills: [
            'Domain & hosting setup',
            'Theme configuration',
            'Pages, menus & plugins',
            'Contact forms & WhatsApp'
        ],
        duration: '2 weeks',
        price: '$80',
        regFee: '+$20 reg',
        cta: 'Join WordPress Bootcamp'
    },
    {
        id: 'design',
        title: 'Brand Design Studio',
        badge: 'Creative',
        icon: <PenTool className="w-6 h-6" />,
        color: 'from-pink-500 to-rose-500',
        pitch: 'Design professional visuals using layout principles and AI tools.',
        skills: [
            'Logo, Flyer, Banner design',
            'Color & typography principles',
            'AI-enhanced creative output',
            'Print-ready preparation'
        ],
        duration: '2 weeks',
        price: '$80',
        regFee: '+$20 reg',
        cta: 'Join Design Studio'
    }
];

export default function Programs() {
    return (
        <section id="programs" className="py-32 bg-background relative overflow-hidden">
            {/* Decorative blobs */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-6xl font-bold mb-6">Choose Your Track</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">Practical, project-based learning. Pick the skill you want to master.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {programs.map((program, index) => (
                        <motion.div
                            key={program.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative group bg-zinc-900/50 backdrop-blur-sm border border-white/5 rounded-[2rem] p-8 hover:border-white/10 transition-all duration-300 hover:-translate-y-2 flex flex-col"
                        >

                            {/* Gradient Border Effect on Hover (Pseudo-element) */}
                            <div className={`absolute inset-0 rounded-[2rem] bg-gradient-to-br ${program.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none`} />

                            <div className="mb-8 flex justify-between items-start">
                                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${program.color} p-0.5 shadow-lg group-hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] transition-shadow`}>
                                    <div className="w-full h-full bg-zinc-900 rounded-[14px] flex items-center justify-center">
                                        {program.icon}
                                    </div>
                                </div>
                                <div className="px-4 py-1.5 bg-white/5 rounded-full text-xs font-semibold text-gray-300 border border-white/5 uppercase tracking-wide">
                                    {program.badge}
                                </div>
                            </div>

                            <h3 className="text-2xl font-bold mb-3 text-white">{program.title}</h3>
                            <p className="text-gray-400 text-sm mb-8 leading-relaxed line-clamp-2">{program.pitch}</p>

                            <ul className="mb-10 space-y-4 flex-grow">
                                {program.skills.map(skill => (
                                    <li key={skill} className="flex items-start gap-3 text-sm text-gray-300">
                                        <Check className="w-5 h-5 text-green-500 shrink-0" />
                                        {skill}
                                    </li>
                                ))}
                            </ul>

                            <div className="pt-8 border-t border-white/5 mt-auto">
                                <div className="flex items-end justify-between mb-6">
                                    <div>
                                        <div className="text-sm text-gray-500 font-medium mb-1">{program.duration} • Online</div>
                                        <div className="text-4xl font-bold text-white tracking-tight">{program.price} <span className="text-sm font-normal text-gray-500 align-middle">{program.regFee}</span></div>
                                    </div>
                                </div>

                                <Link href={`/register?program=${program.id}`} className={`w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-bold text-sm bg-white text-black hover:bg-white/90 transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:scale-[1.02]`}>
                                    {program.cta}
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

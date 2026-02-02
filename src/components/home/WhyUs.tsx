'use client'

import { Zap, MonitorPlay, Users, Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
    {
        icon: <Zap className="w-6 h-6 text-yellow-400" />,
        title: "Zero-to-Project Approach",
        desc: "You don't just learn theory. You finish with a working website or design portfolio ready to show clients."
    },
    {
        icon: <MonitorPlay className="w-6 h-6 text-accent-blue" />,
        title: "AI-First Learning",
        desc: "We teach you how to leverage modern AI tools to accelerate your workflow and achieve professional results faster."
    },
    {
        icon: <Users className="w-6 h-6 text-green-400" />,
        title: "Live Coaching",
        desc: "Get step-by-step guidance, assignments, and feedback from instructors during the live online sessions."
    },
    {
        icon: <Briefcase className="w-6 h-6 text-accent-purple" />,
        title: "Career-Ready",
        desc: "Your final project becomes your first portfolio asset, helping you land jobs or freelance gigs immediately."
    }
];

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
};

export default function WhyUs() {
    return (
        <section id="why-us" className="py-24 bg-surface/50 border-y border-white/5">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Why Our 2-Week Bootcamps Work</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">We cut the fluff and focus on getting you results. Here is how we differ from traditional lengthy courses.</p>
                </div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {features.map((feature, idx) => (
                        <motion.div variants={item} key={idx} className="p-8 rounded-3xl bg-black/40 border border-white/5 hover:border-primary/50 hover:bg-black/60 transition-all duration-300 group shadow-lg hover:shadow-primary/5">
                            <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

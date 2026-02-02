'use client'
import { motion } from 'framer-motion';

export default function WhoThisIsFor() {
    const audiences = [
        'Beginners with no experience',
        'Students and job seekers',
        'Entrepreneurs & Small Business Owners',
        'Freelancers wanting new skills',
        'Anyone who wants to earn online'
    ];

    return (
        <section className="py-32 bg-background border-y border-white/5">
            <div className="container mx-auto px-4 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-bold mb-16"
                >
                    This Program Is Perfect For
                </motion.h2>
                <div className="flex flex-wrap justify-center gap-4">
                    {audiences.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="px-8 py-4 rounded-full bg-zinc-900 border border-white/5 text-gray-300 font-medium hover:bg-zinc-800 hover:text-white hover:border-primary/50 transition-all cursor-default"
                        >
                            {item}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

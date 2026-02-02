import Link from 'next/link';
import { Check, ArrowRight, Code, LayoutTemplate, PenTool } from 'lucide-react';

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
        <section id="programs" className="py-24 bg-surface relative overflow-hidden">
            {/* Decorative blobs */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full poiter-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Choose Your Track</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">Practical, project-based learning. Pick the skill you want to master.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {programs.map((program) => (
                        <div key={program.id} className="relative group bg-background/50 backdrop-blur-sm border border-white/5 rounded-3xl p-8 hover:border-white/10 transition-all duration-300 hover:-translate-y-2 flex flex-col">

                            {/* Gradient Border Effect on Hover (Pseudo-element) */}
                            <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${program.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none`} />

                            <div className="mb-6 flex justify-between items-start">
                                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${program.color} p-0.5 shadow-lg`}>
                                    <div className="w-full h-full bg-surface rounded-[14px] flex items-center justify-center">
                                        {program.icon}
                                    </div>
                                </div>
                                <div className="px-3 py-1 bg-white/5 rounded-full text-xs font-semibold text-gray-300 border border-white/5">
                                    {program.badge}
                                </div>
                            </div>

                            <h3 className="text-2xl font-bold mb-2 text-white">{program.title}</h3>
                            <p className="text-gray-400 text-sm mb-6 leading-relaxed">{program.pitch}</p>

                            <ul className="mb-8 space-y-3 flex-grow">
                                {program.skills.map(skill => (
                                    <li key={skill} className="flex items-start gap-3 text-sm text-gray-300">
                                        <Check className="w-5 h-5 text-green-400 shrink-0" />
                                        {skill}
                                    </li>
                                ))}
                            </ul>

                            <div className="pt-6 border-t border-white/5">
                                <div className="flex items-end justify-between mb-4">
                                    <div>
                                        <div className="text-sm text-gray-400">{program.duration} • Online</div>
                                        <div className="text-3xl font-bold text-white mt-1">{program.price} <span className="text-sm font-normal text-gray-500">{program.regFee}</span></div>
                                    </div>
                                </div>

                                <Link href={`/register?program=${program.id}`} className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-semibold bg-white/5 text-white hover:bg-white hover:text-black transition-all duration-300 group-hover:shadow-lg">
                                    {program.cta}
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

import { Calendar, Hammer, Rocket, Award } from 'lucide-react';

const steps = [
    {
        icon: <Calendar className="w-6 h-6 text-white" />,
        color: "bg-blue-500",
        days: 'Day 1–2',
        title: 'Foundations',
        desc: 'Basics, tools setup, goal definition, and quick wins to get you started immediately.'
    },
    {
        icon: <Hammer className="w-6 h-6 text-white" />,
        color: "bg-purple-500",
        days: 'Day 3–6',
        title: 'Build Phase',
        desc: 'Hands-on creation. You will start building your website pages or designing your first real assets with assignments.'
    },
    {
        icon: <Rocket className="w-6 h-6 text-white" />,
        color: "bg-pink-500",
        days: 'Day 7–10',
        title: 'Upgrade Phase',
        desc: 'Optimization, branding, structure, and adding that professional polish that separates amateurs from pros.'
    },
    {
        icon: <Award className="w-6 h-6 text-white" />,
        color: "bg-yellow-500",
        days: 'Day 11–14',
        title: 'Final Project + Presentation',
        desc: 'Finalize your project, receive instructor feedback, and graduate with a portfolio-ready outcome.'
    }
];

export default function Journey() {
    return (
        <section id="how-it-works" className="py-24 bg-surface">
            <div className="container mx-auto px-4 max-w-4xl">
                <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">Your 14-Day Learning Journey</h2>

                <div className="relative pl-8 md:pl-0">
                    {/* Vertical Line */}
                    <div className="absolute top-0 bottom-0 left-8 md:left-1/2 w-px bg-gradient-to-b from-primary/50 to-transparent -translate-x-1/2 md:block hidden" />
                    <div className="absolute top-0 bottom-0 left-8 w-px bg-white/10 -translate-x-1/2 md:hidden" />

                    <div className="space-y-12">
                        {steps.map((step, index) => (
                            <div key={index} className={`relative flex flex-col md:flex-row gap-8 items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>

                                {/* Content Side */}
                                <div className="flex-1 md:text-right w-full">
                                    <div className={`p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors ${index % 2 === 0 ? '' : 'md:text-left'}`}>
                                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white mb-3 ${step.color} bg-opacity-20`}>
                                            {step.days}
                                        </span>
                                        <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                                        <p className="text-gray-400 text-sm">{step.desc}</p>
                                    </div>
                                </div>

                                {/* Center Icon */}
                                <div className={`absolute left-0 md:left-1/2 -translate-x-1/2 flex items-center justify-center w-16 h-16 rounded-full border-4 border-surface shadow-xl z-10 ${step.color}`}>
                                    {step.icon}
                                </div>

                                {/* Empty Side for balance */}
                                <div className="flex-1 hidden md:block" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

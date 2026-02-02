import { Zap, MonitorPlay, Users, Briefcase } from 'lucide-react';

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

export default function WhyUs() {
    return (
        <section id="why-us" className="py-24 bg-background">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Why Our 2-Week Bootcamps Work</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">We cut the fluff and focus on getting you results. Here is how we differ from traditional lengthy courses.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, idx) => (
                        <div key={idx} className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/[0.07] transition-all duration-300 group">
                            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

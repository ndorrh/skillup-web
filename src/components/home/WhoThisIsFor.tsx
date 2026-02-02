export default function WhoThisIsFor() {
    const audiences = [
        'Beginners with no experience',
        'Students and job seekers',
        'Entrepreneurs & Small Business Owners',
        'Freelancers wanting new skills',
        'Anyone who wants to earn online'
    ];

    return (
        <section className="py-24 bg-surface-highlight border-y border-white/5">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold mb-12">This Program Is Perfect For</h2>
                <div className="flex flex-wrap justify-center gap-4">
                    {audiences.map((item, idx) => (
                        <div key={idx} className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 hover:border-primary/50 transition-colors cursor-default">
                            {item}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import WhyUs from "@/components/home/WhyUs";
import Programs from "@/components/home/Programs";
import Journey from "@/components/home/Journey";
import WhoThisIsFor from "@/components/home/WhoThisIsFor";
import Footer from "@/components/layout/Footer";
import Link from 'next/link';

export default function Home() {
  return (
    <main className="bg-background min-h-screen text-foreground">
      <Navbar />
      <Hero />
      <WhyUs />
      <Programs />
      <Journey />
      <WhoThisIsFor />

      {/* Pricing / Final CTA Section */}
      <section id="pricing" className="py-24 text-center bg-background border-t border-white/5">
        <div className="container mx-auto px-4">
          <div className="inline-block p-1 rounded-full bg-gradient-to-r from-primary to-secondary mb-6">
            <div className="px-4 py-1 bg-black rounded-full text-xs font-bold text-white uppercase tracking-wider">
              Limited Spots Available
            </div>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Ready to Start Building?</h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-10 text-lg">
            Choose your track above and enroll today. Join a community of makers and start your journey.
          </p>

          <Link href="/register" className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-200 bg-primary rounded-full hover:bg-primary/90 hover:scale-105 shadow-[0_0_20px_rgba(79,70,229,0.3)]">
            Enroll Now
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}

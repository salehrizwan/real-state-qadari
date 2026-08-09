import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          alt="Premium Real Estate"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black/90 via-brand-black/70 to-transparent"></div>
        <div className="absolute inset-0 bg-brand-charcoal/30 mix-blend-multiply"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Decorative Line */}
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[2px] w-12 bg-brand-gold"></div>
              <span className="text-brand-gold uppercase tracking-[0.2em] text-sm font-semibold">
                Commercial & Residential Real Estate Solutions
              </span>
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6 text-white">
              Find Your Place.<br />
              <span className="text-brand-gold">Build Your Future.</span>
            </h1>

            <p className="text-lg sm:text-xl text-brand-gray/90 mb-10 max-w-2xl font-light leading-relaxed">
              Qadri Real Estate — Trusted in Commercial & Residential Sale & Purchase. Discover premium properties in Lahore and Islamabad.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#properties"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-gold text-brand-black hover:bg-brand-gold-warm transition-all duration-300 text-sm font-bold uppercase tracking-widest rounded-sm"
              >
                Explore Properties
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/923208661212"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border border-white text-white hover:border-brand-gold hover:text-brand-gold transition-all duration-300 text-sm font-bold uppercase tracking-widest rounded-sm"
              >
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

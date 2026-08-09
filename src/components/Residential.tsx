import { motion } from 'motion/react';
import { ArrowRight, Home, CheckCircle2 } from 'lucide-react';

const CATEGORIES = [
  'Luxury Houses',
  'Modern Apartments',
  'Residential Plots',
  'Farmhouses',
  'Villas'
];

export default function Residential() {
  return (
    <section id="residential" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1 relative h-[500px]"
          >
            <img 
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
              alt="Premium Residential Property"
              className="w-full h-full object-cover rounded-sm shadow-2xl"
            />
            {/* Elegant Border Accent */}
            <div className="absolute -inset-4 border border-brand-gold/30 -z-10 rounded-sm hidden sm:block"></div>
            
            {/* Floating Badge */}
            <div className="absolute top-8 -right-8 bg-white border-l-4 border-brand-gold p-6 shadow-xl hidden sm:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-brand-gold/10 flex items-center justify-center rounded-full">
                  <Home className="w-6 h-6 text-brand-gold" />
                </div>
                <div>
                  <div className="text-brand-charcoal font-serif text-xl mb-1">Dream Homes</div>
                  <div className="text-brand-charcoal/60 text-sm font-light">Secure & Luxurious</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[2px] w-12 bg-brand-gold"></div>
              <span className="text-brand-gold uppercase tracking-[0.2em] text-sm font-semibold">
                Living Spaces
              </span>
            </div>
            
            <h2 className="font-serif text-4xl sm:text-5xl text-brand-charcoal mb-6">
              Residential Properties
            </h2>
            
            <p className="text-brand-charcoal/80 font-light text-lg mb-8 leading-relaxed">
              Find the perfect place to call home. Qadri Real Estate offers access to Pakistan's most sought-after residential sectors. From luxury villas to secure apartment living, we help you secure your family's future.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {CATEGORIES.map((cat, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-gold" />
                  <span className="text-brand-charcoal font-light">{cat}</span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-gold text-brand-black hover:bg-brand-gold-warm transition-all duration-300 text-sm font-bold uppercase tracking-widest rounded-sm"
            >
              Explore Residential Properties
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

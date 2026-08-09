import { motion } from 'motion/react';
import { ArrowRight, Building, CheckCircle2 } from 'lucide-react';

const CATEGORIES = [
  'Offices',
  'Shops',
  'Commercial Buildings',
  'Business Spaces',
  'Investment Properties'
];

export default function Commercial() {
  return (
    <section id="commercial" className="py-24 bg-brand-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[2px] w-12 bg-brand-gold"></div>
              <span className="text-brand-gold uppercase tracking-[0.2em] text-sm font-semibold">
                Investment Opportunities
              </span>
            </div>
            
            <h2 className="font-serif text-4xl sm:text-5xl text-white mb-6">
              Commercial Properties
            </h2>
            
            <p className="text-brand-gray/80 font-light text-lg mb-8 leading-relaxed">
              Qadri Real Estate specializes in high-yield commercial real estate sale and purchase. We connect ambitious businesses with premium locations and offer investors highly lucrative commercial opportunities across prime sectors.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {CATEGORIES.map((cat, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-gold" />
                  <span className="text-white font-light">{cat}</span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-black transition-all duration-300 text-sm font-bold uppercase tracking-widest rounded-sm"
            >
              Explore Commercial Properties
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-[500px]"
          >
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
              alt="Premium Commercial Building"
              className="w-full h-full object-cover rounded-sm shadow-2xl"
            />
            {/* Elegant Border Accent */}
            <div className="absolute -inset-4 border border-brand-gold/30 -z-10 rounded-sm hidden sm:block"></div>
            
            {/* Floating Badge */}
            <div className="absolute bottom-8 -left-8 bg-brand-charcoal border-l-4 border-brand-gold p-6 shadow-xl hidden sm:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-brand-gold/10 flex items-center justify-center rounded-full">
                  <Building className="w-6 h-6 text-brand-gold" />
                </div>
                <div>
                  <div className="text-white font-serif text-xl mb-1">Prime Locations</div>
                  <div className="text-brand-gray/60 text-sm font-light">High ROI potential</div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

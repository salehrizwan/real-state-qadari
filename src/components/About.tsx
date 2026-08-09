import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      
      {/* Abstract Gold Accent Graphic */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-brand-gold/5 to-transparent opacity-50 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[2px] w-12 bg-brand-gold"></div>
              <span className="text-brand-gold uppercase tracking-[0.2em] text-sm font-semibold">
                About Qadri Real Estate
              </span>
            </div>
            
            <h2 className="font-serif text-4xl sm:text-5xl text-brand-charcoal mb-8 leading-tight">
              Transparency, Professionalism, and Dependable Service.
            </h2>
            
            <p className="text-brand-charcoal/80 font-light text-lg mb-6 leading-relaxed">
              Qadri Real Estate provides professional assistance for commercial and residential property sale and purchase, helping clients navigate their real estate requirements with a focus on transparency, professionalism and dependable service.
            </p>

            <p className="text-brand-charcoal/80 font-light text-lg mb-10 leading-relaxed">
              Whether you are looking to secure a lucrative commercial investment, find your family's dream home, or seamlessly sell a valuable asset, our dedicated team is here to guide you every step of the way.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-gold text-brand-black hover:bg-brand-gold-warm transition-all duration-300 text-sm font-bold uppercase tracking-widest rounded-sm"
            >
              Talk to Our Team
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-sm relative">
              <img 
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Real Estate Professional Office"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 border-[20px] border-white/80"></div>
            </div>
            
            {/* Elegant overlay logo treatment placeholder */}
            <div className="absolute -bottom-8 -left-8 bg-white p-8 border border-gray-200 shadow-2xl hidden md:block">
              <div className="text-center">
                <span className="block font-serif text-3xl text-brand-charcoal tracking-widest uppercase mb-1">Qadri</span>
                <div className="h-[1px] w-full bg-brand-gold mb-1"></div>
                <span className="block text-[0.65rem] text-brand-gold tracking-[0.3em] uppercase">Real Estate</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

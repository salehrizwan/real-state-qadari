import { ElementType } from 'react';
import { motion } from 'motion/react';
import { Home, Building2, Briefcase, TrendingUp, Search, Handshake } from 'lucide-react';
import { SERVICES } from '../data';

const iconMap: Record<string, ElementType> = {
  Home,
  Building2,
  Briefcase,
  TrendingUp,
  Search,
  Handshake,
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-brand-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[2px] w-8 bg-brand-gold"></div>
            <span className="text-brand-gold uppercase tracking-[0.2em] text-sm font-semibold">Our Services</span>
            <div className="h-[2px] w-8 bg-brand-gold"></div>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl text-white">Comprehensive Real Estate Solutions</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon] || Home;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-brand-black p-8 rounded-sm border border-white/5 hover:border-brand-gold/50 transition-all duration-300 group flex flex-col items-center text-center"
              >
                <div className="w-20 h-20 rounded-full border border-brand-gold/30 flex items-center justify-center mb-6 group-hover:bg-brand-gold transition-colors duration-300">
                  <Icon className="w-8 h-8 text-brand-gold group-hover:text-brand-black transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-serif text-white mb-4">{service.title}</h3>
                <p className="text-brand-gray/70 font-light text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

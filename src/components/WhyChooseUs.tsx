import { motion } from 'motion/react';
import { ShieldCheck, TrendingUp, Award, Users } from 'lucide-react';

const REASONS = [
  {
    icon: ShieldCheck,
    title: 'Trusted Property Guidance',
    description: 'We prioritize transparency and secure transactions, ensuring your peace of mind in every deal.'
  },
  {
    icon: TrendingUp,
    title: 'Commercial & Residential Expertise',
    description: 'Deep understanding of market trends across both living spaces and corporate real estate.'
  },
  {
    icon: Award,
    title: 'Professional Service',
    description: 'A commitment to excellence, clear communication, and dependable support from start to finish.'
  },
  {
    icon: Users,
    title: 'Client-Focused Approach',
    description: 'We listen to your specific needs to match you with properties that align with your exact goals.'
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Subtle Background Pattern/Overlay */}
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[2px] w-8 bg-brand-gold"></div>
            <span className="text-brand-gold uppercase tracking-[0.2em] text-sm font-semibold">The Qadri Difference</span>
            <div className="h-[2px] w-8 bg-brand-gold"></div>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl text-brand-charcoal mb-6">Why Choose Qadri Real Estate?</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {REASONS.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white border border-gray-200 p-8 rounded-sm hover:border-brand-gold/40 transition-colors duration-300 group"
              >
                <div className="w-16 h-16 bg-gray-50 flex items-center justify-center rounded-sm mb-6 border border-gray-100 group-hover:border-brand-gold/50 transition-colors">
                  <Icon className="w-8 h-8 text-brand-gold" />
                </div>
                <h3 className="text-xl font-serif text-brand-charcoal mb-4">{reason.title}</h3>
                <p className="text-brand-charcoal/70 font-light text-sm leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  );
}

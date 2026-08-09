import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';

export default function AreasWeServe() {
  return (
    <section className="py-24 bg-brand-charcoal relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[2px] w-8 bg-brand-gold"></div>
            <span className="text-brand-gold uppercase tracking-[0.2em] text-sm font-semibold">Our Coverage</span>
            <div className="h-[2px] w-8 bg-brand-gold"></div>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl text-white">Areas We Serve</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group relative h-80 overflow-hidden rounded-sm"
          >
            <img 
              src="https://images.unsplash.com/photo-1596422846543-74c6e271abb6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Lahore, Pakistan"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/40 to-transparent opacity-90 group-hover:opacity-80 transition-opacity"></div>
            
            <div className="absolute bottom-0 left-0 w-full p-8">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-5 h-5 text-brand-gold" />
                <span className="text-brand-gold text-sm uppercase tracking-widest font-semibold">Primary Location</span>
              </div>
              <h3 className="font-serif text-3xl text-white mb-2">Lahore, Punjab</h3>
              <p className="text-brand-gray/80 font-light">Including DHA Lahore and premier sectors.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group relative h-80 overflow-hidden rounded-sm"
          >
            <img 
              src="https://images.unsplash.com/photo-1588824141643-4dc975b33100?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Islamabad, Pakistan"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/40 to-transparent opacity-90 group-hover:opacity-80 transition-opacity"></div>
            
            <div className="absolute bottom-0 left-0 w-full p-8">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-5 h-5 text-brand-gold" />
                <span className="text-brand-gold text-sm uppercase tracking-widest font-semibold">Service Location</span>
              </div>
              <h3 className="font-serif text-3xl text-white mb-2">Islamabad</h3>
              <p className="text-brand-gray/80 font-light">Capital Territory, Pakistan.</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

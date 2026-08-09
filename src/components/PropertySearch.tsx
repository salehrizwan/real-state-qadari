import { Search } from 'lucide-react';
import { motion } from 'motion/react';

export default function PropertySearch() {
  return (
    <section className="relative z-20 -mt-16 sm:-mt-24 px-4 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="bg-white border border-gray-200 shadow-xl p-6 sm:p-8 rounded-sm"
      >
        <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6 items-end">
          
          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-widest text-brand-charcoal/70 font-semibold">Property Type</label>
            <div className="relative">
              <select className="w-full bg-gray-50 border border-gray-200 text-brand-charcoal p-3 rounded-sm appearance-none focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-colors">
                <option value="">Any Type</option>
                <option value="residential">Residential</option>
                <option value="commercial">Commercial</option>
                <option value="plot">Plot</option>
                <option value="house">House</option>
                <option value="apartment">Apartment</option>
                <option value="office">Office</option>
                <option value="shop">Shop</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-brand-gold">
                ▼
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-widest text-brand-charcoal/70 font-semibold">Purpose</label>
            <div className="relative">
              <select className="w-full bg-gray-50 border border-gray-200 text-brand-charcoal p-3 rounded-sm appearance-none focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-colors">
                <option value="sale">For Sale</option>
                <option value="purchase">For Purchase</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-brand-gold">
                ▼
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-widest text-brand-charcoal/70 font-semibold">Location</label>
            <input 
              type="text" 
              placeholder="e.g. DHA Phase 6" 
              className="w-full bg-gray-50 border border-gray-200 text-brand-charcoal p-3 rounded-sm focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-colors placeholder:text-brand-charcoal/40"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-widest text-brand-charcoal/70 font-semibold">Price Range</label>
            <div className="relative">
              <select className="w-full bg-gray-50 border border-gray-200 text-brand-charcoal p-3 rounded-sm appearance-none focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-colors">
                <option value="">Any Price</option>
                <option value="under_1_crore">Under 1 Crore</option>
                <option value="1_to_5_crore">1 Crore - 5 Crore</option>
                <option value="5_to_10_crore">5 Crore - 10 Crore</option>
                <option value="above_10_crore">Above 10 Crore</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-brand-gold">
                ▼
              </div>
            </div>
          </div>

          <button
            type="button"
            className="w-full bg-brand-gold text-brand-black hover:bg-brand-gold-warm transition-colors p-3 flex items-center justify-center gap-2 rounded-sm font-bold tracking-widest uppercase text-sm h-[50px]"
          >
            <Search className="w-4 h-4" />
            Search
          </button>

        </form>
      </motion.div>
    </section>
  );
}

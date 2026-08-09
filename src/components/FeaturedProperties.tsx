import { useState } from 'react';
import { motion } from 'motion/react';
import { FEATURED_PROPERTIES } from '../data';
import { MapPin, ArrowRight, Bed, Bath, Square } from 'lucide-react';

export default function FeaturedProperties() {
  const [filter, setFilter] = useState<'All' | 'Residential' | 'Commercial' | 'Plot'>('All');

  const filteredProperties = filter === 'All' 
    ? FEATURED_PROPERTIES 
    : FEATURED_PROPERTIES.filter(p => p.type === filter);

  return (
    <section id="properties" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-brand-gold uppercase tracking-[0.2em] text-sm font-semibold mb-2">Featured Listings</h2>
            <h3 className="font-serif text-4xl text-brand-charcoal">Exclusive Properties</h3>
            <p className="mt-4 text-brand-charcoal/70 font-light text-lg">
              * The properties below are representative placeholders. Please contact us for our current exclusive inventory.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {['All', 'Residential', 'Commercial', 'Plots'].map((f) => {
              const mappedFilter = f === 'Plots' ? 'Plot' : f;
              return (
                <button
                  key={f}
                  onClick={() => setFilter(mappedFilter as any)}
                  className={`px-5 py-2 text-xs font-semibold uppercase tracking-widest rounded-sm transition-all duration-300 ${
                    filter === mappedFilter 
                      ? 'bg-brand-gold text-brand-black' 
                      : 'bg-brand-black text-brand-charcoal border border-white/20 hover:border-brand-gold'
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-sm overflow-hidden border border-gray-200 hover:border-brand-gold/30 transition-all duration-300"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <div className="absolute top-4 left-4 z-10 flex gap-2">
                  <span className="bg-brand-gold text-brand-black text-xs font-bold uppercase tracking-widest py-1 px-3 rounded-sm shadow-md">
                    {property.category}
                  </span>
                </div>
                <img 
                  src={property.image} 
                  alt={property.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal to-transparent opacity-80"></div>
                <div className="absolute bottom-4 left-4 text-brand-gold font-serif text-xl">
                  {property.pricePlaceholder}
                </div>
              </div>

              {/* Content Container */}
              <div className="p-6">
                <h4 className="text-xl font-serif text-brand-charcoal mb-2 group-hover:text-brand-gold transition-colors">{property.title}</h4>
                <div className="flex items-center gap-2 text-brand-charcoal/60 text-sm mb-4">
                  <MapPin className="w-4 h-4 text-brand-gold" />
                  {property.location}
                </div>
                <p className="text-brand-charcoal/70 text-sm font-light line-clamp-2 mb-6">
                  {property.description}
                </p>

                {/* Features (if any) */}
                <div className="flex items-center gap-4 text-brand-charcoal/60 text-sm mb-6 pb-6 border-b border-gray-100">
                  {property.bedrooms && (
                    <div className="flex items-center gap-1.5"><Bed className="w-4 h-4 text-brand-gold"/> {property.bedrooms} Beds</div>
                  )}
                  {property.bathrooms && (
                    <div className="flex items-center gap-1.5"><Bath className="w-4 h-4 text-brand-gold"/> {property.bathrooms} Baths</div>
                  )}
                  {property.area && (
                    <div className="flex items-center gap-1.5"><Square className="w-4 h-4 text-brand-gold"/> {property.area}</div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                    <button className="text-brand-charcoal text-sm font-semibold uppercase tracking-wider group-hover:text-brand-gold transition-colors flex items-center gap-2">
                      Request Info <ArrowRight className="w-4 h-4" />
                    </button>
                    <a 
                      href={`https://wa.me/923208661212?text=Hello Qadri Real Estate, I'm interested in the property: ${property.title} located at ${property.location}. Please contact me.`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-bold uppercase tracking-widest bg-gray-50 text-brand-gold border border-brand-gold py-2 px-4 rounded-sm hover:bg-brand-gold hover:text-brand-black transition-all"
                    >
                      WhatsApp
                    </a>
                  </div>
                  <button className="w-full text-xs font-bold uppercase tracking-widest bg-brand-charcoal text-brand-gold py-2.5 px-4 rounded-sm hover:bg-black transition-all flex justify-center items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse"></span>
                    Ask AI About This Property
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

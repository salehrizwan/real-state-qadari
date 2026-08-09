import { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, MessageSquare, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    purpose: 'Commercial Property Purchase',
    requirements: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          source: 'Contact Form'
        })
      });
      setStatus('success');
      setFormData({ name: '', phone: '', email: '', purpose: 'Commercial Property Purchase', requirements: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      console.error(error);
      setStatus('idle');
    }
  };

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[2px] w-12 bg-brand-gold"></div>
              <span className="text-brand-gold uppercase tracking-[0.2em] text-sm font-semibold">
                Get In Touch
              </span>
            </div>
            
            <h2 className="font-serif text-4xl sm:text-5xl text-brand-charcoal mb-4">
              Contact Qadri Real Estate
            </h2>
            <p className="text-brand-gold font-light tracking-widest uppercase mb-10 text-sm">
              Commercial & Residential Sale Purchase
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white flex items-center justify-center rounded-sm shrink-0 border border-gray-200">
                  <Phone className="w-5 h-5 text-brand-gold" />
                </div>
                <div>
                  <h4 className="text-brand-charcoal font-semibold uppercase tracking-wider text-sm mb-1">Phone</h4>
                  <a href="tel:+923208661212" className="text-brand-charcoal/80 hover:text-brand-gold transition-colors block text-lg font-light">
                    0320-8661212
                  </a>
                  <span className="text-brand-charcoal/50 text-xs">Intl: +92 320 8661212</span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white flex items-center justify-center rounded-sm shrink-0 border border-gray-200">
                  <Mail className="w-5 h-5 text-brand-gold" />
                </div>
                <div>
                  <h4 className="text-brand-charcoal font-semibold uppercase tracking-wider text-sm mb-1">Email</h4>
                  <a href="mailto:bilalg731@gmail.com" className="text-brand-charcoal/80 hover:text-brand-gold transition-colors block text-lg font-light">
                    bilalg731@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white flex items-center justify-center rounded-sm shrink-0 border border-gray-200">
                  <MapPin className="w-5 h-5 text-brand-gold" />
                </div>
                <div>
                  <h4 className="text-brand-charcoal font-semibold uppercase tracking-wider text-sm mb-1">Office Location</h4>
                  <p className="text-brand-charcoal/80 font-light leading-relaxed">
                    A2 Building Near DHA Main Office,<br />
                    DHA Phase 6, Lahore,<br />
                    Pakistan, 54000
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <a href="tel:+923208661212" className="flex items-center gap-2 px-6 py-3 bg-transparent border border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-black transition-all duration-300 text-sm font-bold uppercase tracking-widest rounded-sm">
                <Phone className="w-4 h-4" /> Call Now
              </a>
              <a href="https://wa.me/923208661212" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3 bg-brand-gold text-brand-black hover:bg-brand-gold-warm transition-all duration-300 text-sm font-bold uppercase tracking-widest rounded-sm">
                <MessageSquare className="w-4 h-4" /> WhatsApp Us
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 md:p-10 border border-gray-200 rounded-sm shadow-2xl relative"
          >
            {/* Top decorative line */}
            <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-brand-gold/50 to-transparent"></div>
            
            <h3 className="font-serif text-2xl text-brand-charcoal mb-6">Send an Inquiry</h3>
            
            <form className="space-y-6" onSubmit={handleSubmit}>
              {status === 'success' ? (
                <div className="bg-brand-gold/10 border border-brand-gold text-brand-charcoal p-4 rounded-sm flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-brand-gold" />
                  <div>
                    <p className="font-semibold text-sm uppercase tracking-wider">Thank You!</p>
                    <p className="text-sm font-light">Your inquiry has been received. The Qadri Real Estate team will review your request.</p>
                  </div>
                </div>
              ) : null}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-brand-charcoal/70 font-semibold">Name</label>
                  <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-gray-50 border border-gray-200 text-brand-charcoal p-3 rounded-sm focus:outline-none focus:border-brand-gold transition-colors" placeholder="Your Name" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-brand-charcoal/70 font-semibold">Phone Number</label>
                  <input type="tel" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full bg-gray-50 border border-gray-200 text-brand-charcoal p-3 rounded-sm focus:outline-none focus:border-brand-gold transition-colors" placeholder="Your Phone" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-brand-charcoal/70 font-semibold">Email</label>
                <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-gray-50 border border-gray-200 text-brand-charcoal p-3 rounded-sm focus:outline-none focus:border-brand-gold transition-colors" placeholder="Your Email" />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-brand-charcoal/70 font-semibold">Interested In</label>
                <select value={formData.purpose} onChange={e => setFormData({...formData, purpose: e.target.value})} className="w-full bg-gray-50 border border-gray-200 text-brand-charcoal p-3 rounded-sm focus:outline-none focus:border-brand-gold transition-colors appearance-none">
                  <option>Commercial Property Purchase</option>
                  <option>Commercial Property Sale</option>
                  <option>Residential Property Purchase</option>
                  <option>Residential Property Sale</option>
                  <option>General Inquiry</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-brand-charcoal/70 font-semibold">Message</label>
                <textarea rows={4} value={formData.requirements} onChange={e => setFormData({...formData, requirements: e.target.value})} className="w-full bg-gray-50 border border-gray-200 text-brand-charcoal p-3 rounded-sm focus:outline-none focus:border-brand-gold transition-colors resize-none" placeholder="How can we help you?"></textarea>
              </div>

              <button type="submit" disabled={status === 'submitting'} className="w-full bg-brand-gold text-brand-black hover:bg-brand-gold-warm transition-all duration-300 p-4 flex items-center justify-center gap-2 rounded-sm font-bold tracking-widest uppercase text-sm mt-4 disabled:opacity-50">
                <Send className="w-4 h-4" />
                {status === 'submitting' ? 'Sending...' : 'Send Inquiry'}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

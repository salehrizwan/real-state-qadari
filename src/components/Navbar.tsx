import { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'Properties', href: '#properties' },
  { name: 'Commercial', href: '#commercial' },
  { name: 'Residential', href: '#residential' },
  { name: 'About Us', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-sm py-4 shadow-md' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#home" className="flex items-center gap-2">
              {/* Note: This uses a placeholder or the actual uploaded logo */}
              <img src="/logo.jpg" alt="Qadri Real Estate Logo" className="h-12 w-auto object-contain bg-transparent rounded-sm" onError={(e) => {
                // Fallback if logo.jpg isn't in public folder yet
                (e.target as HTMLImageElement).style.display = 'none';
                (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
              }} />
              <span className="hidden font-serif text-2xl tracking-widest text-brand-gold uppercase">Qadri<span className={isScrolled ? "text-brand-charcoal" : "text-white"}> Real Estate</span></span>
            </a>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm uppercase tracking-wider transition-colors relative group font-medium ${isScrolled ? 'text-brand-charcoal hover:text-brand-gold' : 'text-brand-gray hover:text-brand-gold'}`}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-brand-gold transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <a href="tel:+923208661212" className={`flex items-center gap-2 px-5 py-2.5 bg-transparent border border-brand-gold hover:bg-brand-gold hover:text-brand-black transition-all duration-300 text-sm font-semibold uppercase tracking-wider rounded-sm ${isScrolled ? 'text-brand-charcoal' : 'text-brand-gold'}`}>
              <Phone className="w-4 h-4" />
              Call Now
            </a>
            <a href="https://wa.me/923208661212" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-2.5 bg-brand-gold text-brand-black hover:bg-brand-gold-warm transition-all duration-300 text-sm font-semibold uppercase tracking-wider rounded-sm shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:shadow-[0_0_20px_rgba(212,175,55,0.5)]">
              <MessageSquare className="w-4 h-4" />
              WhatsApp
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`${isScrolled ? 'text-brand-charcoal hover:text-brand-gold' : 'text-brand-gold hover:text-white'} transition-colors p-2`}
            >
              {mobileMenuOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 shadow-2xl overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 flex flex-col">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-brand-charcoal hover:text-brand-gold hover:bg-gray-50 transition-colors uppercase tracking-widest border-b border-gray-100 last:border-0"
                >
                  {link.name}
                </a>
              ))}
              <div className="flex flex-col gap-3 pt-4 px-3">
                <a href="tel:+923208661212" className="flex items-center justify-center gap-2 px-5 py-3 bg-transparent border border-brand-gold text-brand-gold rounded-sm text-sm font-semibold uppercase tracking-wider">
                  <Phone className="w-4 h-4" /> Call Now
                </a>
                <a href="https://wa.me/923208661212" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 px-5 py-3 bg-brand-gold text-brand-black rounded-sm text-sm font-semibold uppercase tracking-wider">
                  <MessageSquare className="w-4 h-4" /> WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

import { Youtube, Instagram } from 'lucide-react';

const LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'Properties', href: '#properties' },
  { name: 'Commercial', href: '#commercial' },
  { name: 'Residential', href: '#residential' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '#contact' },
];

// Custom TikTok Icon since Lucide doesn't have it natively in standard set sometimes, or just use a placeholder
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-brand-black pt-20 pb-10 border-t border-brand-charcoal/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Info */}
          <div className="col-span-1 lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img src="/logo.jpg" alt="Qadri Real Estate Logo" className="h-14 w-auto object-contain bg-transparent rounded-sm" onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
                (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
              }} />
              <div className="hidden">
                <span className="block font-serif text-2xl text-brand-gold tracking-widest uppercase">Qadri</span>
                <span className="block text-white text-sm tracking-[0.2em] uppercase mt-1">Real Estate</span>
              </div>
            </div>
            <p className="text-brand-gray/60 font-light text-sm leading-relaxed max-w-md mb-6">
              Commercial & Residential Sale Purchase. Your trusted partner for premium real estate investments in Pakistan.
            </p>
            
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-brand-gray/60 hover:text-brand-gold hover:border-brand-gold transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-brand-gray/60 hover:text-brand-gold hover:border-brand-gold transition-colors">
                <TikTokIcon className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-brand-gray/60 hover:text-brand-gold hover:border-brand-gold transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-serif text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {LINKS.map(link => (
                <li key={link.name}>
                  <a href={link.href} className="text-brand-gray/60 hover:text-brand-gold transition-colors text-sm font-light">
                    {link.name}
                  </a>
                </li>
              ))}
              <li>
                <a href="/admin" className="text-brand-gray/60 hover:text-brand-gold transition-colors text-sm font-light">
                  Admin Dashboard
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-serif text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:+923208661212" className="text-brand-gray/60 hover:text-brand-gold transition-colors text-sm font-light flex flex-col">
                  <span className="text-brand-gray/40 text-xs uppercase tracking-widest mb-1">Phone</span>
                  0320-8661212
                </a>
              </li>
              <li>
                <a href="mailto:bilalg731@gmail.com" className="text-brand-gray/60 hover:text-brand-gold transition-colors text-sm font-light flex flex-col">
                  <span className="text-brand-gray/40 text-xs uppercase tracking-widest mb-1">Email</span>
                  bilalg731@gmail.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-brand-gray/40 text-xs font-light">
            © {new Date().getFullYear()} Qadri Real Estate. All Rights Reserved.
          </p>
          <div className="text-brand-gray/40 text-xs font-light space-x-4">
            <a href="#" className="hover:text-brand-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Terms of Service</a>
          </div>
        </div>
        
      </div>
    </footer>
  );
}

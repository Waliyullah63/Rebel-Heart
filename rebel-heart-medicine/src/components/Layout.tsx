import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';
import CartOverlay from './CartOverlay';
import LeadMagnetPopup from './LeadMagnetPopup';

const Navbar = ({ onOpenCart }: { onOpenCart: () => void }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { itemCount } = useCart();
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Breathwork', path: '/breathwork' },
    { name: 'Reiki', path: '/reiki' },
    { name: 'Mentorship', path: '/mentorship' },
    { name: 'Training', path: '/training' },
    { name: 'Shop', path: '/shop' },
    { name: 'Events', path: '/events' },
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/blog' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex flex-col items-center group">
            <span className="text-2xl font-serif tracking-widest uppercase group-hover:text-brand-gold transition-colors">Rebel Heart</span>
            <span className="text-[10px] uppercase tracking-[0.3em] font-sans opacity-60">Medicine</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm uppercase tracking-wider hover:text-brand-gold transition-colors ${
                  location.pathname === link.path ? 'text-brand-gold' : 'text-white/80'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <button 
              onClick={onOpenCart}
              className="relative p-2 hover:text-brand-gold transition-colors cursor-pointer"
            >
              <ShoppingBag size={20} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-gold text-brand-dark text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
            <Link to="/schedule" className="bg-brand-gold text-brand-dark px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white transition-all">
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <button 
              onClick={onOpenCart}
              className="relative p-2"
            >
              <ShoppingBag size={20} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-gold text-brand-dark text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-dark border-b border-white/10"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-serif tracking-widest uppercase border-b border-white/5"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/schedule"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-4 text-brand-gold font-serif tracking-widest uppercase"
              >
                Schedule Session
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-dark border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex flex-col items-start mb-6">
              <span className="text-2xl font-serif tracking-widest uppercase">Rebel Heart</span>
              <span className="text-[10px] uppercase tracking-[0.3em] font-sans opacity-60">Medicine</span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Empowering souls through breathwork, reiki, and sacred ceremonies. Reclaim your power and awaken your divine essence.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-brand-gold transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-brand-gold transition-colors"><Mail size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-brand-gold uppercase tracking-widest text-xs font-bold mb-6">Services</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><Link to="/breathwork" className="hover:text-white transition-colors">Breathwork</Link></li>
              <li><Link to="/reiki" className="hover:text-white transition-colors">Reiki Healing</Link></li>
              <li><Link to="/cacao" className="hover:text-white transition-colors">Cacao Ceremonies</Link></li>
              <li><Link to="/mentorship" className="hover:text-white transition-colors">1:1 Mentorship</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-brand-gold uppercase tracking-widest text-xs font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><Link to="/about" className="hover:text-white transition-colors">About Beau</Link></li>
              <li><Link to="/training" className="hover:text-white transition-colors">Healer Training</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-brand-gold uppercase tracking-widest text-xs font-bold mb-6">Newsletter</h4>
            <p className="text-white/60 text-sm mb-4">Join the tribe for weekly insights and sacred practices.</p>
            <form className="flex flex-col space-y-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-brand-gold"
              />
              <button className="bg-brand-gold text-brand-dark py-2 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-white transition-all">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-white/40">
          <p>© 2024 Rebel Heart Medicine. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isCartOpen, setIsCartOpen] = React.useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onOpenCart={() => setIsCartOpen(true)} />
      <main className="flex-grow pt-20">
        {children}
      </main>
      <Footer />
      <CartOverlay isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <LeadMagnetPopup />
    </div>
  );
};

import React from 'react';
import { motion } from 'motion/react';
import { Shield, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Mentorship = () => {
  const { addToCart } = useCart();

  const packages = [
    {
      id: 'mentor-shift',
      name: 'The Shift Point',
      price: 1500,
      image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800',
      type: 'service' as const,
      description: 'A 4-week intensive mentorship to break through blockages and align with your purpose.',
      features: ['4x 1:1 Deep Dive Sessions', 'Unlimited Voxer Support', 'Custom Breathwork Practices', 'Energetic Blueprint Analysis']
    },
    {
      id: 'mentor-sovereign',
      name: 'The Sovereign Path',
      price: 4500,
      image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800',
      type: 'service' as const,
      description: 'A 3-month comprehensive journey for those ready to lead their tribe and master their energy.',
      features: ['12x 1:1 Deep Dive Sessions', 'Priority Voxer Support', 'Business & Brand Strategy', 'Sacred Leadership Training']
    }
  ];

  return (
    <div className="bg-brand-dark">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=2000" 
            alt="Mentorship" 
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-transparent to-brand-dark" />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-brand-gold uppercase tracking-widest text-xs font-bold mb-4 block">Sacred Leadership</span>
            <h1 className="text-5xl md:text-7xl font-serif mb-6">1:1 <span className="italic">Mentorship</span></h1>
            <p className="text-white/60 max-w-2xl mx-auto text-lg font-light">
              Step into your power. Lead with integrity. Master your energy.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tiers */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Choose Your Path</h2>
            <p className="text-white/60">Deeply immersive mentorship for the modern leader.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {packages.map((pkg) => (
              <div key={pkg.id} className="glass p-12 rounded-3xl flex flex-col relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Shield size={120} />
                </div>
                <h3 className="text-3xl font-serif mb-2">{pkg.name}</h3>
                <p className="text-4xl font-sans font-bold text-brand-gold mb-8">${pkg.price}</p>
                <p className="text-white/70 mb-10 leading-relaxed">{pkg.description}</p>
                <ul className="space-y-4 mb-12 flex-grow">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-4 text-sm text-white/60">
                      <CheckCircle size={18} className="text-brand-gold shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="space-y-4">
                  <Link to="/contact" className="block w-full bg-brand-gold text-brand-dark py-5 rounded-full text-sm font-bold uppercase tracking-widest text-center hover:bg-white transition-all">
                    Apply Now
                  </Link>
                  <button 
                    onClick={() => addToCart(pkg)}
                    className="block w-full border border-white/10 py-5 rounded-full text-sm font-bold uppercase tracking-widest text-center hover:bg-white/5 transition-all"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Mentorship;

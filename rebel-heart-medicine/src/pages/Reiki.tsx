import React from 'react';
import { motion } from 'motion/react';
import { Zap, CheckCircle, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Reiki = () => {
  const { addToCart } = useCart();

  const services = [
    {
      id: 'reiki-1',
      name: 'Single Reiki Session (60 min)',
      price: 125,
      image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800',
      type: 'service' as const,
      description: 'A deeply relaxing energy healing session to balance your chakras and restore your energetic blueprint.'
    },
    {
      id: 'reiki-3',
      name: '3-Session Package',
      price: 325,
      image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800',
      type: 'service' as const,
      description: 'Sustain the shift with a series of three focused reiki sessions for deep energetic alignment.'
    }
  ];

  return (
    <div className="bg-brand-dark">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=2000" 
            alt="Reiki Healing" 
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
            <span className="text-brand-gold uppercase tracking-widest text-xs font-bold mb-4 block">The Art of Energy Healing</span>
            <h1 className="text-5xl md:text-7xl font-serif mb-6">Sacred <span className="italic">Reiki</span></h1>
            <p className="text-white/60 max-w-2xl mx-auto text-lg font-light">
              Balance your energy. Restore your peace. Reclaim your vitality.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'Chakra Balancing', desc: 'Align your energy centers to ensure a smooth flow of life force throughout your body.' },
              { title: 'Stress Reduction', desc: 'Enter a state of deep relaxation that allows your nervous system to reset and heal.' },
              { title: 'Energetic Clearing', desc: 'Remove stagnant energy and blockages that prevent you from living your truth.' }
            ].map((benefit, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-brand-gold/10 flex items-center justify-center mb-6 text-brand-gold">
                  <Zap size={32} />
                </div>
                <h3 className="text-xl font-serif mb-4">{benefit.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing/Booking */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Energy Alignment</h2>
            <p className="text-white/60">Visible pricing for a frictionless experience. Book your healing session today.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {services.map((service) => (
              <div key={service.id} className="glass p-10 rounded-2xl flex flex-col">
                <h3 className="text-2xl font-serif mb-2">{service.name}</h3>
                <p className="text-3xl font-sans font-bold text-brand-gold mb-6">${service.price}</p>
                <p className="text-white/60 text-sm mb-8 flex-grow">{service.description}</p>
                <ul className="space-y-4 mb-10 text-xs uppercase tracking-widest text-white/40">
                  <li className="flex items-center gap-3"><CheckCircle size={14} className="text-brand-gold" /> 1:1 Energy Healing</li>
                  <li className="flex items-center gap-3"><CheckCircle size={14} className="text-brand-gold" /> Chakra Assessment</li>
                  <li className="flex items-center gap-3"><CheckCircle size={14} className="text-brand-gold" /> Integration Support</li>
                </ul>
                <div className="space-y-4">
                  <Link to="/schedule" className="block w-full bg-brand-gold text-brand-dark py-4 rounded-full text-xs font-bold uppercase tracking-widest text-center hover:bg-white transition-all">
                    Book Now
                  </Link>
                  <button 
                    onClick={() => addToCart(service)}
                    className="block w-full border border-white/10 py-4 rounded-full text-xs font-bold uppercase tracking-widest text-center hover:bg-white/5 transition-all"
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

export default Reiki;

import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, CheckCircle, ArrowRight, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Training = () => {
  const { addToCart } = useCart();

  const training = {
    id: 'training-bw-1',
    name: 'Breathwork Level 1: The Activation',
    price: 1997,
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800',
    type: 'course' as const,
    description: 'A comprehensive 8-week certification program to master the art of breathwork facilitation.'
  };

  return (
    <div className="bg-brand-dark">
      {/* Hero */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=2000" 
            alt="Healer Training" 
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
            <span className="text-brand-gold uppercase tracking-widest text-xs font-bold mb-4 block">Become the Guide</span>
            <h1 className="text-5xl md:text-7xl font-serif mb-6">Healer <span className="italic">Training</span></h1>
            <p className="text-white/60 max-w-2xl mx-auto text-lg font-light">
              Master the medicine of breath. Lead with integrity. Transform lives.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Course Details */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <div>
              <h2 className="text-4xl font-serif mb-8">Breathwork Level 1: <br /><span className="text-brand-gold italic">The Activation</span></h2>
              <p className="text-white/70 leading-relaxed mb-8">
                This isn't just a certification. It's a deep personal initiation. Over 8 weeks, you will learn the science, the soul, and the sacred responsibility of holding space for others through conscious connected breathing.
              </p>
              
              <div className="space-y-6 mb-12">
                {[
                  'The Science of Respiration & Physiology',
                  'Trauma-Informed Space Holding',
                  'Energetic Blueprinting & Chakra Work',
                  'The Art of Musical Curation',
                  'Business of Healing & Ethics'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 text-white/60">
                    <CheckCircle size={20} className="text-brand-gold shrink-0" />
                    <span className="text-sm uppercase tracking-widest">{item}</span>
                  </div>
                ))}
              </div>

              <div className="glass p-10 rounded-2xl">
                <h3 className="text-2xl font-serif mb-6">Enrollment Options</h3>
                <div className="space-y-6">
                  <div className="flex justify-between items-center border-b border-white/5 pb-4">
                    <div>
                      <p className="font-bold uppercase tracking-widest text-xs">Pay In Full</p>
                      <p className="text-[10px] opacity-40">Save $200</p>
                    </div>
                    <p className="text-2xl font-sans font-bold text-brand-gold">$1,997</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-bold uppercase tracking-widest text-xs">Payment Plan</p>
                      <p className="text-[10px] opacity-40">6 monthly payments</p>
                    </div>
                    <p className="text-2xl font-sans font-bold text-brand-gold">$397/mo</p>
                  </div>
                </div>
                <button 
                  onClick={() => addToCart(training)}
                  className="w-full bg-brand-gold text-brand-dark py-5 rounded-full text-sm font-bold uppercase tracking-widest mt-10 hover:bg-white transition-all"
                >
                  Apply for Enrollment
                </button>
              </div>
            </div>

            <div className="space-y-8">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800" 
                  alt="Training Session" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="glass p-6 rounded-2xl text-center">
                  <Zap className="mx-auto mb-4 text-brand-gold" size={32} />
                  <p className="text-2xl font-serif">50+</p>
                  <p className="text-[10px] uppercase tracking-widest opacity-40">Hours of Training</p>
                </div>
                <div className="glass p-6 rounded-2xl text-center">
                  <GraduationCap className="mx-auto mb-4 text-brand-gold" size={32} />
                  <p className="text-2xl font-serif">Master</p>
                  <p className="text-[10px] uppercase tracking-widest opacity-40">Certification</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Training;

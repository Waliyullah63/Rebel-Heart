import React from 'react';
import { motion } from 'motion/react';
import { Wind, CheckCircle, ArrowRight, Calendar, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Breathwork = () => {
  const { addToCart } = useCart();

  const services = [
    {
      id: 'bw-1',
      name: 'Single Session (60 min)',
      price: 150,
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800',
      type: 'service' as const,
      description: 'A deep dive into conscious connected breathing to release tension and activate your energy.'
    },
    {
      id: 'bw-3',
      name: '3-Session Package',
      price: 400,
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800',
      type: 'service' as const,
      description: 'Deepen your practice and sustain the shift with a series of three focused sessions.'
    },
    {
      id: 'bw-group',
      name: 'Group Breathwork Journey',
      price: 45,
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800',
      type: 'service' as const,
      description: 'Join the collective for a powerful group journey. Held bi-weekly online or in-person.'
    }
  ];

  return (
    <div className="bg-brand-dark">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=2000" 
            alt="Breathwork" 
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
            <span className="text-brand-gold uppercase tracking-widest text-xs font-bold mb-4 block">The Medicine of Breath</span>
            <h1 className="text-5xl md:text-7xl font-serif mb-6">Conscious <span className="italic">Breathwork</span></h1>
            <p className="text-white/60 max-w-2xl mx-auto text-lg font-light">
              Release what no longer serves you. Activate your life force. Return to your true self.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'Emotional Release', desc: 'Shed years of stored trauma and emotional baggage in a safe, held container.' },
              { title: 'Mental Clarity', desc: 'Quiet the noise and access deep states of intuition and creative insight.' },
              { title: 'Physical Vitality', desc: 'Oxygenate your cells and boost your immune system through specific techniques.' }
            ].map((benefit, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-brand-gold/10 flex items-center justify-center mb-6 text-brand-gold">
                  <Wind size={32} />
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
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Choose Your Journey</h2>
            <p className="text-white/60">Visible pricing for a frictionless experience. Book your transformation today.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.id} className="glass p-10 rounded-2xl flex flex-col">
                <h3 className="text-2xl font-serif mb-2">{service.name}</h3>
                <p className="text-3xl font-sans font-bold text-brand-gold mb-6">${service.price}</p>
                <p className="text-white/60 text-sm mb-8 flex-grow">{service.description}</p>
                <ul className="space-y-4 mb-10 text-xs uppercase tracking-widest text-white/40">
                  <li className="flex items-center gap-3"><CheckCircle size={14} className="text-brand-gold" /> 1:1 Guided Session</li>
                  <li className="flex items-center gap-3"><CheckCircle size={14} className="text-brand-gold" /> Integration Support</li>
                  <li className="flex items-center gap-3"><CheckCircle size={14} className="text-brand-gold" /> Sacred Space Holding</li>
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

      {/* Testimonial */}
      <section className="py-32 bg-brand-earth/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="flex justify-center mb-8 text-brand-gold">
            {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
          </div>
          <p className="text-2xl md:text-3xl font-serif italic mb-8">
            "Beau's breathwork sessions are a portal to another dimension. I've never felt more connected to my soul and my purpose."
          </p>
          <p className="text-xs uppercase tracking-[0.3em] font-bold text-brand-gold">— David M., Creative Director</p>
        </div>
      </section>

      {/* FAQ Teaser */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl font-serif mb-8">Common Questions</h2>
              <div className="space-y-8">
                <div>
                  <h4 className="text-brand-gold uppercase tracking-widest text-xs font-bold mb-2">Is this safe?</h4>
                  <p className="text-white/60 text-sm">Yes, breathwork is a safe and natural process. However, we always conduct a brief health screening before your first session.</p>
                </div>
                <div>
                  <h4 className="text-brand-gold uppercase tracking-widest text-xs font-bold mb-2">What should I bring?</h4>
                  <p className="text-white/60 text-sm">Comfortable clothes, a water bottle, and an open heart. We provide mats, blankets, and eye masks.</p>
                </div>
              </div>
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800" 
                alt="Sacred Space" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Breathwork;

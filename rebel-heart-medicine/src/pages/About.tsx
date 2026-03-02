import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="bg-brand-dark">
      {/* Hero */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1542385151-efd9000785a0?auto=format&fit=crop&q=80&w=2000" 
            alt="Beau Bowker - Sacred Space" 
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
            <span className="text-brand-gold uppercase tracking-widest text-xs font-bold mb-4 block">The Guide</span>
            <h1 className="text-5xl md:text-7xl font-serif mb-6">Beau <span className="italic">Bowker</span></h1>
            <p className="text-white/60 max-w-2xl mx-auto text-lg font-light">
              Healer. Breathwork Facilitator. Sacred Space Holder.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden glass">
              <img 
                src="https://images.unsplash.com/photo-1542385151-efd9000785a0?auto=format&fit=crop&q=80&w=800" 
                alt="Beau Bowker - The Journey" 
                className="w-full h-full object-cover opacity-80"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h2 className="text-4xl font-serif mb-8">The <span className="italic text-brand-gold">Journey</span> Back to Self</h2>
              <p className="text-white/70 leading-relaxed mb-8">
                My journey began in the depths of modern burnout. I was successful by every external metric, but internally, I was a desert. It was through the medicine of breath and the ancient wisdom of energy healing that I found my way back to my soul.
              </p>
              <p className="text-white/70 leading-relaxed mb-8">
                Today, I am dedicated to helping others navigate their own shift. Whether through breathwork, reiki, or sacred ceremonies, my mission is to provide a grounded, powerful space for you to reclaim your sovereign power.
              </p>
              <div className="space-y-6">
                <div className="flex items-center gap-4 text-white/60">
                  <div className="w-10 h-10 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold">
                    <MapPin size={18} />
                  </div>
                  <span className="text-xs uppercase tracking-widest">Based in Los Angeles, CA</span>
                </div>
                <div className="flex items-center gap-4 text-white/60">
                  <div className="w-10 h-10 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold">
                    <Instagram size={18} />
                  </div>
                  <span className="text-xs uppercase tracking-widest">@beau_bowker</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-32 bg-brand-earth/10 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-serif mb-6">Sacred <span className="italic">Lineage</span></h2>
            <p className="text-white/60">Trained in the ancient arts for the modern world.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'Master Breathwork Facilitator', desc: 'Over 1,000 hours of facilitation experience in group and private settings.' },
              { title: 'Reiki Master Teacher', desc: 'Initiated into the Usui Shiki Ryoho lineage of energy healing.' },
              { title: 'Ceremonialist', desc: 'Trained in sacred space holding and plant medicine integration.' }
            ].map((cred, i) => (
              <div key={i} className="glass p-10 rounded-2xl text-center">
                <h3 className="text-xl font-serif mb-4 text-brand-gold">{cred.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{cred.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Gift, Send } from 'lucide-react';

const LeadMagnetPopup = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const hasSeen = localStorage.getItem('hasSeenLeadMagnet');
      if (!hasSeen) {
        setIsVisible(true);
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    localStorage.setItem('hasSeenLeadMagnet', 'true');
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-2xl bg-brand-dark border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
          >
            <div className="md:w-1/2 aspect-square md:aspect-auto">
              <img 
                src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800" 
                alt="Free Gift" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="md:w-1/2 p-10 flex flex-col justify-center">
              <button onClick={handleClose} className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors">
                <X size={20} />
              </button>
              <div className="flex items-center gap-3 text-brand-gold mb-4">
                <Gift size={20} />
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Free Resource</span>
              </div>
              <h2 className="text-3xl font-serif mb-4">Morning Activation Guide</h2>
              <p className="text-white/60 text-sm mb-8 leading-relaxed">
                Start your day with divine focus. Get my free 15-minute breathwork and meditation guide delivered to your inbox.
              </p>
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleClose(); }}>
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-sm focus:outline-none focus:border-brand-gold transition-all"
                  required
                />
                <button className="w-full bg-brand-gold text-brand-dark py-4 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white transition-all flex items-center justify-center gap-3">
                  <Send size={16} /> Send Me The Guide
                </button>
              </form>
              <p className="text-[10px] text-center text-white/20 mt-6 uppercase tracking-widest">
                No spam. Just sacred medicine.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default LeadMagnetPopup;

import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, Globe, ArrowRight } from 'lucide-react';

const Schedule = () => {
  return (
    <div className="bg-brand-dark min-h-screen">
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <span className="text-brand-gold uppercase tracking-widest text-xs font-bold mb-4 block">The Shift Begins Here</span>
            <h1 className="text-5xl md:text-7xl font-serif mb-6">Book Your <span className="italic">Session</span></h1>
            <p className="text-white/60 max-w-2xl mx-auto text-lg font-light">
              Select a time that works for you. All sessions are held virtually via Zoom or in-person in Los Angeles.
            </p>
          </div>

          <div className="glass rounded-3xl overflow-hidden min-h-[700px] relative">
            {/* Calendly Simulation */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center">
              <Calendar size={64} className="text-brand-gold mb-8 opacity-20" />
              <h2 className="text-3xl font-serif mb-6">Booking Calendar Loading...</h2>
              <p className="text-white/60 mb-12 max-w-md">In a real application, this would be an embedded Calendly or Acuity Scheduling widget.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl">
                {[
                  { title: 'Breathwork', time: '60 min', price: '$150' },
                  { title: 'Reiki Healing', time: '60 min', price: '$125' },
                  { title: '1:1 Mentorship', time: '90 min', price: 'Application Only' }
                ].map((item, i) => (
                  <div key={i} className="border border-white/10 p-8 rounded-2xl hover:border-brand-gold transition-all cursor-pointer group">
                    <h3 className="text-xl font-serif mb-2 group-hover:text-brand-gold transition-colors">{item.title}</h3>
                    <div className="flex items-center justify-center gap-4 text-xs uppercase tracking-widest text-white/40 mb-6">
                      <span className="flex items-center gap-2"><Clock size={14} /> {item.time}</span>
                      <span className="flex items-center gap-2"><Globe size={14} /> Virtual/In-Person</span>
                    </div>
                    <p className="text-brand-gold font-bold mb-8">{item.price}</p>
                    <button className="w-full bg-white/5 border border-white/10 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-brand-gold hover:text-brand-dark transition-all">
                      Select Time
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Schedule;

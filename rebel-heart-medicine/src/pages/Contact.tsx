import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Instagram, Send } from 'lucide-react';

const Contact = () => {
  return (
    <div className="bg-brand-dark min-h-screen">
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <span className="text-brand-gold uppercase tracking-widest text-xs font-bold mb-4 block">Connect With Us</span>
            <h1 className="text-5xl md:text-7xl font-serif mb-6">Sacred <span className="italic">Contact</span></h1>
            <p className="text-white/60 max-w-2xl mx-auto text-lg font-light">
              Have questions about a session, training, or ceremony? Reach out and let's begin the conversation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Contact Info */}
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-serif mb-8">Get in <span className="italic text-brand-gold">Touch</span></h2>
                <p className="text-white/60 leading-relaxed mb-12">
                  I personally read every message and will get back to you within 48 hours. For urgent booking inquiries, please use the schedule page.
                </p>
              </div>

              <div className="space-y-8">
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-dark transition-all">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Email</p>
                    <p className="text-lg font-serif">hello@rebelheartmedicine.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-dark transition-all">
                    <Instagram size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Instagram</p>
                    <p className="text-lg font-serif">@beau_bowker</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-dark transition-all">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Location</p>
                    <p className="text-lg font-serif">Los Angeles, CA & Worldwide</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="glass p-12 rounded-3xl">
              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-white/60">Full Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-brand-gold transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-white/60">Email Address</label>
                    <input 
                      type="email" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-brand-gold transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-white/60">Subject</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-brand-gold transition-all appearance-none">
                    <option className="bg-brand-dark">General Inquiry</option>
                    <option className="bg-brand-dark">Breathwork Session</option>
                    <option className="bg-brand-dark">Reiki Healing</option>
                    <option className="bg-brand-dark">Mentorship Application</option>
                    <option className="bg-brand-dark">Event Booking</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-white/60">Your Message</label>
                  <textarea 
                    rows={6}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-brand-gold transition-all resize-none"
                    placeholder="How can I support your journey?"
                  />
                </div>
                <button className="w-full bg-brand-gold text-brand-dark py-5 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-white transition-all flex items-center justify-center gap-3">
                  <Send size={18} /> Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

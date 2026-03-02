import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star, Shield, Zap, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=2000" 
            alt="Spiritual Healing" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-transparent to-brand-dark" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-gold uppercase tracking-[0.4em] text-xs font-bold mb-6 block">Awaken Your Divine Essence</span>
            <h1 className="text-6xl md:text-8xl font-serif mb-8 leading-tight">
              Reclaim Your <br />
              <span className="italic text-gradient">Sovereign Power</span>
            </h1>
            <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
              Transformational breathwork, sacred reiki, and soul-led mentorship for the modern seeker. Step into the shift.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/schedule" className="bg-brand-gold text-brand-dark px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-white transition-all w-full sm:w-auto">
                Book a Session
              </Link>
              <Link to="/training" className="border border-white/20 hover:border-brand-gold px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest transition-all w-full sm:w-auto">
                Healer Training
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
          <div className="w-px h-12 bg-white" />
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-12 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-40 grayscale">
            <span className="text-xl font-serif italic">Spirit Magazine</span>
            <span className="text-xl font-serif italic">The Healing Hub</span>
            <span className="text-xl font-serif italic">Awaken Today</span>
            <span className="text-xl font-serif italic">Soulful Living</span>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-32 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Sacred Offerings</h2>
            <p className="text-white/60 max-w-xl mx-auto">Deeply transformational practices designed to clear blockages and activate your highest potential.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Breathwork',
                desc: 'Release trapped emotion and access altered states of consciousness through conscious connected breathing.',
                link: '/breathwork',
                img: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800'
              },
              {
                title: 'Reiki Healing',
                desc: 'Channel universal life force energy to balance your chakras and restore your energetic blueprint.',
                link: '/reiki',
                img: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800'
              },
              {
                title: 'Cacao Ceremonies',
                desc: 'Heart-opening medicine journeys using ceremonial grade cacao to connect with your inner wisdom.',
                link: '/cacao',
                img: 'https://images.unsplash.com/photo-1544787210-2827443cb69b?auto=format&fit=crop&q=80&w=800'
              }
            ].map((service, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-2xl aspect-[4/5]"
              >
                <img 
                  src={service.img} 
                  alt={service.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <h3 className="text-2xl font-serif mb-3">{service.title}</h3>
                  <p className="text-sm text-white/70 mb-6 line-clamp-2">{service.desc}</p>
                  <Link to={service.link} className="inline-flex items-center text-brand-gold text-xs font-bold uppercase tracking-widest group-hover:gap-4 transition-all">
                    Explore <ArrowRight size={16} className="ml-2" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Beau Teaser */}
      <section className="py-32 bg-brand-earth/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1542385151-efd9000785a0?auto=format&fit=crop&q=80&w=800" 
                  alt="Beau Bowker - Spiritual Guide" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 glass p-8 rounded-2xl hidden md:block">
                <p className="text-brand-gold font-serif italic text-xl mb-2">"The shift is internal."</p>
                <p className="text-xs uppercase tracking-widest opacity-60">— Beau Bowker</p>
              </div>
            </div>
            <div>
              <span className="text-brand-gold uppercase tracking-widest text-xs font-bold mb-6 block">The Guide</span>
              <h2 className="text-4xl md:text-5xl font-serif mb-8">Meet Beau Bowker</h2>
              <p className="text-white/70 leading-relaxed mb-8">
                Beau is a master breathwork facilitator and reiki healer dedicated to helping individuals break through the noise of modern life to find their true center. With over a decade of experience in sacred arts, he provides a grounded, powerful space for transformation.
              </p>
              <Link to="/about" className="inline-flex items-center text-white border-b border-brand-gold pb-2 text-sm font-bold uppercase tracking-widest hover:text-brand-gold transition-colors">
                Read the Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Soul Transformations</h2>
            <div className="flex justify-center gap-1 text-brand-gold">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "Beau's breathwork sessions are unlike anything I've ever experienced. I released years of suppressed grief in just one hour.",
                author: "James T.",
                role: "Entrepreneur"
              },
              {
                text: "The Reiki healing brought me back to a state of peace I hadn't felt in a decade. Truly a master of his craft.",
                author: "Sarah L.",
                role: "Yoga Instructor"
              },
              {
                text: "The 1:1 mentorship changed the trajectory of my life. I finally have the clarity and courage to lead my tribe.",
                author: "Michael R.",
                role: "Creative Director"
              }
            ].map((t, i) => (
              <div key={i} className="glass p-10 rounded-2xl">
                <p className="text-lg italic font-serif mb-8 text-white/90">"{t.text}"</p>
                <div>
                  <p className="font-bold uppercase tracking-widest text-xs text-brand-gold">{t.author}</p>
                  <p className="text-[10px] uppercase tracking-widest opacity-40">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Magnet */}
      <section className="py-32 bg-brand-gold text-brand-dark">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-serif mb-8">Begin Your Journey</h2>
          <p className="text-lg mb-12 opacity-80">Download my free "Morning Activation" breathwork guide and start your day with divine focus.</p>
          <form className="flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-grow bg-brand-dark/5 border border-brand-dark/20 rounded-full px-8 py-4 focus:outline-none focus:border-brand-dark"
            />
            <button className="bg-brand-dark text-white px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-brand-earth transition-all">
              Send Me The Guide
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;

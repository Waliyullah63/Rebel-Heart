import React from 'react';
import { motion } from 'motion/react';
import { Calendar, MapPin, Ticket, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Events = () => {
  const { addToCart } = useCart();

  const events = [
    {
      id: 'event-spirit',
      name: 'Spirit Messages & Soul Healing',
      price: 85,
      date: 'March 24, 2024',
      location: 'Los Angeles, CA',
      image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800',
      type: 'event' as const,
      description: 'An evening of mediumship and deep energetic healing to connect with the beyond.'
    },
    {
      id: 'event-equinox',
      name: 'Spring Equinox Activation',
      price: 125,
      date: 'March 20, 2024',
      location: 'Sedona, AZ',
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800',
      type: 'event' as const,
      description: 'A full-day immersive retreat to align with the energy of the spring equinox.'
    }
  ];

  return (
    <div className="bg-brand-dark">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=2000" 
            alt="Events" 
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
            <span className="text-brand-gold uppercase tracking-widest text-xs font-bold mb-4 block">Gather the Tribe</span>
            <h1 className="text-5xl md:text-7xl font-serif mb-6">Sacred <span className="italic">Events</span></h1>
            <p className="text-white/60 max-w-2xl mx-auto text-lg font-light">
              Join us for immersive experiences, ceremonies, and soul-led gatherings.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Event List */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="space-y-12">
            {events.map((event) => (
              <div key={event.id} className="glass rounded-3xl overflow-hidden flex flex-col md:flex-row group">
                <div className="md:w-1/3 aspect-video md:aspect-auto overflow-hidden">
                  <img 
                    src={event.image} 
                    alt={event.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="md:w-2/3 p-10 flex flex-col justify-center">
                  <div className="flex flex-wrap gap-6 mb-6 text-[10px] uppercase tracking-[0.2em] font-bold text-brand-gold">
                    <span className="flex items-center gap-2"><Calendar size={14} /> {event.date}</span>
                    <span className="flex items-center gap-2"><MapPin size={14} /> {event.location}</span>
                  </div>
                  <h3 className="text-3xl font-serif mb-4">{event.name}</h3>
                  <p className="text-white/60 text-sm mb-8 leading-relaxed max-w-xl">{event.description}</p>
                  <div className="flex flex-col sm:flex-row items-center gap-6">
                    <p className="text-2xl font-sans font-bold text-brand-gold">${event.price}</p>
                    <button 
                      onClick={() => addToCart(event)}
                      className="bg-brand-gold text-brand-dark px-10 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white transition-all flex items-center gap-3"
                    >
                      <Ticket size={16} /> Get Tickets
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;

import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Download, Play, BookOpen, ArrowRight, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Shop = () => {
  const { addToCart } = useCart();

  const products = [
    {
      id: 'shop-med-1',
      name: 'Morning Activation Meditation',
      price: 15,
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800',
      type: 'digital' as const,
      description: 'A 15-minute guided meditation to align your energy and start your day with purpose.'
    },
    {
      id: 'shop-bw-rec',
      name: 'Sovereign Breathwork Recording',
      price: 25,
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800',
      type: 'digital' as const,
      description: 'A full 60-minute guided breathwork journey for deep emotional release at home.'
    },
    {
      id: 'shop-guide-1',
      name: 'The Healer\'s Handbook',
      price: 45,
      image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800',
      type: 'digital' as const,
      description: 'A comprehensive digital guide to sacred space holding and energetic ethics.'
    },
    {
      id: 'shop-course-mini',
      name: 'Introduction to Sacred Arts',
      price: 197,
      image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800',
      type: 'course' as const,
      description: 'A self-paced mini-course covering the fundamentals of reiki, breathwork, and cacao.'
    }
  ];

  return (
    <div className="bg-brand-dark">
      {/* Hero */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=2000" 
            alt="Shop" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-transparent to-brand-dark" />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-brand-gold uppercase tracking-widest text-xs font-bold mb-4 block">Digital Medicine</span>
            <h1 className="text-5xl md:text-7xl font-serif mb-6">Online <span className="italic">Store</span></h1>
            <p className="text-white/60 max-w-2xl mx-auto text-lg font-light">
              Guided meditations, breathwork recordings, and sacred training materials.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <div key={product.id} className="group flex flex-col">
                <div className="aspect-square rounded-2xl overflow-hidden mb-6 relative">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button 
                      onClick={() => addToCart(product)}
                      className="bg-white text-brand-dark p-4 rounded-full hover:bg-brand-gold transition-colors"
                    >
                      <ShoppingBag size={24} />
                    </button>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-brand-gold text-brand-dark text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                      {product.type === 'digital' ? 'Digital' : 'Course'}
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-serif mb-2 group-hover:text-brand-gold transition-colors">{product.name}</h3>
                <p className="text-brand-gold font-sans font-bold mb-4">${product.price}</p>
                <p className="text-white/60 text-xs mb-6 line-clamp-2 leading-relaxed">{product.description}</p>
                <button 
                  onClick={() => addToCart(product)}
                  className="mt-auto border border-white/10 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-white/5 transition-all"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Revenue Stream Promo */}
      <section className="py-32 bg-brand-earth/10 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-4xl font-serif mb-8">The Healer's <span className="italic">Library</span></h2>
              <p className="text-white/70 leading-relaxed mb-8">
                Access my complete collection of guided practices and training materials. These are the same tools I use in my 1:1 mentorship and group ceremonies, now available for you to use in your own sacred space.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-4 text-white/60">
                  <Play size={20} className="text-brand-gold" />
                  <span className="text-xs uppercase tracking-widest">Video Training</span>
                </div>
                <div className="flex items-center gap-4 text-white/60">
                  <Download size={20} className="text-brand-gold" />
                  <span className="text-xs uppercase tracking-widest">PDF Guides</span>
                </div>
                <div className="flex items-center gap-4 text-white/60">
                  <BookOpen size={20} className="text-brand-gold" />
                  <span className="text-xs uppercase tracking-widest">Workbooks</span>
                </div>
                <div className="flex items-center gap-4 text-white/60">
                  <Heart size={20} className="text-brand-gold" />
                  <span className="text-xs uppercase tracking-widest">Soul Support</span>
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2 aspect-video rounded-3xl overflow-hidden glass">
              <img 
                src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800" 
                alt="Library" 
                className="w-full h-full object-cover opacity-60"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Shop;

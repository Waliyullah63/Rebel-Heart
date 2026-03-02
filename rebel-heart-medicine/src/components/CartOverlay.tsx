import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CartOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartOverlay: React.FC<CartOverlayProps> = ({ isOpen, onClose }) => {
  const { cart, total, removeFromCart, updateQuantity, itemCount } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-brand-dark z-[70] shadow-2xl border-l border-white/10 flex flex-col"
          >
            {/* Header */}
            <div className="p-8 border-b border-white/5 flex justify-between items-center">
              <div className="flex items-center gap-4">
                <ShoppingBag size={24} className="text-brand-gold" />
                <h2 className="text-2xl font-serif">Your Cart ({itemCount})</h2>
              </div>
              <button onClick={onClose} className="p-2 hover:text-brand-gold transition-colors">
                <X size={24} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-grow overflow-y-auto p-8 space-y-8 no-scrollbar">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                  <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center text-white/20">
                    <ShoppingBag size={40} />
                  </div>
                  <p className="text-white/40 font-serif italic text-lg">Your sacred cart is empty.</p>
                  <button 
                    onClick={onClose}
                    className="bg-brand-gold text-brand-dark px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white transition-all"
                  >
                    Continue Exploring
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-6 group">
                    <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0 border border-white/5">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-grow">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-serif text-lg group-hover:text-brand-gold transition-colors">{item.name}</h3>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-white/20 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <p className="text-brand-gold font-bold mb-4">${item.price}</p>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center border border-white/10 rounded-full px-3 py-1">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 hover:text-brand-gold transition-colors"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="w-8 text-center text-xs font-bold">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 hover:text-brand-gold transition-colors"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-8 border-t border-white/5 bg-white/[0.02]">
                <div className="flex justify-between items-center mb-8">
                  <span className="text-white/40 uppercase tracking-widest text-xs font-bold">Subtotal</span>
                  <span className="text-2xl font-sans font-bold text-brand-gold">${total.toFixed(2)}</span>
                </div>
                <button className="w-full bg-brand-gold text-brand-dark py-5 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-white transition-all flex items-center justify-center gap-3">
                  Proceed to Checkout <ArrowRight size={18} />
                </button>
                <p className="text-[10px] text-center text-white/20 mt-6 uppercase tracking-widest">
                  Secure Checkout Powered by Rebel Heart
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartOverlay;

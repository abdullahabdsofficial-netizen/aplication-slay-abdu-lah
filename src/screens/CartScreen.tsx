import React from 'react';
import { ArrowLeft, Trash2, Minus, Plus, ChevronRight, Tags, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function CartScreen() {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateCartQuantity } = useStore();

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = subtotal > 150 ? 0 : 15;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="p-10 flex flex-col items-center justify-center min-h-[80vh] gap-10 bg-[#050505]">
        <div className="w-32 h-32 bg-[#0a0a0a] rounded-sm flex items-center justify-center border border-white/5 opacity-50 relative">
          <ShoppingBag size={48} className="text-zinc-800" strokeWidth={1} />
          <div className="absolute top-0 right-0 w-2 h-2 bg-accent opacity-20" />
        </div>
        <div className="text-center space-y-3">
          <p className="font-mono text-[10px] tracking-[0.4em] text-zinc-600 uppercase font-black">Cargo Empty</p>
          <h2 className="text-4xl font-black font-display tracking-tighter text-white uppercase italic leading-none">EMPTY<br/><span className="text-accent underline decoration-accent/20">SHIPMENT</span></h2>
          <p className="text-zinc-500 text-[11px] font-medium max-w-[200px] leading-relaxed mx-auto">Found your next masterpiece? It's time to start the shipment.</p>
        </div>
        <button 
          onClick={() => navigate('/shop')}
          className="w-full max-w-[200px] bg-white text-black font-black px-10 py-5 rounded-sm tracking-[0.2em] uppercase text-[10px] active:scale-95 transition-transform"
        >
          Explore Drop
        </button>
      </div>
    );
  }

  return (
    <div className="p-8 pb-32 space-y-10 bg-[#050505]">
      <header className="flex justify-between items-center">
        <button 
          onClick={() => navigate(-1)}
          className="w-10 h-10 flex items-center justify-center rounded-full border border-white/10 hover:border-accent transition-colors"
        >
          <ArrowLeft size={18} />
        </button>
        <div className="text-center">
          <p className="font-mono text-[8px] tracking-[0.4em] text-zinc-600 uppercase font-black">The Shipment</p>
          <h1 className="text-xl font-black font-display tracking-tighter uppercase italic">SHOPPING BAG</h1>
        </div>
        <div className="w-10" />
      </header>

      <div className="space-y-6">
        <AnimatePresence mode="popLayout">
          {cart.map((item) => (
            <motion.div
              key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
              layout
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 50, opacity: 0 }}
              className="flex gap-5 p-5 bg-[#0a0a0a] rounded-[2.5rem] border border-white/5 relative overflow-hidden group"
            >
              <div className="w-24 h-24 rounded-[1.8rem] overflow-hidden bg-black shrink-0 border border-white/5">
                <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover grayscale opacity-80" referrerPolicy="no-referrer" />
              </div>
              <div className="flex flex-col justify-between flex-1 py-1">
                <div className="space-y-1">
                  <h3 className="font-bold text-xs uppercase tracking-tight italic text-white/90 line-clamp-1">{item.name}</h3>
                  <div className="flex gap-3 font-mono text-[9px] uppercase tracking-widest text-zinc-500">
                    <span>{item.selectedSize}</span>
                    <span className="text-zinc-800">|</span>
                    <span>{item.selectedColor}</span>
                  </div>
                </div>
                <div className="flex justify-between items-end">
                  <p className="font-black text-lg tracking-tighter text-accent italic">{formatPrice(item.price)}</p>
                  <div className="flex items-center bg-black/40 rounded-xl border border-white/5 p-1 gap-1">
                    <button 
                      onClick={() => updateCartQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center text-zinc-600 hover:text-white transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="font-mono text-xs w-6 text-center">{item.quantity}</span>
                    <button 
                      onClick={() => updateCartQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center text-accent"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)}
                className="absolute top-4 right-4 p-2 text-zinc-800 hover:text-red-500 transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="space-y-4">
        <label className="mono-label ml-2">Promo Token</label>
        <div className="relative">
          <Tags className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-700" size={18} />
          <input
            type="text"
            placeholder="ENTER DROP CODE"
            className="w-full bg-[#0a0a0a] border border-white/5 rounded-sm py-5 pl-14 pr-28 uppercase tracking-[0.3em] font-black text-[10px] outline-none focus:border-accent transition-colors"
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 text-accent font-black text-[9px] uppercase tracking-widest px-6 py-2 border border-accent/20 hover:bg-accent hover:text-black transition-all rounded-sm">Apply</button>
        </div>
      </div>

      <div className="bg-[#0a0a0a] p-10 rounded-[3.5rem] border border-white/5 space-y-8">
        <div className="space-y-4">
          <div className="flex justify-between items-center text-zinc-500 font-mono text-[9px] uppercase tracking-widest">
            <span>Cargo Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between items-center text-zinc-500 font-mono text-[9px] uppercase tracking-widest">
            <span>Shipping</span>
            <span className={cn(shipping === 0 && "text-accent")}>{shipping === 0 ? 'COMPLIMENTARY' : formatPrice(shipping)}</span>
          </div>
          <div className="h-px bg-white/5" />
          <div className="flex justify-between items-end">
            <span className="text-xl font-black font-display tracking-widest uppercase italic">TOTAL</span>
            <span className="text-4xl font-black text-accent tracking-tighter leading-none italic">{formatPrice(total)}</span>
          </div>
        </div>

        <button
          onClick={() => navigate('/checkout')}
          className="w-full bg-white text-black font-black uppercase tracking-[0.2em] py-6 rounded-sm flex items-center justify-center gap-4 active:scale-95 transition-all text-xs"
        >
          AUTHORIZE SHIPMENT <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}

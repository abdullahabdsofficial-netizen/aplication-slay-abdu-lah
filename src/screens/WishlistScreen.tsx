import React from 'react';
import { ArrowLeft, Heart, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function WishlistScreen() {
  const navigate = useNavigate();
  const { wishlist } = useStore();

  if (wishlist.length === 0) {
    return (
      <div className="p-10 flex flex-col items-center justify-center min-h-[80vh] gap-10 bg-[#050505]">
        <div className="w-32 h-32 bg-[#0a0a0a] rounded-sm flex items-center justify-center border border-white/5 opacity-50 relative">
          <Heart size={48} className="text-zinc-800" strokeWidth={1} />
          <div className="absolute top-0 right-0 w-2 h-2 bg-accent opacity-20" />
        </div>
        <div className="text-center space-y-3">
          <p className="font-mono text-[10px] tracking-[0.4em] text-zinc-600 uppercase font-black">Archive Empty</p>
          <h2 className="text-4xl font-black font-display tracking-tighter text-white uppercase italic leading-none">NO DESIRES<br/><span className="text-accent underline decoration-accent/20">STORED</span></h2>
          <p className="text-zinc-500 text-[11px] font-medium max-w-[200px] leading-relaxed mx-auto">Found something you love? Tap the heart to archive it here.</p>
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
          <p className="font-mono text-[8px] tracking-[0.4em] text-accent uppercase font-black">The Archive</p>
          <h1 className="text-xl font-black font-display tracking-tighter uppercase italic">WISHLIST</h1>
        </div>
        <div className="w-10" />
      </header>

      <div className="grid grid-cols-2 gap-4">
        {wishlist.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

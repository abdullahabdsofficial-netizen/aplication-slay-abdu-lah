import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, ShoppingBag, Star, Minus, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS } from '../mockData';
import { useStore } from '../context/StoreContext';
import { cn, formatPrice } from '../lib/utils';

export default function ProductDetailScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, wishlist, toggleWishlist } = useStore();
  
  const product = PRODUCTS.find(p => p.id === id);
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || '');
  const [selectedColor, setSelectedColor] = useState(product?.colors[0].name || '');
  const [activeImage, setActiveImage] = useState(0);

  if (!product) return <div className="p-8">Product not found</div>;

  const isWishlisted = wishlist.some(item => item.id === product.id);

  return (
    <div className="flex flex-col min-h-screen pb-32">
      {/* Product Gallery */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeImage}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            src={product.images[activeImage]}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>

        {/* Top Controls */}
        <div className="absolute top-8 left-6 right-6 flex justify-between items-center z-10">
          <button 
            onClick={() => navigate(-1)}
            className="w-12 h-12 flex items-center justify-center rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10"
          >
            <ArrowLeft size={20} />
          </button>
          <button 
            onClick={() => toggleWishlist(product)}
            className="w-12 h-12 flex items-center justify-center rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10"
          >
            <Heart size={20} className={cn(isWishlisted && "fill-accent text-accent border-accent shadow-[0_0_15px_#39FF14]")} />
          </button>
        </div>

        {/* Image Indicators */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {product.images.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveImage(i)}
              className={cn(
                "h-1 rounded-full transition-all duration-300",
                i === activeImage ? "w-8 bg-accent" : "w-2 bg-white/40"
              )}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 bg-black rounded-t-[3rem] -mt-10 relative z-20 px-8 pt-10 space-y-8">
        <div className="space-y-4">
          <div className="flex justify-between items-start gap-4">
            <h1 className="text-3xl font-black font-display tracking-tight leading-none uppercase italic">{product.name}</h1>
            <p className="text-3xl font-black text-accent tracking-tighter shadow-accent/20 drop-shadow-lg">{formatPrice(product.price)}</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 bg-accent/10 border border-accent/20 px-3 py-1 rounded-full">
              <Star size={14} className="fill-accent text-accent" />
              <span className="text-xs font-black text-accent">{product.rating}</span>
            </div>
            <span className="text-white/40 text-[10px] font-black uppercase tracking-widest italic decoration-white/20 underline underline-offset-4">
              {product.reviews.length} Verified Reviews
            </span>
          </div>
        </div>

        <p className="text-white/60 text-sm leading-relaxed font-medium">
          {product.description}
        </p>

        {/* Color Selection */}
        <div className="space-y-4">
          <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 italic">Select Finish</h3>
          <div className="flex gap-4">
            {product.colors.map(color => (
              <button
                key={color.name}
                onClick={() => setSelectedColor(color.name)}
                className={cn(
                  "w-12 h-12 rounded-2xl p-1 border-2 transition-all duration-300",
                  selectedColor === color.name ? "border-accent scale-110 shadow-[0_0_15px_rgba(57,255,20,0.3)]" : "border-transparent"
                )}
              >
                <div 
                  className="w-full h-full rounded-xl" 
                  style={{ backgroundColor: color.hex, border: color.hex === '#FFFFFF' ? '1px solid #333' : 'none' }} 
                />
              </button>
            ))}
          </div>
        </div>

        {/* Size Selection */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 italic">Select Size</h3>
            <button className="text-[10px] font-bold text-accent uppercase tracking-widest underline underline-offset-4">Size Chart</button>
          </div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            {product.sizes.map(size => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={cn(
                  "min-w-[65px] h-14 rounded-2xl flex items-center justify-center font-black transition-all duration-300",
                  selectedSize === size 
                    ? "bg-accent text-black shadow-[0_10px_20px_rgba(57,255,20,0.3)] scale-105" 
                    : "bg-charcoal text-white/40 border border-white/5 hover:border-white/20"
                )}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 w-full max-w-[450px] px-8 z-50 flex gap-4">
        <button
          onClick={() => {
            addToCart(product, selectedSize, selectedColor);
            // Show a feedback toast if I had one, or just go to cart
            navigate('/cart');
          }}
          className="flex-1 bg-charcoal text-white border border-white/10 font-black uppercase tracking-widest py-5 rounded-2xl shadow-xl active:scale-95 transition-transform flex items-center justify-center gap-2"
        >
          <ShoppingBag size={18} />
          Add
        </button>
        <button
          onClick={() => {
            addToCart(product, selectedSize, selectedColor);
            navigate('/checkout');
          }}
          className="flex-[2] bg-accent text-black font-black uppercase tracking-[0.2em] py-5 rounded-2xl shadow-[0_20px_40px_rgba(57,255,20,0.3)] flex items-center justify-center gap-3 active:scale-95 transition-transform"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}

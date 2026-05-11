import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { cn, formatPrice } from '../lib/utils';

export default function ProductCard({ product, key }: { product: Product; key?: React.Key }) {
  const { wishlist, toggleWishlist } = useStore();
  const isWishlisted = wishlist.some(item => item.id === product.id);

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="group relative flex flex-col gap-4 bg-[#0a0a0a] border border-white/5 p-3 rounded-[2.5rem] transition-colors hover:border-white/10"
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-[1.8rem] bg-[#111] border border-white/5">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
        </Link>
        
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product);
          }}
          className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white transition-colors"
        >
          <Heart size={16} className={cn(isWishlisted && "fill-accent text-accent border-accent")} />
        </button>

        {product.isNew && (
          <span className="absolute top-3 left-3 z-10 bg-accent text-black text-[8px] font-black px-2 py-0.5 rounded-sm tracking-widest uppercase font-mono">
            New
          </span>
        )}
      </div>

      <div className="px-1 space-y-1">
        <div className="flex justify-between items-start gap-2">
          <Link to={`/product/${product.id}`} className="flex-1">
            <h3 className="font-bold text-xs uppercase tracking-tight line-clamp-1">{product.name}</h3>
          </Link>
          <div className="flex items-center gap-0.5 text-[9px] bg-white/5 px-1.5 py-0.5 rounded-full border border-white/5">
            <Star size={8} className="fill-accent text-accent" />
            <span className="font-bold">{product.rating}</span>
          </div>
        </div>
        <p className="font-mono text-zinc-500 text-[9px] uppercase tracking-[0.15em]">{formatPrice(product.price)} USD</p>
      </div>
    </motion.div>
  );
}

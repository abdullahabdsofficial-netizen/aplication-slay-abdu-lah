import React, { useState } from 'react';
import { Search, Bell, SlidersHorizontal, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../mockData';
import ProductCard from '../components/ProductCard';
import { Category } from '../types';
import { cn } from '../lib/utils';

const categories: Category[] = [
  'Oversized Tees',
  'Graphic Tees',
  'Cargo Pants',
  'Slim Fit Pants',
  'Best Sellers'
];

export default function HomeScreen() {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');

  const newArrivals = PRODUCTS.filter(p => p.isNew);
  const trending = PRODUCTS.filter(p => p.isTrending);

  return (
    <div className="p-8 pb-32 space-y-10">
      {/* Header */}
      <header className="flex justify-between items-center">
        <div className="space-y-1">
          <p className="font-mono text-[10px] tracking-[0.3em] text-zinc-500 uppercase">James Slay</p>
          <h1 className="text-3xl font-black font-display tracking-tighter uppercase leading-none">SLAY</h1>
        </div>
        <div className="flex items-center gap-4">
          <button className="relative w-10 h-10 flex items-center justify-center rounded-full border border-white/10 hover:border-accent transition-colors">
            <Bell size={18} className="text-zinc-400" />
            <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-accent rounded-full shadow-[0_0_8px_#ccff00]" />
          </button>
        </div>
      </header>

      {/* Hero Banner - Replaced with the large typography style from theme */}
      <div className="relative group overflow-hidden rounded-[2.5rem] bg-[#0a0a0a] border border-white/5">
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent z-10"></div>
        <img
          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000"
          alt="Summer Drop"
          className="w-full h-[320px] object-cover opacity-60 grayscale group-hover:scale-105 transition-transform duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end">
          <div className="text-zinc-500 font-mono text-[10px] uppercase tracking-[0.3em] mb-3">SS/24 COLLECTION</div>
          <h2 className="text-5xl font-black leading-[0.85] uppercase tracking-tighter mb-6 italic">
            URBAN<br/>CONFIDENCE<br/><span className="text-accent underline decoration-accent/20">CORE</span>
          </h2>
          <div className="flex items-center gap-3">
             <button className="bg-white text-black px-6 py-3 font-black uppercase text-[10px] tracking-widest hover:bg-accent transition-all rounded-sm">Shop Now</button>
             <button className="border border-white/20 text-white px-6 py-3 font-black uppercase text-[10px] tracking-widest backdrop-blur-md rounded-sm">Catalog</button>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="overflow-x-auto -mx-8 px-8 no-scrollbar">
        <div className="flex gap-6 pb-2 border-b border-white/5">
          <CategoryBtn
            active={activeCategory === 'All'}
            onClick={() => setActiveCategory('All')}
            label="All Drops"
          />
          {categories.map(cat => (
            <CategoryBtn
              key={cat}
              active={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
              label={cat.split(' ')[0]}
            />
          ))}
        </div>
      </div>

      {/* New Arrivals */}
      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <div className="space-y-1">
            <p className="font-mono text-[8px] tracking-[0.4em] text-accent uppercase font-bold text-center">New Releases</p>
            <h2 className="text-2xl font-black font-display tracking-tighter uppercase italic">The Vault</h2>
          </div>
          <Link to="/shop" className="text-zinc-500 text-[9px] font-bold uppercase tracking-widest flex items-center gap-1 hover:text-white transition-colors">
            See All <ArrowRight size={12} />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {newArrivals.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Limited Drop Callout */}
      <div className="bg-accent rounded-[2.5rem] p-8 flex flex-col justify-between h-[200px] hover:scale-[0.98] transition-transform">
        <h2 className="text-black text-5xl font-black leading-tight uppercase tracking-tighter italic">Join the<br/>Movement.</h2>
        <div className="flex justify-between items-end">
          <span className="text-black/60 font-mono text-[8px] font-bold uppercase tracking-[0.3em]">Members Only Access</span>
          <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center shadow-xl">
             <ArrowRight className="text-accent" size={24} />
          </div>
        </div>
      </div>

      {/* Trending */}
      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <div className="space-y-1">
             <p className="font-mono text-[8px] tracking-[0.4em] text-zinc-600 uppercase font-bold text-center">Popular Items</p>
             <h2 className="text-2xl font-black font-display tracking-tighter uppercase italic">STREET ELITE</h2>
          </div>
          <Link to="/shop" className="text-zinc-500 text-[9px] font-bold uppercase tracking-widest flex items-center gap-1 hover:text-white transition-colors">
            See All <ArrowRight size={12} />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {trending.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}

function CategoryBtn({ label, active, onClick, key }: { label: string; active: boolean; onClick: () => void; key?: React.Key }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "whitespace-nowrap pb-2 text-[10px] font-bold uppercase tracking-widest transition-all relative",
        active 
          ? "text-accent" 
          : "text-zinc-600 hover:text-zinc-400"
      )}
    >
      {label}
      {active && <motion.div layoutId="cat-indicator" className="absolute bottom-[-1px] left-0 w-full h-[1px] bg-accent" />}
    </button>
  );
}

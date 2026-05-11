import React, { useState } from 'react';
import { ArrowLeft, SlidersHorizontal, LayoutGrid, List } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../mockData';
import ProductCard from '../components/ProductCard';
import { cn } from '../lib/utils';

export default function ProductListingScreen() {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  return (
    <div className="p-6 pb-32 space-y-8">
      <header className="flex justify-between items-center">
        <button 
          onClick={() => navigate(-1)}
          className="w-12 h-12 flex items-center justify-center rounded-2xl bg-charcoal border border-white/5"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-black font-display tracking-widest uppercase">COLLECTION</h1>
        <button className="w-12 h-12 flex items-center justify-center rounded-2xl bg-charcoal border border-white/5">
          <SlidersHorizontal size={20} />
        </button>
      </header>

      <div className="flex justify-between items-center">
        <p className="text-white/40 text-xs font-bold uppercase tracking-widest">
          Showing <span className="text-white">{PRODUCTS.length}</span> Items
        </p>
        <div className="flex bg-charcoal rounded-xl p-1 gap-1">
          <button 
            onClick={() => setViewMode('grid')}
            className={cn("p-2 rounded-lg transition-colors", viewMode === 'grid' ? "bg-white text-black" : "text-white/40")}
          >
            <LayoutGrid size={18} />
          </button>
          <button 
            onClick={() => setViewMode('list')}
            className={cn("p-2 rounded-lg transition-colors", viewMode === 'list' ? "bg-white text-black" : "text-white/40")}
          >
            <List size={18} />
          </button>
        </div>
      </div>

      <div className={cn(
        "grid gap-6",
        viewMode === 'grid' ? "grid-cols-2" : "grid-cols-1"
      )}>
        {PRODUCTS.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

import React from 'react';
import { Settings, ChevronRight, Package, CreditCard, MapPin, Bell, LogOut, ShieldCheck, Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';

export default function ProfileScreen() {
  const { currentUser, signOut, orders } = useStore();
  const navigate = useNavigate();

  if (!currentUser) return <div className="p-8">Please login</div>;

  return (
    <div className="pb-32">
      {/* Header */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000" 
          className="w-full h-full object-cover brightness-50"
          alt="Profile Header"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        
        <div className="absolute bottom-6 left-8 flex items-center gap-6">
          <div className="w-24 h-24 rounded-[2rem] overflow-hidden border-4 border-black relative group">
            <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="space-y-1">
            <h1 className="text-3xl font-black font-display leading-none italic uppercase">{currentUser.name}</h1>
            <p className="text-accent text-[10px] font-black tracking-widest uppercase flex items-center gap-2">
              <ShieldCheck size={12} /> PRO MEMBER
            </p>
          </div>
        </div>

        <button className="absolute top-10 right-8 w-12 h-12 flex items-center justify-center rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10">
          <Settings size={20} />
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-1 px-6 mt-8">
        <StatBox label="Orders" value={orders.length.toString()} />
        <StatBox label="Wishlist" value="12" color="accent" />
        <StatBox label="Vouchers" value="2" />
      </div>

      {/* Menu */}
      <div className="px-6 mt-10 space-y-2">
        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 italic px-4 mb-4 text-center">Account Settings</h3>
        
        <div className="bg-charcoal/50 rounded-[2.5rem] border border-white/5 overflow-hidden">
          <MenuLink icon={<Package />} label="Order History" onClick={() => navigate('/profile')} badge={orders.length > 0 ? orders.length : undefined} />
          <MenuLink icon={<Heart />} label="My Favorites" onClick={() => navigate('/wishlist')} />
          <MenuLink icon={<MapPin />} label="Shipping Addresses" onClick={() => {}} />
          <MenuLink icon={<CreditCard />} label="Payment Methods" onClick={() => {}} />
          <MenuLink icon={<Bell />} label="Notifications" onClick={() => {}} />
        </div>

        <button 
          onClick={() => {
            signOut();
            navigate('/login');
          }}
          className="w-full mt-6 py-6 rounded-[2.5rem] bg-red-500/10 border border-red-500/20 text-red-500 flex items-center justify-center gap-3 font-black uppercase tracking-widest text-xs hover:bg-red-500 hover:text-white transition-all group active:scale-95"
        >
          <LogOut size={18} className="group-hover:rotate-180 transition-transform duration-500" />
          Terminate Session
        </button>
      </div>
    </div>
  );
}

function StatBox({ label, value, color }: { label: string; value: string; color?: 'accent' }) {
  return (
    <div className="bg-charcoal/50 border border-white/5 p-6 rounded-[2rem] flex flex-col items-center gap-1">
      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 italic">{label}</span>
      <span className={cn("text-2xl font-black font-display tracking-tightest mt-1", color === 'accent' ? "text-accent" : "text-white")}>
        {value}
      </span>
    </div>
  );
}

function MenuLink({ icon, label, onClick, badge }: { icon: React.ReactNode; label: string; onClick: () => void; badge?: number }) {
  return (
    <button 
      onClick={onClick}
      className="w-full flex items-center justify-between p-6 hover:bg-white/5 transition-colors group border-b border-white/5 last:border-0"
    >
      <div className="flex items-center gap-5">
        <div className="text-white/40 group-hover:text-accent transition-colors">
          {React.cloneElement(icon as React.ReactElement, { size: 20 })}
        </div>
        <span className="text-xs font-black uppercase tracking-[0.15em] italic group-hover:translate-x-1 transition-transform">{label}</span>
      </div>
      <div className="flex items-center gap-4">
        {badge !== undefined && (
          <span className="bg-accent text-black text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full shadow-[0_0_10px_#39FF14]">
            {badge}
          </span>
        )}
        <ChevronRight size={16} className="text-white/20 group-hover:text-accent group-hover:translate-x-1 transition-all" />
      </div>
    </button>
  );
}

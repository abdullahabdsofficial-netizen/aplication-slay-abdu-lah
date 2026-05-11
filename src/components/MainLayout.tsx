import React from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { Home, Search, Heart, User, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { cn } from '../lib/utils';

export default function MainLayout() {
  const { cart } = useStore();
  const location = useLocation();
  
  // Hide Navbar for specific routes if needed
  const hideNavbar = ['/checkout'].includes(location.pathname);

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 pb-24">
        <Outlet />
      </main>

      {!hideNavbar && (
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[450px] bg-black/90 backdrop-blur-2xl border-t border-white/5 px-8 py-5 flex justify-between items-center z-50">
          <NavItem to="/" icon={<Home size={20} />} label="Home" />
          <NavItem to="/shop" icon={<Search size={20} />} label="Shop" />
          <NavItem to="/cart" icon={<ShoppingBag size={20} />} total={cart.length} label="Cart" />
          <NavItem to="/wishlist" icon={<Heart size={20} />} label="Wishlist" />
          <NavItem to="/profile" icon={<User size={20} />} label="Profile" />
        </nav>
      )}
    </div>
  );
}

function NavItem({ to, icon, label, total }: { to: string; icon: React.ReactNode; label: string; total?: number }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "flex flex-col items-center gap-1.5 transition-all duration-300 relative group",
          isActive ? "text-accent" : "text-zinc-600 hover:text-white"
        )
      }
    >
      {({ isActive }) => (
        <>
          <div className="relative">
            {icon}
            {total !== undefined && total > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent text-black text-[8px] font-black w-4 h-4 flex items-center justify-center rounded-sm shadow-[0_0_10px_#ccff00]">
                {total}
              </span>
            )}
          </div>
          <span className="text-[8px] font-bold uppercase tracking-[0.2em]">{label}</span>
          <div
            className={cn(
              "absolute -bottom-1 w-0 h-[1px] bg-accent transition-all duration-300",
              isActive && "w-4"
            )}
          />
        </>
      )}
    </NavLink>
  );
}

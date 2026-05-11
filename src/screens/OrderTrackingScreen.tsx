import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Box, Truck, CheckCircle2, ChevronRight, Clock, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { useStore } from '../context/StoreContext';
import { cn } from '../lib/utils';

const steps = [
  { id: 'Confirmed', label: 'Order Confirmed', icon: <Box size={24} />, time: 'May 11, 08:30 PM' },
  { id: 'Packed', label: 'Packed & Ready', icon: <PackageIcon size={24} />, time: 'May 12, 10:15 AM' },
  { id: 'Shipped', label: 'Out for Delivery', icon: <Truck size={24} />, time: 'May 13, 09:00 AM' },
  { id: 'Delivered', label: 'Delivered', icon: <CheckCircle2 size={24} />, time: 'Pending' }
];

export default function OrderTrackingScreen() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { orders } = useStore();
  
  const order = orders.find(o => o.id === orderId) || orders[0]; // Fallback to first order if none found

  if (!order) return <div className="p-8">No orders found</div>;

  const currentStepIndex = steps.findIndex(s => s.id === order.status);

  return (
    <div className="p-6 pb-32 space-y-8">
      <header className="flex justify-between items-center">
        <button 
          onClick={() => navigate(-1)}
          className="w-12 h-12 flex items-center justify-center rounded-2xl bg-charcoal border border-white/5"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-black font-display tracking-widest uppercase italic underline decoration-accent decoration-2 underline-offset-4">Track Order</h1>
        <div className="w-12" />
      </header>

      {/* Order Summary Card */}
      <div className="bg-charcoal p-8 rounded-[3rem] border border-white/5 space-y-6 shadow-[0_20px_40px_rgba(0,0,0,0.3)]">
        <div className="space-y-1">
          <p className="text-[10px] font-black uppercase tracking-widest text-white/30 italic">Tracking Number</p>
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-black font-display tracking-tightest uppercase text-accent underline decoration-accent/20">{order.trackingNumber}</h2>
            <button className="text-[10px] font-bold bg-white text-black px-4 py-2 rounded-full uppercase tracking-widest shadow-lg">Copy</button>
          </div>
        </div>
        
        <div className="h-px bg-white/5" />
        
        <div className="grid grid-cols-2 gap-8">
          <div className="space-y-1">
            <p className="text-[10px] font-black uppercase tracking-widest text-white/30 italic">Carrier</p>
            <p className="text-sm font-bold flex items-center gap-2 italic">SLAY LOGISTICS <ShieldCheck size={14} className="text-accent" /></p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black uppercase tracking-widest text-white/30 italic">Est. Delivery</p>
            <p className="text-sm font-bold text-accent italic">MAY 15, 2024</p>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="space-y-10 relative px-4">
        {/* Vertical Line */}
        <div className="absolute left-[34px] top-6 bottom-6 w-[2px] bg-white/5" />
        
        {steps.map((step, idx) => {
          const isCompleted = idx <= currentStepIndex;
          const isCurrent = idx === currentStepIndex;
          
          return (
            <div key={step.id} className="relative flex items-start gap-8 group">
              <motion.div 
                initial={false}
                animate={{ 
                  scale: isCurrent ? 1.2 : 1,
                  backgroundColor: isCompleted ? '#39FF14' : '#121212',
                  borderColor: isCompleted ? '#39FF14' : 'rgba(255,255,255,0.1)'
                }}
                className={cn(
                  "w-10 h-10 rounded-2xl border flex items-center justify-center relative z-10 transition-all duration-500 shadow-xl",
                  isCompleted ? "text-black shadow-[0_0_15px_rgba(57,255,20,0.3)]" : "text-white/20"
                )}
              >
                {step.icon}
                {isCurrent && (
                  <motion.div 
                    layoutId="pulse"
                    className="absolute inset-0 rounded-2xl bg-accent animate-ping opacity-20" 
                  />
                )}
              </motion.div>
              
              <div className="flex-1 pt-1 space-y-1">
                <div className="flex justify-between items-center">
                  <h3 className={cn(
                    "text-sm font-black uppercase tracking-widest italic",
                    isCompleted ? "text-white" : "text-white/20"
                  )}>
                    {step.label}
                  </h3>
                  <span className={cn(
                    "text-[10px] font-bold uppercase tracking-tighter",
                    isCurrent ? "text-accent" : "text-white/20"
                  )}>
                    {step.time}
                  </span>
                </div>
                {isCurrent && (
                  <p className="text-white/50 text-[10px] leading-relaxed italic">Package has been scanned at the distribution center. Our couriers are preparing for the final lap.</p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Address Details */}
      <div className="bg-charcoal/50 p-8 rounded-[3rem] border border-white/5 space-y-6">
        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 italic text-center">Delivery Details</h3>
        <div className="flex gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-accent border border-white/5 shrink-0">
            <MapPin size={24} />
          </div>
          <div className="space-y-1">
            <p className="font-bold text-sm">James Slay</p>
            <p className="text-white/50 text-xs italic">Sector 4, Neon City, Galaxy 7, Hyperlane 501</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function PackageIcon(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-package"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="m7.5 4.5 7.5 4.4"/></svg>
  );
}

function ShieldCheck(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>
  );
}

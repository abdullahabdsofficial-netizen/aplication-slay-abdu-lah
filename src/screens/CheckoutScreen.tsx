import React, { useState } from 'react';
import { ArrowLeft, MapPin, CreditCard, Apple, Truck, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { formatPrice, cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function CheckoutScreen() {
  const navigate = useNavigate();
  const { cart, placeOrder, currentUser } = useStore();
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('card');

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const total = subtotal > 150 ? subtotal : subtotal + 15;

  const handleCheckout = () => {
    const orderId = Math.random().toString(36).substring(7).toUpperCase();
    placeOrder({
      id: orderId,
      items: cart,
      total,
      status: 'Confirmed',
      date: new Date().toISOString(),
      trackingNumber: `SLAY-${orderId}`
    });
    setStep(3);
  };

  if (step === 3) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center space-y-10 bg-[#050505] font-sans">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 bg-accent rounded-sm flex items-center justify-center shadow-[0_0_50px_rgba(204,255,0,0.2)]"
        >
          <CheckCircle2 size={48} className="text-black" />
        </motion.div>
        <div className="space-y-4">
          <p className="font-mono text-[10px] tracking-[0.4em] text-accent font-black uppercase">Transaction Successful</p>
          <h1 className="text-5xl font-black font-display tracking-tighter uppercase italic leading-[0.85]">ORDER<br/>CONFIRMED.</h1>
          <p className="text-zinc-500 text-sm max-w-[250px] mx-auto font-medium">Your premium streetwear is being prepared for the journey.</p>
        </div>
        <div className="w-full bg-[#0a0a0a] border border-white/5 rounded-sm p-8 text-left space-y-6">
          <div className="flex justify-between items-end border-b border-white/5 pb-4">
            <span className="text-zinc-600 text-[10px] font-black uppercase tracking-widest font-mono">Order ID</span>
            <span className="text-sm font-bold tracking-tighter">#SLY-48102</span>
          </div>
          <div className="flex justify-between items-end">
            <span className="text-zinc-600 text-[10px] font-black uppercase tracking-widest font-mono">Est. Delivery</span>
            <span className="text-sm font-bold text-accent italic">May 15 - 18</span>
          </div>
        </div>
        <button
          onClick={() => navigate('/')}
          className="w-full bg-white text-black font-black uppercase tracking-widest py-5 rounded-sm active:scale-95 transition-transform text-xs"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-10 pb-32 bg-[#050505]">
       <header className="flex justify-between items-center">
        <button 
          onClick={() => navigate(-1)}
          className="w-10 h-10 flex items-center justify-center rounded-full border border-white/10 hover:border-accent transition-colors"
        >
          <ArrowLeft size={18} />
        </button>
        <div className="text-center">
          <p className="font-mono text-[8px] tracking-[0.4em] text-zinc-600 uppercase font-bold">Secure Gateway</p>
          <h1 className="text-xl font-black font-display tracking-tighter uppercase italic">CHECKOUT</h1>
        </div>
        <div className="w-10" />
      </header>

      {/* Steps */}
      <div className="flex justify-between relative px-10">
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/5 -translate-y-1/2 z-0" />
        {[1, 2].map((i) => (
          <div 
            key={i}
            className={cn(
              "relative z-10 w-8 h-8 rounded-sm flex items-center justify-center text-[10px] font-black transition-all duration-500",
              step >= i ? "bg-accent text-black shadow-[0_0_20px_rgba(204,255,0,0.3)] scale-110" : "bg-[#0a0a0a] text-zinc-700 border border-white/5"
            )}
          >
            0{i}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 ? (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-10"
          >
            <section className="space-y-6 text-center">
              <div className="w-16 h-16 bg-accent/5 rounded-[2rem] flex items-center justify-center mx-auto text-accent border border-accent/10">
                <MapPin size={28} />
              </div>
              <div className="space-y-2">
                <p className="font-mono text-[8px] tracking-[0.4em] text-zinc-600 uppercase font-black">Destination</p>
                <h2 className="text-3xl font-black font-display italic tracking-tighter uppercase">SHIPPING INFO</h2>
              </div>
              <div className="bg-[#0a0a0a] border border-white/5 rounded-[2.5rem] p-8 text-left space-y-3 group relative">
                <p className="font-bold text-sm tracking-tight text-white uppercase italic">James Slay</p>
                <p className="text-zinc-500 text-[11px] font-medium leading-relaxed">Sector 4, Neon City, Galaxy 7, Earth System 01</p>
                <p className="text-zinc-600 text-[11px] font-mono">+12 456 789 001</p>
                <button className="absolute top-8 right-8 text-accent text-[9px] font-black uppercase tracking-widest p-1 border-b border-accent/20">Edit</button>
              </div>
            </section>

            <section className="space-y-6 text-center">
              <div className="w-16 h-16 bg-electric-blue/5 rounded-[2rem] flex items-center justify-center mx-auto text-electric-blue border border-electric-blue/10">
                <Truck size={28} />
              </div>
              <div className="space-y-2">
                <p className="font-mono text-[8px] tracking-[0.4em] text-zinc-600 uppercase font-black">Logistics</p>
                <h2 className="text-3xl font-black font-display italic tracking-tighter uppercase">Method</h2>
              </div>
              <div className="grid grid-cols-1 gap-4">
                <div className="bg-accent/5 border border-accent/20 rounded-[2.5rem] p-6 flex justify-between items-center hover:bg-accent/10 transition-colors">
                  <div className="flex gap-5 items-center">
                    <div className="w-12 h-12 bg-accent rounded-2xl flex items-center justify-center text-black shadow-xl">
                      <Truck size={24} />
                    </div>
                    <div>
                      <p className="font-black text-xs text-accent italic uppercase tracking-tight">EXPRESS CORE</p>
                      <p className="text-zinc-500 text-[9px] font-bold uppercase tracking-widest font-mono">2-3 Business Days</p>
                    </div>
                  </div>
                  <span className="font-black text-xs text-accent italic">FREE</span>
                </div>
              </div>
            </section>

            <button
              onClick={() => setStep(2)}
              className="w-full bg-white text-black font-black uppercase tracking-widest py-6 rounded-sm active:scale-95 transition-transform text-xs"
            >
              Continue to Payment
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-10"
          >
            <section className="space-y-6 text-center">
               <div className="w-16 h-16 bg-white/5 rounded-[2rem] flex items-center justify-center mx-auto text-white border border-white/10">
                <CreditCard size={28} />
              </div>
              <div className="space-y-2">
                <p className="font-mono text-[8px] tracking-[0.4em] text-zinc-600 uppercase font-black">Transaction</p>
                <h2 className="text-3xl font-black font-display italic tracking-tighter uppercase">GATEWAY</h2>
              </div>
              <div className="grid grid-cols-1 gap-4">
                <PaymentCard 
                  id="card" 
                  icon={<CreditCard size={18} />} 
                  label="CREDIT / DEBIT CARD" 
                  active={paymentMethod === 'card'} 
                  onClick={() => setPaymentMethod('card')} 
                />
                <PaymentCard 
                  id="apple" 
                  icon={<Apple size={18} />} 
                  label="APPLE PAY" 
                  active={paymentMethod === 'apple'} 
                  onClick={() => setPaymentMethod('apple')} 
                />
                 <PaymentCard 
                  id="google" 
                  icon={<div className="font-bold text-[10px]">G</div>} 
                  label="GOOGLE PAY" 
                  active={paymentMethod === 'google'} 
                  onClick={() => setPaymentMethod('google')} 
                />
              </div>
            </section>

            <div className="bg-[#0a0a0a] p-10 rounded-[3rem] border border-white/5 space-y-8">
              <div className="space-y-2">
                <p className="font-mono text-[10px] tracking-[0.4em] text-zinc-600 uppercase font-bold text-center">Final Commitment</p>
                <div className="flex justify-between items-center border-b border-white/5 pb-4">
                  <span className="text-zinc-500 font-bold text-[10px] uppercase tracking-widest">Total Amount</span>
                  <span className="text-white text-3xl font-black tracking-tighter italic">{formatPrice(total)}</span>
                </div>
              </div>
              <button
                onClick={handleCheckout}
                className="w-full bg-accent text-black font-black uppercase tracking-[0.2em] py-6 rounded-sm active:scale-95 transition-all text-xs shadow-[0_0_30px_rgba(204,255,0,0.2)]"
              >
                AUTHORIZE PAYMENT
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function PaymentCard({ id, icon, label, active, onClick }: { id: string; icon: React.ReactNode; label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center justify-between p-6 rounded-[2rem] border transition-all duration-300",
        active ? "bg-accent/5 border-accent/30" : "bg-[#0a0a0a] border-white/5"
      )}
    >
      <div className="flex items-center gap-5">
        <div className={cn(
          "w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 shadow-lg",
          active ? "bg-accent text-black" : "bg-black text-zinc-700"
        )}>
          {icon}
        </div>
        <span className={cn("text-[10px] font-black tracking-widest uppercase italic", active ? "text-accent" : "text-zinc-600")}>
          {label}
        </span>
      </div>
      <div className={cn(
        "w-5 h-5 rounded-sm border flex items-center justify-center transition-all duration-300",
        active ? "border-accent rotate-45" : "border-white/10"
      )}>
        {active && <div className="w-2.5 h-2.5 bg-accent" />}
      </div>
    </button>
  );
}

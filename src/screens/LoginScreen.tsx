import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Mail, Lock, Chrome, Github } from 'lucide-react';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { signIn } = useStore();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    signIn(email || 'demo@slay.com');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col p-8 pt-24 pb-12">
      <div className="space-y-3 mb-16">
        <p className="font-mono text-[10px] tracking-[0.4em] text-accent uppercase font-bold">Authentication</p>
        <h1 className="text-5xl font-black font-display tracking-tighter leading-none uppercase italic">Welcome<br/>Back.</h1>
        <p className="text-zinc-500 font-medium text-sm">Enter your details to rejoin the movement.</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-8">
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="mono-label ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={18} />
              <input
                type="email"
                placeholder="identity@industry.com"
                className="w-full bg-[#0a0a0a] border border-white/5 rounded-sm py-4 pl-12 pr-4 outline-none focus:border-accent transition-colors text-sm font-medium"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="mono-label ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={18} />
              <input
                type="password"
                placeholder="********"
                className="w-full bg-[#0a0a0a] border border-white/5 rounded-sm py-4 pl-12 pr-4 outline-none focus:border-accent transition-colors text-sm font-medium"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end px-1">
          <button type="button" className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest hover:text-white">Recovery Access?</button>
        </div>

        <button
          type="submit"
          className="w-full bg-white text-black font-black py-5 uppercase text-xs tracking-widest hover:bg-accent transition-all active:scale-95 rounded-sm"
        >
          Identify Identity
        </button>
      </form>

      <div className="mt-auto space-y-8">
        <div className="relative">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
          <div className="relative flex justify-center text-[10px] uppercase tracking-widest"><span className="bg-[#050505] px-4 text-zinc-600 font-bold">Third-party Access</span></div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button className="flex items-center justify-center gap-3 bg-[#0a0a0a] border border-white/5 py-4 rounded-sm hover:bg-white/5 transition-colors">
            <Chrome size={18} className="text-zinc-400" />
            <span className="font-bold text-[10px] uppercase tracking-widest">Google</span>
          </button>
          <button className="flex items-center justify-center gap-3 bg-[#0a0a0a] border border-white/5 py-4 rounded-sm hover:bg-white/5 transition-colors">
            <Github size={18} className="text-zinc-400" />
            <span className="font-bold text-[10px] uppercase tracking-widest">Github</span>
          </button>
        </div>

        <p className="text-center text-zinc-600 text-[10px] font-bold uppercase tracking-widest leading-loose">
          Not a member yet? <br/>
          <button className="text-accent underline underline-offset-4 decoration-accent/30">Create New Identity</button>
        </p>
      </div>
    </div>
  );
}

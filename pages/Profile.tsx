import React from 'react';
import { User, Phone, WifiOff, CreditCard, Award, ShieldCheck, LogOut } from 'lucide-react';

interface ProfileProps {
  onLogout: () => void;
}

export const Profile: React.FC<ProfileProps> = ({ onLogout }) => {
  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center gap-4 bg-slate-800 p-6 rounded-xl border border-slate-700">
        <div className="h-16 w-16 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-2xl">
          JK
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Josphat Kamau</h2>
          <p className="text-slate-400 text-sm">Nakuru Farmer • 5 Acres</p>
          <div className="flex items-center gap-1 mt-1">
             <Award className="h-3 w-3 text-yellow-500" />
             <span className="text-xs text-yellow-500 font-bold">Premium Member</span>
          </div>
        </div>
      </div>

      <section className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
        <div className="p-4 border-b border-slate-700 bg-emerald-900/20">
          <h3 className="text-emerald-400 font-bold flex items-center gap-2">
            <CreditCard className="h-5 w-5" /> M-Pesa Subscription
          </h3>
        </div>
        <div className="p-4 space-y-4">
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-300">Plan</span>
            <span className="text-white font-bold">Gold (Intelligence + Alerts)</span>
          </div>
          <div className="flex justify-between items-center text-sm">
             <span className="text-slate-300">Status</span>
             <span className="bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded text-xs font-bold">Active</span>
          </div>
          <div className="flex justify-between items-center text-sm">
             <span className="text-slate-300">Next Payment</span>
             <span className="text-white">12th Oct 2024</span>
          </div>
          <button className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-2 rounded-lg font-bold text-sm transition-colors">
            Manage Subscription
          </button>
        </div>
      </section>

      <section className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
        <div className="p-4 border-b border-slate-700">
          <h3 className="text-white font-bold flex items-center gap-2">
            <WifiOff className="h-5 w-5 text-slate-400" /> Offline Tools
          </h3>
        </div>
        <div className="p-4">
          <p className="text-sm text-slate-400 mb-4">
            No internet? Get instant market prices via SMS.
          </p>
          <div className="bg-slate-900 p-3 rounded-lg border border-slate-700 flex items-center justify-between mb-2">
            <div>
              <span className="text-xs text-slate-500 block">Send SMS to</span>
              <span className="text-lg font-mono text-white tracking-widest">22144</span>
            </div>
            <Phone className="h-6 w-6 text-emerald-500" />
          </div>
          <p className="text-xs text-slate-500">
            Format: <span className="text-emerald-400 font-mono">CROP MARKET</span> (e.g., MAIZE NAIROBI)
          </p>
        </div>
      </section>

      <button 
        onClick={onLogout}
        className="w-full bg-slate-800 border border-slate-700 text-red-400 font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-slate-700 transition-colors"
      >
        <LogOut className="h-5 w-5" /> Log Out
      </button>

      <section className="p-4">
        <div className="flex items-center gap-2 justify-center text-slate-500 text-xs">
           <ShieldCheck className="h-4 w-4" />
           <span>Secure Payments via Safaricom</span>
        </div>
        <p className="text-center text-[10px] text-slate-600 mt-2">v1.0.2 • SokoSafi Kenya Ltd</p>
      </section>
    </div>
  );
};

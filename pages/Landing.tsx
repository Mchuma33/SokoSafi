import React, { useState } from 'react';
import { Sprout, ArrowRight, Lock, Phone, CheckCircle2, Home, LogIn } from 'lucide-react';

interface LandingProps {
  onLogin: () => void;
}

export const Landing: React.FC<LandingProps> = ({ onLogin }) => {
  const [activeTab, setActiveTab] = useState<'home' | 'login'>('home');
  const [phone, setPhone] = useState('');
  const [pin, setPin] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API delay
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col relative overflow-hidden font-sans">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-emerald-900/40 to-slate-900 z-0"></div>
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl z-0"></div>

      {/* Navigation Bar */}
      <nav className="relative z-20 px-6 py-4 flex items-center justify-between border-b border-slate-800/50 backdrop-blur-sm">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => setActiveTab('home')}
        >
          <div className="bg-emerald-600 p-1.5 rounded-lg">
            <Sprout className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">SokoSafi</span>
        </div>
        
        <div className="flex bg-slate-800 rounded-full p-1 border border-slate-700">
          <button
            onClick={() => setActiveTab('home')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'home' 
                ? 'bg-emerald-600 text-white shadow-lg' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Home className="h-3 w-3" /> Home
          </button>
          <button
            onClick={() => setActiveTab('login')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'login' 
                ? 'bg-emerald-600 text-white shadow-lg' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <LogIn className="h-3 w-3" /> Login
          </button>
        </div>
      </nav>

      {/* Content Area */}
      <div className="relative z-10 flex-1 flex flex-col px-6 pt-8 pb-6 max-w-md mx-auto w-full">
        
        {activeTab === 'home' ? (
          // HOME TAB CONTENT
          <div className="flex flex-col h-full animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8">
              <span className="inline-block py-1 px-3 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold mb-4">
                #1 App for Kenyan Farmers
              </span>
              <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
                Market Prices in <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                  Real-Time
                </span>
              </h1>
              <p className="text-slate-400 text-lg leading-relaxed">
                Stop selling blindly. Get live updates from Wakulima, Kongowea, and more. Maximize your harvest profit.
              </p>
            </div>

            <div className="space-y-4 mb-8">
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 flex items-start gap-3">
                <div className="bg-emerald-500/20 p-2 rounded-lg">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm">Live Market Intelligence</h3>
                  <p className="text-slate-500 text-xs">Know exactly where to sell your maize and tomatoes today.</p>
                </div>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 flex items-start gap-3">
                <div className="bg-emerald-500/20 p-2 rounded-lg">
                   <Phone className="h-5 w-5 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm">Offline SMS Access</h3>
                  <p className="text-slate-500 text-xs">No data? No problem. Get prices via SMS code 22144.</p>
                </div>
              </div>
            </div>

            <div className="mt-auto">
              <button 
                onClick={() => setActiveTab('login')}
                className="w-full flex items-center justify-center py-4 px-4 border border-transparent rounded-xl text-lg font-bold text-white bg-emerald-600 hover:bg-emerald-500 shadow-xl shadow-emerald-900/20 transition-all group"
              >
                Get Started <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        ) : (
          // LOGIN TAB CONTENT
          <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white">Welcome Back</h2>
              <p className="text-slate-400 text-sm">Enter your credentials to access the market.</p>
            </div>

            <div className="bg-slate-800/80 backdrop-blur-md border border-slate-700 p-6 rounded-2xl shadow-xl mb-6">
              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label className="text-slate-400 text-xs font-bold uppercase mb-1.5 block">Phone Number</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Phone className="h-5 w-5 text-slate-500" />
                    </div>
                    <input
                      type="tel"
                      placeholder="0712 345 678"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="block w-full pl-10 pr-3 py-3 border border-slate-600 rounded-xl leading-5 bg-slate-900/50 text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm transition-all"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-slate-400 text-xs font-bold uppercase mb-1.5 block">4-Digit PIN</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-slate-500" />
                    </div>
                    <input
                      type="password"
                      placeholder="••••"
                      maxLength={4}
                      value={pin}
                      onChange={(e) => setPin(e.target.value)}
                      className="block w-full pl-10 pr-3 py-3 border border-slate-600 rounded-xl leading-5 bg-slate-900/50 text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm transition-all"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex items-center justify-center py-3.5 px-4 border border-transparent rounded-xl text-base font-bold text-white bg-emerald-600 hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 shadow-lg shadow-emerald-900/20 transition-all mt-2 disabled:opacity-70 disabled:grayscale"
                >
                  {isLoading ? 'Verifying...' : 'Access Account'}
                </button>
              </form>
              
              <div className="mt-4 text-center">
                 <button className="text-sm text-slate-400 hover:text-emerald-400 transition-colors">
                   Reset PIN Code
                 </button>
              </div>
            </div>

            <div className="mt-auto text-center pb-4">
               <p className="text-slate-500 text-xs">
                 By logging in, you agree to SokoSafi's <span className="text-slate-400 underline">Terms of Service</span>.
               </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

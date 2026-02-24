import React from 'react';
import { Home, TrendingUp, Truck, User } from 'lucide-react';

interface BottomNavProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentTab, setCurrentTab }) => {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'markets', icon: TrendingUp, label: 'Markets' },
    { id: 'calculator', icon: Truck, label: 'Transport' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 pb-safe pt-2 px-6 z-50 md:hidden">
      <div className="flex justify-between items-center pb-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id)}
              className={`flex flex-col items-center gap-1 min-w-[64px] ${
                isActive ? 'text-emerald-500' : 'text-slate-400 hover:text-slate-300'
              }`}
            >
              <Icon className={`h-6 w-6 ${isActive ? 'fill-emerald-500/20' : ''}`} />
              <span className="text-[10px] font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

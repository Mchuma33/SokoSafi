import React from 'react';
import { TrendingUp, TrendingDown, Minus, ArrowRight } from 'lucide-react';
import { MarketPrice } from '../types';

interface MarketCardProps {
  data: MarketPrice;
  onClick: () => void;
}

export const MarketCard: React.FC<MarketCardProps> = ({ data, onClick }) => {
  const isUp = data.trend === 'up';
  const isDown = data.trend === 'down';

  return (
    <div 
      onClick={onClick}
      className="bg-slate-800 rounded-xl p-4 shadow-lg border border-slate-700 hover:border-emerald-500/50 transition-all cursor-pointer group"
    >
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-white font-bold text-lg">{data.crop}</h3>
          <p className="text-slate-400 text-xs">{data.market}</p>
        </div>
        <div className={`px-2 py-1 rounded-md text-xs font-bold ${
          isUp ? 'bg-emerald-500/20 text-emerald-400' : 
          isDown ? 'bg-red-500/20 text-red-400' : 
          'bg-slate-700 text-slate-300'
        }`}>
          {isUp && <TrendingUp className="h-3 w-3 inline mr-1" />}
          {isDown && <TrendingDown className="h-3 w-3 inline mr-1" />}
          {!isUp && !isDown && <Minus className="h-3 w-3 inline mr-1" />}
          {Math.abs(data.changePercentage)}%
        </div>
      </div>

      <div className="flex items-baseline gap-1 mb-2">
        <span className="text-2xl font-bold text-white">KES {data.price.toLocaleString()}</span>
        <span className="text-xs text-slate-500">/ {data.unit}</span>
      </div>

      <div className="flex justify-between items-center text-xs mt-3 pt-3 border-t border-slate-700/50">
        <div className="flex gap-3">
           <span className="text-slate-400">Supply: <span className={
             data.supplyLevel === 'High' ? 'text-emerald-400' : 
             data.supplyLevel === 'Low' ? 'text-red-400' : 'text-yellow-400'
           }>{data.supplyLevel}</span></span>
        </div>
        <ArrowRight className="h-4 w-4 text-slate-500 group-hover:text-emerald-400 transition-colors" />
      </div>
    </div>
  );
};

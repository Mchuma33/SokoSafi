import React, { useState } from 'react';
import { MarketPrice, TransportOption } from '../types';
import { MOCK_PRICES, TRANSPORT_OPTIONS, FUEL_PRICE_DIESEL, ROAD_FACTOR_RURAL } from '../constants';
import { Calculator, ArrowRight, DollarSign } from 'lucide-react';

interface ProfitComparisonProps {
  selectedCrop: string;
}

export const ProfitComparison: React.FC<ProfitComparisonProps> = ({ selectedCrop }) => {
  const [distance, setDistance] = useState<string>("150");
  const [quantity, setQuantity] = useState<string>("10"); // Bags
  const [vehicleIdx, setVehicleIdx] = useState<number>(1); // Pickup default

  const vehicle = TRANSPORT_OPTIONS[vehicleIdx];
  
  // Filter markets with this crop
  const relevantMarkets = MOCK_PRICES.filter(m => m.crop === selectedCrop);

  const calculateProfit = (market: MarketPrice) => {
    const dist = parseFloat(distance) || 0;
    const qty = parseFloat(quantity) || 0;
    
    // Estimate weight based on unit string (simplified logic)
    let weightPerUnit = 1; 
    if(market.unit.includes("90kg")) weightPerUnit = 90;
    if(market.unit.includes("50kg")) weightPerUnit = 50;
    if(market.unit.includes("60kg")) weightPerUnit = 60;
    if(market.unit === "Kg") weightPerUnit = 1;

    const totalWeight = qty * weightPerUnit;

    // Transport Cost = (Distance * Rate) + (Loading fees approx 20 KES per unit)
    const transportCost = (dist * vehicle.baseRatePerKm * ROAD_FACTOR_RURAL) + (qty * 20);
    
    // Revenue
    const grossRevenue = market.price * qty;
    
    // Market Levies (Approx 50 KES per bag/crate)
    const levies = qty * 50;

    const netProfit = grossRevenue - transportCost - levies;

    return { netProfit, grossRevenue, transportCost, levies };
  };

  const rankedMarkets = relevantMarkets.map(m => {
    return { ...m, ...calculateProfit(m) };
  }).sort((a, b) => b.netProfit - a.netProfit);

  return (
    <div className="space-y-4">
      <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
        <h3 className="text-white font-bold mb-4 flex items-center gap-2">
          <Calculator className="h-5 w-5 text-emerald-400" />
          Profit Calculator
        </h3>
        
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-xs text-slate-400 block mb-1">Distance (Km)</label>
            <input 
              type="number" 
              value={distance} 
              onChange={(e) => setDistance(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm"
            />
          </div>
          <div>
            <label className="text-xs text-slate-400 block mb-1">Quantity ({relevantMarkets[0]?.unit || 'Units'})</label>
            <input 
              type="number" 
              value={quantity} 
              onChange={(e) => setQuantity(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm"
            />
          </div>
        </div>
        
        <div className="mb-4">
           <label className="text-xs text-slate-400 block mb-1">Vehicle Type</label>
           <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
             {TRANSPORT_OPTIONS.map((opt, idx) => (
               <button
                 key={opt.type}
                 onClick={() => setVehicleIdx(idx)}
                 className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                   vehicleIdx === idx 
                   ? 'bg-emerald-600 text-white' 
                   : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                 }`}
               >
                 {opt.type}
               </button>
             ))}
           </div>
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Best Markets Ranked</h4>
        {rankedMarkets.length === 0 ? (
          <div className="text-slate-500 text-center py-4">No market data available for calculation</div>
        ) : (
          rankedMarkets.map((m, index) => (
            <div key={m.id} className="bg-slate-800 rounded-xl p-4 border border-slate-700 relative overflow-hidden">
               {index === 0 && (
                 <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-bl-lg">
                   BEST PROFIT
                 </div>
               )}
               <div className="flex justify-between items-start">
                 <div className="flex items-center gap-3">
                   <div className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${
                     index === 0 ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-400'
                   }`}>
                     {index + 1}
                   </div>
                   <div>
                     <h4 className="font-bold text-white">{m.market}</h4>
                     <p className="text-xs text-slate-400">{m.county}</p>
                   </div>
                 </div>
                 <div className="text-right">
                   <p className="text-lg font-bold text-white">KES {m.netProfit.toLocaleString()}</p>
                   <p className="text-[10px] text-slate-500">Net Profit</p>
                 </div>
               </div>

               <div className="mt-3 pt-3 border-t border-slate-700 grid grid-cols-3 gap-2 text-xs">
                 <div>
                   <span className="block text-slate-500">Revenue</span>
                   <span className="font-medium text-slate-300">{m.grossRevenue.toLocaleString()}</span>
                 </div>
                 <div>
                   <span className="block text-slate-500">Transport</span>
                   <span className="font-medium text-red-400">-{m.transportCost.toLocaleString()}</span>
                 </div>
                 <div>
                   <span className="block text-slate-500">Levies</span>
                   <span className="font-medium text-red-400">-{m.levies.toLocaleString()}</span>
                 </div>
               </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

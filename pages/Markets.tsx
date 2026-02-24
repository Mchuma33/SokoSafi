import React, { useState, useEffect } from 'react';
import { MOCK_PRICES, CROPS, MOCK_WEATHER } from '../constants';
import { MarketCard } from '../components/MarketCard';
import { SellScore } from '../components/SellScore';
import { Search, Filter, ChevronLeft } from 'lucide-react';
import { MarketPrice } from '../types';

interface MarketsProps {
  initialMarketId?: string | null;
}

export const Markets: React.FC<MarketsProps> = ({ initialMarketId }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCrop, setSelectedCrop] = useState<string>("All");
  const [selectedMarketItem, setSelectedMarketItem] = useState<MarketPrice | null>(null);

  // Handle deep linking from Home page
  useEffect(() => {
    if (initialMarketId) {
      const item = MOCK_PRICES.find(m => m.id === initialMarketId);
      if (item) {
        setSelectedMarketItem(item);
      }
    } else {
      // If no ID passed (e.g. manual tab click), show list
      setSelectedMarketItem(null);
    }
  }, [initialMarketId]);

  const filteredMarkets = MOCK_PRICES.filter(m => {
    const matchesSearch = m.market.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          m.crop.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCrop = selectedCrop === "All" || m.crop === selectedCrop;
    return matchesSearch && matchesCrop;
  });

  if (selectedMarketItem) {
    const weather = MOCK_WEATHER[selectedMarketItem.county];
    return (
      <div className="space-y-6 pb-20">
        {/* Sticky Back to List Tab */}
        <div className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 -mx-4 px-4 py-3 flex items-center gap-3 shadow-lg">
          <button 
            onClick={() => setSelectedMarketItem(null)}
            className="bg-slate-800 p-2 rounded-full border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-700 hover:border-emerald-500/50 transition-all group"
          >
            <ChevronLeft className="h-5 w-5 group-hover:-translate-x-0.5 transition-transform" />
          </button>
          <div>
            <h3 className="text-white font-bold text-sm">Back to Market List</h3>
            <p className="text-slate-500 text-[10px]">View all live prices</p>
          </div>
        </div>
        
        <MarketCard data={selectedMarketItem} onClick={() => {}} />
        
        <SellScore 
          crop={selectedMarketItem.crop}
          market={selectedMarketItem.market}
          price={selectedMarketItem.price}
          weather={weather}
        />

        <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
           <h3 className="text-white font-bold mb-2">Price History (7 Days)</h3>
           <div className="h-40 flex items-end justify-between gap-2 pt-4 border-b border-slate-700 pb-2">
             {[...Array(7)].map((_, i) => {
               const height = 30 + Math.random() * 60;
               return (
                 <div key={i} className="w-full bg-emerald-500/20 rounded-t-sm relative group hover:bg-emerald-500/40 transition-colors" style={{ height: `${height}%` }}>
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity">
                      {Math.floor(selectedMarketItem.price * (0.9 + (height/1000)))}
                    </div>
                 </div>
               );
             })}
           </div>
           <div className="flex justify-between text-xs text-slate-500 mt-2">
             <span>7 Days ago</span>
             <span>Today</span>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-20">
      <div className="sticky top-16 z-40 bg-slate-900/95 pb-2 pt-2 backdrop-blur-sm">
        <div className="flex gap-2 mb-3">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Search crop or market..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
          </div>
          <button className="bg-slate-800 p-2.5 rounded-lg border border-slate-700 text-slate-400">
            <Filter className="h-5 w-5" />
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          <button 
            onClick={() => setSelectedCrop("All")}
            className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-medium transition-colors border ${
              selectedCrop === "All" 
              ? 'bg-emerald-600 border-emerald-600 text-white' 
              : 'bg-transparent border-slate-700 text-slate-300 hover:border-slate-500'
            }`}
          >
            All Crops
          </button>
          {CROPS.map(crop => (
            <button 
              key={crop}
              onClick={() => setSelectedCrop(crop)}
              className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-medium transition-colors border ${
                selectedCrop === crop
                ? 'bg-emerald-600 border-emerald-600 text-white' 
                : 'bg-transparent border-slate-700 text-slate-300 hover:border-slate-500'
              }`}
            >
              {crop}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredMarkets.length > 0 ? (
          filteredMarkets.map(market => (
            <MarketCard 
              key={market.id} 
              data={market} 
              onClick={() => setSelectedMarketItem(market)} 
            />
          ))
        ) : (
           <div className="col-span-full text-center py-10 text-slate-500">
             No market data found for your search.
           </div>
        )}
      </div>
    </div>
  );
};

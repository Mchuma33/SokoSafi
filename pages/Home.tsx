import React, { useState } from 'react';
import { MOCK_PRICES, MOCK_WEATHER, COUNTIES } from '../constants';
import { MarketCard } from '../components/MarketCard';
import { WeatherWidget } from '../components/WeatherWidget';
import { County } from '../types';
import { MapPin } from 'lucide-react';

interface HomeProps {
  onMarketSelect: (marketId: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onMarketSelect }) => {
  const [selectedCounty, setSelectedCounty] = useState<County>(County.Nairobi);

  // Filter trends based on user selection or defaults
  const trendingMarkets = MOCK_PRICES.filter(m => m.trend === 'up').slice(0, 3);
  const countyWeather = MOCK_WEATHER[selectedCounty] || MOCK_WEATHER[County.Nairobi];

  return (
    <div className="space-y-6 pb-20">
      {/* Location Selector */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Karibu, Farmer</h2>
        <div className="relative">
          <select 
            value={selectedCounty}
            onChange={(e) => setSelectedCounty(e.target.value as County)}
            className="appearance-none bg-slate-800 border border-slate-700 text-white py-2 pl-3 pr-8 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {COUNTIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <MapPin className="absolute right-2 top-2.5 h-4 w-4 text-slate-400 pointer-events-none" />
        </div>
      </div>

      {/* Weather Alert / Widget */}
      <section>
        <WeatherWidget weather={countyWeather} />
      </section>

      {/* Action Banner */}
      <section className="bg-emerald-600 rounded-xl p-5 shadow-lg relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-white font-bold text-lg mb-1">Check Your Profits</h3>
          <p className="text-emerald-100 text-sm mb-3">See which market pays best for your harvest today.</p>
          <button className="bg-white text-emerald-700 px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-emerald-50 transition-colors">
            Calculate Now
          </button>
        </div>
        <div className="absolute -right-4 -bottom-8 bg-emerald-500 rounded-full h-32 w-32 opacity-50"></div>
      </section>

      {/* Top Opportunities */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-bold text-slate-200">Top Market Opportunities</h3>
          <span className="text-xs text-emerald-400">Live Updates</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {trendingMarkets.map(market => (
            <MarketCard 
              key={market.id} 
              data={market} 
              onClick={() => onMarketSelect(market.id)} 
            />
          ))}
        </div>
      </section>
    </div>
  );
};

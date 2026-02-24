import React, { useState } from 'react';
import { ProfitComparison } from '../components/ProfitComparison';
import { CROPS } from '../constants';

export const Calculator: React.FC = () => {
  const [selectedCrop, setSelectedCrop] = useState(CROPS[0]);

  return (
    <div className="space-y-6 pb-20">
      <header>
        <h2 className="text-2xl font-bold text-white mb-2">Transport Intelligence</h2>
        <p className="text-slate-400 text-sm">Calculate true profit after fuel, levies, and transport costs.</p>
      </header>

      <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
        <label className="text-sm text-slate-300 font-bold block mb-2">Select Crop to Ship</label>
        <select
          value={selectedCrop}
          onChange={(e) => setSelectedCrop(e.target.value as any)}
          className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          {CROPS.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <ProfitComparison selectedCrop={selectedCrop} />
    </div>
  );
};

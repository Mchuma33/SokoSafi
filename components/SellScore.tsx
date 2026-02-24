import React, { useEffect, useState } from 'react';
import { generateSellScore } from '../services/geminiService';
import { CropType, MarketName, SellScoreResult, WeatherForecast } from '../types';
import { Brain, Sparkles, Loader2 } from 'lucide-react';

interface SellScoreProps {
  crop: CropType;
  market: MarketName;
  price: number;
  weather: WeatherForecast;
}

export const SellScore: React.FC<SellScoreProps> = ({ crop, market, price, weather }) => {
  const [result, setResult] = useState<SellScoreResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const fetchScore = async () => {
      setLoading(true);
      const isRainy = weather.rainProbability > 50;
      const data = await generateSellScore(crop, market, price, weather.condition, isRainy);
      if (mounted) {
        setResult(data);
        setLoading(false);
      }
    };
    fetchScore();
    return () => { mounted = false; };
  }, [crop, market, price, weather]);

  if (loading) {
    return (
      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 animate-pulse">
        <div className="h-4 bg-slate-700 rounded w-1/3 mb-4"></div>
        <div className="h-10 bg-slate-700 rounded w-full mb-2"></div>
        <div className="flex gap-2 items-center text-slate-500 text-sm">
           <Loader2 className="h-4 w-4 animate-spin" /> Analyzing market conditions...
        </div>
      </div>
    );
  }

  if (!result) return null;

  const scoreColor = result.score >= 70 ? 'text-emerald-400' : result.score >= 40 ? 'text-yellow-400' : 'text-red-400';
  const progressColor = result.score >= 70 ? 'bg-emerald-500' : result.score >= 40 ? 'bg-yellow-500' : 'bg-red-500';

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-5">
        <Brain className="h-32 w-32" />
      </div>

      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="h-5 w-5 text-purple-400" />
        <h3 className="text-white font-bold text-lg">SokoSafi AI Insight</h3>
      </div>

      <div className="flex items-center justify-between mb-2">
        <span className="text-slate-400 text-sm">Sell Score</span>
        <span className={`text-3xl font-bold ${scoreColor}`}>{result.score}/100</span>
      </div>

      <div className="h-2 bg-slate-700 rounded-full w-full mb-6">
        <div className={`h-full rounded-full transition-all duration-1000 ${progressColor}`} style={{ width: `${result.score}%` }}></div>
      </div>

      <div className="space-y-3">
        <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700/50">
          <span className="text-xs font-bold text-slate-300 uppercase block mb-1">Status</span>
          <span className={`text-sm font-bold ${scoreColor}`}>{result.status}</span>
        </div>
        
        <div>
           <span className="text-xs font-bold text-slate-500 uppercase block mb-1">Reasoning</span>
           <p className="text-sm text-slate-300">{result.reason}</p>
        </div>

        <div className="bg-emerald-500/10 p-3 rounded-lg border border-emerald-500/20">
           <span className="text-xs font-bold text-emerald-400 uppercase block mb-1">Action</span>
           <p className="text-sm text-emerald-100">{result.recommendation}</p>
        </div>
      </div>
    </div>
  );
};

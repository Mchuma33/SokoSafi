import React from 'react';
import { CloudRain, Sun, Cloud, AlertTriangle, Droplets } from 'lucide-react';
import { WeatherForecast } from '../types';

interface WeatherWidgetProps {
  weather: WeatherForecast;
}

export const WeatherWidget: React.FC<WeatherWidgetProps> = ({ weather }) => {
  const getIcon = () => {
    if (weather.condition.toLowerCase().includes('rain')) return <CloudRain className="h-8 w-8 text-blue-400" />;
    if (weather.condition.toLowerCase().includes('sunny')) return <Sun className="h-8 w-8 text-yellow-400" />;
    return <Cloud className="h-8 w-8 text-slate-400" />;
  };

  return (
    <div className="bg-slate-800 rounded-xl p-4 shadow-lg border border-slate-700">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-slate-400 text-sm font-medium mb-1">{weather.county} Weather</h3>
          <div className="flex items-center gap-2">
            <span className="text-3xl font-bold text-white">{weather.temp}°C</span>
            <span className="text-slate-300 text-sm">{weather.condition}</span>
          </div>
        </div>
        <div className="p-2 bg-slate-900 rounded-full">
          {getIcon()}
        </div>
      </div>
      
      <div className="mt-4 flex items-center gap-4 text-xs text-slate-400">
        <div className="flex items-center gap-1">
          <Droplets className="h-3 w-3" />
          <span>Rain: {weather.rainProbability}%</span>
        </div>
      </div>

      {weather.alert && (
        <div className="mt-3 bg-red-500/10 border border-red-500/20 rounded-lg p-2 flex items-start gap-2">
          <AlertTriangle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
          <p className="text-xs text-red-400 font-medium">{weather.alert}</p>
        </div>
      )}
    </div>
  );
};

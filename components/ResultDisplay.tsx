
import React from 'react';
import type { DreamHomeResult } from '../types';
import { BedIcon, BathIcon, RulerIcon } from './icons';

interface ResultDisplayProps {
  result: DreamHomeResult;
}

const StatItem: React.FC<{ icon: React.ReactNode; label: string; value: string | number }> = ({ icon, label, value }) => (
    <div className="flex items-center gap-3 bg-slate-100 dark:bg-slate-700/50 p-3 rounded-lg">
        <div className="text-primary-500 dark:text-primary-400">
            {icon}
        </div>
        <div>
            <div className="text-sm text-slate-500 dark:text-slate-400">{label}</div>
            <div className="font-bold text-slate-800 dark:text-slate-100">{value}</div>
        </div>
    </div>
);

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
  return (
    <div className="w-full animate-[fadeIn_0.5s_ease-in-out]">
      <div className="bg-slate-100 dark:bg-slate-900 rounded-lg shadow-inner overflow-hidden mb-6">
        <img
          src={result.imageUrl}
          alt="Generated dream home"
          className="w-full h-auto object-cover aspect-video"
        />
      </div>

      <div className="space-y-6">
        <div className="p-6 bg-white dark:bg-slate-800 rounded-lg shadow-md border border-slate-200 dark:border-slate-700">
            <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white mb-2">{result.price}</h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            {result.description}
            </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatItem icon={<BedIcon className="w-6 h-6" />} label="Beds" value={result.beds} />
            <StatItem icon={<BathIcon className="w-6 h-6" />} label="Baths" value={result.baths} />
            <StatItem icon={<RulerIcon className="w-6 h-6" />} label="SqFt" value={result.sqft.toLocaleString()} />
        </div>
      </div>
    </div>
  );
};

// Add keyframes for fadeIn animation in a style tag for simplicity
const style = document.createElement('style');
style.innerHTML = `
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
`;
document.head.appendChild(style);

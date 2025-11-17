
import React from 'react';
import { BuildingIcon } from './icons';

export const Header: React.FC = () => {
  return (
    <header className="py-4 px-4 sm:px-6 lg:px-8 w-full max-w-4xl mx-auto">
      <div className="flex items-center space-x-3">
        <BuildingIcon className="w-8 h-8 text-primary-500" />
        <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Dream Home Visualizer
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">Powered by Gemini AI</p>
        </div>
      </div>
    </header>
  );
};

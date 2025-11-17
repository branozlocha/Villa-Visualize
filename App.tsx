
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { PromptForm } from './components/PromptForm';
import { ResultDisplay } from './components/ResultDisplay';
import { Loader } from './components/Loader';
import { Footer } from './components/Footer';
import { visualizeDreamHome } from './services/geminiService';
import type { DreamHomeResult } from './types';
import { HomeIcon } from './components/icons';

export default function App() {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<DreamHomeResult | null>(null);

  const handleVisualize = useCallback(async (prompt: string) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const dreamHomeData = await visualizeDreamHome(prompt);
      setResult(dreamHomeData);
    } catch (e: unknown) {
      if (e instanceof Error) {
        setError(`Failed to visualize your dream home. ${e.message}`);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  const WelcomeScreen = () => (
    <div className="text-center p-8">
      <div className="inline-block bg-primary-100 dark:bg-primary-900/50 p-6 rounded-full mb-6">
        <HomeIcon className="w-16 h-16 text-primary-600 dark:text-primary-300" />
      </div>
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
        Welcome to the Dream Home Visualizer
      </h2>
      <p className="mt-2 text-slate-600 dark:text-slate-400">
        Describe your perfect home in the box below and let AI bring it to life.
      </p>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col font-sans antialiased text-slate-800 dark:text-slate-200">
      <Header />
      <main className="flex-grow w-full max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-slate-800/50 rounded-2xl shadow-xl backdrop-blur-lg border border-slate-200 dark:border-slate-700">
          <div className="p-6 sm:p-8 border-b border-slate-200 dark:border-slate-700">
            <PromptForm onSubmit={handleVisualize} isLoading={isLoading} />
          </div>
          <div className="p-6 sm:p-8 min-h-[300px] flex items-center justify-center">
            {isLoading && <Loader />}
            {error && <p className="text-red-500 text-center">{error}</p>}
            {!isLoading && !error && result && <ResultDisplay result={result} />}
            {!isLoading && !error && !result && <WelcomeScreen />}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

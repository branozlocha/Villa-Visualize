
import React, { useState, useEffect } from 'react';

const loadingMessages = [
  "Sketching the blueprints...",
  "Laying the foundation...",
  "Raising the walls...",
  "Installing the windows...",
  "Choosing the decor...",
  "Adding the finishing touches..."
];

export const Loader: React.FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setMessageIndex((prevIndex) => (prevIndex + 1) % loadingMessages.length);
    }, 2000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center space-y-4 text-center">
      <div className="w-12 h-12 border-4 border-slate-200 dark:border-slate-600 border-t-primary-500 rounded-full animate-spin"></div>
      <p className="text-slate-600 dark:text-slate-400 font-medium">{loadingMessages[messageIndex]}</p>
    </div>
  );
};

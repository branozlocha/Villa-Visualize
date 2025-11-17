
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="text-center py-6 px-4">
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Dream Home Visualizer &copy; {new Date().getFullYear()}. All rights reserved.
      </p>
    </footer>
  );
};

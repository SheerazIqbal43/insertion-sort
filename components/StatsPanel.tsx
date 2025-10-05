
import React from 'react';

type StatsPanelProps = {
  stats?: {
    comparisons: number;
    swaps: number;
  };
};

export const StatsPanel: React.FC<StatsPanelProps> = ({ stats }) => {
  const comparisons = stats?.comparisons ?? 0;
  const swaps = stats?.swaps ?? 0;
  
  return (
    <div>
      <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-gray-200">Statistics</h3>
      <div className="flex flex-col sm:flex-row sm:space-x-8 space-y-2 sm:space-y-0">
          <div className="flex items-center">
            <span className="font-semibold mr-2">Comparisons:</span>
            <span className="text-xl font-mono text-blue-500 dark:text-blue-400">{comparisons}</span>
          </div>
          <div className="flex items-center">
            <span className="font-semibold mr-2">Shifts/Swaps:</span>
            <span className="text-xl font-mono text-green-500 dark:text-green-400">{swaps}</span>
          </div>
      </div>
    </div>
  );
};

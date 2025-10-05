
import React from 'react';

type ExplanationPanelProps = {
  explanation: string;
};

export const ExplanationPanel: React.FC<ExplanationPanelProps> = ({ explanation }) => {
  return (
    <div className="mt-4">
      <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-gray-200">Explanation</h3>
      <div className="bg-gray-100 dark:bg-gray-900 rounded-lg p-3 min-h-[60px] text-gray-700 dark:text-gray-300">
        <p>{explanation}</p>
      </div>
    </div>
  );
};

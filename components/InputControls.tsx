
import React, { useState } from 'react';
// Fix: AlgorithmType is defined in types.ts, not constants.ts.
import { AlgorithmType } from '../types';
import { PREDEFINED_EXAMPLES } from '../constants';

type InputControlsProps = {
  onSort: (data: number[]) => void;
  algorithm: AlgorithmType;
  setAlgorithm: (type: AlgorithmType) => void;
  isSorting: boolean;
};

export const InputControls: React.FC<InputControlsProps> = ({ onSort, algorithm, setAlgorithm, isSorting }) => {
  const [inputValue, setInputValue] = useState('11, 60, 23, 52, 35, 48');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const parseInput = () => {
    return inputValue
      .split(',')
      .map(s => parseInt(s.trim(), 10))
      .filter(n => !isNaN(n) && n >= 1 && n <= 100)
      .slice(0, 12); // Limit array size for better visualization
  };
  
  const generateRandomData = () => {
    const size = Math.floor(Math.random() * 8) + 5; // 5-12 elements
    const randomData = Array.from({ length: size }, () => Math.floor(Math.random() * 99) + 1);
    setInputValue(randomData.join(', '));
  };
  
  const setPredefined = (data: number[]) => {
      setInputValue(data.join(', '));
  }

  const handleSortClick = () => {
    const data = parseInput();
    onSort(data);
  };
  
  const buttonClasses = "px-4 py-2 text-sm font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-800 transition-colors duration-200";
  const activeTabClasses = "bg-blue-500 text-white";
  const inactiveTabClasses = "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600";
  const actionButtonClasses = "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed";

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center space-x-2">
          <label className="font-semibold">Structure:</label>
          <div className="flex space-x-1 p-1 bg-gray-200 dark:bg-gray-700 rounded-lg">
            <button 
              onClick={() => setAlgorithm(AlgorithmType.Array)}
              className={`${buttonClasses} ${algorithm === AlgorithmType.Array ? activeTabClasses : 'hover:bg-gray-300 dark:hover:bg-gray-600'}`}
            >
              Array
            </button>
            <button 
              onClick={() => setAlgorithm(AlgorithmType.LinkedList)}
              className={`${buttonClasses} ${algorithm === AlgorithmType.LinkedList ? activeTabClasses : 'hover:bg-gray-300 dark:hover:bg-gray-600'}`}
            >
              Linked List
            </button>
          </div>
        </div>
        <button
            onClick={handleSortClick}
            disabled={isSorting}
            className="px-6 py-2 text-base font-semibold text-white bg-green-600 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 dark:focus:ring-offset-gray-800 disabled:bg-green-400 disabled:cursor-wait"
        >
            {isSorting ? 'Generating...' : 'Sort'}
        </button>
      </div>

      <div>
        <label htmlFor="manual-input" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Manual Input (comma-separated, 1-100)
        </label>
        <input
          id="manual-input"
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          className="w-full px-3 py-2 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          placeholder="e.g., 5, 2, 8, 1, 9"
          disabled={isSorting}
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <span className="self-center text-sm font-medium">Examples:</span>
        <button onClick={generateRandomData} disabled={isSorting} className={`${buttonClasses} ${actionButtonClasses}`}>Random</button>
        <button onClick={() => setPredefined(PREDEFINED_EXAMPLES.sorted)} disabled={isSorting} className={`${buttonClasses} ${actionButtonClasses}`}>Sorted</button>
        <button onClick={() => setPredefined(PREDEFINED_EXAMPLES.reverseSorted)} disabled={isSorting} className={`${buttonClasses} ${actionButtonClasses}`}>Reverse Sorted</button>
        <button onClick={() => setPredefined(PREDEFINED_EXAMPLES.nearlySorted)} disabled={isSorting} className={`${buttonClasses} ${actionButtonClasses}`}>Nearly Sorted</button>
      </div>
    </div>
  );
};
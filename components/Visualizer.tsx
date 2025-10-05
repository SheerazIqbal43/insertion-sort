
import React from 'react';
import { AlgorithmType, ArrayElement, ElementState } from '../types';

type VisualizerProps = {
  elements: ArrayElement[];
  type: AlgorithmType;
};

const Node: React.FC<{ element: ArrayElement, type: AlgorithmType, isLast: boolean }> = ({ element, type, isLast }) => {
  const stateClasses: { [key in ElementState]: string } = {
    [ElementState.Default]: 'bg-gray-300 dark:bg-gray-600 border-gray-400 dark:border-gray-500',
    [ElementState.Comparing]: 'bg-yellow-400 dark:bg-yellow-500 border-yellow-500 dark:border-yellow-600 animate-pulse',
    [ElementState.Key]: 'bg-blue-500 dark:bg-blue-600 border-blue-600 dark:border-blue-700 text-white',
    [ElementState.Sorted]: 'bg-purple-500 dark:bg-purple-600 border-purple-600 dark:border-purple-700 text-white',
    [ElementState.Shifting]: 'bg-red-400 dark:bg-red-500 border-red-500 dark:border-red-600',
    [ElementState.Final]: 'bg-green-500 dark:bg-green-600 border-green-600 dark:border-green-700 text-white animate-bounce',
  };

  const isArray = type === AlgorithmType.Array;
  const nodeStyle = isArray
    ? 'w-14 h-14 rounded-md'
    : 'w-16 h-16 rounded-full';

  return (
    <div className="relative flex items-center" style={{ transform: `translateX(${element.shift * 100}%)`, transition: 'transform 0.5s ease-in-out' }}>
      <div
        className={`flex items-center justify-center font-bold text-lg border-2 shadow-lg transition-all duration-300 ${nodeStyle} ${stateClasses[element.state]}`}
      >
        {element.value}
      </div>
      {type === AlgorithmType.LinkedList && !isLast && (
        <div className="absolute left-full top-1/2 -translate-y-1/2 w-8 h-1 bg-gray-400 dark:bg-gray-500 ml-1">
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-t-8 border-b-8 border-l-8 border-t-transparent border-b-transparent border-l-gray-400 dark:border-l-gray-500"></div>
        </div>
      )}
    </div>
  );
};

export const Visualizer: React.FC<VisualizerProps> = ({ elements, type }) => {
    if (!elements || elements.length === 0) {
        return <p className="text-gray-500 dark:text-gray-400">Enter data and click 'Sort' to begin.</p>;
    }

    return (
        <div className="flex justify-center items-center flex-wrap gap-x-12 gap-y-4 p-4 min-h-[100px]">
            {elements.map((el, index) => (
                <Node key={el.id} element={el} type={type} isLast={index === elements.length - 1} />
            ))}
        </div>
    );
};

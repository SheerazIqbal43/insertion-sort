
import React from 'react';

type CodePanelProps = {
  code: string[];
  currentLine?: number;
  title: string;
};

export const CodePanel: React.FC<CodePanelProps> = ({ code, currentLine, title }) => {
  return (
    <div>
      <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-gray-200">{title}</h3>
      <pre className="bg-gray-100 dark:bg-gray-900 rounded-lg p-3 text-sm overflow-x-auto">
        <code>
          {code.map((line, index) => (
            <div
              key={index}
              className={`block whitespace-pre-wrap transition-colors duration-200 ${
                currentLine === index + 1 ? 'bg-blue-200 dark:bg-blue-900 rounded' : ''
              }`}
            >
              {line}
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
};

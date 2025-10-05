
import React from 'react';
import { ANIMATION_SPEEDS } from '../constants';

type ControlsProps = {
  onPlayPause: () => void;
  onStepForward: () => void;
  onReset: () => void;
  isPlaying: boolean;
  isSorted: boolean;
  speed: number;
  setSpeed: (speed: number) => void;
  disabled: boolean;
};

const Icon: React.FC<{ path: string }> = ({ path }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={path} />
  </svg>
);

const PlayIcon = <Icon path="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />;
const PauseIcon = <Icon path="M10 9v6m4-6v6" />;
const StepForwardIcon = <Icon path="M9 5l7 7-7 7" />;
const ResetIcon = <Icon path="M4 4v5h5M20 20v-5h-5M4 4l16 16" />;

export const Controls: React.FC<ControlsProps> = ({ onPlayPause, onStepForward, onReset, isPlaying, isSorted, speed, setSpeed, disabled }) => {
  const buttonClasses = "p-3 rounded-full text-white focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-800 disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors duration-200";

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
      <div className="flex items-center space-x-2">
        {/* Fix: ResetIcon is a JSX element, not a component. Use curly braces to render it. */}
        <button onClick={onReset} disabled={disabled} className={`${buttonClasses} bg-red-500 hover:bg-red-600 focus:ring-red-500`} aria-label="Reset">
          {ResetIcon}
        </button>
        {/* Fix: PauseIcon is a JSX element, not a component. Use curly braces to render it. */}
        <button onClick={onPlayPause} disabled={disabled || isSorted} className={`${buttonClasses} bg-blue-500 hover:bg-blue-600 focus:ring-blue-500`} aria-label={isPlaying ? "Pause" : "Play"}>
          {isPlaying ? PauseIcon : PlayIcon}
        </button>
        {/* Fix: StepForwardIcon is a JSX element, not a component. Use curly braces to render it. */}
        <button onClick={onStepForward} disabled={disabled || isPlaying || isSorted} className={`${buttonClasses} bg-green-500 hover:bg-green-600 focus:ring-green-500`} aria-label="Step Forward">
          {StepForwardIcon}
        </button>
      </div>
      <div className="flex items-center space-x-3 w-full sm:w-auto max-w-xs">
        <span className="text-sm font-medium whitespace-nowrap">Speed:</span>
        <input
          type="range"
          min="0"
          max="2"
          step="1"
          value={Object.values(ANIMATION_SPEEDS).reverse().indexOf(speed)}
          onChange={(e) => setSpeed(Object.values(ANIMATION_SPEEDS).reverse()[parseInt(e.target.value)])}
          disabled={disabled}
          className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer"
        />
      </div>
    </div>
  );
};
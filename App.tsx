import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Header } from './components/Header';
import { InputControls } from './components/InputControls';
import { Visualizer } from './components/Visualizer';
import { Controls } from './components/Controls';
import { ExplanationPanel } from './components/ExplanationPanel';
import { CodePanel } from './components/CodePanel';
import { StatsPanel } from './components/StatsPanel';
import { useInsertionSort } from './hooks/useInsertionSort';
import { AlgorithmType, AnimationStep, ArrayElement } from './types';
import { ANIMATION_SPEEDS, ARRAY_CODE, LINKED_LIST_CODE } from './constants';

const App: React.FC = () => {
  const [theme, setTheme] = useState('dark');
  const [algorithm, setAlgorithm] = useState<AlgorithmType>(AlgorithmType.Array);
  const [data, setData] = useState<number[]>([]);
  
  const { animationSteps, generateAnimationSteps } = useInsertionSort();
  
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState(ANIMATION_SPEEDS.Medium);
  const [isSorted, setIsSorted] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const handleSort = useCallback((inputData: number[]) => {
    if (inputData.length === 0) return;
    setIsGenerating(true);
    // Use a timeout to allow the UI to update to the "generating" state
    setTimeout(() => {
      setData(inputData);
      generateAnimationSteps(inputData, algorithm);
      setCurrentStep(0);
      setIsPlaying(false);
      setIsSorted(false);
      setIsGenerating(false);
    }, 50);
  }, [algorithm, generateAnimationSteps]);

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const runAnimation = useCallback(() => {
    if (currentStep < animationSteps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setIsPlaying(false);
      setIsSorted(true);
      clearTimer();
    }
  }, [currentStep, animationSteps.length]);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = window.setTimeout(runAnimation, animationSpeed);
    }
    return clearTimer;
  }, [isPlaying, runAnimation, animationSpeed]);

  const handlePlayPause = () => {
    if (isSorted) return;
    if (animationSteps.length > 0) {
      setIsPlaying(!isPlaying);
    }
  };

  const handleStepForward = () => {
    if (currentStep < animationSteps.length - 1) {
      setIsPlaying(false);
      setCurrentStep(currentStep + 1);
    }
    if (currentStep === animationSteps.length - 2) {
      setIsSorted(true);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStep(0);
    setIsSorted(false);
    if(data.length > 0){
        generateAnimationSteps(data, algorithm);
    }
  };
  
  const currentAnimationStep: AnimationStep | null = animationSteps[currentStep] || null;
  const codeToDisplay = algorithm === AlgorithmType.Array ? ARRAY_CODE : LINKED_LIST_CODE;

  return (
    <div className="min-h-screen text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300 flex flex-col bg-gradient-to-br from-blue-50 via-purple-100 to-cyan-100 dark:from-gray-900 dark:via-blue-950 dark:to-slate-900 bg-200% animate-gradient-bg">
      <Header theme={theme} setTheme={setTheme} />
      <main className="container mx-auto p-4 lg:p-6 flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-3 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-xl shadow-lg p-4 sm:p-6">
            <InputControls 
              onSort={handleSort} 
              algorithm={algorithm}
              setAlgorithm={setAlgorithm}
              isSorting={isPlaying || isGenerating}
            />
          </div>

          <div className="lg:col-span-3 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-xl shadow-lg p-4 sm:p-6 min-h-[300px] flex flex-col justify-center items-center">
             <Visualizer 
                elements={(currentAnimationStep?.elements as ArrayElement[]) || []}
                type={algorithm}
             />
          </div>

          <div className="lg:col-span-3 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-xl shadow-lg p-4 sm:p-6">
             <Controls 
                onPlayPause={handlePlayPause}
                onStepForward={handleStepForward}
                onReset={handleReset}
                isPlaying={isPlaying}
                isSorted={isSorted}
                speed={animationSpeed}
                setSpeed={setAnimationSpeed}
                disabled={animationSteps.length === 0 || isGenerating}
             />
          </div>
          
          <div className="lg:col-span-1 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-xl shadow-lg p-4 sm:p-6">
            <StatsPanel stats={currentAnimationStep?.stats} />
            <ExplanationPanel explanation={currentAnimationStep?.explanation || 'Ready to start.'} />
          </div>

          <div className="lg:col-span-2 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-xl shadow-lg p-4 sm:p-6">
            <CodePanel 
              code={codeToDisplay} 
              currentLine={currentAnimationStep?.codeLine}
              title={`${algorithm} Insertion Sort`}
            />
          </div>
        </div>
      </main>
      <footer className="text-center py-4 text-gray-600 dark:text-gray-400 text-sm">
        created by: Sheeraz Iqbal
      </footer>
    </div>
  );
};

export default App;

import { useState, useCallback } from 'react';
import { AlgorithmType, AnimationStep, ArrayElement, ElementState } from '../types';

// Utility to create a deep copy of elements to avoid mutation issues
const deepClone = (elements: ArrayElement[]): ArrayElement[] => 
  elements.map(el => ({ ...el }));

export const useInsertionSort = () => {
  const [animationSteps, setAnimationSteps] = useState<AnimationStep[]>([]);

  const generateAnimationSteps = useCallback((data: number[], type: AlgorithmType) => {
    const steps: AnimationStep[] = [];
    const elements: ArrayElement[] = data.map((value, index) => ({
      id: index,
      value,
      state: ElementState.Default,
      shift: 0,
    }));
    
    let stats = { comparisons: 0, swaps: 0 };

    // Initial state
    steps.push({
      elements: deepClone(elements),
      explanation: `Initial ${type}. The first element is considered sorted.`,
      codeLine: type === AlgorithmType.Array ? 0 : 2,
      stats: { ...stats }
    });
    
    elements[0].state = ElementState.Sorted;
    steps.push({
      elements: deepClone(elements),
      explanation: `Mark ${elements[0].value} as the start of the sorted partition.`,
      codeLine: type === AlgorithmType.Array ? 0 : 2,
      stats: { ...stats }
    });

    for (let i = 1; i < elements.length; i++) {
      let key = elements[i];
      let j = i - 1;

      // Select key
      elements[i].state = ElementState.Key;
      steps.push({
        elements: deepClone(elements),
        explanation: `Select ${key.value} as the key to insert into the sorted partition.`,
        codeLine: type === AlgorithmType.Array ? 2 : 5,
        stats: { ...stats }
      });
      
      while (j >= 0 && elements[j].value > key.value) {
        // Compare key with element in sorted partition
        elements[j].state = ElementState.Comparing;
        steps.push({
            elements: deepClone(elements),
            explanation: `Comparing key ${key.value} with ${elements[j].value}. Since ${elements[j].value} > ${key.value}, we need to shift.`,
            codeLine: type === AlgorithmType.Array ? 5 : 8,
            stats: { ...stats }
        });
        stats.comparisons++;

        // Shift element to the right
        elements[j].shift += 1;
        elements[j].state = ElementState.Sorted; // Reset state after comparison
        steps.push({
            elements: deepClone(elements),
            explanation: `Shift ${elements[j].value} to the right to make space for the key.`,
            codeLine: type === AlgorithmType.Array ? 6 : 9,
            stats: { ...stats }
        });
        stats.swaps++; // Counting shifts as swaps for stats
        
        j = j - 1;
      }
      stats.comparisons++; // For the final comparison that fails the while loop

      // Found insertion spot, reset shift for key
      elements[i].shift = 0;
      
      // Perform the actual insertion in the elements array for subsequent steps
      const tempKey = elements.splice(i, 1)[0];
      elements.splice(j + 1, 0, tempKey);

      // Apply shifts to elements between new and old position
      for (let k = j + 2; k <= i; k++) {
          elements[k].shift = 0;
      }

      elements[j + 1].state = ElementState.Key;
      steps.push({
        elements: deepClone(elements),
        explanation: `Found the correct position for key ${key.value}. Inserting it.`,
        codeLine: type === AlgorithmType.Array ? 8 : 11,
        stats: { ...stats }
      });

      // Mark all sorted elements
      for (let k = 0; k <= i; k++) {
        elements[k].state = ElementState.Sorted;
      }
      steps.push({
        elements: deepClone(elements),
        explanation: `The partition up to index ${i} is now sorted.`,
        codeLine: type === AlgorithmType.Array ? 1 : 2,
        stats: { ...stats }
      });
    }

    // Final sorted state
    elements.forEach(el => el.state = ElementState.Final);
     steps.push({
        elements: deepClone(elements),
        explanation: `The entire ${type} is now sorted!`,
        codeLine: type === AlgorithmType.Array ? 10 : 13,
        stats: { ...stats }
      });

    setAnimationSteps(steps);
  }, []);

  return { animationSteps, generateAnimationSteps };
};

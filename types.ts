
export enum AlgorithmType {
  Array = 'Array',
  LinkedList = 'Linked List',
}

export enum ElementState {
  Default = 'default',
  Comparing = 'comparing',
  Key = 'key',
  Sorted = 'sorted',
  Shifting = 'shifting',
  Final = 'final',
}

export type ArrayElement = {
  id: number;
  value: number;
  state: ElementState;
  shift: number; 
};

export type AnimationStep = {
  elements: ArrayElement[];
  explanation: string;
  codeLine: number;
  stats: {
    comparisons: number;
    swaps: number;
  };
};

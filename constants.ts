
export const ANIMATION_SPEEDS: { [key: string]: number } = {
  Slow: 1000,
  Medium: 500,
  Fast: 200,
};

export const PREDEFINED_EXAMPLES = {
  sorted: [11, 23, 35, 48, 52, 60],
  reverseSorted: [60, 52, 48, 35, 23, 11],
  nearlySorted: [11, 35, 23, 48, 60, 52],
};

export const ARRAY_CODE = `
function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;

    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j = j - 1;
    }
    arr[j + 1] = key;
  }
}
`.trim().split('\n');

export const LINKED_LIST_CODE = `
// Visual Pseudocode
function insertionSortList(list) {
  // Mark first node as sorted
  let sorted_partition = 1;

  for (let i = 1; i < list.length; i++) {
    let key_node = list[i];
    
    // Find where key_node fits in sorted part
    let j = i - 1;
    while (j >= 0 && list[j] > key_node) {
      // Shift node to make space
      shift_node_right(list[j]);
      j--;
    }
    // Insert key_node into correct position
    insert_node(key_node, j + 1);
  }
}
`.trim().split('\n');

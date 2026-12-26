/**
 * TimSort algorithm module.
 * Hybrid stable sorting algorithm.
 */

import { mergeInPlace } from './mergeSort.js';

export const timSort = {
  name: 'TimSort',
  description: 'A hybrid stable sorting algorithm combining merge sort and insertion sort, used in Python and Java.',
  isSlow: false,
  nonNegativeOnly: false,
  supportsEmpty: true,
  isStable: true,
  isInPlace: false,
  isComparisonSort: true,
  timeComplexity: 'O(n log n)',
  spaceComplexity: 'O(n)',

  async *generator(array) {
    const RUN = 32;

    async function* insertionSort(arr, left, right) {
      for (let i = left + 1; i <= right; i++) {
        let j = i - 1;
        while (j >= left && arr[j] > arr[j + 1]) {
          yield { type: 'compare', indices: [j, j + 1] };
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          yield { type: 'swap', indices: [j + 1, j] };
          j--;
          await new Promise(resolve => setTimeout(resolve, 0));
        }
      }
    }

    const n = array.length;
    for (let i = 0; i < n; i += RUN) {
      yield* insertionSort(array, i, Math.min(i + RUN - 1, n - 1));
    }

    for (let size = RUN; size < n; size = 2 * size) {
      for (let left = 0; left < n; left += 2 * size) {
        const mid = Math.min(left + size, n);
        const right = Math.min(left + 2 * size, n);
        yield* mergeInPlace(array, left, mid, right);
      }
    }
  }
};
/**
 * Strand Sort algorithm module.
 * Extracts increasing subsequences and merges.
 */

import { mergeInPlace } from './mergeSort.js';

export const strandSort = {
  name: 'Strand Sort',
  description: 'A stable sorting algorithm that repeatedly extracts increasing subsequences (strands) and merges them.',
  isSlow: true,
  nonNegativeOnly: false,
  supportsEmpty: true,
  isStable: true,
  isInPlace: false,
  isComparisonSort: true,
  timeComplexity: 'O(n^2)',
  spaceComplexity: 'O(n)',

  async *generator(array) {
    const n = array.length;
    let sorted = 0; // The first `sorted` elements are the merged output

    while (sorted < n) {
      // Collect the next strand directly after the output
      let strandEnd = sorted + 1;
      for (let i = strandEnd; i < n; i++) {
        yield { type: 'compare', indices: [i, strandEnd - 1] };
        if (array[i] >= array[strandEnd - 1]) {
          array.splice(strandEnd, 0, array.splice(i, 1)[0]);
          yield { type: 'swap', indices: [strandEnd, i] };
          strandEnd++;
        }
        await new Promise(resolve => setTimeout(resolve, 0));
      }

      yield* mergeInPlace(array, 0, sorted, strandEnd);
      sorted = strandEnd;
    }
  }
};

/**
 * Merge Sort algorithm module.
 * Exports metadata and async generator.
 */

/**
 * Merges the sorted ranges [left, mid) and [mid, right) in place.
 * Elements only move, so the array is complete at every step.
 */
export async function* mergeInPlace(array, left, mid, right) {
  let i = left, j = mid;

  while (i < j && j < right) {
    yield { type: 'compare', indices: [i, j] };
    if (array[i] > array[j]) {
      array.splice(i, 0, array.splice(j, 1)[0]);
      yield { type: 'swap', indices: [i, j] };
      j++;
    }
    i++;
    await new Promise(resolve => setTimeout(resolve, 0));
  }
}

export const mergeSort = {
  name: 'Merge Sort',
  description: 'Merge Sort divides the array into halves, recursively sorts them, and then merges the sorted halves.',
  isSlow: false,
  nonNegativeOnly: false,
  supportsEmpty: true,
  async *generator(array) {
    const n = array.length;

    for (let width = 1; width < n; width *= 2) {
      for (let left = 0; left < n; left += 2 * width) {
        const mid = Math.min(left + width, n);
        const right = Math.min(left + 2 * width, n);
        yield* mergeInPlace(array, left, mid, right);
      }
    }
  }
};
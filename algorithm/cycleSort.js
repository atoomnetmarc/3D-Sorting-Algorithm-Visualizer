/**
 * Cycle Sort algorithm module.
 * Exports metadata and async generator.
 */

export const cycleSort = {
  name: 'Cycle Sort',
  description: 'Cycle Sort minimizes writes by rotating cycles of elements into place.',
  isSlow: true,
  nonNegativeOnly: false,
  supportsEmpty: true,
  async *generator(array) {
    const n = array.length;

    for (let cycleStart = 0; cycleStart < n - 1; cycleStart++) {
      // array[cycleStart] holds the element that is not in place yet
      while (true) {
        let pos = cycleStart;
        for (let i = cycleStart + 1; i < n; i++) {
          yield { type: 'compare', indices: [i, cycleStart] };
          if (array[i] < array[cycleStart]) {
            pos++;
          }
          await new Promise(resolve => setTimeout(resolve, 0));
        }

        if (pos === cycleStart) break;

        while (array[pos] === array[cycleStart]) {
          pos++;
        }

        [array[pos], array[cycleStart]] = [array[cycleStart], array[pos]];
        yield { type: 'swap', indices: [pos, cycleStart] };
      }
    }
  }
};

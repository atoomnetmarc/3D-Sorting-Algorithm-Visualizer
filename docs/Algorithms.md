# Sorting Algorithms

The visualizer supports these 24 sorting algorithms. Each one is an **async generator** that yields steps for visualization. Gravity (Bead) Sort yields only `swap` steps, because it does not compare elements.

---

## List of Algorithms

- Bubble Sort
- Insertion Sort
- Quicksort
- Selection Sort
- Merge Sort
- Heap Sort
- Shell Sort
- Cocktail Shaker Sort
- Counting Sort
- Comb Sort
- Gnome Sort
- Odd-Even Sort (Brick Sort)
- Cycle Sort
- Pigeonhole Sort
- Bucket Sort
- Radix Sort
- Pancake Sort
- Stooge Sort — Highly inefficient recursive sort
- Slow Sort — Deliberately inefficient recursive sort
- Bitonic Sort — Parallelizable sorting network
- TimSort — Hybrid merge/insertion sort used in Python and Java
- IntroSort — Hybrid quicksort/heapsort to avoid worst-case
- Strand Sort — Extracts increasing subsequences and merges
- Gravity (Bead) Sort — Non-comparison sort simulating gravity

---

## Implementation Guidelines

- **Async Generators:** Write each algorithm as an asynchronous generator function that yields steps (comparisons, swaps) for visualization.
- **Stateless Design:** Algorithms must be stateless: they use only the input data and keep no internal state. This makes it possible to switch algorithms during sorting.
- **Highlighting:** Yield a `compare` step when you compare two bars. The visualizer shows a yellow dot below each of them.
- **Fixed Colors:** Bars retain their fixed rainbow gradient color during sorting.

---

## Educational Features

- **Switching Algorithms Mid-Sort:** You can change algorithms during sorting. The new algorithm continues with the current, partially sorted array.
- **Partially Sorted Data:** By switching mid-sort you can compare how algorithms handle partially sorted data.
- **Fresh Sort:** The array is shuffled after each completed sort, before the next algorithm in the list starts. To see a complete run of one algorithm, select the algorithm before it in the list and let that sort finish.

---

## Algorithm Metadata

Each sorting algorithm module exports an object containing:

- `name`: Human-readable algorithm name
- `description`: Brief explanation of the algorithm
- `isSlow`: `true` if the algorithm is slow on large inputs (e.g., quadratic time)
- `nonNegativeOnly`: `true` if the algorithm only supports non-negative inputs
- `supportsEmpty`: `true` if the algorithm supports empty arrays
- (Optional) `isStable`, `isInPlace`: Properties of the algorithm
- (Optional) `isComparisonSort`: `false` if the algorithm yields no compare steps
- (Optional) `timeComplexity`, `spaceComplexity`: Time and space complexity information
- `generator`: The async generator function implementing the algorithm

This metadata:

- Fills the algorithm selector dropdown
- Provides the algorithm descriptions in the UI
- Adjusts test cases (e.g., skips large inputs for slow algorithms)

When you add an algorithm, **always include correct metadata**.

---

## Documentation Tips

When you implement an algorithm, add clear comments that explain:

- The algorithm's logic
- Key steps and decisions
- Edge cases and other important points

Well-documented code is easier to understand and maintain.
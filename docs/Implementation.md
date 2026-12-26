# Implementation Guide

This guide describes how to build the 3D Sorting Algorithm Visualizer step by step, one milestone at a time.

---

## Milestone 1: Basic 3D Scene

- Set up a Three.js scene with a camera and lighting
- Add a simple grid of colored bars representing an array
- Implement camera controls (OrbitControls)
- Make the scene adapt when the window is resized
- Let the colored bars fill the whole browser viewport without overflowing it
- **Hint:** Tune the camera distance relative to the calculated fit distance. If the camera is slightly closer than the exact fit (e.g., multiply by 0.8 instead of 1.2), the bars fill more of the viewport, especially on wide screens.

---

## Milestone 2: Array Initialization and Shuffling

- Initialize an array with linearly distributed values (e.g., 1 to 100)
- Assign each bar a fixed rainbow gradient color based on its value
- Shuffle the array to create an unsorted state
- Check that the rainbow is scrambled after shuffling

---

## Milestone 3: Sorting Algorithm Generators

- Implement Bubble Sort as an **async generator** yielding steps
- Highlight compared bars with indicator dots just below the bars. Make the dots clearly visible, as an addition to the color cues. Test that highlighting works the same for all sorting algorithms.

---

## Milestone 4: UI Controls

- Add Start/Pause button
- Add Step button (advance one step when paused)
- Add an algorithm selector dropdown and an adjustable speed slider
- On initialization, read the dropdown and slider values and assign them to the internal state variables (e.g., `currentAlgorithm`, `speed`). This keeps the UI and the logic in sync, especially after a page refresh.
- Add event listeners to these controls that update the internal state when the user changes something
- Let the sorting logic use the internal state variables, so the selected algorithm and speed always match the UI
- Split the code into UI, controller, algorithms, and entry point modules
- Use a guard (e.g., `sortLoopPromise`) to prevent overlapping async sorting loops
- Show in the UI a short description of how the selected algorithm works

### Hints

- Use an async guard (e.g., a promise variable) to prevent multiple overlapping sorting loops.
- For pause and step, check flags inside the async generator loop and wait with small delays.
- For the sorting speed, read the slider value inside the loop and adjust the delay.
- Use flexbox or grid for the UI layout, so the controls stay aligned.
- Keep the control logic separate from visualization and algorithms. This simplifies event handling and extensions.

### UI Stability Guidelines

UI elements must **not cause layout shifts** when their content changes.

- Give all control buttons (e.g., Start/Pause/Resume, Step) **fixed widths**, so they keep their size when their labels change.
- Give the **algorithm dropdown** a fixed width that fits all algorithm names completely.
- Give the **algorithm description** area a fixed width and a fixed height, with vertical scrolling if the text does not fit. This keeps the control panel the same size.
- Show a simple status indicator (e.g., "Sorting", "Paused") with a fixed width. The Finite State Machine (FSM) in Milestone 7 replaces it with a detailed state display (showing states like "IDLE", "SORTING", "PAUSED", etc.).
- Give other changing elements, like the **countdown display** and **speed slider**, fixed widths.
- Do not give the entire control panel container a fixed width. Fix the size of the individual UI elements instead, so the panel stays responsive.

---

## Milestone 5: Centralize Algorithm Collection with Decentralized Metadata

- **Refactor all sorting algorithm modules** (e.g., `bubbleSort.js`, `quickSort.js`) to **export an object** containing:
  - The async generator function
  - Metadata such as:
    - `name`: Human-readable algorithm name
    - `description`: Brief explanation of the algorithm
    - (Optional) `complexity`: Time/space complexity info

- **Example export from an algorithm module:**

```js
export const bubbleSort = {
  name: 'Bubble Sort',
  description: 'Bubble Sort repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.',
  generator: async function* (array) {
    // sorting logic here
  }
};
```

- **Create a central registry module** (e.g., `algorithm/index.js`) that:
  - **Imports all algorithm modules**
  - **Exports a single object or array** containing all algorithm exports
  - **Does NOT add or duplicate metadata**; it simply collects the modules

- **Refactor the controller** to:
  - Import the central registry
  - Fill the dropdown with the `name` metadata
  - Show descriptions from the `description` metadata
  - Call the generator function with `algorithm.generator(array)`

- **Add 2-3 additional sorting algorithms** (Insertion Sort, Quicksort, Selection Sort) following this export pattern
- **Make all algorithms yield consistent compare/swap steps**
- **Refine the cancellation and switching logic** with the centralized collection
- **Prepare for unit testing** (Milestone 6): the registry makes it easy to loop over all algorithms

### Hints

- **Implement all algorithms as async generators** that yield consistent `{ type: 'compare' | 'swap', indices: [i, j] }` steps.
- **Design algorithms to be stateless**: they depend only on the input array and keep no internal state.
- **Switching algorithms mid-sort** requires:
  - Canceling the current async generator cleanly (e.g., with a cancellation flag).
  - Starting a new generator immediately with the current, partially sorted array.
  - Not resetting or shuffling the array during the switch.
- **Manage async control flow carefully**:
  - Check a cancellation flag inside the sort loop to exit cleanly.
  - After cancellation, start the new algorithm's generator on the same array.
  - Prevent overlapping sort loops with a guard promise.
- **Maintain UI consistency**:
  - Reset highlights when switching.
  - Avoid flickering or inconsistent states.
- **Keep it easy for the user**: switching feels instant and needs no manual pause/resume.

### Architecture Diagram

```mermaid
flowchart TD
    subgraph Algorithm Modules
        A1[bubbleSort.js<br/>exports {name, description, generator}]
        A2[quickSort.js<br/>exports {name, description, generator}]
        A3[insertionSort.js<br/>exports {name, description, generator}]
    end

    subgraph Registry
        R[algorithm/index.js<br/>collects & re-exports]
    end

    subgraph Controller
        C[controller.js<br/>imports registry,<br/>uses metadata + generator]
    end

    A1 --> R
    A2 --> R
    A3 --> R
    R --> C
```

---

## Milestone 6: Implement Unit Tests for Sorting Algorithms

- Write **unit tests** for all sorting algorithms.
- **Add metadata flags** to each algorithm module to describe its properties:
  - `isSlow`: whether the algorithm is slow on large inputs (e.g., quadratic time)
  - `nonNegativeOnly`: whether the algorithm only supports non-negative inputs
  - `supportsEmpty`: whether the algorithm supports empty arrays
- The **test suite reads these metadata flags** to:
  - Skip large array tests for slow algorithms
  - Skip negative number tests for algorithms that don't support negatives
  - Skip empty array tests for algorithms that don't support empty inputs
- This makes the test suite **universal and self-configuring**. It needs no hardcoded algorithm lists.
- Tests should:
  - **Run each async generator to completion** on various input arrays.
  - **Verify the array is sorted in ascending order** after sorting completes.
  - **Check that the sorted array contains the same elements** as the original (no loss or duplication).
  - **Count the number of iterations (yields)** during sorting.
  - **Check that the number of iterations does not exceed a maximum** that depends on the algorithm and input size.
- Include test cases for:
  - Empty arrays (skipped if unsupported)
  - Single-element arrays
  - Already sorted arrays
  - Reverse sorted arrays
  - Arrays with duplicates
  - Arrays with negative numbers (skipped if unsupported)
  - Large random arrays (skipped for slow algorithms)
- Use **Jest** as the JavaScript testing framework, which supports async tests and is easy to set up.
- Set conservative **maximum iteration limits**, based on the expected worst-case complexity of each algorithm (e.g., Bubble Sort worst case ≈ n²).
- Run these tests automatically on every code change to catch regressions early.
- **All tests pass** when the algorithms respect the limits of their input.

---

## Milestone 7: Add Remaining Algorithms

- Implement the remaining sorting algorithms as async generators:
  - Merge Sort
  - Heap Sort
  - Shell Sort
  - Cocktail Shaker Sort
  - Counting Sort
  - Comb Sort
  - Gnome Sort
  - Odd-Even Sort
  - Cycle Sort
  - Pigeonhole Sort
  - Bucket Sort
  - Radix Sort
  - Pancake Sort
- Use the same async generator pattern with consistent compare/swap steps
- Add them all to the dropdown, with switching during a sort
- Test switching algorithms at different stages of a sort

---

## Milestone 8: Automatic Cycling and FSM-Based Control Enhancements

- **Refactor the control logic into an explicit Finite State Machine (FSM)** that manages all UI and sorting states.
- Define states such as:
  - `IDLE`: waiting for user or auto start
  - `SORTING`: sorting in progress
  - `PAUSED`: sorting paused by user
  - `COUNTDOWN`: countdown before next auto cycle
  - `CANCELING`: stopping the current sort cleanly before switching
- Use one **centralized state transition function** for all changes between these states. This keeps the behavior predictable.
- Start sorting automatically when the application loads: go from `IDLE` to `SORTING`.
- After each sort, go to `COUNTDOWN`, show a countdown timer, reshuffle the array, then go back to `SORTING` with the next algorithm.
- When the user changes the algorithm while sorting, paused, or counting down:
  - Go to `CANCELING`, set a cancellation flag, and wait for the current sort to stop.
  - Then go back to `SORTING` and immediately start the new algorithm on the **partially sorted** array.
- Prevent overlapping sorts: guard async loops with promises and state checks.
- Let the FSM control UI updates, button states, and event handling. This prevents bugs from conflicting flags.
- **Show the current FSM state in the UI**, so users understand what the app is doing. It also helps with debugging.
- Refine the responsiveness and polish the UI, including a dark theme.
- The FSM makes the control flow more robust and easier to maintain and extend.


## Tips

- Keep sorting algorithms **stateless**: use only the input data and yield steps
- Split the code into modules: UI, visualization, sorting control, and algorithms
- Test each milestone thoroughly before you start the next
- Use console logs and breakpoints to debug step by step

---

This step-by-step plan helps to prevent bugs and confusion.

---
## Milestone 9: Add all the algorithms!

- **Goal:** Add many more sorting algorithms to the visualizer, beyond the core set. All of them must terminate.
- **Scope:** Add at least 10-15 new algorithms, including hybrids, parallelizable sorts, educational inefficient sorts, and exotic algorithms.

### Candidate Algorithms

- TimSort
- IntroSort
- Bitonic Sort
- Strand Sort
- SmoothSort
- Tree Sort
- Stooge Sort
- Slow Sort
- Gravity (Bead) Sort
- Binary Insertion Sort
- Library Sort
- Cartesian Tree Sort
- Pairwise Sorting Network

### Implementation Guidelines

**Note:** Do not add unstable, unreliable, or joke algorithms that do not always sort correctly. Only add algorithms that terminate and produce correctly sorted output.

- **Each algorithm must export an object** with:
  - `name`: Human-readable name
  - `description`: Brief explanation
  - `isSlow`: true/false (for test skipping and UI hints)
  - `nonNegativeOnly`: true/false (for test skipping)
  - `supportsEmpty`: true/false (for test skipping)
  - **Additional metadata for testing and UI (recommended):**
    - `isStable`: true/false
    - `isInPlace`: true/false
    - `isComparisonSort`: true/false
    - `timeComplexity`: e.g., "O(n log n)"
    - `spaceComplexity`: e.g., "O(1)"
- **Implement as async generators** yielding `{ type: 'compare' | 'swap', indices: [i, j] }`.
- **Register all new algorithms** in `algorithm/index.js`.
- **Update `docs/Algorithms.md`** with new entries and descriptions.

### Testing

- The existing **universal test suite** (see Milestone 6) picks up new algorithms automatically.
- Make sure the metadata is accurate, so the right tests are skipped.
- Run the tests on all new algorithms to check that they sort correctly and work with the rest of the code.

### Optional Enhancements

- Categorize algorithms (comparison-based, non-comparison, hybrid, educational).
- Add UI filters based on metadata (e.g., show only stable sorts).
- Add complexity info to UI tooltips or documentation.

---



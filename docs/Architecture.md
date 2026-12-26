# Architecture Overview

The 3D Sorting Algorithm Visualizer consists of separate modules, each with its own task. This keeps the code clear and easy to maintain and extend.

---

## Modules

### User Interface (in `index.html` and `controller.js`)

Handles all user interface elements:

- Algorithm selector dropdown
- Speed slider
- Start/Pause and Step buttons
- Countdown timer display
- Event listeners for user actions
- Algorithm descriptions, taken from the metadata

### `visualizer.js`

Manages the 3D visualization using Three.js:

- Initializes scene, camera, lights, and controls
- Creates and shuffles the data array
- Creates sorting bars
- Handles window resizing
- Highlights compared elements with indicator dots

### `controller.js`

Controls the sorting process:

- Manages sorting state, pause/resume, and step functionality
- Runs the sorting algorithm generators
- Handles countdown timer, reshuffling, and automatic algorithm switching
- Updates the visualizer and the UI
- Implements a **Finite State Machine (FSM)** with the states IDLE, SORTING, PAUSED, COUNTDOWN, CANCELING
- Uses a cancellation flag to switch algorithms mid-sort

### `app.js`

Entry point:

- Imports `visualizer.js` and `controller.js`
- Initializes the visualizer on page load
- Initializes the controller if the visualizer starts without errors

### `algorithm/` directory

Contains the sorting algorithms. Each one is an asynchronous generator that yields steps for visualization. `algorithm/index.js` collects them for the controller and the tests.

Each algorithm module exports:
- An async generator function
- Metadata (`name`, `description`, `isSlow`, `nonNegativeOnly`, `supportsEmpty`, etc.)

The UI and the tests use this metadata.

---

## Data Flow

1. The user operates the UI controls.
2. Event listeners tell the Sort Controller what the user does.
3. The Sort Controller runs the sorting generator and handles pause/resume/step.
4. The sorting algorithm yields steps. The Sort Controller uses them to update highlights and data.
5. The Visualizer redraws the bars and shows indicator dots below the compared bars.
6. When the countdown ends, the Sort Controller shuffles the array and starts the next algorithm.

---

## Design Principles

- **Separation of concerns:** Each module has one clear task.
- **Modularity:** You can develop, test, and extend each module on its own.
- **Extensibility:** You can add features or algorithms with few changes to existing code.
- **Maintainability:** A clear structure reduces complexity and bugs.

---

## Bar Object Structure

Each bar is a 3D object with:

- **height:** Corresponds to data value
- **position:** X and Y coordinates
- **color:** Fixed rainbow gradient based on value

This makes smooth animations and clear visual feedback possible.

---

## System Diagram

```mermaid
flowchart TD
    subgraph UI_Module
        A[Algorithm Selector]
        B[Speed Slider]
        C[Start/Pause Button]
        D[Countdown Timer]
    end

    subgraph Core_Modules
        E[Sort Controller]
        F[Sorting Algorithms]
        G[Visualizer Three.js]
    end

    A --> E
    B --> E
    C --> E
    D --> E
    E --> F
    E --> G
```
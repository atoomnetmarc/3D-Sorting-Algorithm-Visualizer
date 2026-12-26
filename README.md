# 3D Sorting Algorithm Visualizer

An interactive 3D visualization of sorting algorithms, built with Three.js. You see how different algorithms sort an array, with smooth animations and rainbow colors, and you control the process.

---

## Implementation Process

This project is a collaboration between a human, [Marc Ketel](https://github.com/atoomnetmarc/), and two AI models: [Quasar Alpha](https://openrouter.ai/openrouter/quasar-alpha) (an early test version of OpenAI GPT-4.1) and [OpenAI GPT-4.1](https://openrouter.ai/openai/gpt-4.1).

The work is divided into milestones:

1. The AI implements a milestone step by step.
2. Marc reviews the implementation and discusses with the AI what went well and what was difficult.
3. The lessons go back into the milestone description, which improves the next attempt.

```mermaid
flowchart LR
    A[Start] --> B[Implement Milestone]
    B --> C[Human Review]
    C --> D[AI Reflection]
    D --> E[Improve Documentation]
    E --> F{Retry Needed?}
    F -- Yes --> B
    F -- No --> G[Complete]
```

---

## Features

- Visualizes **24 sorting algorithms**, including Bubble Sort, Insertion Sort, Quicksort, Merge Sort, TimSort, Bitonic Sort, and more
- Implements all algorithms as **async generators** that yield visualization steps
- Each algorithm exports **metadata** (`name`, `description`, `isSlow`, etc.) for the UI and the tests
- Adjustable speed slider
- Responsive layout with fixed rainbow gradient colors
- Dark theme
- Indicator dots below the compared bars
- Start/Pause and Step controls (Step works while paused)
- **Change algorithm during sorting** (mid-sort switching)
- Automatic cycling with countdown timer
- Camera controls (rotate, zoom, pan)
- **Finite State Machine (FSM)** manages sorting states

---

## Quick Start

**Do not** open `index.html` directly. ES module imports only work through a web server, so serve the project with a local one.

### Using Node.js

```bash
npx serve
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Using Python

```bash
python3 -m http.server
```

Open [http://localhost:8000](http://localhost:8000).

---

## Documentation

- [Setup Instructions](docs/Setup.md)
- [Implementation Guide](docs/Implementation.md)
- [Architecture Overview](docs/Architecture.md)
- [Sorting Algorithms](docs/Algorithms.md)
- [Troubleshooting & FAQ](docs/Troubleshooting.md)
- [Contributing Guidelines](CONTRIBUTING.md)

---

## Testing

[Jest](https://jestjs.io/) runs the unit tests of the sorting algorithms.

### Install dependencies

Install all dependencies (including Jest):

```bash
npm install
```

### Run tests

To run all unit tests:

```bash
npm test
```

The `test` script starts Jest with the Node.js option for ES modules. `npx jest` alone does not work.

### Generate coverage report

To generate a code coverage report:

```bash
npm test -- --coverage
```

You find the report in the `coverage/` directory.

---

## License

Apache License 2.0, see [LICENSE](LICENSE).

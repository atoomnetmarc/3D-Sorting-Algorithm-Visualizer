# Setup Instructions

## Prerequisites

- A modern web browser (Chrome, Firefox, Edge)
- [Node.js](https://nodejs.org/) **or** Python 3 (for local server). The tests need Node.js.
- An internet connection: the browser loads Three.js from a CDN

## Running Locally

**Do not** open `index.html` directly from the filesystem. ES module imports only work through a web server.

### Using Node.js

If you have Node.js installed, run:

```bash
npx serve
```

This starts a local server (default: http://localhost:3000). Open the URL in your browser.

### Using Python

Or run:

```bash
python3 -m http.server
```

Then open [http://localhost:8000](http://localhost:8000).

## Including Three.js

### Using a CDN

`index.html` loads Three.js with this import map:

```html
<script type="importmap">
  {
    "imports": {
      "three": "https://unpkg.com/three@0.175.0/build/three.module.js",
      "three/addons/": "https://unpkg.com/three@0.175.0/examples/jsm/"
    }
  }
</script>
```

### Importing in JavaScript

```js
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
```

> The `three/addons` directory is part of the `three` package and can be imported as shown.

## Project Structure

- `index.html`: Canvas and UI controls
- `style.css`: Styling
- `app.js`: Main entry point, starts the visualizer and the controller
- `controller.js`: Handles sorting control, state management, and UI interactions
- `visualizer.js`: 3D visualization using Three.js
- `algorithm/`: Folder containing individual sorting algorithms with metadata

---

## Running Tests

**Jest** runs the unit tests of the sorting algorithms.

Install the dependencies once:

```bash
npm install
```

To run tests:

```bash
npm test
```

The tests find all algorithms automatically and check that they sort correctly. They follow the metadata flags (e.g., they skip large inputs for slow algorithms).

Run the tests after you add or change an algorithm.
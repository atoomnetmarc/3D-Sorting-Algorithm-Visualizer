# Troubleshooting & FAQ

---

## Common Pitfalls and Fixes

### 1. Visualization Too Small or Off-Center

**Cause:** The camera position and bar spacing are fixed and do not adapt to the screen size.

**Fix:**

- Calculate the camera distance from:
  - Total width of bars (`BAR_COUNT * (BAR_WIDTH + spacing)`)
  - Camera FOV
  - Aspect ratio
- Center the camera and raise it slightly
- Shift the bar group upward by `-MAX_HEIGHT / 2` to center it vertically

---

### 2. Opening `index.html` Directly Doesn't Work

**Cause:** ES module imports only work through a web server.

**Fix:** Use a local server (`npx serve` or `python3 -m http.server`).

---

### 3. Switching Algorithms Mid-Sort Looks Weird

**Cause:** The new algorithm continues with the partially sorted array.

**Note:** This is intentional, so you can learn from it.

**Tip:** To see a fresh sort, pause and reset the array before switching.

---

### 4. Rainbow Gradient Doesn't Appear Sorted

**Cause:** Each color belongs to an index instead of a value.

**Fix:**

- Generate a color map based on data values (1 to 100)
- Give each bar the color of its current value
- The rainbow gradient is then in order when the array is sorted

---

### 5. WebGL2 Not Supported or Context Creation Fails

**Cause:**
Your browser or system does not support WebGL2, or your browser settings, hardware, or graphics driver disable it. Three.js (since r163) requires WebGL2 and does not work with WebGL1.

**Symptoms:**
- The app displays an error message:
  `WebGL context could not be created. Please check your browser and graphics settings.`
- You may also see details such as:
  `THREE.WebGLRenderer: WebGL 1 is not supported since r163.`
  or
  `AllowWebgl2:false restricts context creation on this system.`

**Fixes & Tips:**
- Make sure your browser is up to date.
- Try using a different browser that supports WebGL2.
- Check in your browser settings that WebGL2 is enabled.
- Update your graphics drivers.
- If you are using Firefox, check `about:config` for `webgl.disabled` and `webgl.enable-webgl2` settings.
- If you use a virtual machine or remote desktop, try it directly on a physical machine.

If the problem persists, your system may not support WebGL2. See [WebGL2 support status](https://caniuse.com/webgl2) for more information.

---

## Debugging Tips

- Use `console.log()` to trace algorithm steps and UI events
- Test one feature at a time (see [Implementation Guide](Implementation.md))
- Check browser console for errors
- Simplify the problem: debug one module at a time
- Use breakpoints and step through the code in the browser dev tools

---

## FSM Troubleshooting

If the application appears stuck or unresponsive:

- Check the current FSM state (e.g., IDLE, SORTING, PAUSED, COUNTDOWN, CANCELING).
- Check that UI events trigger the correct state transitions.
- Do not trigger conflicting actions at the same time.
- If switching algorithms mid-sort causes problems, check that the code respects the cancellation flags.

---

## Metadata Troubleshooting

If an algorithm does not appear in the dropdown or causes test failures:

- Check that the algorithm module exports the required metadata (`name`, `description`, etc.).
- Check that the metadata values are correct and consistent.
- Check that `algorithm/index.js` imports and registers the algorithm.
- Update the documentation if you add an algorithm.

---

## FAQ

**Q:** Why does the visualization freeze or behave unexpectedly?

- Check for infinite loops or unhandled promises in sorting algorithms.
- Make sure async generators yield control regularly.

**Q:** How can I add a new sorting algorithm?

- Implement it as an async generator in `algorithm/`.
- Include metadata (`name`, `description`, `isSlow`, etc.).
- Import and register it in `algorithm/index.js`.
- Update the documentation.

**Q:** Can I customize colors or animations?

- Yes! Modify `visualizer.js` for colors and animation styles.
# Troubleshooting & FAQ

---

## Common Pitfalls and Fixes

### 1. Visualization Too Small or Off-Center

**Cause:** `positionCamera()` in `visualizer.js` calculates the camera distance from the total width of the bars and the camera FOV. It does not use the aspect ratio, so in a narrow window the outer bars can fall outside the view.

**Fix:**

- Zoom out with the scroll wheel, or make the window wider. Resizing the window resets the camera.
- In the code, change the factor `0.8` in `positionCamera()`. A larger factor moves the camera further away.

---

### 2. Opening `index.html` Directly Doesn't Work

**Cause:** ES module imports only work through a web server.

**Fix:** Use a local server (`npx serve` or `python3 -m http.server`).

---

### 3. Switching Algorithms Mid-Sort Looks Weird

**Cause:** The new algorithm continues with the partially sorted array.

**Note:** This is intentional, so you can learn from it.

**Tip:** The array is shuffled after each completed sort, before the next algorithm in the list starts. To see a fresh sort of one algorithm, select the algorithm before it in the list and let that sort finish.

---

### 4. Rainbow Gradient Doesn't Appear Sorted

**Cause:** The array is not sorted yet. Each color belongs to a value, not to a position, so the rainbow is in order only when the array is sorted.

**If you change the colors:**

- Keep the color map `valueToHue` in `visualizer.js` based on data values (1 to 50)
- Give each bar the color of its current value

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
- If switching algorithms mid-sort causes problems, check that the code respects the cancellation flag.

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
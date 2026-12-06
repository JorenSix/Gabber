Run the frequency mapping checks:

```sh
node tests/frequency-axis.test.cjs
c++ -std=c++11 -I. -O2 tests/analyzer-axis.cc -o /tmp/gabber-axis-test
/tmp/gabber-axis-test
```

Serve `html` with `python3 cors_serve.py`, then open `http://localhost:8008/gabber.html`.
The browser test files each contain a function to evaluate through Chrome MCP
`evaluate_script` (pass the file contents as `function`). `browser-axis.js` checks
GPU pixels at multiple viewport shapes, backing resolutions, and perspectives.
`browser-worklet.js` runs the built WASM worklet against 440 Hz audio at both
44.1 and 48 kHz, checking bin bounds and the detected peak.

Rebuild the bundled worklet after native or processor source changes with
`make emcc` using Emscripten. The shell environment target is intentional:
AudioWorkletGlobalScope has neither window nor WorkerGlobalScope, and the WASM
is embedded and initialized synchronously.

UI and pitch additions:

```sh
node tests/history.test.cjs
node tests/pitch-detector.test.mjs
node tests/pitch-kde.test.cjs
```

Open `pitch.html` for monophonic microphone or audio-file tracking (55–2000 Hz).
`browser-pitch-ui.js` generates a 440 Hz WAV in the browser, starts file tracking,
and checks the readout, left-side KDE, audio timestamps, and WebGL status.
`pitch-kde.test.cjs` checks density normalization, Gaussian symmetry, bandwidth and recent weighting.

The KDE uses a Gaussian in absolute MIDI pitch with adjustable sigma (default
25 cents). It is duration-weighted; the recent curve represents the contribution
of the last five seconds on the same normalization as the session density.

`visualizer.html` is a minimal microphone-driven view with just Start/Stop and
perspective controls. Perspective uses an oblique projection so depth is visible
while frequency stays aligned with the shared Y axis.

`browser-depth.js` verifies that the perspective slider changes rendered pixels
and that the pitch trace cools from red to blue over five seconds. `history.test.cjs` also checks
interpolation of sparse low-frequency coefficients without replacing real zero
coefficients, plus audio-clock progression during silence. The worklet must send
zero coefficients too; otherwise interpolation cannot distinguish zero energy
from absent measurements.

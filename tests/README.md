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

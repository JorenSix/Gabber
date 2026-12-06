# Spectrogram controls, pitch and visualizer

Approved design and subsequent user requirements:
- Precise paired sliders/numeric inputs; one Hz (log), MIDI note or MIDI cents selector shared by frequency ticks and cursor. Hz always appears in cursor. Adaptive axis ticks and sample-based time history.
- Right-side Input, Chart and Histogram tabs, with Start/Stop and Fullscreen above the tabs. Concise visible labels; explanations in tooltips. On narrow screens settings open from the right without shrinking the plot.
- Separate pitch.html: monophonic YIN waveform pitch tracking (55–2000 Hz), live microphone or local audio-file playback, Hz/note/MIDI-cents/tuning/periodicity readouts, sample-aligned pitch trail in the Gaborator shader.
- Left-side Gaussian pitch KDE sharing the spectrum's frequency axis, based on the reference at https://0110.be/posts/HTML5_spectrogram_on_canvas_with_pitch_estimation. Duration-weighted absolute MIDI pitch, 0.1-semitone grid, adjustable Gaussian sigma default 25 cents. Session and recent-five-second contributions use one normalization and are drawn as outlines.
- Separate visualizer.html: plain full-window microphone-driven 3D shader with a top perspective slider and Start/Stop, no analyzer axes.

Implementation: each 400-column texture advances only on its 1024-sample audio clock. Native Gaborator magnitudes remain unchanged. Each band's sparse coefficient timestamps are linearly resampled to display-column centers with enough lookahead for the slowest observed coefficient hop; actual zeros remain zero. Worklet clock messages keep silence moving. Bin centers align with texel centers, including odd-width R8 textures (unpack alignment 1). The oblique projection shifts time/depth horizontally while preserving frequency rows. Cursor time uses the visible surface intersection.

Checks: Node unit/tick conversions, history/zero-gap/sparse-band resampling, YIN tones/harmonics/silence/noise, Gaussian KDE normalization/symmetry/bandwidth/recency; native analyzer regressions; Chrome MCP viewport/perspective GPU pixels and pitch markers, built worklet at both sample rates, file/microphone routes, low-band continuity, settings tabs and mobile right drawer.

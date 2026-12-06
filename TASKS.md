# Spectrogram UX

Goal: implement the approved controls, selectable frequency units, and accurate audio-timed axes.
Done: Node/native tests and Chrome MCP checks pass; reviewable PR created.
Stop only for missing user decisions or destructive actions. Existing authorization covers pushing review branches and opening PRs.
Constraints: retain analyzer resolution and magnitude processing; Hz always visible in cursor; clear unit labels; no native dependency changes.

- [x] Record approved design and implementation choices.
- [x] Implement audio-timed history and shared unit/tick calculations.
- [x] Implement controls, axes, responsive plot and readout.
- [x] Run regression and Chrome MCP checks; inspect UI.
- [x] Commit, push, and open stacked PR: https://github.com/JorenSix/Gabber/pull/5

## Added: pitch tracking page
- [x] Add microphone/file source support and waveform pitch detector; retain Gaborator spectrum.
- [x] Add clear Hz/note/cents/confidence readouts, timestamp-aligned shader pitch trail, and histogram with recent detections.
- [x] Validate tones, silence, file playback and live microphone route in Chrome MCP.

## Additional verified requirements
- [x] Gaussian KDE (not bars) at left with shared frequency axis, adjustable sigma and recent-contribution outline.
- [x] Visible oblique 3D projection and standalone visualizer.html.
- [x] Right-side Input/Chart/Histogram tabs, actions above tabs, concise tooltips and mobile right drawer.
- [x] Resample sparse low-frequency coefficients without false white seams; preserve actual zeros and silence progression.

Chrome MCP evidence: file 440 Hz -> 440.03 Hz, synthetic microphone 220 Hz -> 220.01 Hz, low file 65.406 Hz -> 65.41 Hz with zero empty columns across 20 recent columns; 12 frequency-row GPU cases within 0.17 pixels; 13,045 pixels change with perspective and 2,125 teal trace pixels. Both worklet sample rates pass. KDE units, tabs, right sidebar and narrow layout checked. Real microphone hardware was not used for a calibrated frequency measurement.

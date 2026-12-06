Vendored Gaborator 2.1, from the official release archive:
https://download.gaborator.com/gaborator/gaborator-2.1.tar.gz

Archive SHA-256: aa2ee246be8fe8a349aae43d9343af724d8e1f1e28be3a5bda2d5abe9b91d2bf

Headers are unmodified. LICENSE, CHANGES, and README come from the release root.
Gabber uses the version 1 compatible parameters constructor to preserve its
constant-Q scale and phase convention. Rebuild the WASM bundle with `make emcc`
after updating the headers, then run the checks described in `tests/README.md`.

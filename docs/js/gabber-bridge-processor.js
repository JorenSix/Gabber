
var Module = (() => {
  var _scriptName = typeof document != 'undefined' ? document.currentScript?.src : undefined;
  
  return (
function(moduleArg = {}) {
  var moduleRtn;

// include: shell.js
// The Module object: Our interface to the outside world. We import
// and export values on it. There are various ways Module can be used:
// 1. Not defined. We create it here
// 2. A function parameter, function(moduleArg) => Promise<Module>
// 3. pre-run appended it, var Module = {}; ..generated code..
// 4. External script tag defines var Module.
// We need to check if Module already exists (e.g. case 3 above).
// Substitution will be replaced with actual code on later stage of the build,
// this way Closure Compiler will not mangle it (e.g. case 4. above).
// Note that if you want to run closure, and also to use Module
// after the generated code, you will need to define   var Module = {};
// before the code. Then that object will be used in the code, and you
// can continue to use Module afterwards as well.
var Module = moduleArg;

// Set up the promise that indicates the Module is initialized
var readyPromiseResolve, readyPromiseReject;
var readyPromise = new Promise((resolve, reject) => {
  readyPromiseResolve = resolve;
  readyPromiseReject = reject;
});
["_initialize","_release","_transform","_bandcenters","_malloc","_free","_memory","___indirect_function_table","_main","onRuntimeInitialized"].forEach((prop) => {
  if (!Object.getOwnPropertyDescriptor(readyPromise, prop)) {
    Object.defineProperty(readyPromise, prop, {
      get: () => abort('You are getting ' + prop + ' on the Promise object, instead of the instance. Use .then() to get called back with the instance, see the MODULARIZE docs in src/settings.js'),
      set: () => abort('You are setting ' + prop + ' on the Promise object, instead of the instance. Use .then() to get called back with the instance, see the MODULARIZE docs in src/settings.js'),
    });
  }
});

// Determine the runtime environment we are in. You can customize this by
// setting the ENVIRONMENT setting at compile time (see settings.js).

var ENVIRONMENT_IS_WEB = false;
var ENVIRONMENT_IS_WORKER = false;
var ENVIRONMENT_IS_NODE = false;
var ENVIRONMENT_IS_SHELL = true;

// --pre-jses are emitted after the Module integration code, so that they can
// refer to Module (if they choose; they can also define Module)


// Sometimes an existing Module object exists with properties
// meant to overwrite the default module functionality. Here
// we collect those properties and reapply _after_ we configure
// the current environment's defaults to avoid having to be so
// defensive during initialization.
var moduleOverrides = Object.assign({}, Module);

var arguments_ = [];
var thisProgram = './this.program';
var quit_ = (status, toThrow) => {
  throw toThrow;
};

// `/` should be present at the end if `scriptDirectory` is not empty
var scriptDirectory = '';
function locateFile(path) {
  if (Module['locateFile']) {
    return Module['locateFile'](path, scriptDirectory);
  }
  return scriptDirectory + path;
}

// Hooks that are implemented differently in different runtime environments.
var readAsync, readBinary;

if (ENVIRONMENT_IS_SHELL) {

  if ((typeof process == 'object' && typeof require === 'function') || typeof window == 'object' || typeof WorkerGlobalScope != 'undefined') throw new Error('not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)');

  readBinary = (f) => {
    if (typeof readbuffer == 'function') {
      return new Uint8Array(readbuffer(f));
    }
    let data = read(f, 'binary');
    assert(typeof data == 'object');
    return data;
  };

  readAsync = async (f) => readBinary(f);

  globalThis.clearTimeout ??= (id) => {};

  // spidermonkey lacks setTimeout but we use it above in readAsync.
  globalThis.setTimeout ??= (f) => f();

  // v8 uses `arguments_` whereas spidermonkey uses `scriptArgs`
  arguments_ = globalThis.arguments || globalThis.scriptArgs;

  if (typeof quit == 'function') {
    quit_ = (status, toThrow) => {
      // Unlike node which has process.exitCode, d8 has no such mechanism. So we
      // have no way to set the exit code and then let the program exit with
      // that code when it naturally stops running (say, when all setTimeouts
      // have completed). For that reason, we must call `quit` - the only way to
      // set the exit code - but quit also halts immediately.  To increase
      // consistency with node (and the web) we schedule the actual quit call
      // using a setTimeout to give the current stack and any exception handlers
      // a chance to run.  This enables features such as addOnPostRun (which
      // expected to be able to run code after main returns).
      setTimeout(() => {
        if (!(toThrow instanceof ExitStatus)) {
          let toLog = toThrow;
          if (toThrow && typeof toThrow == 'object' && toThrow.stack) {
            toLog = [toThrow, toThrow.stack];
          }
          err(`exiting due to exception: ${toLog}`);
        }
        quit(status);
      });
      throw toThrow;
    };
  }

  if (typeof print != 'undefined') {
    // Prefer to use print/printErr where they exist, as they usually work better.
    globalThis.console ??= /** @type{!Console} */({});
    console.log = /** @type{!function(this:Console, ...*): undefined} */ (print);
    console.warn = console.error = /** @type{!function(this:Console, ...*): undefined} */ (globalThis.printErr ?? print);
  }

} else

// Note that this includes Node.js workers when relevant (pthreads is enabled).
// Node.js workers are detected as a combination of ENVIRONMENT_IS_WORKER and
// ENVIRONMENT_IS_NODE.
{
  throw new Error('environment detection error');
}

var out = Module['print'] || console.log.bind(console);
var err = Module['printErr'] || console.error.bind(console);

// Merge back in the overrides
Object.assign(Module, moduleOverrides);
// Free the object hierarchy contained in the overrides, this lets the GC
// reclaim data used.
moduleOverrides = null;
checkIncomingModuleAPI();

// Emit code to handle expected values on the Module object. This applies Module.x
// to the proper local x. This has two benefits: first, we only emit it if it is
// expected to arrive, and second, by using a local everywhere else that can be
// minified.

if (Module['arguments']) arguments_ = Module['arguments'];legacyModuleProp('arguments', 'arguments_');

if (Module['thisProgram']) thisProgram = Module['thisProgram'];legacyModuleProp('thisProgram', 'thisProgram');

// perform assertions in shell.js after we set up out() and err(), as otherwise if an assertion fails it cannot print the message
// Assertions on removed incoming Module JS APIs.
assert(typeof Module['memoryInitializerPrefixURL'] == 'undefined', 'Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead');
assert(typeof Module['pthreadMainPrefixURL'] == 'undefined', 'Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead');
assert(typeof Module['cdInitializerPrefixURL'] == 'undefined', 'Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead');
assert(typeof Module['filePackagePrefixURL'] == 'undefined', 'Module.filePackagePrefixURL option was removed, use Module.locateFile instead');
assert(typeof Module['read'] == 'undefined', 'Module.read option was removed');
assert(typeof Module['readAsync'] == 'undefined', 'Module.readAsync option was removed (modify readAsync in JS)');
assert(typeof Module['readBinary'] == 'undefined', 'Module.readBinary option was removed (modify readBinary in JS)');
assert(typeof Module['setWindowTitle'] == 'undefined', 'Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)');
assert(typeof Module['TOTAL_MEMORY'] == 'undefined', 'Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY');
legacyModuleProp('asm', 'wasmExports');
legacyModuleProp('readAsync', 'readAsync');
legacyModuleProp('readBinary', 'readBinary');
legacyModuleProp('setWindowTitle', 'setWindowTitle');
var IDBFS = 'IDBFS is no longer included by default; build with -lidbfs.js';
var PROXYFS = 'PROXYFS is no longer included by default; build with -lproxyfs.js';
var WORKERFS = 'WORKERFS is no longer included by default; build with -lworkerfs.js';
var FETCHFS = 'FETCHFS is no longer included by default; build with -lfetchfs.js';
var ICASEFS = 'ICASEFS is no longer included by default; build with -licasefs.js';
var JSFILEFS = 'JSFILEFS is no longer included by default; build with -ljsfilefs.js';
var OPFS = 'OPFS is no longer included by default; build with -lopfs.js';

var NODEFS = 'NODEFS is no longer included by default; build with -lnodefs.js';

assert(!ENVIRONMENT_IS_WEB, 'web environment detected but not enabled at build time.  Add `web` to `-sENVIRONMENT` to enable.');

assert(!ENVIRONMENT_IS_WORKER, 'worker environment detected but not enabled at build time.  Add `worker` to `-sENVIRONMENT` to enable.');

assert(!ENVIRONMENT_IS_NODE, 'node environment detected but not enabled at build time.  Add `node` to `-sENVIRONMENT` to enable.');

// end include: shell.js

// include: preamble.js
// === Preamble library stuff ===

// Documentation for the public APIs defined in this file must be updated in:
//    site/source/docs/api_reference/preamble.js.rst
// A prebuilt local version of the documentation is available at:
//    site/build/text/docs/api_reference/preamble.js.txt
// You can also build docs locally as HTML or other formats in site/
// An online HTML version (which may be of a different version of Emscripten)
//    is up at http://kripken.github.io/emscripten-site/docs/api_reference/preamble.js.html

var wasmBinary = Module['wasmBinary'];legacyModuleProp('wasmBinary', 'wasmBinary');

if (typeof WebAssembly != 'object') {
  err('no native wasm support detected');
}

// include: base64Utils.js
// include: polyfill/atob.js
// Copied from https://github.com/strophe/strophejs/blob/e06d027/src/polyfills.js#L149

// This code was written by Tyler Akins and has been placed in the
// public domain.  It would be nice if you left this header intact.
// Base64 code from Tyler Akins -- http://rumkin.com

if (typeof atob == 'undefined') {
  if (typeof global != 'undefined' && typeof globalThis == 'undefined') {
    globalThis = global;
  }

  /**
   * Decodes a base64 string.
   * @param {string} input The string to decode.
   */
  globalThis.atob = function(input) {
    var keyStr = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';

    var output = '';
    var chr1, chr2, chr3;
    var enc1, enc2, enc3, enc4;
    var i = 0;
    // remove all characters that are not A-Z, a-z, 0-9, +, /, or =
    input = input.replace(/[^A-Za-z0-9\+\/\=]/g, '');
    do {
      enc1 = keyStr.indexOf(input.charAt(i++));
      enc2 = keyStr.indexOf(input.charAt(i++));
      enc3 = keyStr.indexOf(input.charAt(i++));
      enc4 = keyStr.indexOf(input.charAt(i++));

      chr1 = (enc1 << 2) | (enc2 >> 4);
      chr2 = ((enc2 & 15) << 4) | (enc3 >> 2);
      chr3 = ((enc3 & 3) << 6) | enc4;

      output = output + String.fromCharCode(chr1);

      if (enc3 !== 64) {
        output = output + String.fromCharCode(chr2);
      }
      if (enc4 !== 64) {
        output = output + String.fromCharCode(chr3);
      }
    } while (i < input.length);
    return output;
  };
}
// end include: polyfill/atob.js
// Converts a string of base64 into a byte array (Uint8Array).
function intArrayFromBase64(s) {

  var decoded = atob(s);
  var bytes = new Uint8Array(decoded.length);
  for (var i = 0 ; i < decoded.length ; ++i) {
    bytes[i] = decoded.charCodeAt(i);
  }
  return bytes;
}

// If filename is a base64 data URI, parses and returns data (Buffer on node,
// Uint8Array otherwise). If filename is not a base64 data URI, returns undefined.
function tryParseAsDataURI(filename) {
  if (!isDataURI(filename)) {
    return;
  }

  return intArrayFromBase64(filename.slice(dataURIPrefix.length));
}
// end include: base64Utils.js
// Wasm globals

var wasmMemory;

//========================================
// Runtime essentials
//========================================

// whether we are quitting the application. no code should run after this.
// set in exit() and abort()
var ABORT = false;

// set by exit() and abort().  Passed to 'onExit' handler.
// NOTE: This is also used as the process return code code in shell environments
// but only when noExitRuntime is false.
var EXITSTATUS;

// In STRICT mode, we only define assert() when ASSERTIONS is set.  i.e. we
// don't define it at all in release modes.  This matches the behaviour of
// MINIMAL_RUNTIME.
// TODO(sbc): Make this the default even without STRICT enabled.
/** @type {function(*, string=)} */
function assert(condition, text) {
  if (!condition) {
    abort('Assertion failed' + (text ? ': ' + text : ''));
  }
}

// We used to include malloc/free by default in the past. Show a helpful error in
// builds with assertions.

// Memory management

var HEAP,
/** @type {!Int8Array} */
  HEAP8,
/** @type {!Uint8Array} */
  HEAPU8,
/** @type {!Int16Array} */
  HEAP16,
/** @type {!Uint16Array} */
  HEAPU16,
/** @type {!Int32Array} */
  HEAP32,
/** @type {!Uint32Array} */
  HEAPU32,
/** @type {!Float32Array} */
  HEAPF32,
/** @type {!Float64Array} */
  HEAPF64;

// include: runtime_shared.js
function updateMemoryViews() {
  var b = wasmMemory.buffer;
  Module['HEAP8'] = HEAP8 = new Int8Array(b);
  Module['HEAP16'] = HEAP16 = new Int16Array(b);
  Module['HEAPU8'] = HEAPU8 = new Uint8Array(b);
  Module['HEAPU16'] = HEAPU16 = new Uint16Array(b);
  Module['HEAP32'] = HEAP32 = new Int32Array(b);
  Module['HEAPU32'] = HEAPU32 = new Uint32Array(b);
  Module['HEAPF32'] = HEAPF32 = new Float32Array(b);
  Module['HEAPF64'] = HEAPF64 = new Float64Array(b);
}

// end include: runtime_shared.js
assert(!Module['STACK_SIZE'], 'STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time')

assert(typeof Int32Array != 'undefined' && typeof Float64Array !== 'undefined' && Int32Array.prototype.subarray != undefined && Int32Array.prototype.set != undefined,
       'JS engine does not provide full typed array support');

// If memory is defined in wasm, the user can't provide it, or set INITIAL_MEMORY
assert(!Module['wasmMemory'], 'Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally');
assert(!Module['INITIAL_MEMORY'], 'Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically');

// include: runtime_stack_check.js
// Initializes the stack cookie. Called at the startup of main and at the startup of each thread in pthreads mode.
function writeStackCookie() {
  var max = _emscripten_stack_get_end();
  assert((max & 3) == 0);
  // If the stack ends at address zero we write our cookies 4 bytes into the
  // stack.  This prevents interference with SAFE_HEAP and ASAN which also
  // monitor writes to address zero.
  if (max == 0) {
    max += 4;
  }
  // The stack grow downwards towards _emscripten_stack_get_end.
  // We write cookies to the final two words in the stack and detect if they are
  // ever overwritten.
  HEAPU32[((max)>>2)] = 0x02135467;
  HEAPU32[(((max)+(4))>>2)] = 0x89BACDFE;
  // Also test the global address 0 for integrity.
  HEAPU32[((0)>>2)] = 1668509029;
}

function checkStackCookie() {
  if (ABORT) return;
  var max = _emscripten_stack_get_end();
  // See writeStackCookie().
  if (max == 0) {
    max += 4;
  }
  var cookie1 = HEAPU32[((max)>>2)];
  var cookie2 = HEAPU32[(((max)+(4))>>2)];
  if (cookie1 != 0x02135467 || cookie2 != 0x89BACDFE) {
    abort(`Stack overflow! Stack cookie has been overwritten at ${ptrToString(max)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${ptrToString(cookie2)} ${ptrToString(cookie1)}`);
  }
  // Also test the global address 0 for integrity.
  if (HEAPU32[((0)>>2)] != 0x63736d65 /* 'emsc' */) {
    abort('Runtime error: The application has corrupted its heap memory area (address zero)!');
  }
}
// end include: runtime_stack_check.js
var __ATPRERUN__  = []; // functions called before the runtime is initialized
var __ATINIT__    = []; // functions called during startup
var __ATMAIN__    = []; // functions called when main() is to be run
var __ATEXIT__    = []; // functions called during shutdown
var __ATPOSTRUN__ = []; // functions called after the main() is called

var runtimeInitialized = false;

function preRun() {
  if (Module['preRun']) {
    if (typeof Module['preRun'] == 'function') Module['preRun'] = [Module['preRun']];
    while (Module['preRun'].length) {
      addOnPreRun(Module['preRun'].shift());
    }
  }
  callRuntimeCallbacks(__ATPRERUN__);
}

function initRuntime() {
  assert(!runtimeInitialized);
  runtimeInitialized = true;

  checkStackCookie();

  
if (!Module['noFSInit'] && !FS.initialized)
  FS.init();
FS.ignorePermissions = false;

TTY.init();
  callRuntimeCallbacks(__ATINIT__);
}

function preMain() {
  checkStackCookie();
  
  callRuntimeCallbacks(__ATMAIN__);
}

function postRun() {
  checkStackCookie();

  if (Module['postRun']) {
    if (typeof Module['postRun'] == 'function') Module['postRun'] = [Module['postRun']];
    while (Module['postRun'].length) {
      addOnPostRun(Module['postRun'].shift());
    }
  }

  callRuntimeCallbacks(__ATPOSTRUN__);
}

function addOnPreRun(cb) {
  __ATPRERUN__.unshift(cb);
}

function addOnInit(cb) {
  __ATINIT__.unshift(cb);
}

function addOnPreMain(cb) {
  __ATMAIN__.unshift(cb);
}

function addOnExit(cb) {
}

function addOnPostRun(cb) {
  __ATPOSTRUN__.unshift(cb);
}

// include: runtime_math.js
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/imul

// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/fround

// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/clz32

// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/trunc

assert(Math.imul, 'This browser does not support Math.imul(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill');
assert(Math.fround, 'This browser does not support Math.fround(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill');
assert(Math.clz32, 'This browser does not support Math.clz32(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill');
assert(Math.trunc, 'This browser does not support Math.trunc(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill');
// end include: runtime_math.js
// A counter of dependencies for calling run(). If we need to
// do asynchronous work before running, increment this and
// decrement it. Incrementing must happen in a place like
// Module.preRun (used by emcc to add file preloading).
// Note that you can add dependencies in preRun, even though
// it happens right before run - run will be postponed until
// the dependencies are met.
var runDependencies = 0;
var dependenciesFulfilled = null; // overridden to take different actions when all run dependencies are fulfilled
var runDependencyTracking = {};
var runDependencyWatcher = null;

function getUniqueRunDependency(id) {
  var orig = id;
  while (1) {
    if (!runDependencyTracking[id]) return id;
    id = orig + Math.random();
  }
}

function addRunDependency(id) {
  runDependencies++;

  Module['monitorRunDependencies']?.(runDependencies);

  if (id) {
    assert(!runDependencyTracking[id]);
    runDependencyTracking[id] = 1;
    if (runDependencyWatcher === null && typeof setInterval != 'undefined') {
      // Check for missing dependencies every few seconds
      runDependencyWatcher = setInterval(() => {
        if (ABORT) {
          clearInterval(runDependencyWatcher);
          runDependencyWatcher = null;
          return;
        }
        var shown = false;
        for (var dep in runDependencyTracking) {
          if (!shown) {
            shown = true;
            err('still waiting on run dependencies:');
          }
          err(`dependency: ${dep}`);
        }
        if (shown) {
          err('(end of list)');
        }
      }, 10000);
    }
  } else {
    err('warning: run dependency added without ID');
  }
}

function removeRunDependency(id) {
  runDependencies--;

  Module['monitorRunDependencies']?.(runDependencies);

  if (id) {
    assert(runDependencyTracking[id]);
    delete runDependencyTracking[id];
  } else {
    err('warning: run dependency removed without ID');
  }
  if (runDependencies == 0) {
    if (runDependencyWatcher !== null) {
      clearInterval(runDependencyWatcher);
      runDependencyWatcher = null;
    }
    if (dependenciesFulfilled) {
      var callback = dependenciesFulfilled;
      dependenciesFulfilled = null;
      callback(); // can add another dependenciesFulfilled
    }
  }
}

/** @param {string|number=} what */
function abort(what) {
  Module['onAbort']?.(what);

  what = 'Aborted(' + what + ')';
  // TODO(sbc): Should we remove printing and leave it up to whoever
  // catches the exception?
  err(what);

  ABORT = true;

  // Use a wasm runtime error, because a JS error might be seen as a foreign
  // exception, which means we'd run destructors on it. We need the error to
  // simply make the program stop.
  // FIXME This approach does not work in Wasm EH because it currently does not assume
  // all RuntimeErrors are from traps; it decides whether a RuntimeError is from
  // a trap or not based on a hidden field within the object. So at the moment
  // we don't have a way of throwing a wasm trap from JS. TODO Make a JS API that
  // allows this in the wasm spec.

  // Suppress closure compiler warning here. Closure compiler's builtin extern
  // definition for WebAssembly.RuntimeError claims it takes no arguments even
  // though it can.
  // TODO(https://github.com/google/closure-compiler/pull/3913): Remove if/when upstream closure gets fixed.
  /** @suppress {checkTypes} */
  var e = new WebAssembly.RuntimeError(what);

  readyPromiseReject(e);
  // Throw the error whether or not MODULARIZE is set because abort is used
  // in code paths apart from instantiation where an exception is expected
  // to be thrown when abort is called.
  throw e;
}

// include: memoryprofiler.js
// end include: memoryprofiler.js
// include: URIUtils.js
// Prefix of data URIs emitted by SINGLE_FILE and related options.
var dataURIPrefix = 'data:application/octet-stream;base64,';

/**
 * Indicates whether filename is a base64 data URI.
 * @noinline
 */
var isDataURI = (filename) => filename.startsWith(dataURIPrefix);

/**
 * Indicates whether filename is delivered via file protocol (as opposed to http/https)
 * @noinline
 */
var isFileURI = (filename) => filename.startsWith('file://');
// end include: URIUtils.js
function createExportWrapper(name, nargs) {
  return (...args) => {
    assert(runtimeInitialized, `native function \`${name}\` called before runtime initialization`);
    var f = wasmExports[name];
    assert(f, `exported native function \`${name}\` not found`);
    // Only assert for too many arguments. Too few can be valid since the missing arguments will be zero filled.
    assert(args.length <= nargs, `native function \`${name}\` called with ${args.length} args but expects ${nargs}`);
    return f(...args);
  };
}

// include: runtime_exceptions.js
// end include: runtime_exceptions.js
function findWasmBinary() {
    var f = 'data:application/octet-stream;base64,AGFzbQEAAAABtgVZYAF/AX9gAn9/AX9gAn9/AGADf39/AX9gAX8AYAN/f38AYAZ/f39/f38Bf2AAAGAFf39/f38Bf2AEf39/fwBgAAF/YAZ/f39/f38AYAR/f39/AX9gCH9/f39/f39/AX9gBX9/f39/AGACf3wBfGABfAF8YAd/f39/f39/AGAHf39/f39/fwF/YAV/f39/fgF/YAV/fn5+fgBgAAF+YAF/AXxgA39+fwF+YAF8AX9gBX9/f398AX9gBH9/f38BfmAGf39/f35/AX9gCn9/f39/f39/f38AYAd/f39/f35+AX9gA39/fwF8YAJ/fgF/YAJ8fwF8YAV/f35/fwBgBH9+fn8AYAp/f39/f39/f39/AX9gBn9/f39+fgF/YAR/fn5/AX9gAn9+AGACfHwBfGADfH5+AXxgAAF8YAF8AGABfAF+YAR+fn5+AX9gBH9/f34BfmAGf3x/f39/AX9gAn5/AX9gA39/fwF+YAJ/fwF9YAJ/fwF8YAN/f38BfWAMf39/f39/f39/f39/AX9gBn9/f398fwF/YAd/f39/fn5/AX9gC39/f39/f39/f39/AX9gD39/f39/f39/f39/f39/fwBgCH9/f39/f39/AGAGfH98fHx8AX9gBH98fHwBf2AIf39/f35+fH8AYAR/f35/AGAFf398f38Bf2ADf398AXxgCH9/f39/fn5+AGAFf39+fn8AYAJ8fwF/YAN8fH8BfGACfX0BfWABfQF9YAJ/fAF/YAJ/fQBgAn98AGACfn4Bf2ADf35+AGACf38BfmACfn4BfWACfn4BfGADf39+AGADfn9/AX9gAn5/AX5gAX8BfmAGf39/fn9/AGAEf39+fwF+YAZ/f39/f34Bf2AIf39/f39/fn4Bf2AJf39/f39/f39/AX9gBH9+f38Bf2AFf39/fn4AAu0EFQNlbnYNX19hc3NlcnRfZmFpbAAJA2VudgtfX2N4YV90aHJvdwAFA2VudhVfZW1zY3JpcHRlbl9tZW1jcHlfanMABQNlbnYWZW1zY3JpcHRlbl9yZXNpemVfaGVhcAAAFndhc2lfc25hcHNob3RfcHJldmlldzEIZmRfd3JpdGUADBZ3YXNpX3NuYXBzaG90X3ByZXZpZXcxB2ZkX3JlYWQADBZ3YXNpX3NuYXBzaG90X3ByZXZpZXcxCGZkX2Ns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ZW5fc3RhY2tfYWxsb2MA8g4cZW1zY3JpcHRlbl9zdGFja19nZXRfY3VycmVudADzDg5keW5DYWxsX3ZpaWppaQD5DgxkeW5DYWxsX2ppamkA+g4OZHluQ2FsbF9paWlpaWoA+w4PZHluQ2FsbF9paWlpaWpqAPwOEGR5bkNhbGxfaWlpaWlpamoA/Q4JhwYBAEEBC4gD1Q7eDissLS4vMDEyMzQ1Njc4OTq7AbwBvgG/AcABwgHDAcQBxQHMAc4B0AHRAdIB1AHWAdUB1wHwAfIB8QHzAYcCiAKKAosCjAKNAo4CjwKQApUClwKZApoCmwKdAp8CngKgArMCtQK0ArYCuQG6AYUChgLaA9sDpwGlAaMB4QOkAeIDlASVBJYElwSZBJoEoQSiBKMEpASlBKcEqASqBKwErQSyBLMEtAS2BLcE4QT5BPoE/QSbAeYH/QmTCpsKpwqVC5gLnAufC6ILpQunC6kLqwutC68LsQuzC7ULiAqMCqMKuAq5CroKuwq8Cr0Kvgq/CsAKwQqNCcsKzArPCtIK0wrWCtcK2QqAC4ELhAuGC4gLiguOC4ILgwuFC4cLiQuLC48LrgWiCqgKqQqqCqsKrAqtCq8KsAqyCrMKtAq1CrYKwgrDCsQKxQrGCscKyArJCtoK2wrdCt8K4ArhCuIK5ArlCuYK5wroCukK6grrCuwK7QruCvAK8grzCvQK9Qr3CvgK+Qr6CvsK/Ar9Cv4K/wqtBa8FsAWxBbQFtQW2BbcFuAW8BbgLvQXLBdQF1wXaBd0F4AXjBegF6wXuBbkL9QX/BYQGhgaIBooGjAaOBpIGlAaWBroLpwavBrYGuAa6BrwGxQbHBrsLywbUBtgG2gbcBt4G5AbmBrwLvgvvBvAG8QbyBvQG9gb5BpMLmgugC64LsgumC6oLvwvBC4gHiQeKB5AHkgeUB5cHlgudC6MLsAu0C6gLrAvDC8ILpAfFC8QLqgfGC7AHswe0B7UHtge3B7gHuQe6B8cLuwe8B70Hvge/B8AHwQfCB8MHyAvEB8cHyAfJB80HzgfPB9AH0QfJC9IH0wfUB9UH1gfXB9gH2QfaB8oL5Qf9B8sLpQi3CMwL5QjxCM0L8gj/CM4LhwmICYkJzwuKCYsJjAnuDe8NtA6sDrUOuA62DrcOvA65Dr8O1A7RDsYOug7TDtAOxw67DtIOzQ7KDtkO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IAFqIQELIAAgATYCBA8LAkACQCADIAAoAgAiBGsiBUECdSABaiIGQYCAgIAETw0AAkACQCACIARrIgJBAXUiByAGIAcgBksbQf////8DIAJB/P///wdJGyICDQBBACEGQQAhAgwBCyACQYCAgIAETw0CIAJBAnQQ8Q0hBiACIQILIAYiBiAFakEAIAFBAnQiARBvIgUgAWohByAGIAJBAnRqIQgCQAJAIAMgBEcNACAFIQEMAQsgBSECIAMhBgNAIAJBfGoiASAGQXxqIgMqAgA4AgAgASECIAMhBiABIQEgAyAERw0ACwsgACAINgIIIAAgBzYCBCAAIAE2AgACQCAERQ0AIAQQ9Q0LDwsgABA9AAsQQAALoAUBA38gASABIABGIgI6AAwCQCACDQAgASEBA0AgASICKAIIIgEtAAwNAQJAAkAgASABKAIIIgMoAgAiBEcNAAJAIAMoAgQiBEUNACAELQAMDQAgAUEBOgAMIAMgAyAARjoADCAEQQE6AAwgAyEBQQENAgwECyACIQMCQCACIAEoAgBGDQAgASABKAIEIgIoAgAiAzYCBAJAIANFDQAgAyABNgIICyACIAEoAgg2AggCQAJAIAEgASgCCCIDKAIARw0AIAMgAjYCAAwBCyADIAI2AgQLIAIgATYCACABIAI2AgggASEDCyADKAIIIgFBAToADCABKAIIIgFBADoADCABIAEoAgAiAigCBCIDNgIAAkAgA0UNACADIAE2AggLIAIgASgCCDYCCAJAAkAgASABKAIIIgMoAgBHDQAgAyACNgIADAELIAMgAjYCBAsgAiABNgIEIAEgAjYCCCABIQFBAA0BDAMLAkACQCAERQ0AIAQtAAwNACABQQE6AAwgAyADIABGOgAMIARBAToADEEBIQIgAyEBDAELIAIhBAJAIAIgASgCACIDRw0AIAEgAygCBCICNgIAAkAgAkUNACACIAE2AggLIAMgASgCCDYCCAJAAkAgASABKAIIIgIoAgBHDQAgAiADNgIADAELIAIgAzYCBAsgAyABNgIEIAEgAzYCCCABIQQLIAQoAggiAUEBOgAMIAEoAggiAUEAOgAMIAEgASgCBCICKAIAIgM2AgQCQCADRQ0AIAMgATYCCAsgAiABKAIINgIIAkACQCABIAEoAggiAygCAEcNACADIAI2AgAMAQsgAyACNgIECyACIAE2AgAgASACNgIIQQAhAiABIQELIAEhASACRQ0CCyABIgIhASACIABHDQALCwvqAQICfwF8IABBADYCDCAAQgA3AgQgACABNgIAAkACQCABQQJJDQAgAUGAgICABE8NASAAIAFBAXZBA3QiAhDxDSIBNgIIIAAgATYCBCAAIAEgAmoiAzYCDCABQQAgAhBvGiAAIAM2AggLAkAgACgCCCIBIAAoAgQiAkYNACABIAJrQQN1IgFBASABQQFLGyEDQQAhAQNAIAAoAgQgASIBQQN0aiICIAG4RBgtRFT7IRnAoiAAKAIAuKMiBBCQAbY4AgQgAiAEEGy2OAIAIAFBAWoiAiEBIAIgA0cNAAsLIAAPCyAAQQRqEFMACwgAQfEKEEIAC68FAQt/AkAgACgCCCICIAAoAgQiA2tByABtIAFJDQACQAJAIAENACADIQEMAQsgAUHIAGxBuH9qIgEgAUHIAHBrQcgAaiEBIAEgA0EAIAEQb2ohAQsgACABNgIEDwsCQCADIAAoAgAiBGsiBUHIAG0gAWoiBkHk8bgcTw0AAkACQAJAIAIgBGtByABtIgJBAXQiByAGIAcgBksbQePxuBwgAkHxuJwOSRsiAg0AQQAhBkEAIQIMAQsgAkHk8bgcTw0BIAJByABsEPENIQYgAiECCyABQcgAbEG4f2oiASABQcgAcGtByABqIQEgASAGIgYgBWpBACABEG8iBWohCCAGIAJByABsaiEJAkACQCADIARHDQAgBSECDAELIAMhASAFIQMDQCADIgpBuH9qIgcgASILQbh/aiIMKQMANwMAIAdBCGogDEEIaigCADYCACALQURqIQYgCkFEaiEFQQAhAQNAIAUgASICQRRsIgFqIgNBADYCCCADQgA3AgAgAyAGIAFqIgEoAgA2AgAgAyABKAIENgIEIAMgASgCCDYCCCABQQA2AgggAUIANwIAIAMgASgCDDYCDCADIAEoAhA2AhAgAUIANwIMIAJBAWoiAyEBIANBAkcNAAsgCkFsaiIBIAtBbGoiAykCADcCACABQQhqIANBCGopAgA3AgAgDCEBIAchAyAHIQIgDCAERw0ACwsgACAJNgIIIAAoAgAhBSAAIAI2AgAgACgCBCEBIAAgCDYCBAJAIAUgAUYNACABIQEDQCABQbh/aiEGQTQhAwNAIAYgA0FsaiIBaiIDKAIMEPUNAkAgAygCACICRQ0AIAMgAjYCBCACEPUNCyABIQMgAUEMRw0ACyAGIQEgBSAGRw0ACwsCQCAFRQ0AIAUQ9Q0LDwsQQAALIAAQVwALwQIBB38gAEEEaiECIAEoAgAhAwJAAkAgACgCBCIEDQAgAiEFIAIhAgwBCyAEIQQgAiEGA0AgBiEGAkAgAyAEIgIoAhAiBE4NACACKAIAIgchBCACIQYgAiEFIAIhAiAHDQEMAgsCQCAEIANIDQAgAiEFIAYhAgwCCyACKAIEIgchBCACQQRqIgghBiACIQUgCCECIAcNAAsLIAUhBiACIgUoAgAiAiEEAkAgAg0AQRgQ8Q0iBEEANgIUIAQgAzYCECAEIAY2AgggBEIANwIAIAUgBDYCAAJAIAAoAgAoAgAiBkUNACAAIAY2AgALIAAoAgQgBBBRIAAgACgCCEEBajYCCCAEIQQLIAQhBAJAAkAgAg0AIAQoAhQNASAEQRAQ8Q0gASgCABBSNgIUCyAEKAIUDwtByBpB/w1BIkHxCRAAAAvSAgEFfAJAAkAgACgCHEECRg0ARAAAAAAAAPA/IQMMAQtEAAAAAAAA8D8hAyABLQAEQQFHDQAgACsDCERq77SR+FvsP6IhAwsgAyEDAkACQCABLQAEQQFHDQBEAAAAAAAAAAAhBAJAIAErAwgiBSACoSABKwMQRM07f2aeoPY/oiIGoyIHRAAAAAAAABzAYw0ARAAAAAAAAPA/IQQgB0QAAAAAAAAcQGQNACAHEHBEAAAAAAAA4D+iRAAAAAAAAOA/oCEECyAEIQdEAAAAAAAAAAAhBAJAIAUgAqCaIAajIgJEAAAAAAAAHMBjDQBEAAAAAAAA8D8hBCACRAAAAAAAABxAZA0AIAIQcEQAAAAAAADgP6JEAAAAAAAA4D+gIQQLIAcgBKEhAgwBCyACIAErAwihIgIgApqiIAErAxAiAiACoiICIAKgoxB4IQILIAIgA6ILCABB8QoQQgALCABB8QoQQgAL/wIBA38jAEEQayIGJAACQAJAAkAgAA0AQQAhAAwBCyAEKAIMIQcCQCACIAFrIghBAUgNACAAIAEgCCAAKAIAKAIwEQMAIAhGDQBBACEADAELAkACQCAHIAMgAWsiAWtBACAHIAFKGyIBQQFODQAgACEADAELIAFB+P///wdPDQICQAJAIAFBCksNACAGIAE6AA8gBkEEaiEHDAELIAFBB3JBAWoiCBDxDSEHIAYgCEGAgICAeHI2AgwgBiAHNgIEIAYgATYCCCAHIQcLIAcgBSABEG8gAWpBADoAACAAIAYoAgQgBkEEaiAGLAAPQQBIGyABIAAoAgAoAjARAwAhBwJAIAYsAA9Bf0oNACAGKAIEEPUNCwJAIAcgAUYNAEEAIQAMAgsgAEEAIAcgAUYbIQALIAAhAAJAIAMgAmsiAUEBSA0AIAAgAiABIAAoAgAoAjARAwAgAUYNAEEAIQAMAQsgBEEANgIMIAAhAAsgBkEQaiQAIAAPCyAGQQRqEFoACwgAQb0OEEIAC/wCAgR+A38CQAJAAkACQAJAAkAgACkDECIEIAIgBCACUxsiBSABIAApAwgiBiABIAZVGyIHVQ0AIAEhByADIQggAyACIAF9pyIJQQJ0aiIAIQMgACEAIAlBAEoNAQwCCwJAAkAgASAGUw0AIAMhAwwBCyADIAcgAX2nIghBAnRqIQkCQCAIQQFIDQAgA0EAIAenIAGna0ECdBBvGgsgCSEDCyADIQMgBSAHUw0CIAcgACgCACIAKQMIIgFTDQMgBSAAKQMQVQ0EIAUgAX2nQQJ0IgogByABfadBAnQiCGshCQJAIAogCEYNACADIAAoAgAgCGogCRBuGgsgAyAJaiEAAkAgAiAEVQ0AIAAPCyAFIQcgACEIIAAgAiAFfaciCUECdGoiACEDIAAhACAJQQFIDQELIAhBACACpyAHp2tBAnQQbxogAyEACyAADwtBuRpB0A1B0gpBsBsQAAALQawaQdANQdMKQbAbEAAAC0HlGUHQDUHUCkGwGxAAAAv8AgMHfwZ9AX4CQCAAKAIAQQFHDQAgASgCACEDIAJBADYCBCACIAM2AgAPC0F/IAAoAgQiBEEDdCIDIARB/////wFLGyIFEPQNIQYCQCAERQ0AIAZBACADEG8aCwJAIARFDQBBACEDA0AgBiADIgNBA3QiB2ogASAHaikCADcCACADQQFqIgchAyAHIARHDQALCyAAQQRqIQMgBRD0DSEHAkAgBEUNACAHQQAgBEEDdBBvGgsgAyAGIAcQXwJAIARBf0YNACAEQX9qIQFBACEFA0AgAiAFIgNBA3QiBWoiCCAHIAFBACADa3FBA3RqIgkqAgAiCiAHIAMgAXFBA3RqKQIAIhCnviILkiAAKAIUIAVqIgUqAgAiDCALIAqTIgqUkiAJKgIEIgsgEEIgiKe+Ig2SIg4gBSoCBCIPlJNDAAAAP5Q4AgAgCCANIAuTIAwgDpSSIA8gCpSSQwAAAD+UOAIEIANBAWohBSADIARHDQALCyAHEPcNIAYQ9w0LvAgEDn8DfAd9BX4CQAJAAkACQCADKAIcQQN0IgggACgCBCIJKAIUIAkoAhAiCmtLDQAgCCAJKAIcIAkoAhgiC2tLDQECQCAAKAIAIgwoAnQgAUEMbGooAgAiDSgCECANKAIMIghGDQAgCSgCACIJIApqIQ4gCSALaiELIAW5RBgtRFT7IRnAoiEWIAJByABsIQ8gAUEMbCEQIAghCUEAIQEDQAJAAkAgCSABIhFBAnRqKAIAIhIoAjAgD2oiAigCNCITQQBIDQAgAigCACIKIBNqIAMoAghBAXZBAWpODQAgCkUNASAEIBNBA3RqIRMgAigCDCEUQQAhCQNAIA4gCSIJQQN0IgFqIgggFCAJQQJ0aioCACIZIBMgAWopAgAiIKe+lDgCACAIIBkgIEIgiKe+lDgCBCAJQQFqIgEhCSABIApHDQAMAgsACyACKAIARQ0AQQAhCQNAIAQgAygCCCIBIAFBf2ogCSIJIBNqcSIIayAIIAggAUEBdkoiARtBA3RqIggqAgQhGSAOIAlBA3RqIgogAigCDCAJQQJ0aioCACIaIAgqAgCUOAIAIAogGiAZjCAZIAEblDgCBCAJQQFqIgEhCSABIAIoAgBJDQALCyADKAIcQQN0IAAoAgQiCSgCGCAJKAIUIgFrSw0EIAIoAgggDiAJKAIAIAFqIgoQYAJAAkAgDCgCIA0AIBYgAisDOKIgAysDEKIiFxCQASEYIBcQbCEXIAIoAgAiFEUNASAYtiEZIBe2IRogAigCGCEVQQAhCQNAIAsgCSIBQQN0IglqIgggFSAJaiITKgIAIhsgCiAJaiIJKgIAIhyUIBMqAgQiHSAJKgIEIh6UkyIfIBmUIB0gHJQgGyAelJIiGyAalJI4AgQgCCAfIBqUIBsgGZSTOAIAIAFBAWoiASEJIAEgFEcNAAwCCwALIAIoAgAiE0UNACACKAIYIRRBACEJA0AgCyAJIgFBA3QiCWoiCCAUIAlqKQIAIiBCIIinviIZIAogCWopAgAiIae+IhqUICFCIIinviIbICCnviIclJI4AgQgCCAcIBqUIBkgG5STOAIAIAFBAWoiASEJIAEgE0cNAAsLIAVBfyASKAIYIgl0QX9zrYNQRQ0FIAUgCa0iIYciICACNQIAfCEiAkACQCASKwMomyIXmUQAAAAAAADgQWNFDQAgF6ohCQwBC0GAgICAeCEJCyAAKAIIIAwoAnQgEGooAgggEWogICAGIAmsIiN9ICGHIiQgICAkVRsiJCAHICN8ICGHQgF8IiEgIiAhICJTGyALICQgIH2nQQN0ahBhIA0oAgwiCCEJIBFBAWoiAiEBIAIgDSgCECAIa0ECdUkNAAsLDwtB2QxB0A1BuAtB8QkQAAALQdkMQdANQbgLQfEJEAAAC0HZDEHQDUG4C0HxCRAAAAtB4RpB0A1BnAFB9QkQAAAL6gIDCH8GfQF+AkAgACgCAEEBRw0AIAIgASoCADgCAA8LQX8gACgCBCIDQQN0IgQgA0H/////AUsbIgUQ9A0hBgJAIANFDQAgBkEAIAQQbxoLAkAgA0UNACAAKAIUIQdBACEEA0AgBiAEIgRBA3QiCGoiCSABIAMgBGtBA3RqIgoqAgAiCyABIAhqKQIAIhGnviIMkiAHIAhqIggqAgAiDSAMIAuTIguUkiAIKgIEIgwgCioCBCIOIBFCIIinviIPkiIQlJI4AgAgCSANIBCUIA+SIA4gCyAMlJKTOAIEIARBAWoiCCEEIAggA0cNAAsLIABBBGohBCAFEPQNIQkCQCADRQ0AIAlBACADQQN0EG8aCyAEIAYgCRBgAkAgA0UNAEEAIQQDQCACIAQiBEEDdCIIaiIBIAkgCGoiCCoCADgCACABQQRqIAgqAgQ4AgAgBEEBaiIIIQQgCCADRw0ACwsgCRD3DSAGEPcNC+ADAwl/AX4GfQJAIAAoAgAiA0UNACACIAEgA0EDdBBuGgsCQCAAKAIARQ0AQQAhAUEAIQMDQAJAIAMiBCABIgNPDQAgAiAEQQN0aiIBKQIAIQwgASACIANBA3RqIgUpAgA3AgAgBSAMNwIACyAAKAIAIgYhASADIQMDQCABQQF2IgUgAyIDcSIHIQEgAyAFcyIFIQMgBw0ACyAFIQEgBEEBaiIFIQMgBSAGSQ0ACwsCQCAAKAIAIgFBAkkNACABIQFBAiEDA0AgAyEIIAFBAXYhBgJAIAAoAgBFDQAgCEEBdiIJQQEgCUEBSxshCkEAIQEDQCABIQsCQCAIRQ0AIAIgC0EDdGoiASAJQQN0aiEDIAEhAUEAIQcgACgCBCEFA0AgASIBKgIAIQ0gAyIDIAEqAgQgBSIFKgIEIg4gAyoCACIPlCAFKgIAIhAgAyoCBCIRlJIiEpM4AgQgAyANIBAgD5QgDiARlJMiDpM4AgAgASABKgIAIA6SOAIAIAEgASoCBCASkjgCBCADQQhqIQMgAUEIaiEBIAdBAWoiBCEHIAUgBkEDdGohBSAEIApHDQALCyALIAhqIgMhASADIAAoAgBJDQALCyAGIQEgCEEBdCIFIQMgBSAAKAIATQ0ACwsLxQQDCX8BfgZ9AkAgACgCACIDRQ0AIAIgASADQQN0EG4aCwJAIAAoAgAiAUEESQ0AIAEhAUEBIQMDQCACIAMiA0EDdCIEaiIFKQIAIQwgBSACIAFBA3RqIARrIgEpAgA3AgAgASAMNwIAIAAoAgAiBCEBIANBAWoiBSEDIAUgBEEBdkkNAAsLAkAgACgCAEUNAEEAIQFBACEDA0ACQCADIgYgASIDTw0AIAIgBkEDdGoiASkCACEMIAEgAiADQQN0aiIEKQIANwIAIAQgDDcCAAsgACgCACIHIQEgAyEDA0AgAUEBdiIEIAMiA3EiBSEBIAMgBHMiBCEDIAUNAAsgBCEBIAZBAWoiBCEDIAQgB0kNAAsLAkAgACgCACIBQQJJDQAgASEBQQIhAwNAIAMhCCABQQF2IQcCQCAAKAIARQ0AIAhBAXYiCUEBIAlBAUsbIQpBACEBA0AgASELAkAgCEUNACACIAtBA3RqIgEgCUEDdGohAyABIQFBACEFIAAoAgQhBANAIAEiASoCACENIAMiAyABKgIEIAQiBCoCBCIOIAMqAgAiD5QgBCoCACIQIAMqAgQiEZSSIhKTOAIEIAMgDSAQIA+UIA4gEZSTIg6TOAIAIAEgASoCACAOkjgCACABIAEqAgQgEpI4AgQgA0EIaiEDIAFBCGohASAFQQFqIgYhBSAEIAdBA3RqIQQgBiAKRw0ACwsgCyAIaiIDIQEgAyAAKAIASQ0ACwsgByEBIAhBAXQiBCEDIAQgACgCAE0NAAsLC94BAQV/IwBBEGsiBSQAAkACQCABQQBODQBBACEGDAELQQAhBiABIAAoAgAiBygCGCAHKAIUIgdrQQN1Tg0AIAcgAUEDdGoiASgCACEIIAEoAgQhCUEBIQYLIAkhCSAIIQECQAJAIAZFDQAgBSAJNgIEIAUgATYCACAFIAAoAgQiCCABQShsaiIJNgIIIAUgCSgCACgCACgCEDYCDCABIAAoAgggCGtBKG1ODQEgBSACIAMgBBBiGiAFQRBqJAAPC0GLEUHQDUHqBUH8ERAAAAtB4xtB0A1BmxlBwwkQAAALowICCH8BfgJAIAEgAlUNAAJAIAEgAlMNACADDwtBASAAKAIMdCIEQX9qIQUgAyEDIAEhAQNAIAMhBiAAKAIIIAEiASAANQIMhxBjIQcCQAJAIAUgAadxIgMgAyAEIANrIgggAiABfaciCSAIIAlJGyIKaiILSA0AIAYhCQwBCyAHKAIMIggoAgQgACgCBCAIKAIAKAIAKAIQdEEDdGohByADIQMgBiEGA0AgByADIghBA3RqIgMgAyoCACAGIgYqAgCSOAIAIAMgAyoCBCAGKgIEkjgCBCAGQQhqIgYhCSAIQQFqIgghAyAGIQYgCCALRw0ACwsgCSIGIQMgASAKrXwiDCEBIAYhBiAMIAJTDQALIAYPC0HyGUHQDUGfGUGwGxAAAAvGAQEEfwJAAkAgASAAKQMYUw0AIAEgACkDIFMNAQsgAEEIaiABEGQLAkAgACgCCCICIAAoAgwgAmtBAnatQn98IAGDp0ECdGoiAigCAA0AQRAQ8Q0iAyAAKAIAIgA2AgAgAyAAKAIIIAAoAgAoAhB0IgRBA3QiABDxDSIFNgIEIAMgBSAAajYCCCADIAM2AgwCQCAERQ0AIAVBACAAEG8aCyACKAIAIQAgAiADNgIAIABFDQAgACgCBBD1DSAAEPUNCyACKAIAC/gCAgd+BH8CQCAAKQMYIgIgAUIBfCABIAJTGyIDIAEgACkDECICIAEgAlMbIgR9IgUgACgCBCIJIAAoAgAiCmtBAnUiC60iBlcNAAJAIAkgCkYNACAGIQIDQCACIgFCAYYhAiABIAVTDQALAkACQCABpyIMIAtNDQAgACAMIAtrEGUMAQsgDCALTw0AAkAgCiAMQQJ0aiIKIAlGDQAgCSEJA0AgCUF8aiILKAIAIQkgC0EANgIAAkAgCUUNACAJKAIEEPUNIAkQ9Q0LIAshCSAKIAtHDQALCyAAIAo2AgQLIAApAxAiAiAAKQMYIgdZDQEgAUJ/fCEIIAZCf3whBiAAKAIAIQsgAiEBA0ACQCABIgEgBoMiAiABIAiDIgVRDQAgCyACp0ECdGoiCSgCACEKIAkgCyAFp0ECdGoiDCgCADYCACAMIAo2AgALIAFCAXwiAiEBIAIgB1INAAwCCwALIABBASALaxBlCyAAIAM3AxggACAENwMQC6IDAQd/AkAgACgCCCICIAAoAgQiA2tBAnUgAUkNAAJAAkAgAQ0AIAMhAQwBCyADQQAgAUECdCIBEG8gAWohAQsgACABNgIEDwsCQAJAIAMgACgCACIEayIFQQJ1IAFqIgZBgICAgARPDQACQAJAIAIgBGsiAkEBdSIHIAYgByAGSxtB/////wMgAkH8////B0kbIgINAEEAIQZBACECDAELIAJBgICAgARPDQIgAkECdBDxDSEGIAIhAgsgBiIGIAVqQQAgAUECdCIBEG8iBSABaiEHIAYgAkECdGohCAJAAkAgAyAERg0AIAMhAiAFIQYDQCACQXxqIgEoAgAhAiABQQA2AgAgBkF8aiIFIAI2AgAgASECIAUhBiABIARHDQALIAAgCDYCCCAAIAc2AgQgACAFNgIAIAMhAgNAIAJBfGoiASgCACECIAFBADYCAAJAIAJFDQAgAigCBBD1DSACEPUNCyABIQIgBCABRw0ADAILAAsgACAINgIIIAAgBzYCBCAAIAU2AgALAkAgBEUNACAEEPUNCw8LIAAQZgALEEAACwgAQfEKEEIACwQAECoLkgEBA3xEAAAAAAAA8D8gACAAoiICRAAAAAAAAOA/oiIDoSIERAAAAAAAAPA/IAShIAOhIAIgAiACIAJEkBXLGaAB+j6iRHdRwRZswVa/oKJETFVVVVVVpT+goiACIAKiIgMgA6IgAiACRNQ4iL7p+qi9okTEsbS9nu4hPqCiRK1SnIBPfpK+oKKgoiAAIAGioaCgC9YSAg9/A3wjAEGwBGsiBSQAIAJBfWpBGG0iBkEAIAZBAEobIgdBaGwgAmohCAJAIARBAnRB4B9qKAIAIgkgA0F/aiIKakEASA0AIAkgA2ohCyAHIAprIQJBACEGA0ACQAJAIAJBAE4NAEQAAAAAAAAAACEUDAELIAJBAnRB8B9qKAIAtyEUCyAFQcACaiAGQQN0aiAUOQMAIAJBAWohAiAGQQFqIgYgC0cNAAsLIAhBaGohDEEAIQsgCUEAIAlBAEobIQ0gA0EBSCEOA0ACQAJAIA5FDQBEAAAAAAAAAAAhFAwBCyALIApqIQZBACECRAAAAAAAAAAAIRQDQCAAIAJBA3RqKwMAIAVBwAJqIAYgAmtBA3RqKwMAoiAUoCEUIAJBAWoiAiADRw0ACwsgBSALQQN0aiAUOQMAIAsgDUYhAiALQQFqIQsgAkUNAAtBLyAIayEPQTAgCGshECAIQWdqIREgCSELAkADQCAFIAtBA3RqKwMAIRRBACECIAshBgJAIAtBAUgNAANAAkACQCAURAAAAAAAAHA+oiIVmUQAAAAAAADgQWNFDQAgFaohDQwBC0GAgICAeCENCyAFQeADaiACQQJ0aiEOAkACQCANtyIVRAAAAAAAAHDBoiAUoCIUmUQAAAAAAADgQWNFDQAgFKohDQwBC0GAgICAeCENCyAOIA02AgAgBSAGQX9qIgZBA3RqKwMAIBWgIRQgAkEBaiICIAtHDQALCyAUIAwQjwEhFAJAAkAgFCAURAAAAAAAAMA/ohCDAUQAAAAAAAAgwKKgIhSZRAAAAAAAAOBBY0UNACAUqiEKDAELQYCAgIB4IQoLIBQgCrehIRQCQAJAAkACQAJAIAxBAUgiEg0AIAtBAnQgBUHgA2pqQXxqIgIgAigCACICIAIgEHUiAiAQdGsiBjYCACAGIA91IRMgAiAKaiEKDAELIAwNASALQQJ0IAVB4ANqakF8aigCAEEXdSETCyATQQFIDQIMAQtBAiETIBREAAAAAAAA4D9mDQBBACETDAELQQAhAkEAIQ1BASEGAkAgC0EBSA0AA0AgBUHgA2ogAkECdGoiDigCACEGAkACQAJAAkAgDUUNAEH///8HIQ0MAQsgBkUNAUGAgIAIIQ0LIA4gDSAGazYCAEEBIQ1BACEGDAELQQAhDUEBIQYLIAJBAWoiAiALRw0ACwsCQCASDQBB////AyECAkACQCARDgIBAAILQf///wEhAgsgC0ECdCAFQeADampBfGoiDSANKAIAIAJxNgIACyAKQQFqIQogE0ECRw0ARAAAAAAAAPA/IBShIRRBAiETIAYNACAURAAAAAAAAPA/IAwQjwGhIRQLAkAgFEQAAAAAAAAAAGINAEEAIQYgCyECAkAgCyAJTA0AA0AgBUHgA2ogAkF/aiICQQJ0aigCACAGciEGIAIgCUoNAAsgBkUNACAMIQgDQCAIQWhqIQggBUHgA2ogC0F/aiILQQJ0aigCAEUNAAwECwALQQEhAgNAIAIiBkEBaiECIAVB4ANqIAkgBmtBAnRqKAIARQ0ACyAGIAtqIQ0DQCAFQcACaiALIANqIgZBA3RqIAtBAWoiCyAHakECdEHwH2ooAgC3OQMAQQAhAkQAAAAAAAAAACEUAkAgA0EBSA0AA0AgACACQQN0aisDACAFQcACaiAGIAJrQQN0aisDAKIgFKAhFCACQQFqIgIgA0cNAAsLIAUgC0EDdGogFDkDACALIA1IDQALIA0hCwwBCwsCQAJAIBRBGCAIaxCPASIURAAAAAAAAHBBZkUNACALQQJ0IQMCQAJAIBREAAAAAAAAcD6iIhWZRAAAAAAAAOBBY0UNACAVqiECDAELQYCAgIB4IQILIAVB4ANqIANqIQMCQAJAIAK3RAAAAAAAAHDBoiAUoCIUmUQAAAAAAADgQWNFDQAgFKohBgwBC0GAgICAeCEGCyADIAY2AgAgC0EBaiELDAELAkACQCAUmUQAAAAAAADgQWNFDQAgFKohAgwBC0GAgICAeCECCyAMIQgLIAVB4ANqIAtBAnRqIAI2AgALRAAAAAAAAPA/IAgQjwEhFAJAIAtBAEgNACALIQMDQCAFIAMiAkEDdGogFCAFQeADaiACQQJ0aigCALeiOQMAIAJBf2ohAyAURAAAAAAAAHA+oiEUIAINAAsgCyEGA0BEAAAAAAAAAAAhFEEAIQICQCAJIAsgBmsiDSAJIA1IGyIAQQBIDQADQCACQQN0QcA1aisDACAFIAIgBmpBA3RqKwMAoiAUoCEUIAIgAEchAyACQQFqIQIgAw0ACwsgBUGgAWogDUEDdGogFDkDACAGQQBKIQIgBkF/aiEGIAINAAsLAkACQAJAAkACQCAEDgQBAgIABAtEAAAAAAAAAAAhFgJAIAtBAUgNACAFQaABaiALQQN0aisDACEUIAshAgNAIAVBoAFqIAJBA3RqIBQgBUGgAWogAkF/aiIDQQN0aiIGKwMAIhUgFSAUoCIVoaA5AwAgBiAVOQMAIAJBAUshBiAVIRQgAyECIAYNAAsgC0EBRg0AIAVBoAFqIAtBA3RqKwMAIRQgCyECA0AgBUGgAWogAkEDdGogFCAFQaABaiACQX9qIgNBA3RqIgYrAwAiFSAVIBSgIhWhoDkDACAGIBU5AwAgAkECSyEGIBUhFCADIQIgBg0AC0QAAAAAAAAAACEWA0AgFiAFQaABaiALQQN0aisDAKAhFiALQQJKIQIgC0F/aiELIAINAAsLIAUrA6ABIRQgEw0CIAEgFDkDACAFKwOoASEUIAEgFjkDECABIBQ5AwgMAwtEAAAAAAAAAAAhFAJAIAtBAEgNAANAIAsiAkF/aiELIBQgBUGgAWogAkEDdGorAwCgIRQgAg0ACwsgASAUmiAUIBMbOQMADAILRAAAAAAAAAAAIRQCQCALQQBIDQAgCyEDA0AgAyICQX9qIQMgFCAFQaABaiACQQN0aisDAKAhFCACDQALCyABIBSaIBQgExs5AwAgBSsDoAEgFKEhFEEBIQICQCALQQFIDQADQCAUIAVBoAFqIAJBA3RqKwMAoCEUIAIgC0chAyACQQFqIQIgAw0ACwsgASAUmiAUIBMbOQMIDAELIAEgFJo5AwAgBSsDqAEhFCABIBaaOQMQIAEgFJo5AwgLIAVBsARqJAAgCkEHcQvsCgMGfwF+BHwjAEEwayICJAACQAJAAkACQCAAvSIIQiCIpyIDQf////8HcSIEQfrUvYAESw0AIANB//8/cUH7wyRGDQECQCAEQfyyi4AESw0AAkAgCEIAUw0AIAEgAEQAAEBU+yH5v6AiAEQxY2IaYbTQvaAiCTkDACABIAAgCaFEMWNiGmG00L2gOQMIQQEhAwwFCyABIABEAABAVPsh+T+gIgBEMWNiGmG00D2gIgk5AwAgASAAIAmhRDFjYhphtNA9oDkDCEF/IQMMBAsCQCAIQgBTDQAgASAARAAAQFT7IQnAoCIARDFjYhphtOC9oCIJOQMAIAEgACAJoUQxY2IaYbTgvaA5AwhBAiEDDAQLIAEgAEQAAEBU+yEJQKAiAEQxY2IaYbTgPaAiCTkDACABIAAgCaFEMWNiGmG04D2gOQMIQX4hAwwDCwJAIARBu4zxgARLDQACQCAEQbz714AESw0AIARB/LLLgARGDQICQCAIQgBTDQAgASAARAAAMH982RLAoCIARMqUk6eRDum9oCIJOQMAIAEgACAJoUTKlJOnkQ7pvaA5AwhBAyEDDAULIAEgAEQAADB/fNkSQKAiAETKlJOnkQ7pPaAiCTkDACABIAAgCaFEypSTp5EO6T2gOQMIQX0hAwwECyAEQfvD5IAERg0BAkAgCEIAUw0AIAEgAEQAAEBU+yEZwKAiAEQxY2IaYbTwvaAiCTkDACABIAAgCaFEMWNiGmG08L2gOQMIQQQhAwwECyABIABEAABAVPshGUCgIgBEMWNiGmG08D2gIgk5AwAgASAAIAmhRDFjYhphtPA9oDkDCEF8IQMMAwsgBEH6w+SJBEsNAQsgACAARIPIyW0wX+Q/okQAAAAAAAA4Q6BEAAAAAAAAOMOgIglEAABAVPsh+b+ioCIKIAlEMWNiGmG00D2iIguhIgxEGC1EVPsh6b9jIQUCQAJAIAmZRAAAAAAAAOBBY0UNACAJqiEDDAELQYCAgIB4IQMLAkACQCAFRQ0AIANBf2ohAyAJRAAAAAAAAPC/oCIJRDFjYhphtNA9oiELIAAgCUQAAEBU+yH5v6KgIQoMAQsgDEQYLURU+yHpP2RFDQAgA0EBaiEDIAlEAAAAAAAA8D+gIglEMWNiGmG00D2iIQsgACAJRAAAQFT7Ifm/oqAhCgsgASAKIAuhIgA5AwACQCAEQRR2IgUgAL1CNIinQf8PcWtBEUgNACABIAogCUQAAGAaYbTQPaIiAKEiDCAJRHNwAy6KGaM7oiAKIAyhIAChoSILoSIAOQMAAkAgBSAAvUI0iKdB/w9xa0EyTg0AIAwhCgwBCyABIAwgCUQAAAAuihmjO6IiAKEiCiAJRMFJICWag3s5oiAMIAqhIAChoSILoSIAOQMACyABIAogAKEgC6E5AwgMAQsCQCAEQYCAwP8HSQ0AIAEgACAAoSIAOQMAIAEgADkDCEEAIQMMAQsgAkEQakEIciEGIAhC/////////weDQoCAgICAgICwwQCEvyEAIAJBEGohA0EBIQUDQAJAAkAgAJlEAAAAAAAA4EFjRQ0AIACqIQcMAQtBgICAgHghBwsgAyAHtyIJOQMAIAAgCaFEAAAAAAAAcEGiIQAgBUEBcSEHQQAhBSAGIQMgBw0ACyACIAA5AyBBAiEDA0AgAyIFQX9qIQMgAkEQaiAFQQN0aisDAEQAAAAAAAAAAGENAAsgAkEQaiACIARBFHZB6ndqIAVBAWpBARBpIQMgAisDACEAAkAgCEJ/VQ0AIAEgAJo5AwAgASACKwMImjkDCEEAIANrIQMMAQsgASAAOQMAIAEgAisDCDkDCAsgAkEwaiQAIAMLmgEBA3wgACAAoiIDIAMgA6KiIANEfNXPWjrZ5T2iROucK4rm5Vq+oKIgAyADRH3+sVfjHcc+okTVYcEZoAEqv6CiRKb4EBEREYE/oKAhBCAAIAOiIQUCQCACDQAgBSADIASiRElVVVVVVcW/oKIgAKAPCyAAIAMgAUQAAAAAAADgP6IgBSAEoqGiIAGhIAVESVVVVVVVxT+ioKELzwECAn8BfCMAQRBrIgEkAAJAAkAgAL1CIIinQf////8HcSICQfvDpP8DSw0ARAAAAAAAAPA/IQMgAkGewZryA0kNASAARAAAAAAAAAAAEGghAwwBCwJAIAJBgIDA/wdJDQAgACAAoSEDDAELIAAgARBqIQIgASsDCCEAIAErAwAhAwJAAkACQAJAIAJBA3EOBAABAgMACyADIAAQaCEDDAMLIAMgAEEBEGuaIQMMAgsgAyAAEGiaIQMMAQsgAyAAQQEQayEDCyABQRBqJAAgAwuQBAEDfwJAIAJBgARJDQAgACABIAIQAiAADwsgACACaiEDAkACQCABIABzQQNxDQACQAJAIABBA3ENACAAIQIMAQsCQCACDQAgACECDAELIAAhAgNAIAIgAS0AADoAACABQQFqIQEgAkEBaiICQQNxRQ0BIAIgA0kNAAsLIANBfHEhBAJAIANBwABJDQAgAiAEQUBqIgVLDQADQCACIAEoAgA2AgAgAiABKAIENgIEIAIgASgCCDYCCCACIAEoAgw2AgwgAiABKAIQNgIQIAIgASgCFDYCFCACIAEoAhg2AhggAiABKAIcNgIcIAIgASgCIDYCICACIAEoAiQ2AiQgAiABKAIoNgIoIAIgASgCLDYCLCACIAEoAjA2AjAgAiABKAI0NgI0IAIgASgCODYCOCACIAEoAjw2AjwgAUHAAGohASACQcAAaiICIAVNDQALCyACIARPDQEDQCACIAEoAgA2AgAgAUEEaiEBIAJBBGoiAiAESQ0ADAILAAsCQCADQQRPDQAgACECDAELAkAgACADQXxqIgRNDQAgACECDAELIAAhAgNAIAIgAS0AADoAACACIAEtAAE6AAEgAiABLQACOgACIAIgAS0AAzoAAyABQQRqIQEgAkEEaiICIARNDQALCwJAIAIgA08NAANAIAIgAS0AADoAACABQQFqIQEgAkEBaiICIANHDQALCyAAC/YCAQJ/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IAAgBSADURsPCyACQjSIp0H/D3EhBwJAAkAgBg0AQQAhBgJAIARCDIYiA0IAUw0AA0AgBkF/aiEGIANCAYYiA0J/VQ0ACwsgBEEBIAZrrYYhAwwBCyAEQv////////8Hg0KAgICAgICACIQhAwsCQAJAIAcNAEEAIQcCQCACQgyGIgVCAFMNAANAIAdBf2ohByAFQgGGIgVCf1UNAAsLIAJBASAHa62GIQIMAQsgAkL/////////B4NCgICAgICAgAiEIQILAkAgBiAHTA0AA0ACQCADIAJ9IgVCAFMNACAFIQMgBUIAUg0AIABEAAAAAAAAAACiDwsgA0IBhiEDIAZBf2oiBiAHSg0ACyAHIQYLAkAgAyACfSIFQgBTDQAgBSEDIAVCAFINACAARAAAAAAAAAAAog8LAkACQCADQv////////8HWA0AIAMhBQwBCwNAIAZBf2ohBiADQoCAgICAgIAEVCEHIANCAYYiBSEDIAcNAAsLIARCgICAgICAgICAf4MhAwJAAkAgBkEBSA0AIAVCgICAgICAgHh8IAatQjSGhCEFDAELIAVBASAGa62IIQULIAUgA4S/CwUAIAC9C9gBAwJ/An0BfAJAIACLIgAgAYsiASAAvCABvEkiAhsiBLwiA0GAgID8B0YNAAJAAkAgASAAIAIbIgW8IgJB////+wdLDQAgA0UNACACIANrQYCAgOQASQ0BCyAAIAGSDwsCQAJAIAJBgICA7AVJDQAgBEMAAIASlCEEIAVDAACAEpQhBUMAAIBsIQAMAQtDAACAPyEAIANB////iwJLDQAgBEMAAIBslCEEIAVDAACAbJQhBUMAAIASIQALIAAgBbsiBiAGoiAEuyIGIAaioLYQkQGUIQQLIAQLCQAgACABEI8BCyQARAAAAAAAAPC/RAAAAAAAAPA/IAAbEIkBRAAAAAAAAAAAowsVAQF/IwBBEGsiASAAOQMIIAErAwgLDAAgACAAoSIAIACjC7wEAwF/An4GfCAAEIwBIQECQCAAvSICQoCAgICAgICJQHxC//////+fwgFWDQACQCACQoCAgICAgID4P1INAEQAAAAAAAAAAA8LIABEAAAAAAAA8L+gIgAgACAARAAAAAAAAKBBoiIEoCAEoSIEIASiQQArA7hYIgWiIgagIgcgACAAIACiIgiiIgkgCSAJIAlBACsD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KAIcIAMQ6gIQ6wIgBCABIAQoAhAQ7AI2AgwgBCADIAQoAhQQ7QI2AgggACAEQQxqIARBCGoQ7gIgBEEgaiQACwsAIAAgASACEO8CCwcAIAAQ8QILDQAgACACIAMgBBDwAgsJACAAIAEQ8wILCQAgACABEPQCCwwAIAAgASACEPICGgs4AQF/IwBBEGsiAyQAIAMgARD1AjYCDCADIAIQ9QI2AgggACADQQxqIANBCGoQ9gIaIANBEGokAAtDAQF/IwBBEGsiBCQAIAQgAjYCDCADIAEgAiABayICEPkCGiAEIAMgAmo2AgggACAEQQxqIARBCGoQ+gIgBEEQaiQACwcAIAAQxAILGAAgACABKAIANgIAIAAgAigCADYCBCAACwkAIAAgARD8AgsNACAAIAEgABDEAmtqCwcAIAAQ9wILGAAgACABKAIANgIAIAAgAigCADYCBCAACwcAIAAQ+AILBAAgAAsVAAJAIAJFDQAgACABIAIQbhoLIAALDAAgACABIAIQ+wIaCxgAIAAgASgCADYCACAAIAIoAgA2AgQgAAsJACAAIAEQ/QILDQAgACABIAAQ+AJragsrAQF/IwBBEGsiAyQAIANBCGogACABIAIQ/wIgAygCDCECIANBEGokACACCw0AIAAgASACIAMQgAMLDQAgACABIAIgAxCBAwtpAQF/IwBBIGsiBCQAIARBGGogASACEIIDIARBEGogBEEMaiAEKAIYIAQoAhwgAxCDAxCEAyAEIAEgBCgCEBCFAzYCDCAEIAMgBCgCFBCGAzYCCCAAIARBDGogBEEIahCHAyAEQSBqJAALCwAgACABIAIQiAMLBwAgABCKAwsNACAAIAIgAyAEEIkDCwkAIAAgARCMAwsJACAAIAEQjQMLDAAgACABIAIQiwMaCzgBAX8jAEEQayIDJAAgAyABEI4DNgIMIAMgAhCOAzYCCCAAIANBDGogA0EIahCPAxogA0EQaiQAC0YBAX8jAEEQayIEJAAgBCACNgIMIAMgASACIAFrIgJBAnUQkgMaIAQgAyACajYCCCAAIARBDGogBEEIahCTAyAEQRBqJAALBwAgABCVAwsYACAAIAEoAgA2AgAgACACKAIANgIEIAALCQAgACABEJYDCw0AIAAgASAAEJUDa2oLBwAgABCQAwsYACAAIAEoAgA2AgAgACACKAIANgIEIAALBwAgABCRAwsEACAACxgAAkAgAkUNACAAIAEgAkECdBBuGgsgAAsMACAAIAEgAhCUAxoLGAAgACABKAIANgIAIAAgAigCADYCBCAACwQAIAALCQAgACABEJcDCw0AIAAgASAAEJEDa2oLFQAgAEIANwIAIABBCGpBADYCACAACwcAIAAQmgMLBwAgABCbAwsEACAACwoAIAAQyQIoAgALCgAgABDJAhCeAwsEACAACwQAIAALBAAgAAsLACAAIAEgAhClAwsJACAAIAEQpwMLMQEBfyAAEMkCIgIgAi0AC0GAAXEgAUH/AHFyOgALIAAQyQIiACAALQALQf8AcToACwsMACAAIAEtAAA6AAALCwAgASACQQEQqAMLBwAgABCuAwsOACABEMoCGiAAEMoCGgseAAJAIAIQqQNFDQAgACABIAIQqgMPCyAAIAEQqwMLBwAgAEEISwsLACAAIAEgAhCsAwsJACAAIAEQrQMLCwAgACABIAIQ/Q0LCQAgACABEPYNCwQAIAALBwAgABCwAwsEACAACwQAIAALBAAgAAsJACAAIAEQtQMLvwEBAn8jAEEQayIEJAACQCADIAAQtgNLDQACQAJAIAMQtwNFDQAgACADEKMDIAAQnQMhBQwBCyAEQQhqIAAQygIgAxC4A0EBahC5AyAEKAIIIgUgBCgCDBC6AyAAIAUQuwMgACAEKAIMELwDIAAgAxC9AwsCQANAIAEgAkYNASAFIAEQpAMgBUEBaiEFIAFBAWohAQwACwALIARBADoAByAFIARBB2oQpAMgACADEL8CIARBEGokAA8LIAAQvgMACwcAIAEgAGsLGQAgABDNAhC/AyIAIAAQwANBAXZLdkF4agsHACAAQQtJCy0BAX9BCiEBAkAgAEELSQ0AIABBAWoQwwMiACAAQX9qIgAgAEELRhshAQsgAQsZACABIAIQwgMhASAAIAI2AgQgACABNgIACwIACwwAIAAQyQIgATYCAAs6AQF/IAAQyQIiAiACKAIIQYCAgIB4cSABQf////8HcXI2AgggABDJAiIAIAAoAghBgICAgHhyNgIICwwAIAAQyQIgATYCBAsJAEG9DhDBAwALBQAQwAMLBQAQxAMLBgAQtQEACxoAAkAgASAAEL8DTQ0AEMUDAAsgAUEBEMYDCwoAIABBB2pBeHELBABBfwsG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//////8/gyIMQiCIIQ0gBEIwiKdB//8BcSEGAkACQAJAIAJCMIinQf//AXEiB0GBgH5qQYKAfkkNAEEAIQggBkGBgH5qQYGAfksNAQsCQCABUCACQv///////////wCDIg5CgICAgICAwP//AFQgDkKAgICAgIDA//8AURsNACACQoCAgICAgCCEIQsMAgsCQCADUCAEQv///////////wCDIgJCgICAgICAwP//AFQgAkKAgICAgIDA//8AURsNACAEQoCAgICAgCCEIQsgAyEBDAILAkAgASAOQoCAgICAgMD//wCFhEIAUg0AAkAgAyAChFBFDQBCgICAgICA4P//ACELQgAhAQwDCyALQoCAgICAgMD//wCEIQtCACEBDAILAkAgAyACQoCAgICAgMD//wCFhEIAUg0AIAEgDoQhAkIAIQECQCACUEUNAEKAgICAgIDg//8AIQsMAwsgC0KAgICAgIDA//8AhCELDAILAkAgASAOhEIAUg0AQgAhAQwCCwJAIAMgAoRCAFINAEIAIQEMAgtBACEIAkAgDkL///////8/Vg0AIAVB0ABqIAEgDCABIAwgDFAiCBt5IAhBBnStfKciCEFxahC9BEEQIAhrIQggBUHYAGopAwAiDEIgiCENIAUpA1AhAQsgAkL///////8/Vg0AIAVBwABqIAMgCiADIAogClAiCRt5IAlBBnStfKciCUFxahC9BCAIIAlrQRBqIQggBUHIAGopAwAhCiAFKQNAIQMLIANCD4YiDkKAgP7/D4MiAiABQiCIIgR+Ig8gDkIgiCIOIAFC/////w+DIgF+fCIQQiCGIhEgAiABfnwiEiARVK0gAiAMQv////8PgyIMfiITIA4gBH58IhEgA0IxiCAKQg+GIhSEQv////8PgyIDIAF+fCIVIBBCIIggECAPVK1CIIaEfCIQIAIgDUKAgASEIgp+IhYgDiAMfnwiDSAUQiCIQoCAgIAIhCICIAF+fCIPIAMgBH58IhRCIIZ8Ihd8IQEgByAGaiAIakGBgH9qIQYCQAJAIAIgBH4iGCAOIAp+fCIEIBhUrSAEIAMgDH58Ig4gBFStfCACIAp+fCAOIBEgE1StIBUgEVStfHwiBCAOVK18IAMgCn4iAyACIAx+fCICIANUrUIghiACQiCIhHwgBCACQiCGfCICIARUrXwgAiAUQiCIIA0gFlStIA8gDVStfCAUIA9UrXxCIIaEfCIEIAJUrXwgBCAQIBVUrSAXIBBUrXx8IgIgBFStfCIEQoCAgICAgMAAg1ANACAGQQFqIQYMAQsgEkI/iCEDIARCAYYgAkI/iIQhBCACQgGGIAFCP4iEIQIgEkIBhiESIAMgAUIBhoQhAQsCQCAGQf//AUgNACALQoCAgICAgMD//wCEIQtCACEBDAELAkACQCAGQQBKDQACQEEBIAZrIgdB/wBLDQAgBUEwaiASIAEgBkH/AGoiBhC9BCAFQSBqIAIgBCAGEL0EIAVBEGogEiABIAcQwAQgBSACIAQgBxDABCAFKQMgIAUpAxCEIAUpAzAgBUEwakEIaikDAIRCAFKthCESIAVBIGpBCGopAwAgBUEQakEIaikDAIQhASAFQQhqKQMAIQQgBSkDACECDAILQgAhAQwCCyAGrUIwhiAEQv///////z+DhCEECyAEIAuEIQsCQCASUCABQn9VIAFCgICAgICAgICAf1EbDQAgCyACQgF8IgFQrXwhCwwBCwJAIBIgAUKAgICAgICAgIB/hYRCAFENACACIQEMAQsgCyACIAJCAYN8IgEgAlStfCELCyAAIAE3AwAgACALNwMIIAVB4ABqJAALBABBAAsEAEEAC+oKAgR/BH4jAEHwAGsiBSQAIARC////////////AIMhCQJAAkACQCABUCIGIAJC////////////AIMiCkKAgICAgIDAgIB/fEKAgICAgIDAgIB/VCAKUBsNACADQgBSIAlCgICAgICAwICAf3wiC0KAgICAgIDAgIB/ViALQoCAgICAgMCAgH9RGw0BCwJAIAYgCkKAgICAgIDA//8AVCAKQoCAgICAgMD//wBRGw0AIAJCgICAgICAIIQhBCABIQMMAgsCQCADUCAJQoCAgICAgMD//wBUIAlCgICAgICAwP//AFEbDQAgBEKAgICAgIAghCEEDAILAkAgASAKQoCAgICAgMD//wCFhEIAUg0AQoCAgICAgOD//wAgAiADIAGFIAQgAoVCgICAgICAgICAf4WEUCIGGyEEQgAgASAGGyEDDAILIAMgCUKAgICAgIDA//8AhYRQDQECQCABIAqEQgBSDQAgAyAJhEIAUg0CIAMgAYMhAyAEIAKDIQQMAgsgAyAJhFBFDQAgASEDIAIhBAwBCyADIAEgAyABViAJIApWIAkgClEbIgcbIQkgBCACIAcbIgtC////////P4MhCiACIAQgBxsiDEIwiKdB//8BcSEIAkAgC0IwiKdB//8BcSIGDQAgBUHgAGogCSAKIAkgCiAKUCIGG3kgBkEGdK18pyIGQXFqEL0EQRAgBmshBiAFQegAaikDACEKIAUpA2AhCQsgASADIAcbIQMgDEL///////8/gyEBAkAgCA0AIAVB0ABqIAMgASADIAEgAVAiBxt5IAdBBnStfKciB0FxahC9BEEQIAdrIQggBUHYAGopAwAhASAFKQNQIQMLIAFCA4YgA0I9iIRCgICAgICAgASEIQEgCkIDhiAJQj2IhCEMIANCA4YhCiAEIAKFIQMCQCAGIAhGDQACQCAGIAhrIgdB/wBNDQBCACEBQgEhCgwBCyAFQcAAaiAKIAFBgAEgB2sQvQQgBUEwaiAKIAEgBxDABCAFKQMwIAUpA0AgBUHAAGpBCGopAwCEQgBSrYQhCiAFQTBqQQhqKQMAIQELIAxCgICAgICAgASEIQwgCUIDhiEJAkACQCADQn9VDQBCACEDQgAhBCAJIAqFIAwgAYWEUA0CIAkgCn0hAiAMIAF9IAkgClStfSIEQv////////8DVg0BIAVBIGogAiAEIAIgBCAEUCIHG3kgB0EGdK18p0F0aiIHEL0EIAYgB2shBiAFQShqKQMAIQQgBSkDICECDAELIAEgDHwgCiAJfCICIApUrXwiBEKAgICAgICACINQDQAgAkIBiCAEQj+GhCAKQgGDhCECIAZBAWohBiAEQgGIIQQLIAtCgICAgICAgICAf4MhCgJAIAZB//8BSA0AIApCgICAgICAwP//AIQhBEIAIQMMAQtBACEHAkACQCAGQQBMDQAgBiEHDAELIAVBEGogAiAEIAZB/wBqEL0EIAUgAiAEQQEgBmsQwAQgBSkDACAFKQMQIAVBEGpBCGopAwCEQgBSrYQhAiAFQQhqKQMAIQQLIAJCA4ggBEI9hoQhAyAHrUIwhiAEQgOIQv///////z+DhCAKhCEEIAKnQQdxIQYCQAJAAkACQAJAEMIEDgMAAQIDCwJAIAZBBEYNACAEIAMgBkEES618IgogA1StfCEEIAohAwwDCyAEIAMgA0IBg3wiCiADVK18IQQgCiEDDAMLIAQgAyAKQgBSIAZBAEdxrXwiCiADVK18IQQgCiEDDAELIAQgAyAKUCAGQQBHca18IgogA1StfCEEIAohAwsgBkUNAQsQwwQaCyAAIAM3AwAgACAENwMIIAVB8ABqJAAL+gECAn8EfiMAQRBrIgIkACABvSIEQv////////8HgyEFAkACQCAEQjSIQv8PgyIGUA0AAkAgBkL/D1ENACAFQgSIIQcgBUI8hiEFIAZCgPgAfCEGDAILIAVCBIghByAFQjyGIQVC//8BIQYMAQsCQCAFUEUNAEIAIQVCACEHQgAhBgwBCyACIAVCACAEp2dBIHIgBUIgiKdnIAVCgICAgBBUGyIDQTFqEL0EQYz4ACADa60hBiACQQhqKQMAQoCAgICAgMAAhSEHIAIpAwAhBQsgACAFNwMAIAAgBkIwhiAEQoCAgICAgICAgH+DhCAHhDcDCCACQRBqJAAL5gECAX8CfkEBIQQCQCAAQgBSIAFC////////////AIMiBUKAgICAgIDA//8AViAFQoCAgICAgMD//wBRGw0AIAJCAFIgA0L///////////8AgyIGQoCAgICAgMD//wBWIAZCgICAgICAwP//AFEbDQACQCACIACEIAYgBYSEUEUNAEEADwsCQCADIAGDQgBTDQACQCAAIAJUIAEgA1MgASADURtFDQBBfw8LIAAgAoUgASADhYRCAFIPCwJAIAAgAlYgASADVSABIANRG0UNAEF/DwsgACAChSABIAOFhEIAUiEECyAEC9gBAgF/An5BfyEEAkAgAEIAUiABQv///////////wCDIgVCgICAgICAwP//AFYgBUKAgICAgIDA//8AURsNACACQgBSIANC////////////AIMiBkKAgICAgIDA//8AViAGQoCAgICAgMD//wBRGw0AAkAgAiAAhCAGIAWEhFBFDQBBAA8LAkAgAyABg0IAUw0AIAAgAlQgASADUyABIANRGw0BIAAgAoUgASADhYRCAFIPCyAAIAJWIAEgA1UgASADURsNACAAIAKFIAEgA4WEQgBSIQQLIAQLPAAgACABNwMAIAAgBEIwiKdBgIACcSACQoCAgICAgMD//wCDQjCIp3KtQjCGIAJC////////P4OENwMIC3UCAX8CfiMAQRBrIgIkAAJAAkAgAQ0AQgAhA0IAIQQMAQsgAiABrUIAQfAAIAFnIgFBH3NrEL0EIAJBCGopAwBCgICAgICAwACFQZ6AASABa61CMIZ8IQQgAikDACEDCyAAIAM3AwAgACAENwMIIAJBEGokAAtIAQF/IwBBEGsiBSQAIAUgASACIAMgBEKAgICAgICAgIB/hRDEBCAFKQMAIQQgACAFQQhqKQMANwMIIAAgBDcDACAFQRBqJAAL5wIBAX8jAEHQAGsiBCQAAkACQCADQYCAAUgNACAEQSBqIAEgAkIAQoCAgICAgID//wAQwQQgBEEgakEIaikDACECIAQpAyAhAQJAIANB//8BTw0AIANBgYB/aiEDDAILIARBEGogASACQgBCgICAgICAgP//ABDBBCADQf3/AiADQf3/AkkbQYKAfmohAyAEQRBqQQhqKQMAIQIgBCkDECEBDAELIANBgYB/Sg0AIARBwABqIAEgAkIAQoCAgICAgIA5EMEEIARBwABqQQhqKQMAIQIgBCkDQCEBAkAgA0H0gH5NDQAgA0GN/wBqIQMMAQsgBEEwaiABIAJCAEKAgICAgICAORDBBCADQeiBfSADQeiBfUsbQZr+AWohAyAEQTBqQQhqKQMAIQIgBCkDMCEBCyAEIAEgAkIAIANB//8Aaq1CMIYQwQQgACAEQQhqKQMANwMIIAAgBCkDADcDACAEQdAAaiQAC3UBAX4gACAEIAF+IAIgA358IANCIIgiAiABQiCIIgR+fCADQv////8PgyIDIAFC/////w+DIgF+IgVCIIggAyAEfnwiA0IgiHwgA0L/////D4MgAiABfnwiAUIgiHw3AwggACABQiCGIAVC/////w+DhDcDAAvnEAIFfw9+IwBB0AJrIgUkACAEQv///////z+DIQogAkL///////8/gyELIAQgAoVCgICAgICAgICAf4MhDCAEQjCIp0H//wFxIQYCQAJAAkAgAkIwiKdB//8BcSIHQYGAfmpBgoB+SQ0AQQAhCCAGQYGAfmpBgYB+Sw0BCwJAIAFQIAJC////////////AIMiDUKAgICAgIDA//8AVCANQoCAgICAgMD//wBRGw0AIAJCgICAgICAIIQhDAwCCwJAIANQIARC////////////AIMiAkKAgICAgIDA//8AVCACQoCAgICAgMD//wBRGw0AIARCgICAgICAIIQhDCADIQEMAgsCQCABIA1CgICAgICAwP//AIWEQgBSDQACQCADIAJCgICAgICAwP//AIWEUEUNAEIAIQFCgICAgICA4P//ACEMDAMLIAxCgICAgICAwP//AIQhDEIAIQEMAgsCQCADIAJCgICAgICAwP//AIWEQgBSDQBCACEBDAILAkAgASANhEIAUg0AQoCAgICAgOD//wAgDCADIAKEUBshDEIAIQEMAgsCQCADIAKEQgBSDQAgDEKAgICAgIDA//8AhCEMQgAhAQwCC0EAIQgCQCANQv///////z9WDQAgBUHAAmogASALIAEgCyALUCIIG3kgCEEGdK18pyIIQXFqEL0EQRAgCGshCCAFQcgCaikDACELIAUpA8ACIQELIAJC////////P1YNACAFQbACaiADIAogAyAKIApQIgkbeSAJQQZ0rXynIglBcWoQvQQgCSAIakFwaiEIIAVBuAJqKQMAIQogBSkDsAIhAwsgBUGgAmogA0IxiCAKQoCAgICAgMAAhCIOQg+GhCICQgBCgICAgLDmvIL1ACACfSIEQgAQzAQgBUGQAmpCACAFQaACakEIaikDAH1CACAEQgAQzAQgBUGAAmogBSkDkAJCP4ggBUGQAmpBCGopAwBCAYaEIgRCACACQgAQzAQgBUHwAWogBEIAQgAgBUGAAmpBCGopAwB9QgAQzAQgBUHgAWogBSkD8AFCP4ggBUHwAWpBCGopAwBCAYaEIgRCACACQgAQzAQgBUHQAWogBEIAQgAgBUHgAWpBCGopAwB9QgAQzAQgBUHAAWogBSkD0AFCP4ggBUHQAWpBCGopAwBCAYaEIgRCACACQgAQzAQgBUGwAWogBEIAQgAgBUHAAWpBCGopAwB9QgAQzAQgBUGgAWogAkIAIAUpA7ABQj+IIAVBsAFqQQhqKQMAQgGGhEJ/fCIEQgAQzAQgBUGQAWogA0IPhkIAIARCABDMBCAFQfAAaiAEQgBCACAFQaABakEIaikDACAFKQOgASIKIAVBkAFqQQhqKQMAfCICIApUrXwgAkIBVq18fUIAEMwEIAVBgAFqQgEgAn1CACAEQgAQzAQgCCAHIAZraiEGAkACQCAFKQNwIg9CAYYiECAFKQOAAUI/iCAFQYABakEIaikDACIRQgGGhHwiDUKZk398IhJCIIgiAiALQoCAgICAgMAAhCITQgGGIhRCIIgiBH4iFSABQgGGIhZCIIgiCiAFQfAAakEIaikDAEIBhiAPQj+IhCARQj+IfCANIBBUrXwgEiANVK18Qn98Ig9CIIgiDX58IhAgFVStIBAgD0L/////D4MiDyABQj+IIhcgC0IBhoRC/////w+DIgt+fCIRIBBUrXwgDSAEfnwgDyAEfiIVIAsgDX58IhAgFVStQiCGIBBCIIiEfCARIBBCIIZ8IhAgEVStfCAQIBJC/////w+DIhIgC34iFSACIAp+fCIRIBVUrSARIA8gFkL+////D4MiFX58IhggEVStfHwiESAQVK18IBEgEiAEfiIQIBUgDX58IgQgAiALfnwiCyAPIAp+fCINQiCIIAQgEFStIAsgBFStfCANIAtUrXxCIIaEfCIEIBFUrXwgBCAYIAIgFX4iAiASIAp+fCILQiCIIAsgAlStQiCGhHwiAiAYVK0gAiANQiCGfCACVK18fCICIARUrXwiBEL/////////AFYNACAUIBeEIRMgBUHQAGogAiAEIAMgDhDMBCABQjGGIAVB0ABqQQhqKQMAfSAFKQNQIgFCAFKtfSEKIAZB/v8AaiEGQgAgAX0hCwwBCyAFQeAAaiACQgGIIARCP4aEIgIgBEIBiCIEIAMgDhDMBCABQjCGIAVB4ABqQQhqKQMAfSAFKQNgIgtCAFKtfSEKIAZB//8AaiEGQgAgC30hCyABIRYLAkAgBkH//wFIDQAgDEKAgICAgIDA//8AhCEMQgAhAQwBCwJAAkAgBkEBSA0AIApCAYYgC0I/iIQhASAGrUIwhiAEQv///////z+DhCEKIAtCAYYhBAwBCwJAIAZBj39KDQBCACEBDAILIAVBwABqIAIgBEEBIAZrEMAEIAVBMGogFiATIAZB8ABqEL0EIAVBIGogAyAOIAUpA0AiAiAFQcAAakEIaikDACIKEMwEIAVBMGpBCGopAwAgBUEgakEIaikDAEIBhiAFKQMgIgFCP4iEfSAFKQMwIgQgAUIBhiILVK19IQEgBCALfSEECyAFQRBqIAMgDkIDQgAQzAQgBSADIA5CBUIAEMwEIAogAiACQgGDIgsgBHwiBCADViABIAQgC1StfCIBIA5WIAEgDlEbrXwiAyACVK18IgIgAyACQoCAgICAgMD//wBUIAQgBSkDEFYgASAFQRBqQQhqKQMAIgJWIAEgAlEbca18IgIgA1StfCIDIAIgA0KAgICAgIDA//8AVCAEIAUpAwBWIAEgBUEIaikDACIEViABIARRG3GtfCIBIAJUrXwgDIQhDAsgACABNwMAIAAgDDcDCCAFQdACaiQAC0sCAX4CfyABQv///////z+DIQICQAJAIAFCMIinQf//AXEiA0H//wFGDQBBBCEEIAMNAUECQQMgAiAAhFAbDwsgAiAAhFAhBAsgBAvSBgIEfwN+IwBBgAFrIgUkAAJAAkACQCADIARCAEIAEMYERQ0AIAMgBBDOBEUNACACQjCIpyIGQf//AXEiB0H//wFHDQELIAVBEGogASACIAMgBBDBBCAFIAUpAxAiBCAFQRBqQQhqKQMAIgMgBCADEM0EIAVBCGopAwAhAiAFKQMAIQQMAQsCQCABIAJC////////////AIMiCSADIARC////////////AIMiChDGBEEASg0AAkAgASAJIAMgChDGBEUNACABIQQMAgsgBUHwAGogASACQgBCABDBBCAFQfgAaikDACECIAUpA3AhBAwBCyAEQjCIp0H//wFxIQgCQAJAIAdFDQAgASEEDAELIAVB4ABqIAEgCUIAQoCAgICAgMC7wAAQwQQgBUHoAGopAwAiCUIwiKdBiH9qIQcgBSkDYCEECwJAIAgNACAFQdAAaiADIApCAEKAgICAgIDAu8AAEMEEIAVB2ABqKQMAIgpCMIinQYh/aiEIIAUpA1AhAwsgCkL///////8/g0KAgICAgIDAAIQhCyAJQv///////z+DQoCAgICAgMAAhCEJAkAgByAITA0AA0ACQAJAIAkgC30gBCADVK19IgpCAFMNAAJAIAogBCADfSIEhEIAUg0AIAVBIGogASACQgBCABDBBCAFQShqKQMAIQIgBSkDICEEDAULIApCAYYgBEI/iIQhCQwBCyAJQgGGIARCP4iEIQkLIARCAYYhBCAHQX9qIgcgCEoNAAsgCCEHCwJAAkAgCSALfSAEIANUrX0iCkIAWQ0AIAkhCgwBCyAKIAQgA30iBIRCAFINACAFQTBqIAEgAkIAQgAQwQQgBUE4aikDACECIAUpAzAhBAwBCwJAIApC////////P1YNAANAIARCP4ghAyAHQX9qIQcgBEIBhiEEIAMgCkIBhoQiCkKAgICAgIDAAFQNAAsLIAZBgIACcSEIAkAgB0EASg0AIAVBwABqIAQgCkL///////8/gyAHQfgAaiAIcq1CMIaEQgBCgICAgICAwMM/EMEEIAVByABqKQMAIQIgBSkDQCEEDAELIApC////////P4MgByAIcq1CMIaEIQILIAAgBDcDACAAIAI3AwggBUGAAWokAAscACAAIAJC////////////AIM3AwggACABNwMAC5UJAgZ/An4jAEEwayIEJABCACEKAkACQCACQQJLDQAgAkECdCICQcyGAWooAgAhBSACQcCGAWooAgAhBgNAAkACQCABKAIEIgIgASgCaEYNACABIAJBAWo2AgQgAi0AACECDAELIAEQvAQhAgsgAhDSBA0AC0EBIQcCQAJAIAJBVWoOAwABAAELQX9BASACQS1GGyEHAkAgASgCBCICIAEoAmhGDQAgASACQQFqNgIEIAItAAAhAgwBCyABELwEIQILQQAhCAJAAkACQCACQV9xQckARw0AA0AgCEEHRg0CAkACQCABKAIEIgIgASgCaEYNACABIAJBAWo2AgQgAi0AACECDAELIAEQvAQhAgsgCEGECGohCSAIQQFqIQggAkEgciAJLAAARg0ACwsCQCAIQQNGDQAgCEEIRg0BIANFDQIgCEEESQ0CIAhBCEYNAQsCQCABKQNwIgpCAFMNACABIAEoAgRBf2o2AgQLIANFDQAgCEEESQ0AIApCAFMhAgNAAkAgAg0AIAEgASgCBEF/ajYCBAsgCEF/aiIIQQNLDQALCyAEIAeyQwAAgH+UEL4EIARBCGopAwAhCyAEKQMAIQoMAgsCQAJAAkACQAJAAkAgCA0AQQAhCCACQV9xQc4ARw0AA0AgCEECRg0CAkACQCABKAIEIgIgASgCaEYNACABIAJBAWo2AgQgAi0AACECDAELIAEQvAQhAgsgCEGODWohCSAIQQFqIQggAkEgciAJLAAARg0ACwsgCA4EAwEBAAELAkACQCABKAIEIgIgASgCaEYNACABIAJBAWo2AgQgAi0AACECDAELIAEQvAQhAgsCQAJAIAJBKEcNAEEBIQgMAQtCACEKQoCAgICAgOD//wAhCyABKQNwQgBTDQYgASABKAIEQX9qNgIEDAYLA0ACQAJAIAEoAgQiAiABKAJoRg0AIAEgAkEBajYCBCACLQAAIQIMAQsgARC8BCECCyACQb9/aiEJAkACQCACQVBqQQpJDQAgCUEaSQ0AIAJBn39qIQkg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IABC////D4MiAEKAgIAIVCAAQoCAgAhRGw0AIARBAWohBAwBCyAHIABCgICACIWEQgBSDQAgBEEBcSAEaiEECyAEQYCAgARzIAQgBEH///8DSyIDGyEECyACQSBqJAAgA0EXdCABQiCIp0GAgICAeHFyIARyvguQBAIFfwJ+IwBBIGsiAiQAIAFC////////P4MhBwJAAkAgAUIwiEL//wGDIginIgNB/4d/akH9D0sNACAAQjyIIAdCBIaEIQcgA0GAiH9qrSEIAkACQCAAQv//////////D4MiAEKBgICAgICAgAhUDQAgB0IBfCEHDAELIABCgICAgICAgIAIUg0AIAdCAYMgB3whBwtCACAHIAdC/////////wdWIgMbIQAgA60gCHwhBwwBCwJAIAAgB4RQDQAgCEL//wFSDQAgAEI8iCAHQgSGhEKAgICAgICABIQhAEL/DyEHDAELAkAgA0H+hwFNDQBC/w8hB0IAIQAMAQsCQEGA+ABBgfgAIAhQIgQbIgUgA2siBkHwAEwNAEIAIQBCACEHDAELIAJBEGogACAHIAdCgICAgICAwACEIAQbIgdBgAEgBmsQvQQgAiAAIAcgBhDABCACKQMAIgdCPIggAkEIaikDAEIEhoQhAAJAAkAgB0L//////////w+DIAUgA0cgAikDECACQRBqQQhqKQMAhEIAUnGthCIHQoGAgICAgICACFQNACAAQgF8IQAMAQsgB0KAgICAgICAgAhSDQAgAEIBgyAAfCEACyAAQoCAgICAgIAIhSAAIABC/////////wdWIgMbIQAgA60hBwsgAkEgaiQAIAdCNIYgAUKAgICAgICAgIB/g4QgAIS/CxIAAkAgAA0AQQEPCyAAKAIARQvWFQIQfwN+IwBBsAJrIgMkAAJAAkAgACgCTEEATg0AQQEhBAwBCyAAELEBRSEECwJAAkACQCAAKAIEDQAgABC0ARogACgCBEUNAQsCQCABLQAAIgUNAEEAIQYMAgsgA0EQaiEHQgAhE0EAIQYCQAJAAkADQAJAAkAgBUH/AXEiBRDcBEUNAANAIAEiBUEBaiEBIAUtAAEQ3AQNAAsgAEIAELsEA0ACQAJAIAAoAgQiASAAKAJoRg0AIAAgAUEBajYCBCABLQAAIQEMAQsgABC8BCEBCyABENwEDQALIAAoAgQhAQJAIAAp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CwALIAANCiAKRQ0EQQEhDAJAA0AgBCAMQQJ0aigCACIORQ0BIAMgDEEDdGogDiACIAYQ8wRBASELIAxBAWoiDEEKRw0ADAwLAAsCQCAMQQpJDQBBASELDAsLA0AgBCAMQQJ0aigCAA0BQQEhCyAMQQFqIgxBCkYNCwwACwALQRwhFgwHCyAHIAw6ACdBASEUIAghDSAJIRYgFyERDAELIAkhFgsgFCAWIA1rIgEgFCABShsiEiAQQf////8Hc0oNA0E9IRYgEyAQIBJqIg8gEyAPShsiDCAOSg0EIABBICAMIA8gERD3BCAAIBggEBDxBCAAQTAgDCAPIBFBgIAEcxD3BCAAQTAgEiABQQAQ9wQgACANIAEQ8QQgAEEgIAwgDyARQYDAAHMQ9wQgBygCPCEBDAELCwtBACELDAMLQT0hFgsQlgEgFjYCAAtBfyELCyAHQcAAaiQAIAsLGQACQCAALQAAQSBxDQAgASACIAAQtwEaCwt7AQV/QQAhAQJAIAAoAgAiAiwAAEFQaiIDQQlNDQBBAA8LA0BBfyEEAkAgAUHMmbPmAEsNAEF/IAMgAUEKbCIBaiADIAFB/////wdzSxshBAsgACACQQFqIgM2AgAgAiwAASEFIAQhASADIQIgBUFQaiIDQQpJDQALIAQLtgQAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkAgAUF3ag4SAAECBQMEBgcICQoLDA0ODxAREgsgAiACKAIAIgFBBGo2AgAgACABKAIANgIADwsgAiACKAIAIgFBBGo2AgAgACABNAIANwMADwsgAiACKAIAIgFBBGo2AgAgACABNQIANwMADwsgAiACKAIAIgFBBGo2AgAgACABNAIANwMADwsgAiACKAIAIgFBBGo2AgAgACABNQIANwMADwsgAiACKAIAQQdqQXhxIgFBCGo2AgAgACABKQMANwMADwsgAiACKAIAIgFBBGo2AgAgACABMgEANwMADwsgAiACKAIAIgFBBGo2AgAgACABMwEANwMADwsgAiACKAIAIgFBBGo2AgAgACABMAAANwMADwsgAiACKAIAIgFBBGo2AgAgACABMQAANwMADwsgAiACKAIAQQdqQXhxIgFBCGo2AgAgACABKQMANwMADwsgAiACKAIAIgFBBGo2AgAgACABNQIANwMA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ABD6BygCAAsHACAAQQpqCxYAIAAgARDiDSIBQQRqIAIQ3wMaIAELKwEBfyMAQRBrIgMkACADIAE2AgwgACADQQxqIAIQgwghASADQRBqJAAgAQsKACAAEIQIKAIAC4ADAQF/IwBBEGsiCiQAAkACQCAARQ0AIApBBGogARCFCCIBEIYIIAIgCigCBDYAACAKQQRqIAEQhwggCCAKQQRqEMECGiAKQQRqEIkOGiAKQQRqIAEQiAggByAKQQRqEMECGiAKQQRqEIkOGiADIAEQiQg6AAAgBCABEIoIOgAAIApBBGogARCLCCAFIApBBGoQwQIaIApBBGoQiQ4aIApBBGogARCMCCAGIApBBGoQwQIaIApBBGoQiQ4aIAEQjQghAQwBCyAKQQRqIAEQjggiARCPCCACIAooAgQ2AAAgCkEEaiABEJAIIAggCkEEahDBAhogCkEEahCJDhogCkEEaiABEJEIIAcgCkEEahDBAhogCkEEahCJDhogAyABEJIIOgAAIAQgARCTCDoAACAKQQRqIAEQlAggBSAKQQRqEMECGiAKQQRqEIkOGiAKQQRqIAEQlQggBiAKQQRqEMECGiAKQQRqEIkOGiABEJYIIQELIAkgATYCACAKQRBqJAALFgAgACABKAIAEOgBwCABKAIAEJcIGgsHACAALAAACw4AIAAgARCYCDYCACAACwwAIAAgARCZCEEBcwsHACAAKAIACxEAIAAgACgCAEEBajYCACAACw0AIAAQmgggARCYCGsLDAAgAEEAIAFrEJwICwsAIAAgASACEJsIC+QBAQZ/IwBBEGsiAyQAIAAQnQgoAgAhBAJAAkAgAigCACAAEOgHayIFEMADQQF2Tw0AIAVBAXQhBQwBCxDAAyEFCyAFQQEgBUEBSxshBSABKAIAIQYgABDoByEHAkACQCAEQeUARw0AQQAhCAwBCyAAEOgHIQgLAkAgCCAFEJwBIghFDQACQCAEQeUARg0AIAAQnggaCyADQeQANgIEIAAgA0EIaiAIIANBBGoQwAYiBBCfCBogBBDEBhogASAAEOgHIAYgB2tqNgIAIAIgABDoByAFajYCACADQRBqJAAPCxD+DQAL5AEBBn8jAEEQayIDJAAgABCgCCgCACEEAkACQCACKAIAIAAQ7AdrIgUQwANBAXZPDQAgBUEBdCEFDAELEMADIQUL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JAAgAAsKACAAEOMHKAIACwwAIAAgASgCADYCAAsMACAAEOMHIAE2AgQLCgAgABDjBxDjCwsxAQF/IAAQ4wciAiACLQALQYABcSABQf8AcXI6AAsgABDjByIAIAAtAAtB/wBxOgALCwIACx8BAX9BASEBAkAgABCNB0UNACAAEPELQX9qIQELIAELCQAgACABEKwMCx0AIAAQiwcgABCLByAAEPwFQQJ0akEEaiABEK0MCykAIAAgASACIAMgBCAFIAYQqwwgACADIAVrIAZqIgYQvAggACAGEMwHCwIACxwAAkAgABCNB0UNACAAIAEQvAgPCyAAIAEQvggLBwAgABDlCwsrAQF/IwBBEGsiBCQAIAAgBEEPaiADEK4MIgMgASACEK8MIARBEGokACADCwsAIABB2KICEMMFCxEAIAAgASABKAIAKAIsEQIACxEAIAAgASABKAIAKAIgEQIACwsAIAAgARDkCCAACxEAIAAgASABKAIAKAIcEQIACw8AIAAgACgCACgCDBEAAAsPACAAIAAoAgAoAhARAAALEQAgACABIAEoAgAoAhQRAgALEQAgACABIAEoAgAoAhgRAgALDwAgACAAKAIAKAIkEQAACwsAIABB0KICEMMFCxEAIAAgASABKAIAKAIsEQIACxEAIAAgASABKAIAKAIgEQIACxEAIAAgASABKAIAKAIcEQIACw8AIAAgACgCACgCDBEAAAsPACAAIAAoAgAoAhARAAALEQAgACABIAEoAgAoAhQRAgALEQAgACABIAEoAgAoAhgRAgALDwAgACAAKAIAKAIkEQAACxIAIAAgAjYCBCAAIAE2AgAgAAsHACAAKAIACw0AIAAQ3gggARDcCEYLBwAgACgCAAsvAQF/IwBBEGsiAyQAIAAQswwgARCzDCACELMMIANBD2oQtAwhAiADQRBqJAAgAgsyAQF/IwBBEGsiAiQAIAIgACgCADYCDCACQQxqIAEQugwaIAIoAgwhACACQRBqJAAgAAsHACAAEPcICxoBAX8gABD2CCgCACEBIAAQ9ghBADYCACABCyIAIAAgARDiCBDhBiABEOEIKAIAIQEgABD3CCABNgIAIAALzwEBBX8jAEEQayICJAAgABDuCwJAIAAQjQdFDQAgABDGCCAAELoIIAAQ8QsQ7wsLIAEQ/AUhAyABEI0HIQQgACABELsMIAEQ4wchBSAAEOMHIgZBCGogBUEIaigCADYCACAGIAUpAgA3AgAgAUEAEL4IIAEQvQghBSACQQA2AgwgBSACQQxqELsIAkACQCAAIAFGIgUNACAEDQAgASADEL8IDAELIAFBABDMBwsgABCNByEBAkAgBQ0AIAENACAAIAAQjwcQzAcLIAJBEGokAAuCBQEMfyMAQcADayIHJAAgByAFNwMQIAcgBjcDGCAHIAdB0AJqNgLMAiAHQdACakHkAEH4DiAHQRBqEIUFIQggB0HkADYC4AFBACEJIAdB2AFqQQAgB0HgAWoQwAYhCiAHQeQANgLgASAHQdABakEAIAdB4AFqEMAGIQsgB0HgAWohDAJAAkAgCEHkAEkNABDwBSEIIAcgBTcDACAHIAY3AwggB0HMAmogCEH4DiAHEMEGIghBf0YNASAKIAcoAswCEMIGIAsgCBCZARDCBiALQQAQ5ggNASALEOgHIQwLIAdBzAFqIAMQ1gMgB0HMAWoQ3AEiDSAHKALMAiIOIA4gCGogDBDvBRoCQCAIQQFIDQAgBygCzAItAABBLUYhCQsgAiAJIAdBzAFqIAdByAFqIAdBxwFqIAdBxgFqIAdBuAFqEL0CIg8gB0GsAWoQvQIiDiAHQaABahC9AiIQIAdBnAFqEOcIIAdB5AA2AjAgB0EoakEAIAdBMGoQwAYhEQJAAkAgCCAHKAKcASICTA0AIBAQ1AIgCCACa0EBdGogDhDUAmogBygCnAFqQQFqIRIMAQsgEBDUAiAOENQCaiAHKAKcAWpBAmohEgsgB0EwaiECAkAgEkHlAEkNACARIBIQmQEQwgYgERDoByICRQ0BCyACIAdBJGogB0EgaiADENsBIAwgDCAIaiANIAkgB0HIAWogBywAxwEgBywAxgEgDyAOIBAgBygCnAEQ6AggASACIAcoAiQgBygCICADIAQQtQYhCCAREMQGGiAQEIkOGiAOEIkOGiAPEIkOGiAHQcwBahC+BRogCxDEBhogChDEBhogB0HAA2okACAIDwsQ/g0ACwoAIAAQ6QhBAXMLxgMBAX8jAEEQayIKJAACQAJAIABFDQAgAhCFCCECAkACQCABRQ0AIApBBGogAhCGCCADIAooAgQ2AAAgCkEEaiACEIcIIAggCkEEahDBAhogCkEEahCJDhoMAQsgCkEEaiACEOoIIAMgCigCBDYAACAKQQRqIAIQiAggCCAKQQRqEMECGiAKQQRqEIkOGgsgBCACEIkIOgAAIAUgAhCKCDoAACAKQQRqIAIQiwggBiAKQQRqEMECGiAKQQRqEIkOGiAKQQRqIAIQjAggByAKQQRqEMECGiAKQQRqEIkOGiACEI0IIQIMAQsgAhCOCCECAkACQCABRQ0AIApBBGogAhCPCCADIAooAgQ2AAAgCkEEaiACEJAIIAggCkEEahDBAhogCkEEahCJDhoMAQsgCkEEaiACEOsIIAMgCigCBDYAACAKQQRqIAIQkQggCCAKQQRqEMECGiAKQQRqEIkOGgsgBCACEJIIOgAAIAUgAhCTCDoAACAKQQRqIAIQlAggBiAKQQRqEMECGiAKQQRqEIkOGiAKQQRqIAIQlQggByAKQQRqEMECGiAKQQRqEIkOGiACEJYIIQILIAkgAjYCACAKQRBqJAALnwYBCn8jAEEQayIPJAAgAiAANgIAIANBgARxIRBBACERA0ACQCARQQRHDQACQCANENQCQQFNDQAgDyANEOwINgIMIAIgD0EMakEBEO0IIA0Q7gggAigCABDvCDYCAAsCQCADQbABcSISQRBGDQACQCASQSBHDQAgAigCACEACyABIAA2AgALIA9BEGokAA8LAkACQAJAAkACQAJAIAggEWotAAAOBQABAwIEBQsgASACKAIANgIADAQLIAEgAigCADYCACAGQSAQzwMhEiACIAIoAgAiE0EBajYCACATIBI6AAAMAwsgDRDJBQ0CIA1BABDIBS0AACESIAIgAigCACITQQFqNgIAIBMgEjoAAAwCCyAMEMkFIRIgEEUNASASDQEgAiAMEOwIIAwQ7gggAigCABDvCDYCAAwBCyACKAIAIRQgBCAHaiIEIRICQANAIBIgBU8NASAGQcAAIBIsAAAQ3wFFDQEgEkEBaiESDAALAAsgDiETAkAgDkEBSA0AAkADQCASIARNDQEgE0EARg0BIBNBf2ohEyASQX9qIhItAAAhFSACIAIoAgAiFkEBajYCACAWIBU6AAAMAAsACwJAAkAgEw0AQQAhFgwBCyAGQTAQzwMhFgsCQANAIAIgAigCACIVQQFqNgIAIBNBAUgNASAVIBY6AAAgE0F/aiETDAALAAsgFSAJOgAACwJAAkAgEiAERw0AIAZBMBDPAyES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EGokAA8LIAAQ4gwgARDoDBDpDCADIAFBBGoiATYCBAwACwALCQAgAEEBOgAACxAAIAAoAgQgACgCAGtBAnULDAAgACAAKAIAEPsMCwIACzEBAX8jAEEQayIBJAAgASAANgIMIAAgAUEMahChCiAAKAIEIQAgAUEQaiQAIABBf2oLeAECfyMAQRBrIgMkACABEPoJIANBDGogARCBCiEEAkAgAiAAQQhqIgEQ1QlJDQAgASACQQFqEIQKCwJAIAEgAhD5CSgCAEUNACABIAIQ+QkoAgAQhQoaCyAEEIYKIQAgASACEPkJIAA2AgAgBBCCChogA0EQaiQACxQAIAAgARCPCSIBQei+ATYCACABCxQAIAAgARCPCSIBQYi/ATYCACABCzUAIAAgAxCPCRC3CiIDIAI6AAwgAyABNgIIIANB3KoBNgIAAkAgAQ0AIANBkKsBNgIICyADCxcAIAAgARCPCRC3CiIBQci2ATYCACABCxcAIAAgARCPCRDKCiIBQeC3ATYCACABCx8AIAAgARCPCRDKCiIBQZizATYCACABEPAFNgIIIAELFwAgACABEI8JEMoKIgFB9LgBNgIAIAELFwAgACABEI8JEMoKIgFB3LoBNgIAIAELFwAgACABEI8JEMoKIgFB6LkBNgIAIAELFwAgACABEI8JEMoKIgFB0LsBNgIAIAELJgAgACABEI8JIgFBrtgAOwEIIAFByLMBNgIAIAFBDGoQvQIaIAELKQAgACABEI8JIgFCroCAgMAFNwIIIAFB8LMBNgIAIAFBEGoQvQIaIAELFAAgACABEI8JIgFBqL8BNgIAIAELFAAgACABEI8JIgFBoMEBNgIAIAELFAAgACABEI8JIgFB9MIBNgIAIAELFAAgACABEI8JIgFB4MQBNgIAIAELFwAgACABEI8JELYNIgFBxMwBNgIAIAELFwAgACABEI8JELYNIgFB2M0BNgIAIAELFwAgACABEI8JELYNIgFBzM4BNgIAIAELFwAgACABEI8JELYNIgFBwM8BNgIAIAELFwAgACABEI8JELcNIgFBtNABNgIAIAELFwAgACABEI8JELgNIgFB3NEBNgIAIAELFwAgACABEI8JELkNIgFBhNMBNgIAIAELFwAgACABEI8JELoNIgFBrNQBNgIAIAELJwAgACABEI8JIgFBCGoQuw0hACAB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IAM2AgAgAUEEaiEBDAALAAsgAQsdAAJAIAFB/wBLDQAQsQogAUECdGooAgAhAQsgAQsIABCeBSgCAAtFAQF/AkADQCABIAJGDQECQCABKAIAIgNB/wBLDQAQsQogASgCAEECdGooAgAhAwsgASADNgIAIAFBBGohAQwACwALIAELBAAgAQssAAJAA0AgASACRg0BIAMgASwAADYCACADQQRqIQMgAUEBaiEBDAALAAsgAQsOACABIAIgAUGAAUkbwAs5AQF/AkADQCABIAJGDQEgBCABKAIAIgUgAyAFQYABSRs6AAAgBEEBaiEEIAFBBGohAQwACwALIAELBAAgAAsuAQF/IABB3KoBNgIAAkAgACgCCCIBRQ0AIAAtAAxBAUcNACABEPcNCyAAEK4FCwwAIAAQuApBEBD2DQsdAAJAIAFBAEgNABCuCiABQQJ0aigCACEBCyABwAtEAQF/AkADQCABIAJGDQECQCABLAAAIgNBAEgNABCuCiABLAAAQQJ0aigCACEDCyABIAM6AAAgAUEBaiEBDAALAAsgAQsdAAJAIAFBAEgNABCxCiABQQJ0aigCACEBCyABwAtEAQF/AkADQCABIAJGDQECQCABLAAAIgNBAEgNABCxCiABLAAAQQJ0aigCACEDCyABIAM6AAAgAUEBaiEBDAALAAsgAQsEACABCywAAkADQCABIAJGDQEgAyABLQAAOgAAIANBAWohAyABQQFqIQEMAAsACyABCwwAIAIgASABQQBIGws4AQF/AkADQCABIAJGDQEgBCADIAEsAAAiBSAFQQBIGzoAACAEQQFqIQQgAUEBaiEBDAALAAsgAQsMACAAEK4FQQgQ9g0LEgAgBCACNgIAIAcgBTYCAEEDCxIAIAQgAjYCACAHIAU2AgBBAwsLACAEIAI2AgBBAwsEAEEBCwQAQQELOQEBfyMAQRBrIgUkACAFIAQ2AgwgBSADIAJrNgIIIAVBDGogBUEIahDdAigCACEEIAVBEGokACAECwQAQQELBAAgAAsMACAAEI0JQQwQ9g0L7gMBBH8jAEEQayIIJAAgAiEJAkADQAJAIAkgA0cNACADIQkMAgsgCSgCAEUNASAJQQRqIQkMAAsACyAHIAU2AgAgBCACNgIAAkACQANAAkACQCACIANGDQAgBSAGRg0AIAggASkCADcDCEEBIQoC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EIICGiAFIAJBAWoiAjYCCCAFQQxqEIMCGgwACwALIAAgBUEIaiAFQQxqEIkMIAVBEGokAAsJACAAIAEQjQwLCQAgACABEI4MCwwAIAAgASACEIwMGgs4AQF/IwBBEGsiAyQAIAMgARDqAjYCDCADIAIQ6gI2AgggACADQQxqIANBCGoQjwwaIANBEGokAAsEACAACxgAIAAgASgCADYCACAAIAIoAgA2AgQgAAsJACAAIAEQ7QILBAAgAQsYACAAIAEoAgA2AgAgACACKAIANgIEIAALDQAgACABIAIgAxCRDAtpAQF/IwBBIGsiBCQAIARBGGogASACEJIMIARBEGogBEEMaiAEKAIYIAQoAhwgAxCTDBCUDCAEIAEgBCgCEBCVDDYCDCAEIAMgBCgCFBCWDDYCCCAAIARBDGogBEEIahCXDCAEQSBqJAALCwAgACABIAIQmAwLBwAgABCZDAtrAQF/IwBBEGsiBSQAIAUgAjYCCCAFIAQ2AgwCQANAIAIgA0YNASACKAIAIQQgBUEMahC5AiAEELoCGiAFIAJBBGoiAjYCCCAFQQxqELsCGgwACwALIAAgBUEIaiAFQQxqEJcMIAVBEGokAAsJACAAIAEQmwwLCQAgACABEJwMCwwAIAAgASACEJoMGgs4AQF/IwBBEGsiAyQAIAMgARCDAzYCDCADIAIQgwM2AgggACADQQxqIANBCGoQnQwaIANBEGokAAsEACAACxgAIAAgASgCADYCACAAIAIoAgA2AgQgAAsJACAAIAEQhgMLBAAgAQsYACAAIAEoAgA2AgAgACACKAIANgIEIAALFQAgAEIANwIAIABBCGpBADYCACAACwQAIAALBAAgAAtaAQF/IwBBEGsiAyQAIAMgATYCCCADIAA2AgwgAyACNgIEQQAhAQJAIANBA2ogA0EEaiADQQxqEKIMDQAgA0ECaiADQQRqIANBCGoQogwhAQsgA0EQaiQAIAELDQAgASgCACACKAIASQsHACAAEKYMCw4AIAAgAiABIABrEKUMCwwAIAAgASACEOcERQsnAQF/IwBBEGsiASQAIAEgADYCDCABQQxqEKcMIQAgAUEQaiQAIAALBwAgABCoDAsKACAAKAIAEKkMCyoBAX8jAEEQayIBJAAgASAANgIMIAFBDGoQmAgQxAIhACABQRBqJAAgAAsRACAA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AgA2AgAgACACKAIANgIEIAALCQAgACABEKINCwQAIAELAgALCQAgACABELANCwoAIABBDGoQsQ0LNwECfwJAA0AgASAAKAIIRg0BIAAQjA0hAiAAIAAoAghBfGoiAzYCCCACIAMQ6AwQ/AwMAAsACwsHACAAEIQNCwcAIAAQnAULYQEBfyMAQRBrIgIkACACIAA2AgwCQCAAIAFGDQADQCACIAFBfGoiATYCCCAAIAFPDQEgAkEMaiACQQhqELQNIAIgAigCDEEEaiIANgIMIAIoAgghAQwACwALIAJBEGokAAsPACAAKAIAIAEoAgAQtQ0LCQAgACABEMYCCwQAIAALBAAgAAsEACAACwQAIAALBAAgAAsNACAAQZjeATYCACAACw0AIABBvN4BNgIAIAALDAAgABDwBTYCACAACwQAIAALDgAgACABKAIANgIAIAALCAAgABCFChoLBAAgAAsJACAAIAEQxA0LBwAgABDFDQsLACAAIAE2AgAgAAsNACAAKAIAEMYNEMcNCwcAIAAQyQ0LBwAgABDIDQsNACAAKAIAEMoNNgIECwcAIAAoAgALGQEBf0EAQQAoAsSkAkEBaiIANgLEpAIgAAsWACAAIAEQzg0iAUEEaiACEN8DGiABCwcAIAAQzw0LCgAgAEEEahDgAwsOACAAIAEoAgA2AgAgAAsEACAAC14BAn8jAEEQayIDJAACQCACIAAQ/AUiBE0NACAAIAIgBGsQxAgLIAAgAhDFCCADQQA2AgwgASACQQJ0aiADQQxqELsIAkAgAiAETw0AIAAgBBC/CAsgA0EQaiQAIAALCgAgASAAa0EMbQsLACAAIAEgAhCMBQsFABDUDQsIAEGAgICAeAsFABDXDQsFABDYDQsNAEKAgICAgICAgIB/Cw0AQv///////////wALCwAgACABIAIQiQULBQAQ2w0LBgBB//8DCwUAEN0NCwQAQn8LDAAgACABEPAFEKoFCwwAIAAgARDwBRCrBQs9AgF/AX4jAEEQayIDJAAgAyABIAIQ8AUQrAUgAykDACEEIAAgA0EIaikDADcDCCAAIAQ3AwAgA0EQaiQACwoAIAEgAGtBDG0LDgAgACABKAIANgIAIAALBAAgAAsEACAACw4AIAAgASgCADYCACAACwcAIAAQ6A0LCgAgAEEEahDgAwsEACAACwQAIAAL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aWduZWQgaW50AGluaXQAZ2V0AHNoaWZ0X3JpZ2h0X2V4YWN0AE9jdABmbG9hdABTYXQAdWludDY0X3QAYmFuZF9sb3dwYXNzAG9jdCA8IG1ldGEubl9vY3RhdmVzAChpbnQpIG9jdGF2ZXMuc2l6ZSgpID09IG5fb2N0YXZlcwBtYWtlX3pvbmVzAEFwcgB2ZWN0b3IAbW9uZXlfZ2V0IGVycm9yAGFuYWx5emVyAGFjY3VtdWxhdGVfcG93ZXIAZHNfZmlsdGVyAE9jdG9iZXIATm92ZW1iZXIAU2VwdGVtYmVyAERlY2VtYmVyAHVuc2lnbmVkIGNoYXIAaW9zX2Jhc2U6OmNsZWFyAE1hcgBiYW5kX3NjYWxlX2V4cABzeXN0ZW0vbGliL2xpYmN4eGFiaS9zcmMvcHJpdmF0ZV90eXBlaW5mby5jcHAAU2VwACVJOiVNOiVTICVwAChpbnQpIHpvbmVzLnNpemUoKSA9PSB6bm8AbGVuIDw9IG9mZnNldFtpICsgMV0gLSBvAFN1bgBKdW4Ac3RkOjpleGNlcHRpb24ATW9uAG5hbgBKYW4ASnVsAGJvb2wAbGwAQXByaWwARnJpAGJhZF9hcnJheV9uZXdfbGVuZ3RoAGNhbl9jYXRjaABNYXJjaAAuL2dhYm9yYXRvci9nYWJvcmF0b3IuaAAuL2dhYm9yYXRvci9nYXVzc2lhbi5oAC4vZ2Fib3JhdG9yL3Bvb2wuaABBdWcAdW5zaWduZWQgbG9uZwB0ZXJtaW5hdGluZwBzdGQ6OndzdHJpbmcAYmFzaWNfc3RyaW5nAHN0ZDo6c3RyaW5nAHN0ZDo6dTE2c3RyaW5nAHN0ZDo6dTMyc3RyaW5nAGluZgAlLjBMZgAlTGYAZGRhdGEuc2l6ZSgpID49IHBsYW4uZHNwbGFuLnNmdHNpemUAaWkgPj0gMCAmJiBpaSA8IHBsYW4uZmZ0c2l6ZQBwbGFuLmZmdHNpemUgLSBoYWxmX3NpemUgPT0gMyAqIGhhbGZfc2l6ZQBHYWJiZXI6IEluaXRpYWxpemUAdHJ1ZQBUdWUAZmFsc2UAR2FiYmVyOiBtZW1vcnkgcmVsZWFzZQBKdW5lAG1ha2Vfem9uZQBkb3VibGUAbG9nX2ZxX3NjYWxlAGJub19tZXJnZQBhcHBseV90b19zbGljZQBzYW5lX2Ztb2QAJTAqbGxkACUqbGxkACslbGxkACUrLjRsZAB2b2lkAHZhbGlkAGxvY2FsZSBub3Qgc3VwcG9ydGVkAHRlcm1pbmF0ZV9oYW5kbGVyIHVuZXhwZWN0ZWRseSByZXR1cm5lZABHYWJiZXI6IFdBU00gYnJpZGdlIGxvYWRlZABhbmFseXplX3NsaWNlZABXZWQAYWRkACVZLSVtLSVkAHN0ZDo6YmFkX2FsbG9jAERlYwBGZWIAJWEgJWIgJWQgJUg6JU06JVMgJVkAUE9TSVgAJUg6JU06JVMATkFOAFBNAEFNACVIOiVNAExDX0FMTABBU0NJSQBMQU5HAElORgBDAGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PHNob3J0PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzx1bnNpZ25lZCBzaG9ydD4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8aW50PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzx1bnNpZ25lZCBpbnQ+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PGZsb2F0PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzx1aW50OF90PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzxpbnQ4X3Q+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PHVpbnQxNl90PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzxpbnQxNl90PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzx1aW50NjRfdD4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8aW50NjRfdD4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8dWludDMyX3Q+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PGludDMyX3Q+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PGNoYXI+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PHVuc2lnbmVkIGNoYXI+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PHNpZ25lZCBjaGFyPgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzxsb25nPgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzx1bnNpZ25lZCBsb25nPgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzxkb3Vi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AMAEAADABQAAwAYAAMAHAADACAAAwAkAAMAKAADACwAAwAwAAMANAADADgAAwA8AAMAQAADAEQAAwBIAAMATAADAFAAAwBUAAMAWAADAFwAAwBgAAMAZAADAGgAAwBsAAMAcAADAHQAAwB4AAMAfAADAAAAAswEAAMMCAADDAwAAwwQAAMMFAADDBgAAwwcAAMMIAADDCQAAwwoAAMMLAADDDAAAww0AANMOAADDDwAAwwAADLsBAAzDAgAMwwMADMMEAAzbAAAAAKxBAAATAAAATAAAAE0AAAAWAAAAFwAAABgAAAAZAAAAGgAAABsAAABOAAAATwAAAFAAAAAfAAAAIAAAANh5AAC4QQAAGD4AAE5TdDNfXzIxMF9fc3RkaW5idWZJY0VFAAAAAAAQQgAAEwAAAFEAAABSAAAAFgAAABcAAAAYAAAAUwAAABoAAAAbAAAAHAAAAB0AAAAeAAAAVAAAAFUAAADYeQAAHEIAABg+AABOU3QzX18yMTFfX3N0ZG91dGJ1ZkljRUUAAAAAAAAAAHhCAAApAAAAVgAAAFcAAAAsAAAALQAAAC4AAAAvAAAAMAAAADEAAABYAAAAWQAAAFoAAAA1AAAANgAAANh5AACEQgAALD8AAE5TdDNfXzIxMF9fc3RkaW5idWZJd0VFAAAAAADcQgAAKQAAAFsAAABcAAAALAAAAC0AAAAuAAAAXQAAADAAAAAxAAAAMgAAADMAAAA0AAAAXgAAAF8AAADYeQAA6EIAACw/AABOU3QzX18yMTFfX3N0ZG91dGJ1Zkl3RUUAAAAAAAAAAAAAAAAAAAAA0XSeAFedvSqAcFIP//8+JwoAAABkAAAA6AMAABAnAACghgEAQEIPAICWmAAA4fUFGAAAADUAAABxAAAAa////877//+Sv///AAAAAAAAAAD/////////////////////////////////////////////////////////////////AAECAwQFBgcICf////////8KCwwNDg8QERITFBUWFxgZGhscHR4fICEiI////////woLDA0ODxAREhMUFRYXGBkaGxwdHh8gISIj////////////////////////////////////////////////////////////////////////////////////////////////////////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AAA9AAAAPgAAAD8AAABAAAAAQQAAAEIAAABDAAAARAAAAEUAAABGAAAARwAAAEgAAABJAAAASgAAAEsAAABMAAAATQAAAE4AAABPAAAAUAAAAFEAAABSAAAAUwAAAFQAAABVAAAAVgAAAFcAAABYAAAAWQAAAFoAAABbAAAAXAAAAF0AAABeAAAAXwAAAGAAAABBAAAAQgAAAEMAAABEAAAARQAAAEYAAABHAAAASAAAAEkAAABKAAAASwAAAEwAAABNAAAATgAAAE8AAABQAAAAUQAAAFIAAABTAAAAVAAAAFUAAABWAAAAVwAAAFgAAABZAAAAWgAAAHsAAAB8AAAAfQAAAH4AAAB/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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AAAFAAAABQAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAMCAACCAAAAggAAAIIAAACCAAAAggAAAIIAAACCAAAAggAAAIIAAACCAAAAggAAAIIAAACCAAAAggAAAIIAAABCAQAAQgEAAEIBAABCAQAAQgEAAEIBAABCAQAAQgEAAEIBAABCAQAAggAAAIIAAACCAAAAggAAAIIAAACCAAAAggAAACoBAAAqAQAAKgEAACoBAAAqAQAAKgEAACoAAAAqAAAAKgAAACoAAAAqAAAAKgAAACoAAAAqAAAAKgAAACoAAAAqAAAAKgAAACoAAAAqAAAAKgAAACoAAAAqAAAAKgAAACoAAAAqAAAAggAAAIIAAACCAAAAggAAAIIAAACCAAAAMgEAADIBAAAyAQAAMgEAADIBAAAyAQAAMgAAADIAAAAyAAAAMgAAADIAAAAyAAAAMgAAADIAAAAyAAAAMgAAADIAAAAyAAAAMgAAADIAAAAyAAAAMgAAADIAAAAyAAAAMgAAADIAAACCAAAAggAAAIIAAACCAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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AABlAAAAYgAAAAAAAABNAAAAYQAAAHIAAAAAAAAAQQAAAHAAAAByAAAAAAAAAEoAAAB1AAAAbgAAAAAAAABKAAAAdQAAAGwAAAAAAAAAQQAAAHUAAABnAAAAAAAAAFMAAABlAAAAcAAAAAAAAABPAAAAYwAAAHQAAAAAAAAATgAAAG8AAAB2AAAAAAAAAEQAAABlAAAAYwAAAAAAAABBAAAATQAAAAAAAABQAAAATQAAAAAAAAAAAAAAAGQAABABAAARAQAAEgEAABMBAAAUAQAAFQEAABYBAAAAAAAA8GQAACABAAAhAQAAIgEAACMBAAAkAQAAJQEAACYBAAAAAAAAbG8AAGkBAABqAQAAawEAALB5AAB0bwAATlN0M19fMjE0X19zaGFyZWRfY291bnRFAE5vIGVycm9yIGluZm9ybWF0aW9uAElsbGVnYWwgYnl0ZSBzZXF1ZW5jZQBEb21haW4gZXJyb3IAUmVzdWx0IG5vdCByZXByZXNlbnRhYmxlAE5vdCBhIHR0eQBQZXJtaXNzaW9uIGRlbmllZABPcGVyYXRpb24gbm90IHBlcm1pdHRlZABObyBzdWNoIGZpbGUgb3IgZGlyZWN0b3J5AE5vIHN1Y2ggcHJvY2VzcwBGaWxlIGV4aXN0cwBWYWx1ZSB0b28gbGFyZ2UgZm9yIGRhdGEgdHlwZQBObyBzcGFjZSBsZWZ0IG9uIGRldmljZQBPdXQgb2YgbWVtb3J5AFJlc291cmNlIGJ1c3kASW50ZXJydXB0ZWQgc3lzdGVtIGNhbGwAUmVzb3VyY2UgdGVtcG9yYXJpbHkgdW5hdmFpbGFibGUASW52YWxpZCBzZWVrAENyb3NzLWRldmljZSBsaW5rAFJlYWQtb25seSBmaWxlIHN5c3RlbQBEaXJlY3Rvcnkgbm90IGVtcHR5AENvbm5lY3Rpb24gcmVzZXQgYnkgcGVlcgBPcGVyYXRpb24gdGltZWQgb3V0AENvbm5lY3Rpb24gcmVmdXNlZABIb3N0IGlzIGRvd24ASG9zdCBpcyB1bnJlYWNoYWJsZQBBZGRyZXNzIGluIHVzZQBCcm9rZW4gcGlwZQBJL08gZXJyb3IATm8gc3VjaCBkZXZpY2Ugb3IgYWRkcmVzcwBCbG9jayBkZXZpY2UgcmVxdWlyZWQATm8gc3VjaCBkZXZpY2UATm90IGEgZGlyZWN0b3J5AElzIGEgZGlyZWN0b3J5AFRleHQgZmlsZSBidXN5AEV4ZWMgZm9ybWF0IGVycm9yAEludmFsaWQgYXJndW1lbnQAQXJndW1lbnQgbGlzdCB0b28gbG9uZwBTeW1ib2xpYyBsaW5rIGxvb3AARmlsZW5hbWUgdG9vIGxvbmcAVG9vIG1hbnkgb3BlbiBmaWxlcyBpbiBzeXN0ZW0ATm8gZmlsZSBkZXNjcmlwdG9ycyBhdmFpbGFibGUAQmFkIGZpbGUgZGVzY3JpcHRvcgBObyBjaGlsZCBwcm9jZXNzAEJhZCBhZGRyZXNzAEZpbGUgdG9vIGxhcmdlAFRvbyBtYW55IGxpbmtzAE5vIGxvY2tzIGF2YWlsYWJsZQBSZXNvdXJjZSBkZWFkbG9jayB3b3VsZCBvY2N1cgBTdGF0ZSBub3QgcmVjb3ZlcmFibGUAUHJldmlvdXMgb3duZXIgZGllZABPcGVyYXRpb24gY2FuY2VsZWQARnVuY3Rpb24gbm90IGltcGxlbWVudGVkAE5vIG1lc3NhZ2Ugb2YgZGVzaXJlZCB0eXBlAElkZW50aWZpZXIgcmVtb3ZlZABEZXZpY2Ugbm90IGEgc3RyZWFtAE5vIGRhdGEgYXZhaWxhYmxlAERldmljZSB0aW1lb3V0AE91dCBvZiBzdHJlYW1zIHJlc291cmNlcwBMaW5rIGhhcyBiZWVuIHNldmVyZWQAUHJvdG9jb2wgZXJyb3IAQmFkIG1lc3NhZ2UARmlsZSBkZXNjcmlwdG9yIGluIGJhZCBzdGF0ZQBOb3QgYSBzb2NrZXQARGVzdGluYXRpb24gYWRkcmVzcyByZXF1aXJlZABNZXNzYWdlIHRvbyBsYXJnZQBQcm90b2NvbCB3cm9uZyB0eXBlIGZvciBzb2NrZXQAUHJvdG9jb2wgbm90IGF2YWlsYWJsZQBQcm90b2NvbCBub3Qgc3VwcG9ydGVkAFNvY2tldCB0eXBlIG5vdCBzdXBwb3J0ZWQATm90IHN1cHBvcnRlZABQcm90b2NvbCBmYW1pbHkgbm90IHN1cHBvcnRlZABBZGRyZXNzIGZhbWlseSBub3Qgc3VwcG9ydGVkIGJ5IHByb3RvY29sAEFkZHJlc3Mgbm90IGF2YWlsYWJsZQBOZXR3b3JrIGlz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YXRvcklEc0VFRUUAAACweQAAgHwAAE5TdDNfXzIxMmJhc2ljX3N0cmluZ0lEaU5TXzExY2hhcl90cmFpdHNJRGlFRU5TXzlhbGxvY2F0b3JJRGlFRUVFAAAAsHkAAMx8AABOMTBlbXNjcmlwdGVuM3ZhbEUAALB5AADofAAATjEwZW1zY3JpcHRlbjExbWVtb3J5X3ZpZXdJY0VFAACweQAAEH0AAE4xMGVtc2NyaXB0ZW4xMW1lbW9yeV92aWV3SWFFRQAAsHkAADh9AABOMTBlbXNjcmlwdGVuMTFtZW1vcnlfdmlld0loRUUAALB5AABgfQAATjEwZW1zY3JpcHRlbjExbWVtb3J5X3ZpZXdJc0VFAACweQAAiH0AAE4xMGVtc2NyaXB0ZW4xMW1lbW9yeV92aWV3SXRFRQAAsHkAALB9AABOMTBlbXNjcmlwdGVuMTFtZW1vcnlfdmlld0lpRUUAALB5AADYfQAATjEwZW1zY3JpcHRlbjExbWVtb3J5X3ZpZXdJakVFAACweQAAAH4AAE4xMGVtc2NyaXB0ZW4xMW1lbW9yeV92aWV3SWxFRQAAsHkAACh+AABOMTBlbXNjcmlwdGVuMTFtZW1vcnlfdmlld0ltRUUAALB5AABQfgAATjEwZW1zY3JpcHRlbjExbWVtb3J5X3ZpZXdJeEVFAACweQAAeH4AAE4xMGVtc2NyaXB0ZW4xMW1lbW9yeV92aWV3SXlFRQAAsHkAAKB+AABOMTBlbXNjcmlwdGVuMTFtZW1vcnlfdmlld0lmRUUAALB5AADIfgAATjEwZW1zY3JpcHRlbjExbWVtb3J5X3ZpZXdJZEVFAABB6P0BC+ADcJgBAAAAAAAJAAAAAAAAAAAAAABFAAAAAAAAAAAAAAAAAAAAAAAAAEYAAAAAAAAARwAAAEiDAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAABIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABJAAAASgAAAFiHAAAABAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAA/////woAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAfwAAAAAAAAUAAAAAAAAAAAAAAEUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEkAAABHAAAAYIsAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAD//////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABiAAAAlbS8lZC8leQAAAAglSDolTTolUwAAAAhsAQAAAEkPdGFyZ2V0X2ZlYXR1cmVzBCsPbXV0YWJsZS1nbG9iYWxzKwhzaWduLWV4dCsPcmVmZXJlbmNlLXR5cGVzKwptdWx0aXZhbHVl';
    return f;
}

var wasmBinaryFile;

function getBinarySync(file) {
  if (file == wasmBinaryFile && wasmBinary) {
    return new Uint8Array(wasmBinary);
  }
  var binary = tryParseAsDataURI(file);
  if (binary) {
    return binary;
  }
  if (readBinary) {
    return readBinary(file);
  }
  throw 'sync fetching of the wasm failed: you can preload it to Module["wasmBinary"] manually, or emcc.py will do that for you when generating HTML (but not JS)';
}

async function getWasmBinary(binaryFile) {

  // Otherwise, getBinarySync should be able to get it synchronously
  return getBinarySync(binaryFile);
}

function instantiateSync(file, info) {
  var module;
  var binary = getBinarySync(file);
  module = new WebAssembly.Module(binary);
  var instance = new WebAssembly.Instance(module, info);
  return [instance, module];
}

function getWasmImports() {
  // prepare imports
  return {
    'env': wasmImports,
    'wasi_snapshot_preview1': wasmImports,
  }
}

// Create the wasm instance.
// Receives the wasm imports, returns the exports.
 function createWasm() {
  // Load the wasm module and create an instance of using native support in the JS engine.
  // handle a generated wasm instance, receiving its exports and
  // performing other necessary setup
  /** @param {WebAssembly.Module=} module*/
  function receiveInstance(instance, module) {
    wasmExports = instance.exports;

    

    wasmMemory = wasmExports['memory'];
    
    assert(wasmMemory, 'memory not found in wasm exports');
    updateMemoryViews();

    addOnInit(wasmExports['__wasm_call_ctors']);

    removeRunDependency('wasm-instantiate');
    return wasmExports;
  }
  // wait for the pthread pool (if any)
  addRunDependency('wasm-instantiate');

  // Prefer streaming instantiation if available.

  var info = getWasmImports();

  // User shell pages can write their own Module.instantiateWasm = function(imports, successCallback) callback
  // to manually instantiate the Wasm module themselves. This allows pages to
  // run the instantiation parallel to any other async startup actions they are
  // performing.
  // Also pthreads and wasm workers initialize the wasm instance through this
  // path.
  if (Module['instantiateWasm']) {
    try {
      return Module['instantiateWasm'](info, receiveInstance);
    } catch(e) {
      err(`Module.instantiateWasm callback failed with error: ${e}`);
        // If instantiation fails, reject the module ready promise.
        readyPromiseReject(e);
    }
  }

  wasmBinaryFile ??= findWasmBinary();

  var result = instantiateSync(wasmBinaryFile, info);
  // TODO: Due to Closure regression https://github.com/google/closure-compiler/issues/3193,
  // the above line no longer optimizes out down to the following line.
  // When the regression is fixed, we can remove this if/else.
  return receiveInstance(result[0]);
}

// Globals used by JS i64 conversions (see makeSetValue)
var tempDouble;
var tempI64;

// include: runtime_debug.js
// Endianness check
(() => {
  var h16 = new Int16Array(1);
  var h8 = new Int8Array(h16.buffer);
  h16[0] = 0x6373;
  if (h8[0] !== 0x73 || h8[1] !== 0x63) throw 'Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)';
})();

if (Module['ENVIRONMENT']) {
  throw new Error('Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)');
}

function legacyModuleProp(prop, newName, incoming=true) {
  if (!Object.getOwnPropertyDescriptor(Module, prop)) {
    Object.defineProperty(Module, prop, {
      configurable: true,
      get() {
        let extra = incoming ? ' (the initial value can be provided on Module, but after startup the value is only looked for on a local variable of that name)' : '';
        abort(`\`Module.${prop}\` has been replaced by \`${newName}\`` + extra);

      }
    });
  }
}

function ignoredModuleProp(prop) {
  if (Object.getOwnPropertyDescriptor(Module, prop)) {
    abort(`\`Module.${prop}\` was supplied but \`${prop}\` not included in INCOMING_MODULE_JS_API`);
  }
}

// forcing the filesystem exports a few things by default
function isExportedByForceFilesystem(name) {
  return name === 'FS_createPath' ||
         name === 'FS_createDataFile' ||
         name === 'FS_createPreloadedFile' ||
         name === 'FS_unlink' ||
         name === 'addRunDependency' ||
         // The old FS has some functionality that WasmFS lacks.
         name === 'FS_createLazyFile' ||
         name === 'FS_createDevice' ||
         name === 'removeRunDependency';
}

/**
 * Intercept access to a global symbol.  This enables us to give informative
 * warnings/errors when folks attempt to use symbols they did not include in
 * their build, or no symbols that no longer exist.
 */
function hookGlobalSymbolAccess(sym, func) {
  // In MODULARIZE mode the generated code runs inside a function scope and not
  // the global scope, and JavaScript does not provide access to function scopes
  // so we cannot dynamically modify the scrope using `defineProperty` in this
  // case.
  //
  // In this mode we simply ignore requests for `hookGlobalSymbolAccess`. Since
  // this is a debug-only feature, skipping it is not major issue.
}

function missingGlobal(sym, msg) {
  hookGlobalSymbolAccess(sym, () => {
    warnOnce(`\`${sym}\` is not longer defined by emscripten. ${msg}`);
  });
}

missingGlobal('buffer', 'Please use HEAP8.buffer or wasmMemory.buffer');
missingGlobal('asm', 'Please use wasmExports instead');

function missingLibrarySymbol(sym) {
  hookGlobalSymbolAccess(sym, () => {
    // Can't `abort()` here because it would break code that does runtime
    // checks.  e.g. `if (typeof SDL === 'undefined')`.
    var msg = `\`${sym}\` is a library symbol and not included by default; add it to your library.js __deps or to DEFAULT_LIBRARY_FUNCS_TO_INCLUDE on the command line`;
    // DEFAULT_LIBRARY_FUNCS_TO_INCLUDE requires the name as it appears in
    // library.js, which means $name for a JS name with no prefix, or name
    // for a JS name like _name.
    var librarySymbol = sym;
    if (!librarySymbol.startsWith('_')) {
      librarySymbol = '$' + sym;
    }
    msg += ` (e.g. -sDEFAULT_LIBRARY_FUNCS_TO_INCLUDE='${librarySymbol}')`;
    if (isExportedByForceFilesystem(sym)) {
      msg += '. Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you';
    }
    warnOnce(msg);
  });

  // Any symbol that is not included from the JS library is also (by definition)
  // not exported on the Module object.
  unexportedRuntimeSymbol(sym);
}

function unexportedRuntimeSymbol(sym) {
  if (!Object.getOwnPropertyDescriptor(Module, sym)) {
    Object.defineProperty(Module, sym, {
      configurable: true,
      get() {
        var msg = `'${sym}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;
        if (isExportedByForceFilesystem(sym)) {
          msg += '. Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you';
        }
        abort(msg);
      }
    });
  }
}

// Used by XXXXX_DEBUG settings to output debug messages.
function dbg(...args) {
  // TODO(sbc): Make this configurable somehow.  Its not always convenient for
  // logging to show up as warnings.
  console.warn(...args);
}
// end include: runtime_debug.js
// === Body ===
// end include: preamble.js


  class ExitStatus {
      name = 'ExitStatus';
      constructor(status) {
        this.message = `Program terminated with exit(${status})`;
        this.status = status;
      }
    }

  var callRuntimeCallbacks = (callbacks) => {
      while (callbacks.length > 0) {
        // Pass the module as the first argument.
        callbacks.shift()(Module);
      }
    };

  
    /**
     * @param {number} ptr
     * @param {string} type
     */
  function getValue(ptr, type = 'i8') {
    if (type.endsWith('*')) type = '*';
    switch (type) {
      case 'i1': return HEAP8[ptr];
      case 'i8': return HEAP8[ptr];
      case 'i16': return HEAP16[((ptr)>>1)];
      case 'i32': return HEAP32[((ptr)>>2)];
      case 'i64': abort('to do getValue(i64) use WASM_BIGINT');
      case 'float': return HEAPF32[((ptr)>>2)];
      case 'double': return HEAPF64[((ptr)>>3)];
      case '*': return HEAPU32[((ptr)>>2)];
      default: abort(`invalid type for getValue: ${type}`);
    }
  }

  var noExitRuntime = Module['noExitRuntime'] || true;

  var ptrToString = (ptr) => {
      assert(typeof ptr === 'number');
      // With CAN_ADDRESS_2GB or MEMORY64, pointers are already unsigned.
      ptr >>>= 0;
      return '0x' + ptr.toString(16).padStart(8, '0');
    };

  
    /**
     * @param {number} ptr
     * @param {number} value
     * @param {string} type
     */
  function setValue(ptr, value, type = 'i8') {
    if (type.endsWith('*')) type = '*';
    switch (type) {
      case 'i1': HEAP8[ptr] = value; break;
      case 'i8': HEAP8[ptr] = value; break;
      case 'i16': HEAP16[((ptr)>>1)] = value; break;
      case 'i32': HEAP32[((ptr)>>2)] = value; break;
      case 'i64': abort('to do setValue(i64) use WASM_BIGINT');
      case 'float': HEAPF32[((ptr)>>2)] = value; break;
      case 'double': HEAPF64[((ptr)>>3)] = value; break;
      case '*': HEAPU32[((ptr)>>2)] = value; break;
      default: abort(`invalid type for setValue: ${type}`);
    }
  }

  var stackRestore = (val) => __emscripten_stack_restore(val);

  var stackSave = () => _emscripten_stack_get_current();

  var warnOnce = (text) => {
      warnOnce.shown ||= {};
      if (!warnOnce.shown[text]) {
        warnOnce.shown[text] = 1;
        err(text);
      }
    };

  var UTF8Decoder = typeof TextDecoder != 'undefined' ? new TextDecoder() : undefined;
  
    /**
     * Given a pointer 'idx' to a null-terminated UTF8-encoded string in the given
     * array that contains uint8 values, returns a copy of that string as a
     * Javascript String object.
     * heapOrArray is either a regular array, or a JavaScript typed array view.
     * @param {number=} idx
     * @param {number=} maxBytesToRead
     * @return {string}
     */
  var UTF8ArrayToString = (heapOrArray, idx = 0, maxBytesToRead = NaN) => {
      var endIdx = idx + maxBytesToRead;
      var endPtr = idx;
      // TextDecoder needs to know the byte length in advance, it doesn't stop on
      // null terminator by itself.  Also, use the length info to avoid running tiny
      // strings through TextDecoder, since .subarray() allocates garbage.
      // (As a tiny code save trick, compare endPtr against endIdx using a negation,
      // so that undefined/NaN means Infinity)
      while (heapOrArray[endPtr] && !(endPtr >= endIdx)) ++endPtr;
  
      if (endPtr - idx > 16 && heapOrArray.buffer && UTF8Decoder) {
        return UTF8Decoder.decode(heapOrArray.subarray(idx, endPtr));
      }
      var str = '';
      // If building with TextDecoder, we have already computed the string length
      // above, so test loop end condition against that
      while (idx < endPtr) {
        // For UTF8 byte structure, see:
        // http://en.wikipedia.org/wiki/UTF-8#Description
        // https://www.ietf.org/rfc/rfc2279.txt
        // https://tools.ietf.org/html/rfc3629
        var u0 = heapOrArray[idx++];
        if (!(u0 & 0x80)) { str += String.fromCharCode(u0); continue; }
        var u1 = heapOrArray[idx++] & 63;
        if ((u0 & 0xE0) == 0xC0) { str += String.fromCharCode(((u0 & 31) << 6) | u1); continue; }
        var u2 = heapOrArray[idx++] & 63;
        if ((u0 & 0xF0) == 0xE0) {
          u0 = ((u0 & 15) << 12) | (u1 << 6) | u2;
        } else {
          if ((u0 & 0xF8) != 0xF0) warnOnce('Invalid UTF-8 leading byte ' + ptrToString(u0) + ' encountered when deserializing a UTF-8 string in wasm memory to a JS string!');
          u0 = ((u0 & 7) << 18) | (u1 << 12) | (u2 << 6) | (heapOrArray[idx++] & 63);
        }
  
        if (u0 < 0x10000) {
          str += String.fromCharCode(u0);
        } else {
          var ch = u0 - 0x10000;
          str += String.fromCharCode(0xD800 | (ch >> 10), 0xDC00 | (ch & 0x3FF));
        }
      }
      return str;
    };
  
    /**
     * Given a pointer 'ptr' to a null-terminated UTF8-encoded string in the
     * emscripten HEAP, returns a copy of that string as a Javascript String object.
     *
     * @param {number} ptr
     * @param {number=} maxBytesToRead - An optional length that specifies the
     *   maximum number of bytes to read. You can omit this parameter to scan the
     *   string until the first 0 byte. If maxBytesToRead is passed, and the string
     *   at [ptr, ptr+maxBytesToReadr[ contains a null byte in the middle, then the
     *   string will cut short at that byte index (i.e. maxBytesToRead will not
     *   produce a string of exact length [ptr, ptr+maxBytesToRead[) N.B. mixing
     *   frequent uses of UTF8ToString() with and without maxBytesToRead may throw
     *   JS JIT optimizations off, so it is worth to consider consistently using one
     * @return {string}
     */
  var UTF8ToString = (ptr, maxBytesToRead) => {
      assert(typeof ptr == 'number', `UTF8ToString expects a number (got ${typeof ptr})`);
      return ptr ? UTF8ArrayToString(HEAPU8, ptr, maxBytesToRead) : '';
    };
  var ___assert_fail = (condition, filename, line, func) =>
      abort(`Assertion failed: ${UTF8ToString(condition)}, at: ` + [filename ? UTF8ToString(filename) : 'unknown filename', line, func ? UTF8ToString(func) : 'unknown function']);

  class ExceptionInfo {
      // excPtr - Thrown object pointer to wrap. Metadata pointer is calculated from it.
      constructor(excPtr) {
        this.excPtr = excPtr;
        this.ptr = excPtr - 24;
      }
  
      set_type(type) {
        HEAPU32[(((this.ptr)+(4))>>2)] = type;
      }
  
      get_type() {
        return HEAPU32[(((this.ptr)+(4))>>2)];
      }
  
      set_destructor(destructor) {
        HEAPU32[(((this.ptr)+(8))>>2)] = destructor;
      }
  
      get_destructor() {
        return HEAPU32[(((this.ptr)+(8))>>2)];
      }
  
      set_caught(caught) {
        caught = caught ? 1 : 0;
        HEAP8[(this.ptr)+(12)] = caught;
      }
  
      get_caught() {
        return HEAP8[(this.ptr)+(12)] != 0;
      }
  
      set_rethrown(rethrown) {
        rethrown = rethrown ? 1 : 0;
        HEAP8[(this.ptr)+(13)] = rethrown;
      }
  
      get_rethrown() {
        return HEAP8[(this.ptr)+(13)] != 0;
      }
  
      // Initialize native structure fields. Should be called once after allocated.
      init(type, destructor) {
        this.set_adjusted_ptr(0);
        this.set_type(type);
        this.set_destructor(destructor);
      }
  
      set_adjusted_ptr(adjustedPtr) {
        HEAPU32[(((this.ptr)+(16))>>2)] = adjustedPtr;
      }
  
      get_adjusted_ptr() {
        return HEAPU32[(((this.ptr)+(16))>>2)];
      }
    }
  
  var exceptionLast = 0;
  
  var uncaughtExceptionCount = 0;
  var ___cxa_throw = (ptr, type, destructor) => {
      var info = new ExceptionInfo(ptr);
      // Initialize ExceptionInfo content after it was allocated in __cxa_allocate_exception.
      info.init(type, destructor);
      exceptionLast = ptr;
      uncaughtExceptionCount++;
      assert(false, 'Exception thrown, but exception catching is not enabled. Compile with -sNO_DISABLE_EXCEPTION_CATCHING or -sEXCEPTION_CATCHING_ALLOWED=[..] to catch.');
    };

  var __abort_js = () =>
      abort('native code called abort()');

  var __embind_register_bigint = (primitiveType, name, size, minRange, maxRange) => {};

  var embind_init_charCodes = () => {
      var codes = new Array(256);
      for (var i = 0; i < 256; ++i) {
          codes[i] = String.fromCharCode(i);
      }
      embind_charCodes = codes;
    };
  var embind_charCodes;
  var readLatin1String = (ptr) => {
      var ret = "";
      var c = ptr;
      while (HEAPU8[c]) {
          ret += embind_charCodes[HEAPU8[c++]];
      }
      return ret;
    };
  
  var awaitingDependencies = {
  };
  
  var registeredTypes = {
  };
  
  var typeDependencies = {
  };
  
  var BindingError;
  var throwBindingError = (message) => { throw new BindingError(message); };
  
  
  
  
  var InternalError;
  var throwInternalError = (message) => { throw new InternalError(message); };
  var whenDependentTypesAreResolved = (myTypes, dependentTypes, getTypeConverters) => {
      myTypes.forEach((type) => typeDependencies[type] = dependentTypes);
  
      function onComplete(typeConverters) {
        var myTypeConverters = getTypeConverters(typeConverters);
        if (myTypeConverters.length !== myTypes.length) {
          throwInternalError('Mismatched type converter count');
        }
        for (var i = 0; i < myTypes.length; ++i) {
          registerType(myTypes[i], myTypeConverters[i]);
        }
      }
  
      var typeConverters = new Array(dependentTypes.length);
      var unregisteredTypes = [];
      var registered = 0;
      dependentTypes.forEach((dt, i) => {
        if (registeredTypes.hasOwnProperty(dt)) {
          typeConverters[i] = registeredTypes[dt];
        } else {
          unregisteredTypes.push(dt);
          if (!awaitingDependencies.hasOwnProperty(dt)) {
            awaitingDependencies[dt] = [];
          }
          awaitingDependencies[dt].push(() => {
            typeConverters[i] = registeredTypes[dt];
            ++registered;
            if (registered === unregisteredTypes.length) {
              onComplete(typeConverters);
            }
          });
        }
      });
      if (0 === unregisteredTypes.length) {
        onComplete(typeConverters);
      }
    };
  /** @param {Object=} options */
  function sharedRegisterType(rawType, registeredInstance, options = {}) {
      var name = registeredInstance.name;
      if (!rawType) {
        throwBindingError(`type "${name}" must have a positive integer typeid pointer`);
      }
      if (registeredTypes.hasOwnProperty(rawType)) {
        if (options.ignoreDuplicateRegistrations) {
          return;
        } else {
          throwBindingError(`Cannot register type '${name}' twice`);
        }
      }
  
      registeredTypes[rawType] = registeredInstance;
      delete typeDependencies[rawType];
  
      if (awaitingDependencies.hasOwnProperty(rawType)) {
        var callbacks = awaitingDependencies[rawType];
        delete awaitingDependencies[rawType];
        callbacks.forEach((cb) => cb());
      }
    }
  /** @param {Object=} options */
  function registerType(rawType, registeredInstance, options = {}) {
      if (registeredInstance.argPackAdvance === undefined) {
        throw new TypeError('registerType registeredInstance requires argPackAdvance');
      }
      return sharedRegisterType(rawType, registeredInstance, options);
    }
  
  var GenericWireTypeSize = 8;
  /** @suppress {globalThis} */
  var __embind_register_bool = (rawType, name, trueValue, falseValue) => {
      name = readLatin1String(name);
      registerType(rawType, {
          name,
          'fromWireType': function(wt) {
              // ambiguous emscripten ABI: sometimes return values are
              // true or false, and sometimes integers (0 or 1)
              return !!wt;
          },
          'toWireType': function(destructors, o) {
              return o ? trueValue : falseValue;
          },
          argPackAdvance: GenericWireTypeSize,
          'readValueFromPointer': function(pointer) {
              return this['fromWireType'](HEAPU8[pointer]);
          },
          destructorFunction: null, // This type does not need a destructor
      });
    };

  
  var emval_freelist = [];
  
  var emval_handles = [];
  var __emval_decref = (handle) => {
      if (handle > 9 && 0 === --emval_handles[handle + 1]) {
        assert(emval_handles[handle] !== undefined, `Decref for unallocated handle.`);
        emval_handles[handle] = undefined;
        emval_freelist.push(handle);
      }
    };
  
  
  
  
  
  var count_emval_handles = () => {
      return emval_handles.length / 2 - 5 - emval_freelist.length;
    };
  
  var init_emval = () => {
      // reserve 0 and some special values. These never get de-allocated.
      emval_handles.push(
        0, 1,
        undefined, 1,
        null, 1,
        true, 1,
        false, 1,
      );
      assert(emval_handles.length === 5 * 2);
      Module['count_emval_handles'] = count_emval_handles;
    };
  var Emval = {
  toValue:(handle) => {
        if (!handle) {
            throwBindingError('Cannot use deleted val. handle = ' + handle);
        }
        // handle 2 is supposed to be `undefined`.
        assert(handle === 2 || emval_handles[handle] !== undefined && handle % 2 === 0, `invalid handle: ${handle}`);
        return emval_handles[handle];
      },
  toHandle:(value) => {
        switch (value) {
          case undefined: return 2;
          case null: return 4;
          case true: return 6;
          case false: return 8;
          default:{
            const handle = emval_freelist.pop() || emval_handles.length;
            emval_handles[handle] = value;
            emval_handles[handle + 1] = 1;
            return handle;
          }
        }
      },
  };
  
  /** @suppress {globalThis} */
  function readPointer(pointer) {
      return this['fromWireType'](HEAPU32[((pointer)>>2)]);
    }
  
  var EmValType = {
      name: 'emscripten::val',
      'fromWireType': (handle) => {
        var rv = Emval.toValue(handle);
        __emval_decref(handle);
        return rv;
      },
      'toWireType': (destructors, value) => Emval.toHandle(value),
      argPackAdvance: GenericWireTypeSize,
      'readValueFromPointer': readPointer,
      destructorFunction: null, // This type does not need a destructor
  
      // TODO: do we need a deleteObject here?  write a test where
      // emval is passed into JS via an interface
    };
  var __embind_register_emval = (rawType) => registerType(rawType, EmValType);

  var embindRepr = (v) => {
      if (v === null) {
          return 'null';
      }
      var t = typeof v;
      if (t === 'object' || t === 'array' || t === 'function') {
          return v.toString();
      } else {
          return '' + v;
      }
    };
  
  var floatReadValueFromPointer = (name, width) => {
      switch (width) {
          case 4: return function(pointer) {
              return this['fromWireType'](HEAPF32[((pointer)>>2)]);
          };
          case 8: return function(pointer) {
              return this['fromWireType'](HEAPF64[((pointer)>>3)]);
          };
          default:
              throw new TypeError(`invalid float width (${width}): ${name}`);
      }
    };
  
  
  var __embind_register_float = (rawType, name, size) => {
      name = readLatin1String(name);
      registerType(rawType, {
        name,
        'fromWireType': (value) => value,
        'toWireType': (destructors, value) => {
          if (typeof value != "number" && typeof value != "boolean") {
            throw new TypeError(`Cannot convert ${embindRepr(value)} to ${this.name}`);
          }
          // The VM will perform JS to Wasm value conversion, according to the spec:
          // https://www.w3.org/TR/wasm-js-api-1/#towebassemblyvalue
          return value;
        },
        argPackAdvance: GenericWireTypeSize,
        'readValueFromPointer': floatReadValueFromPointer(name, size),
        destructorFunction: null, // This type does not need a destructor
      });
    };

  
  var integerReadValueFromPointer = (name, width, signed) => {
      // integers are quite common, so generate very specialized functions
      switch (width) {
          case 1: return signed ?
              (pointer) => HEAP8[pointer] :
              (pointer) => HEAPU8[pointer];
          case 2: return signed ?
              (pointer) => HEAP16[((pointer)>>1)] :
              (pointer) => HEAPU16[((pointer)>>1)]
          case 4: return signed ?
              (pointer) => HEAP32[((pointer)>>2)] :
              (pointer) => HEAPU32[((pointer)>>2)]
          default:
              throw new TypeError(`invalid integer width (${width}): ${name}`);
      }
    };
  
  
  /** @suppress {globalThis} */
  var __embind_register_integer = (primitiveType, name, size, minRange, maxRange) => {
      name = readLatin1String(name);
      // LLVM doesn't have signed and unsigned 32-bit types, so u32 literals come
      // out as 'i32 -1'. Always treat those as max u32.
      if (maxRange === -1) {
        maxRange = 4294967295;
      }
  
      var fromWireType = (value) => value;
  
      if (minRange === 0) {
        var bitshift = 32 - 8*size;
        fromWireType = (value) => (value << bitshift) >>> bitshift;
      }
  
      var isUnsignedType = (name.includes('unsigned'));
      var checkAssertions = (value, toTypeName) => {
        if (typeof value != "number" && typeof value != "boolean") {
          throw new TypeError(`Cannot convert "${embindRepr(value)}" to ${toTypeName}`);
        }
        if (value < minRange || value > maxRange) {
          throw new TypeError(`Passing a number "${embindRepr(value)}" from JS side to C/C++ side to an argument of type "${name}", which is outside the valid range [${minRange}, ${maxRange}]!`);
        }
      }
      var toWireType;
      if (isUnsignedType) {
        toWireType = function(destructors, value) {
          checkAssertions(value, this.name);
          return value >>> 0;
        }
      } else {
        toWireType = function(destructors, value) {
          checkAssertions(value, this.name);
          // The VM will perform JS to Wasm value conversion, according to the spec:
          // https://www.w3.org/TR/wasm-js-api-1/#towebassemblyvalue
          return value;
        }
      }
      registerType(primitiveType, {
        name,
        'fromWireType': fromWireType,
        'toWireType': toWireType,
        argPackAdvance: GenericWireTypeSize,
        'readValueFromPointer': integerReadValueFromPointer(name, size, minRange !== 0),
        destructorFunction: null, // This type does not need a destructor
      });
    };

  
  var __embind_register_memory_view = (rawType, dataTypeIndex, name) => {
      var typeMapping = [
        Int8Array,
        Uint8Array,
        Int16Array,
        Uint16Array,
        Int32Array,
        Uint32Array,
        Float32Array,
        Float64Array,
      ];
  
      var TA = typeMapping[dataTypeIndex];
  
      function decodeMemoryView(handle) {
        var size = HEAPU32[((handle)>>2)];
        var data = HEAPU32[(((handle)+(4))>>2)];
        return new TA(HEAP8.buffer, data, size);
      }
  
      name = readLatin1String(name);
      registerType(rawType, {
        name,
        'fromWireType': decodeMemoryView,
        argPackAdvance: GenericWireTypeSize,
        'readValueFromPointer': decodeMemoryView,
      }, {
        ignoreDuplicateRegistrations: true,
      });
    };

  
  
  
  
  var stringToUTF8Array = (str, heap, outIdx, maxBytesToWrite) => {
      assert(typeof str === 'string', `stringToUTF8Array expects a string (got ${typeof str})`);
      // Parameter maxBytesToWrite is not optional. Negative values, 0, null,
      // undefined and false each don't write out any bytes.
      if (!(maxBytesToWrite > 0))
        return 0;
  
      var startIdx = outIdx;
      var endIdx = outIdx + maxBytesToWrite - 1; // -1 for string null terminator.
      for (var i = 0; i < str.length; ++i) {
        // Gotcha: charCodeAt returns a 16-bit word that is a UTF-16 encoded code
        // unit, not a Unicode code point of the character! So decode
        // UTF16->UTF32->UTF8.
        // See http://unicode.org/faq/utf_bom.html#utf16-3
        // For UTF8 byte structure, see http://en.wikipedia.org/wiki/UTF-8#Description
        // and https://www.ietf.org/rfc/rfc2279.txt
        // and https://tools.ietf.org/html/rfc3629
        var u = str.charCodeAt(i); // possibly a lead surrogate
        if (u >= 0xD800 && u <= 0xDFFF) {
          var u1 = str.charCodeAt(++i);
          u = 0x10000 + ((u & 0x3FF) << 10) | (u1 & 0x3FF);
        }
        if (u <= 0x7F) {
          if (outIdx >= endIdx) break;
          heap[outIdx++] = u;
        } else if (u <= 0x7FF) {
          if (outIdx + 1 >= endIdx) break;
          heap[outIdx++] = 0xC0 | (u >> 6);
          heap[outIdx++] = 0x80 | (u & 63);
        } else if (u <= 0xFFFF) {
          if (outIdx + 2 >= endIdx) break;
          heap[outIdx++] = 0xE0 | (u >> 12);
          heap[outIdx++] = 0x80 | ((u >> 6) & 63);
          heap[outIdx++] = 0x80 | (u & 63);
        } else {
          if (outIdx + 3 >= endIdx) break;
          if (u > 0x10FFFF) warnOnce('Invalid Unicode code point ' + ptrToString(u) + ' encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).');
          heap[outIdx++] = 0xF0 | (u >> 18);
          heap[outIdx++] = 0x80 | ((u >> 12) & 63);
          heap[outIdx++] = 0x80 | ((u >> 6) & 63);
          heap[outIdx++] = 0x80 | (u & 63);
        }
      }
      // Null-terminate the pointer to the buffer.
      heap[outIdx] = 0;
      return outIdx - startIdx;
    };
  var stringToUTF8 = (str, outPtr, maxBytesToWrite) => {
      assert(typeof maxBytesToWrite == 'number', 'stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!');
      return stringToUTF8Array(str, HEAPU8, outPtr, maxBytesToWrite);
    };
  
  var lengthBytesUTF8 = (str) => {
      var len = 0;
      for (var i = 0; i < str.length; ++i) {
        // Gotcha: charCodeAt returns a 16-bit word that is a UTF-16 encoded code
        // unit, not a Unicode code point of the character! So decode
        // UTF16->UTF32->UTF8.
        // See http://unicode.org/faq/utf_bom.html#utf16-3
        var c = str.charCodeAt(i); // possibly a lead surrogate
        if (c <= 0x7F) {
          len++;
        } else if (c <= 0x7FF) {
          len += 2;
        } else if (c >= 0xD800 && c <= 0xDFFF) {
          len += 4; ++i;
        } else {
          len += 3;
        }
      }
      return len;
    };
  
  
  
  var __embind_register_std_string = (rawType, name) => {
      name = readLatin1String(name);
      var stdStringIsUTF8
      = true;
  
      registerType(rawType, {
        name,
        // For some method names we use string keys here since they are part of
        // the public/external API and/or used by the runtime-generated code.
        'fromWireType'(value) {
          var length = HEAPU32[((value)>>2)];
          var payload = value + 4;
  
          var str;
          if (stdStringIsUTF8) {
            var decodeStartPtr = payload;
            // Looping here to support possible embedded '0' bytes
            for (var i = 0; i <= length; ++i) {
              var currentBytePtr = payload + i;
              if (i == length || HEAPU8[currentBytePtr] == 0) {
                var maxRead = currentBytePtr - decodeStartPtr;
                var stringSegment = UTF8ToString(decodeStartPtr, maxRead);
                if (str === undefined) {
                  str = stringSegment;
                } else {
                  str += String.fromCharCode(0);
                  str += stringSegment;
                }
                decodeStartPtr = currentBytePtr + 1;
              }
            }
          } else {
            var a = new Array(length);
            for (var i = 0; i < length; ++i) {
              a[i] = String.fromCharCode(HEAPU8[payload + i]);
            }
            str = a.join('');
          }
  
          _free(value);
  
          return str;
        },
        'toWireType'(destructors, value) {
          if (value instanceof ArrayBuffer) {
            value = new Uint8Array(value);
          }
  
          var length;
          var valueIsOfTypeString = (typeof value == 'string');
  
          if (!(valueIsOfTypeString || value instanceof Uint8Array || value instanceof Uint8ClampedArray || value instanceof Int8Array)) {
            throwBindingError('Cannot pass non-string to std::string');
          }
          if (stdStringIsUTF8 && valueIsOfTypeString) {
            length = lengthBytesUTF8(value);
          } else {
            length = value.length;
          }
  
          // assumes POINTER_SIZE alignment
          var base = _malloc(4 + length + 1);
          var ptr = base + 4;
          HEAPU32[((base)>>2)] = length;
          if (stdStringIsUTF8 && valueIsOfTypeString) {
            stringToUTF8(value, ptr, length + 1);
          } else {
            if (valueIsOfTypeString) {
              for (var i = 0; i < length; ++i) {
                var charCode = value.charCodeAt(i);
                if (charCode > 255) {
                  _free(ptr);
                  throwBindingError('String has UTF-16 code units that do not fit in 8 bits');
                }
                HEAPU8[ptr + i] = charCode;
              }
            } else {
              for (var i = 0; i < length; ++i) {
                HEAPU8[ptr + i] = value[i];
              }
            }
          }
  
          if (destructors !== null) {
            destructors.push(_free, base);
          }
          return base;
        },
        argPackAdvance: GenericWireTypeSize,
        'readValueFromPointer': readPointer,
        destructorFunction(ptr) {
          _free(ptr);
        },
      });
    };

  
  
  
  var UTF16Decoder = typeof TextDecoder != 'undefined' ? new TextDecoder('utf-16le') : undefined;;
  var UTF16ToString = (ptr, maxBytesToRead) => {
      assert(ptr % 2 == 0, 'Pointer passed to UTF16ToString must be aligned to two bytes!');
      var endPtr = ptr;
      // TextDecoder needs to know the byte length in advance, it doesn't stop on
      // null terminator by itself.
      // Also, use the length info to avoid running tiny strings through
      // TextDecoder, since .subarray() allocates garbage.
      var idx = endPtr >> 1;
      var maxIdx = idx + maxBytesToRead / 2;
      // If maxBytesToRead is not passed explicitly, it will be undefined, and this
      // will always evaluate to true. This saves on code size.
      while (!(idx >= maxIdx) && HEAPU16[idx]) ++idx;
      endPtr = idx << 1;
  
      if (endPtr - ptr > 32 && UTF16Decoder)
        return UTF16Decoder.decode(HEAPU8.subarray(ptr, endPtr));
  
      // Fallback: decode without UTF16Decoder
      var str = '';
  
      // If maxBytesToRead is not passed explicitly, it will be undefined, and the
      // for-loop's condition will always evaluate to true. The loop is then
      // terminated on the first null char.
      for (var i = 0; !(i >= maxBytesToRead / 2); ++i) {
        var codeUnit = HEAP16[(((ptr)+(i*2))>>1)];
        if (codeUnit == 0) break;
        // fromCharCode constructs a character from a UTF-16 code unit, so we can
        // pass the UTF16 string right through.
        str += String.fromCharCode(codeUnit);
      }
  
      return str;
    };
  
  var stringToUTF16 = (str, outPtr, maxBytesToWrite) => {
      assert(outPtr % 2 == 0, 'Pointer passed to stringToUTF16 must be aligned to two bytes!');
      assert(typeof maxBytesToWrite == 'number', 'stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!');
      // Backwards compatibility: if max bytes is not specified, assume unsafe unbounded write is allowed.
      maxBytesToWrite ??= 0x7FFFFFFF;
      if (maxBytesToWrite < 2) return 0;
      maxBytesToWrite -= 2; // Null terminator.
      var startPtr = outPtr;
      var numCharsToWrite = (maxBytesToWrite < str.length*2) ? (maxBytesToWrite / 2) : str.length;
      for (var i = 0; i < numCharsToWrite; ++i) {
        // charCodeAt returns a UTF-16 encoded code unit, so it can be directly written to the HEAP.
        var codeUnit = str.charCodeAt(i); // possibly a lead surrogate
        HEAP16[((outPtr)>>1)] = codeUnit;
        outPtr += 2;
      }
      // Null-terminate the pointer to the HEAP.
      HEAP16[((outPtr)>>1)] = 0;
      return outPtr - startPtr;
    };
  
  var lengthBytesUTF16 = (str) => str.length*2;
  
  var UTF32ToString = (ptr, maxBytesToRead) => {
      assert(ptr % 4 == 0, 'Pointer passed to UTF32ToString must be aligned to four bytes!');
      var i = 0;
  
      var str = '';
      // If maxBytesToRead is not passed explicitly, it will be undefined, and this
      // will always evaluate to true. This saves on code size.
      while (!(i >= maxBytesToRead / 4)) {
        var utf32 = HEAP32[(((ptr)+(i*4))>>2)];
        if (utf32 == 0) break;
        ++i;
        // Gotcha: fromCharCode constructs a character from a UTF-16 encoded code (pair), not from a Unicode code point! So encode the code point to UTF-16 for constructing.
        // See http://unicode.org/faq/utf_bom.html#utf16-3
        if (utf32 >= 0x10000) {
          var ch = utf32 - 0x10000;
          str += String.fromCharCode(0xD800 | (ch >> 10), 0xDC00 | (ch & 0x3FF));
        } else {
          str += String.fromCharCode(utf32);
        }
      }
      return str;
    };
  
  var stringToUTF32 = (str, outPtr, maxBytesToWrite) => {
      assert(outPtr % 4 == 0, 'Pointer passed to stringToUTF32 must be aligned to four bytes!');
      assert(typeof maxBytesToWrite == 'number', 'stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!');
      // Backwards compatibility: if max bytes is not specified, assume unsafe unbounded write is allowed.
      maxBytesToWrite ??= 0x7FFFFFFF;
      if (maxBytesToWrite < 4) return 0;
      var startPtr = outPtr;
      var endPtr = startPtr + maxBytesToWrite - 4;
      for (var i = 0; i < str.length; ++i) {
        // Gotcha: charCodeAt returns a 16-bit word that is a UTF-16 encoded code unit, not a Unicode code point of the character! We must decode the string to UTF-32 to the heap.
        // See http://unicode.org/faq/utf_bom.html#utf16-3
        var codeUnit = str.charCodeAt(i); // possibly a lead surrogate
        if (codeUnit >= 0xD800 && codeUnit <= 0xDFFF) {
          var trailSurrogate = str.charCodeAt(++i);
          codeUnit = 0x10000 + ((codeUnit & 0x3FF) << 10) | (trailSurrogate & 0x3FF);
        }
        HEAP32[((outPtr)>>2)] = codeUnit;
        outPtr += 4;
        if (outPtr + 4 > endPtr) break;
      }
      // Null-terminate the pointer to the HEAP.
      HEAP32[((outPtr)>>2)] = 0;
      return outPtr - startPtr;
    };
  
  var lengthBytesUTF32 = (str) => {
      var len = 0;
      for (var i = 0; i < str.length; ++i) {
        // Gotcha: charCodeAt returns a 16-bit word that is a UTF-16 encoded code unit, not a Unicode code point of the character! We must decode the string to UTF-32 to the heap.
        // See http://unicode.org/faq/utf_bom.html#utf16-3
        var codeUnit = str.charCodeAt(i);
        if (codeUnit >= 0xD800 && codeUnit <= 0xDFFF) ++i; // possibly a lead surrogate, so skip over the tail surrogate.
        len += 4;
      }
  
      return len;
    };
  var __embind_register_std_wstring = (rawType, charSize, name) => {
      name = readLatin1String(name);
      var decodeString, encodeString, readCharAt, lengthBytesUTF;
      if (charSize === 2) {
        decodeString = UTF16ToString;
        encodeString = stringToUTF16;
        lengthBytesUTF = lengthBytesUTF16;
        readCharAt = (pointer) => HEAPU16[((pointer)>>1)];
      } else if (charSize === 4) {
        decodeString = UTF32ToString;
        encodeString = stringToUTF32;
        lengthBytesUTF = lengthBytesUTF32;
        readCharAt = (pointer) => HEAPU32[((pointer)>>2)];
      }
      registerType(rawType, {
        name,
        'fromWireType': (value) => {
          // Code mostly taken from _embind_register_std_string fromWireType
          var length = HEAPU32[((value)>>2)];
          var str;
  
          var decodeStartPtr = value + 4;
          // Looping here to support possible embedded '0' bytes
          for (var i = 0; i <= length; ++i) {
            var currentBytePtr = value + 4 + i * charSize;
            if (i == length || readCharAt(currentBytePtr) == 0) {
              var maxReadBytes = currentBytePtr - decodeStartPtr;
              var stringSegment = decodeString(decodeStartPtr, maxReadBytes);
              if (str === undefined) {
                str = stringSegment;
              } else {
                str += String.fromCharCode(0);
                str += stringSegment;
              }
              decodeStartPtr = currentBytePtr + charSize;
            }
          }
  
          _free(value);
  
          return str;
        },
        'toWireType': (destructors, value) => {
          if (!(typeof value == 'string')) {
            throwBindingError(`Cannot pass non-string to C++ string type ${name}`);
          }
  
          // assumes POINTER_SIZE alignment
          var length = lengthBytesUTF(value);
          var ptr = _malloc(4 + length + charSize);
          HEAPU32[((ptr)>>2)] = length / charSize;
  
          encodeString(value, ptr + 4, length + charSize);
  
          if (destructors !== null) {
            destructors.push(_free, ptr);
          }
          return ptr;
        },
        argPackAdvance: GenericWireTypeSize,
        'readValueFromPointer': readPointer,
        destructorFunction(ptr) {
          _free(ptr);
        }
      });
    };

  
  var __embind_register_void = (rawType, name) => {
      name = readLatin1String(name);
      registerType(rawType, {
        isVoid: true, // void return values can be optimized out sometimes
        name,
        argPackAdvance: 0,
        'fromWireType': () => undefined,
        // TODO: assert if anything else is given?
        'toWireType': (destructors, o) => undefined,
      });
    };

  var __emscripten_memcpy_js = (dest, src, num) => HEAPU8.copyWithin(dest, src, src + num);

  
  var __tzset_js = (timezone, daylight, std_name, dst_name) => {
      // TODO: Use (malleable) environment variables instead of system settings.
      var currentYear = new Date().getFullYear();
      var winter = new Date(currentYear, 0, 1);
      var summer = new Date(currentYear, 6, 1);
      var winterOffset = winter.getTimezoneOffset();
      var summerOffset = summer.getTimezoneOffset();
  
      // Local standard timezone offset. Local standard time is not adjusted for
      // daylight savings.  This code uses the fact that getTimezoneOffset returns
      // a greater value during Standard Time versus Daylight Saving Time (DST).
      // Thus it determines the expected output during Standard Time, and it
      // compares whether the output of the given date the same (Standard) or less
      // (DST).
      var stdTimezoneOffset = Math.max(winterOffset, summerOffset);
  
      // timezone is specified as seconds west of UTC ("The external variable
      // `timezone` shall be set to the difference, in seconds, between
      // Coordinated Universal Time (UTC) and local standard time."), the same
      // as returned by stdTimezoneOffset.
      // See http://pubs.opengroup.org/onlinepubs/009695399/functions/tzset.html
      HEAPU32[((timezone)>>2)] = stdTimezoneOffset * 60;
  
      HEAP32[((daylight)>>2)] = Number(winterOffset != summerOffset);
  
      var extractZone = (timezoneOffset) => {
        // Why inverse sign?
        // Read here https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getTimezoneOffset
        var sign = timezoneOffset >= 0 ? "-" : "+";
  
        var absOffset = Math.abs(timezoneOffset)
        var hours = String(Math.floor(absOffset / 60)).padStart(2, "0");
        var minutes = String(absOffset % 60).padStart(2, "0");
  
        return `UTC${sign}${hours}${minutes}`;
      }
  
      var winterName = extractZone(winterOffset);
      var summerName = extractZone(summerOffset);
      assert(winterName);
      assert(summerName);
      assert(lengthBytesUTF8(winterName) <= 16, `timezone name truncated to fit in TZNAME_MAX (${winterName})`);
      assert(lengthBytesUTF8(summerName) <= 16, `timezone name truncated to fit in TZNAME_MAX (${summerName})`);
      if (summerOffset < winterOffset) {
        // Northern hemisphere
        stringToUTF8(winterName, std_name, 17);
        stringToUTF8(summerName, dst_name, 17);
      } else {
        stringToUTF8(winterName, dst_name, 17);
        stringToUTF8(summerName, std_name, 17);
      }
    };

  var getHeapMax = () =>
      // Stay one Wasm page short of 4GB: while e.g. Chrome is able to allocate
      // full 4GB Wasm memories, the size will wrap back to 0 bytes in Wasm side
      // for any code that deals with heap sizes, which would require special
      // casing all heap size related code to treat 0 specially.
      2147483648;
  
  var alignMemory = (size, alignment) => {
      assert(alignment, "alignment argument is required");
      return Math.ceil(size / alignment) * alignment;
    };
  
  var growMemory = (size) => {
      var b = wasmMemory.buffer;
      var pages = ((size - b.byteLength + 65535) / 65536) | 0;
      try {
        // round size grow request up to wasm page size (fixed 64KB per spec)
        wasmMemory.grow(pages); // .grow() takes a delta compared to the previous size
        updateMemoryViews();
        return 1 /*success*/;
      } catch(e) {
        err(`growMemory: Attempted to grow heap from ${b.byteLength} bytes to ${size} bytes, but got error: ${e}`);
      }
      // implicit 0 return to save code size (caller will cast "undefined" into 0
      // anyhow)
    };
  var _emscripten_resize_heap = (requestedSize) => {
      var oldSize = HEAPU8.length;
      // With CAN_ADDRESS_2GB or MEMORY64, pointers are already unsigned.
      requestedSize >>>= 0;
      // With multithreaded builds, races can happen (another thread might increase the size
      // in between), so return a failure, and let the caller retry.
      assert(requestedSize > oldSize);
  
      // Memory resize rules:
      // 1.  Always increase heap size to at least the requested size, rounded up
      //     to next page multiple.
      // 2a. If MEMORY_GROWTH_LINEAR_STEP == -1, excessively resize the heap
      //     geometrically: increase the heap size according to
      //     MEMORY_GROWTH_GEOMETRIC_STEP factor (default +20%), At most
      //     overreserve by MEMORY_GROWTH_GEOMETRIC_CAP bytes (default 96MB).
      // 2b. If MEMORY_GROWTH_LINEAR_STEP != -1, excessively resize the heap
      //     linearly: increase the heap size by at least
      //     MEMORY_GROWTH_LINEAR_STEP bytes.
      // 3.  Max size for the heap is capped at 2048MB-WASM_PAGE_SIZE, or by
      //     MAXIMUM_MEMORY, or by ASAN limit, depending on which is smallest
      // 4.  If we were unable to allocate as much memory, it may be due to
      //     over-eager decision to excessively reserve due to (3) above.
      //     Hence if an allocation fails, cut down on the amount of excess
      //     growth, in an attempt to succeed to perform a smaller allocation.
  
      // A limit is set for how much we can grow. We should not exceed that
      // (the wasm binary specifies it, so if we tried, we'd fail anyhow).
      var maxHeapSize = getHeapMax();
      if (requestedSize > maxHeapSize) {
        err(`Cannot enlarge memory, requested ${requestedSize} bytes, but the limit is ${maxHeapSize} bytes!`);
        return false;
      }
  
      // Loop through potential heap size increases. If we attempt a too eager
      // reservation that fails, cut down on the attempted size and reserve a
      // smaller bump instead. (max 3 times, chosen somewhat arbitrarily)
      for (var cutDown = 1; cutDown <= 4; cutDown *= 2) {
        var overGrownHeapSize = oldSize * (1 + 0.2 / cutDown); // ensure geometric growth
        // but limit overreserving (default to capping at +96MB overgrowth at most)
        overGrownHeapSize = Math.min(overGrownHeapSize, requestedSize + 100663296 );
  
        var newSize = Math.min(maxHeapSize, alignMemory(Math.max(requestedSize, overGrownHeapSize), 65536));
  
        var replacement = growMemory(newSize);
        if (replacement) {
  
          return true;
        }
      }
      err(`Failed to grow the heap from ${oldSize} bytes to ${newSize} bytes, not enough memory!`);
      return false;
    };

  var ENV = {
  };
  
  var getExecutableName = () => thisProgram || './this.program';
  var getEnvStrings = () => {
      if (!getEnvStrings.strings) {
        // Default values.
        // Browser language detection #8751
        var lang = ((typeof navigator == 'object' && navigator.languages && navigator.languages[0]) || 'C').replace('-', '_') + '.UTF-8';
        var env = {
          'USER': 'web_user',
          'LOGNAME': 'web_user',
          'PATH': '/',
          'PWD': '/',
          'HOME': '/home/web_user',
          'LANG': lang,
          '_': getExecutableName()
        };
        // Apply the user-provided values, if any.
        for (var x in ENV) {
          // x is a key in ENV; if ENV[x] is undefined, that means it was
          // explicitly set to be so. We allow user code to do that to
          // force variables with default values to remain unset.
          if (ENV[x] === undefined) delete env[x];
          else env[x] = ENV[x];
        }
        var strings = [];
        for (var x in env) {
          strings.push(`${x}=${env[x]}`);
        }
        getEnvStrings.strings = strings;
      }
      return getEnvStrings.strings;
    };
  
  var stringToAscii = (str, buffer) => {
      for (var i = 0; i < str.length; ++i) {
        assert(str.charCodeAt(i) === (str.charCodeAt(i) & 0xff));
        HEAP8[buffer++] = str.charCodeAt(i);
      }
      // Null-terminate the string
      HEAP8[buffer] = 0;
    };
  var _environ_get = (__environ, environ_buf) => {
      var bufSize = 0;
      getEnvStrings().forEach((string, i) => {
        var ptr = environ_buf + bufSize;
        HEAPU32[(((__environ)+(i*4))>>2)] = ptr;
        stringToAscii(string, ptr);
        bufSize += string.length + 1;
      });
      return 0;
    };

  var _environ_sizes_get = (penviron_count, penviron_buf_size) => {
      var strings = getEnvStrings();
      HEAPU32[((penviron_count)>>2)] = strings.length;
      var bufSize = 0;
      strings.forEach((string) => bufSize += string.length + 1);
      HEAPU32[((penviron_buf_size)>>2)] = bufSize;
      return 0;
    };

  var PATH = {
  isAbs:(path) => path.charAt(0) === '/',
  splitPath:(filename) => {
        var splitPathRe = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;
        return splitPathRe.exec(filename).slice(1);
      },
  normalizeArray:(parts, allowAboveRoot) => {
        // if the path tries to go above the root, `up` ends up > 0
        var up = 0;
        for (var i = parts.length - 1; i >= 0; i--) {
          var last = parts[i];
          if (last === '.') {
            parts.splice(i, 1);
          } else if (last === '..') {
            parts.splice(i, 1);
            up++;
          } else if (up) {
            parts.splice(i, 1);
            up--;
          }
        }
        // if the path is allowed to go above the root, restore leading ..s
        if (allowAboveRoot) {
          for (; up; up--) {
            parts.unshift('..');
          }
        }
        return parts;
      },
  normalize:(path) => {
        var isAbsolute = PATH.isAbs(path),
            trailingSlash = path.substr(-1) === '/';
        // Normalize the path
        path = PATH.normalizeArray(path.split('/').filter((p) => !!p), !isAbsolute).join('/');
        if (!path && !isAbsolute) {
          path = '.';
        }
        if (path && trailingSlash) {
          path += '/';
        }
        return (isAbsolute ? '/' : '') + path;
      },
  dirname:(path) => {
        var result = PATH.splitPath(path),
            root = result[0],
            dir = result[1];
        if (!root && !dir) {
          // No dirname whatsoever
          return '.';
        }
        if (dir) {
          // It has a dirname, strip trailing slash
          dir = dir.substr(0, dir.length - 1);
        }
        return root + dir;
      },
  basename:(path) => {
        // EMSCRIPTEN return '/'' for '/', not an empty string
        if (path === '/') return '/';
        path = PATH.normalize(path);
        path = path.replace(/\/$/, "");
        var lastSlash = path.lastIndexOf('/');
        if (lastSlash === -1) return path;
        return path.substr(lastSlash+1);
      },
  join:(...paths) => PATH.normalize(paths.join('/')),
  join2:(l, r) => PATH.normalize(l + '/' + r),
  };
  
  var initRandomFill = () => {
      if (typeof crypto == 'object' && typeof crypto['getRandomValues'] == 'function') {
        // for modern web browsers
        return (view) => crypto.getRandomValues(view);
      } else
      // we couldn't find a proper implementation, as Math.random() is not suitable for /dev/random, see emscripten-core/emscripten/pull/7096
      abort('no cryptographic support found for randomDevice. consider polyfilling it if you want to use something insecure like Math.random(), e.g. put this in a --pre-js: var crypto = { getRandomValues: (array) => { for (var i = 0; i < array.length; i++) array[i] = (Math.random()*256)|0 } };');
    };
  var randomFill = (view) => {
      // Lazily init on the first invocation.
      return (randomFill = initRandomFill())(view);
    };
  
  
  
  var PATH_FS = {
  resolve:(...args) => {
        var resolvedPath = '',
          resolvedAbsolute = false;
        for (var i = args.length - 1; i >= -1 && !resolvedAbsolute; i--) {
          var path = (i >= 0) ? args[i] : FS.cwd();
          // Skip empty and invalid entries
          if (typeof path != 'string') {
            throw new TypeError('Arguments to path.resolve must be strings');
          } else if (!path) {
            return ''; // an invalid portion invalidates the whole thing
          }
          resolvedPath = path + '/' + resolvedPath;
          resolvedAbsolute = PATH.isAbs(path);
        }
        // At this point the path should be resolved to a full absolute path, but
        // handle relative paths to be safe (might happen when process.cwd() fails)
        resolvedPath = PATH.normalizeArray(resolvedPath.split('/').filter((p) => !!p), !resolvedAbsolute).join('/');
        return ((resolvedAbsolute ? '/' : '') + resolvedPath) || '.';
      },
  relative:(from, to) => {
        from = PATH_FS.resolve(from).substr(1);
        to = PATH_FS.resolve(to).substr(1);
        function trim(arr) {
          var start = 0;
          for (; start < arr.length; start++) {
            if (arr[start] !== '') break;
          }
          var end = arr.length - 1;
          for (; end >= 0; end--) {
            if (arr[end] !== '') break;
          }
          if (start > end) return [];
          return arr.slice(start, end - start + 1);
        }
        var fromParts = trim(from.split('/'));
        var toParts = trim(to.split('/'));
        var length = Math.min(fromParts.length, toParts.length);
        var samePartsLength = length;
        for (var i = 0; i < length; i++) {
          if (fromParts[i] !== toParts[i]) {
            samePartsLength = i;
            break;
          }
        }
        var outputParts = [];
        for (var i = samePartsLength; i < fromParts.length; i++) {
          outputParts.push('..');
        }
        outputParts = outputParts.concat(toParts.slice(samePartsLength));
        return outputParts.join('/');
      },
  };
  
  
  
  var FS_stdin_getChar_buffer = [];
  
  
  /** @type {function(string, boolean=, number=)} */
  function intArrayFromString(stringy, dontAddNull, length) {
    var len = length > 0 ? length : lengthBytesUTF8(stringy)+1;
    var u8array = new Array(len);
    var numBytesWritten = stringToUTF8Array(stringy, u8array, 0, u8array.length);
    if (dontAddNull) u8array.length = numBytesWritten;
    return u8array;
  }
  var FS_stdin_getChar = () => {
      if (!FS_stdin_getChar_buffer.length) {
        var result = null;
        if (typeof readline == 'function') {
          // Command line.
          result = readline();
          if (result) {
            result += '\n';
          }
        } else
        {}
        if (!result) {
          return null;
        }
        FS_stdin_getChar_buffer = intArrayFromString(result, true);
      }
      return FS_stdin_getChar_buffer.shift();
    };
  var TTY = {
  ttys:[],
  init() {
        // https://github.com/emscripten-core/emscripten/pull/1555
        // if (ENVIRONMENT_IS_NODE) {
        //   // currently, FS.init does not distinguish if process.stdin is a file or TTY
        //   // device, it always assumes it's a TTY device. because of this, we're forcing
        //   // process.stdin to UTF8 encoding to at least make stdin reading compatible
        //   // with text files until FS.init can be refactored.
        //   process.stdin.setEncoding('utf8');
        // }
      },
  shutdown() {
        // https://github.com/emscripten-core/emscripten/pull/1555
        // if (ENVIRONMENT_IS_NODE) {
        //   // inolen: any idea as to why node -e 'process.stdin.read()' wouldn't exit immediately (with process.stdin being a tty)?
        //   // isaacs: because now it's reading from the stream, you've expressed interest in it, so that read() kicks off a _read() which creates a ReadReq operation
        //   // inolen: I thought read() in that case was a synchronous operation that just grabbed some amount of buffered data if it exists?
        //   // isaacs: it is. but it also triggers a _read() call, which calls readStart() on the handle
        //   // isaacs: do process.stdin.pause() and i'd think it'd probably close the pending call
        //   process.stdin.pause();
        // }
      },
  register(dev, ops) {
        TTY.ttys[dev] = { input: [], output: [], ops: ops };
        FS.registerDevice(dev, TTY.stream_ops);
      },
  stream_ops:{
  open(stream) {
          var tty = TTY.ttys[stream.node.rdev];
          if (!tty) {
            throw new FS.ErrnoError(43);
          }
          stream.tty = tty;
          stream.seekable = false;
        },
  close(stream) {
          // flush any pending line data
          stream.tty.ops.fsync(stream.tty);
        },
  fsync(stream) {
          stream.tty.ops.fsync(stream.tty);
        },
  read(stream, buffer, offset, length, pos /* ignored */) {
          if (!stream.tty || !stream.tty.ops.get_char) {
            throw new FS.ErrnoError(60);
          }
          var bytesRead = 0;
          for (var i = 0; i < length; i++) {
            var result;
            try {
              result = stream.tty.ops.get_char(stream.tty);
            } catch (e) {
              throw new FS.ErrnoError(29);
            }
            if (result === undefined && bytesRead === 0) {
              throw new FS.ErrnoError(6);
            }
            if (result === null || result === undefined) break;
            bytesRead++;
            buffer[offset+i] = result;
          }
          if (bytesRead) {
            stream.node.atime = Date.now();
          }
          return bytesRead;
        },
  write(stream, buffer, offset, length, pos) {
          if (!stream.tty || !stream.tty.ops.put_char) {
            throw new FS.ErrnoError(60);
          }
          try {
            for (var i = 0; i < length; i++) {
              stream.tty.ops.put_char(stream.tty, buffer[offset+i]);
            }
          } catch (e) {
            throw new FS.ErrnoError(29);
          }
          if (length) {
            stream.node.mtime = stream.node.ctime = Date.now();
          }
          return i;
        },
  },
  default_tty_ops:{
  get_char(tty) {
          return FS_stdin_getChar();
        },
  put_char(tty, val) {
          if (val === null || val === 10) {
            out(UTF8ArrayToString(tty.output));
            tty.output = [];
          } else {
            if (val != 0) tty.output.push(val); // val == 0 would cut text output off in the middle.
          }
        },
  fsync(tty) {
          if (tty.output && tty.output.length > 0) {
            out(UTF8ArrayToString(tty.output));
            tty.output = [];
          }
        },
  ioctl_tcgets(tty) {
          // typical setting
          return {
            c_iflag: 25856,
            c_oflag: 5,
            c_cflag: 191,
            c_lflag: 35387,
            c_cc: [
              0x03, 0x1c, 0x7f, 0x15, 0x04, 0x00, 0x01, 0x00, 0x11, 0x13, 0x1a, 0x00,
              0x12, 0x0f, 0x17, 0x16, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
              0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
            ]
          };
        },
  ioctl_tcsets(tty, optional_actions, data) {
          // currently just ignore
          return 0;
        },
  ioctl_tiocgwinsz(tty) {
          return [24, 80];
        },
  },
  default_tty1_ops:{
  put_char(tty, val) {
          if (val === null || val === 10) {
            err(UTF8ArrayToString(tty.output));
            tty.output = [];
          } else {
            if (val != 0) tty.output.push(val);
          }
        },
  fsync(tty) {
          if (tty.output && tty.output.length > 0) {
            err(UTF8ArrayToString(tty.output));
            tty.output = [];
          }
        },
  },
  };
  
  
  var zeroMemory = (address, size) => {
      HEAPU8.fill(0, address, address + size);
    };
  
  var mmapAlloc = (size) => {
      abort('internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported');
    };
  var MEMFS = {
  ops_table:null,
  mount(mount) {
        return MEMFS.createNode(null, '/', 16895, 0);
      },
  createNode(parent, name, mode, dev) {
        if (FS.isBlkdev(mode) || FS.isFIFO(mode)) {
          // no supported
          throw new FS.ErrnoError(63);
        }
        MEMFS.ops_table ||= {
          dir: {
            node: {
              getattr: MEMFS.node_ops.getattr,
              setattr: MEMFS.node_ops.setattr,
              lookup: MEMFS.node_ops.lookup,
              mknod: MEMFS.node_ops.mknod,
              rename: MEMFS.node_ops.rename,
              unlink: MEMFS.node_ops.unlink,
              rmdir: MEMFS.node_ops.rmdir,
              readdir: MEMFS.node_ops.readdir,
              symlink: MEMFS.node_ops.symlink
            },
            stream: {
              llseek: MEMFS.stream_ops.llseek
            }
          },
          file: {
            node: {
              getattr: MEMFS.node_ops.getattr,
              setattr: MEMFS.node_ops.setattr
            },
            stream: {
              llseek: MEMFS.stream_ops.llseek,
              read: MEMFS.stream_ops.read,
              write: MEMFS.stream_ops.write,
              allocate: MEMFS.stream_ops.allocate,
              mmap: MEMFS.stream_ops.mmap,
              msync: MEMFS.stream_ops.msync
            }
          },
          link: {
            node: {
              getattr: MEMFS.node_ops.getattr,
              setattr: MEMFS.node_ops.setattr,
              readlink: MEMFS.node_ops.readlink
            },
            stream: {}
          },
          chrdev: {
            node: {
              getattr: MEMFS.node_ops.getattr,
              setattr: MEMFS.node_ops.setattr
            },
            stream: FS.chrdev_stream_ops
          }
        };
        var node = FS.createNode(parent, name, mode, dev);
        if (FS.isDir(node.mode)) {
          node.node_ops = MEMFS.ops_table.dir.node;
          node.stream_ops = MEMFS.ops_table.dir.stream;
          node.contents = {};
        } else if (FS.isFile(node.mode)) {
          node.node_ops = MEMFS.ops_table.file.node;
          node.stream_ops = MEMFS.ops_table.file.stream;
          node.usedBytes = 0; // The actual number of bytes used in the typed array, as opposed to contents.length which gives the whole capacity.
          // When the byte data of the file is populated, this will point to either a typed array, or a normal JS array. Typed arrays are preferred
          // for performance, and used by default. However, typed arrays are not resizable like normal JS arrays are, so there is a small disk size
          // penalty involved for appending file writes that continuously grow a file similar to std::vector capacity vs used -scheme.
          node.contents = null; 
        } else if (FS.isLink(node.mode)) {
          node.node_ops = MEMFS.ops_table.link.node;
          node.stream_ops = MEMFS.ops_table.link.stream;
        } else if (FS.isChrdev(node.mode)) {
          node.node_ops = MEMFS.ops_table.chrdev.node;
          node.stream_ops = MEMFS.ops_table.chrdev.stream;
        }
        node.atime = node.mtime = node.ctime = Date.now();
        // add the new node to the parent
        if (parent) {
          parent.contents[name] = node;
          parent.atime = parent.mtime = parent.ctime = node.atime;
        }
        return node;
      },
  getFileDataAsTypedArray(node) {
        if (!node.contents) return new Uint8Array(0);
        if (node.contents.subarray) return node.contents.subarray(0, node.usedBytes); // Make sure to not return excess unused bytes.
        return new Uint8Array(node.contents);
      },
  expandFileStorage(node, newCapacity) {
        var prevCapacity = node.contents ? node.contents.length : 0;
        if (prevCapacity >= newCapacity) return; // No need to expand, the storage was already large enough.
        // Don't expand strictly to the given requested limit if it's only a very small increase, but instead geometrically grow capacity.
        // For small filesizes (<1MB), perform size*2 geometric increase, but for large sizes, do a much more conservative size*1.125 increase to
        // avoid overshooting the allocation cap by a very large margin.
        var CAPACITY_DOUBLING_MAX = 1024 * 1024;
        newCapacity = Math.max(newCapacity, (prevCapacity * (prevCapacity < CAPACITY_DOUBLING_MAX ? 2.0 : 1.125)) >>> 0);
        if (prevCapacity != 0) newCapacity = Math.max(newCapacity, 256); // At minimum allocate 256b for each file when expanding.
        var oldContents = node.contents;
        node.contents = new Uint8Array(newCapacity); // Allocate new storage.
        if (node.usedBytes > 0) node.contents.set(oldContents.subarray(0, node.usedBytes), 0); // Copy old data over to the new storage.
      },
  resizeFileStorage(node, newSize) {
        if (node.usedBytes == newSize) return;
        if (newSize == 0) {
          node.contents = null; // Fully decommit when requesting a resize to zero.
          node.usedBytes = 0;
        } else {
          var oldContents = node.contents;
          node.contents = new Uint8Array(newSize); // Allocate new storage.
          if (oldContents) {
            node.contents.set(oldContents.subarray(0, Math.min(newSize, node.usedBytes))); // Copy old data over to the new storage.
          }
          node.usedBytes = newSize;
        }
      },
  node_ops:{
  getattr(node) {
          var attr = {};
          // device numbers reuse inode numbers.
          attr.dev = FS.isChrdev(node.mode) ? node.id : 1;
          attr.ino = node.id;
          attr.mode = node.mode;
          attr.nlink = 1;
          attr.uid = 0;
          attr.gid = 0;
          attr.rdev = node.rdev;
          if (FS.isDir(node.mode)) {
            attr.size = 4096;
          } else if (FS.isFile(node.mode)) {
            attr.size = node.usedBytes;
          } else if (FS.isLink(node.mode)) {
            attr.size = node.link.length;
          } else {
            attr.size = 0;
          }
          attr.atime = new Date(node.atime);
          attr.mtime = new Date(node.mtime);
          attr.ctime = new Date(node.ctime);
          // NOTE: In our implementation, st_blocks = Math.ceil(st_size/st_blksize),
          //       but this is not required by the standard.
          attr.blksize = 4096;
          attr.blocks = Math.ceil(attr.size / attr.blksize);
          return attr;
        },
  setattr(node, attr) {
          for (const key of ["mode", "atime", "mtime", "ctime"]) {
            if (attr[key]) {
              node[key] = attr[key];
            }
          }
          if (attr.size !== undefined) {
            MEMFS.resizeFileStorage(node, attr.size);
          }
        },
  lookup(parent, name) {
          throw new FS.ErrnoError(44);
        },
  mknod(parent, name, mode, dev) {
          return MEMFS.createNode(parent, name, mode, dev);
        },
  rename(old_node, new_dir, new_name) {
          var new_node;
          try {
            new_node = FS.lookupNode(new_dir, new_name);
          } catch (e) {}
          if (new_node) {
            if (FS.isDir(old_node.mode)) {
              // if we're overwriting a directory at new_name, make sure it's empty.
              for (var i in new_node.contents) {
                throw new FS.ErrnoError(55);
              }
            }
            FS.hashRemoveNode(new_node);
          }
          // do the internal rewiring
          delete old_node.parent.contents[old_node.name];
          new_dir.contents[new_name] = old_node;
          old_node.name = new_name;
          new_dir.ctime = new_dir.mtime = old_node.parent.ctime = old_node.parent.mtime = Date.now();
        },
  unlink(parent, name) {
          delete parent.contents[name];
          parent.ctime = parent.mtime = Date.now();
        },
  rmdir(parent, name) {
          var node = FS.lookupNode(parent, name);
          for (var i in node.contents) {
            throw new FS.ErrnoError(55);
          }
          delete parent.contents[name];
          parent.ctime = parent.mtime = Date.now();
        },
  readdir(node) {
          return ['.', '..', ...Object.keys(node.contents)];
        },
  symlink(parent, newname, oldpath) {
          var node = MEMFS.createNode(parent, newname, 0o777 | 40960, 0);
          node.link = oldpath;
          return node;
        },
  readlink(node) {
          if (!FS.isLink(node.mode)) {
            throw new FS.ErrnoError(28);
          }
          return node.link;
        },
  },
  stream_ops:{
  read(stream, buffer, offset, length, position) {
          var contents = stream.node.contents;
          if (position >= stream.node.usedBytes) return 0;
          var size = Math.min(stream.node.usedBytes - position, length);
          assert(size >= 0);
          if (size > 8 && contents.subarray) { // non-trivial, and typed array
            buffer.set(contents.subarray(position, position + size), offset);
          } else {
            for (var i = 0; i < size; i++) buffer[offset + i] = contents[position + i];
          }
          return size;
        },
  write(stream, buffer, offset, length, position, canOwn) {
          // The data buffer should be a typed array view
          assert(!(buffer instanceof ArrayBuffer));
          // If the buffer is located in main memory (HEAP), and if
          // memory can grow, we can't hold on to references of the
          // memory buffer, as they may get invalidated. That means we
          // need to do copy its contents.
          if (buffer.buffer === HEAP8.buffer) {
            canOwn = false;
          }
  
          if (!length) return 0;
          var node = stream.node;
          node.mtime = node.ctime = Date.now();
  
          if (buffer.subarray && (!node.contents || node.contents.subarray)) { // This write is from a typed array to a typed array?
            if (canOwn) {
              assert(position === 0, 'canOwn must imply no weird position inside the file');
              node.contents = buffer.subarray(offset, offset + length);
              node.usedBytes = length;
              return length;
            } else if (node.usedBytes === 0 && position === 0) { // If this is a simple first write to an empty file, do a fast set since we don't need to care about old data.
              node.contents = buffer.slice(offset, offset + length);
              node.usedBytes = length;
              return length;
            } else if (position + length <= node.usedBytes) { // Writing to an already allocated and used subrange of the file?
              node.contents.set(buffer.subarray(offset, offset + length), position);
              return length;
            }
          }
  
          // Appending to an existing file and we need to reallocate, or source data did not come as a typed array.
          MEMFS.expandFileStorage(node, position+length);
          if (node.contents.subarray && buffer.subarray) {
            // Use typed array write which is available.
            node.contents.set(buffer.subarray(offset, offset + length), position);
          } else {
            for (var i = 0; i < length; i++) {
             node.contents[position + i] = buffer[offset + i]; // Or fall back to manual write if not.
            }
          }
          node.usedBytes = Math.max(node.usedBytes, position + length);
          return length;
        },
  llseek(stream, offset, whence) {
          var position = offset;
          if (whence === 1) {
            position += stream.position;
          } else if (whence === 2) {
            if (FS.isFile(stream.node.mode)) {
              position += stream.node.usedBytes;
            }
          }
          if (position < 0) {
            throw new FS.ErrnoError(28);
          }
          return position;
        },
  allocate(stream, offset, length) {
          MEMFS.expandFileStorage(stream.node, offset + length);
          stream.node.usedBytes = Math.max(stream.node.usedBytes, offset + length);
        },
  mmap(stream, length, position, prot, flags) {
          if (!FS.isFile(stream.node.mode)) {
            throw new FS.ErrnoError(43);
          }
          var ptr;
          var allocated;
          var contents = stream.node.contents;
          // Only make a new copy when MAP_PRIVATE is specified.
          if (!(flags & 2) && contents && contents.buffer === HEAP8.buffer) {
            // We can't emulate MAP_SHARED when the file is not backed by the
            // buffer we're mapping to (e.g. the HEAP buffer).
            allocated = false;
            ptr = contents.byteOffset;
          } else {
            allocated = true;
            ptr = mmapAlloc(length);
            if (!ptr) {
              throw new FS.ErrnoError(48);
            }
            if (contents) {
              // Try to avoid unnecessary slices.
              if (position > 0 || position + length < contents.length) {
                if (contents.subarray) {
                  contents = contents.subarray(position, position + length);
                } else {
                  contents = Array.prototype.slice.call(contents, position, position + length);
                }
              }
              HEAP8.set(contents, ptr);
            }
          }
          return { ptr, allocated };
        },
  msync(stream, buffer, offset, length, mmapFlags) {
          MEMFS.stream_ops.write(stream, buffer, 0, length, offset, false);
          // should we check if bytesWritten and length are the same?
          return 0;
        },
  },
  };
  
  var asyncLoad = async (url) => {
      var arrayBuffer = await readAsync(url);
      assert(arrayBuffer, `Loading data file "${url}" failed (no arrayBuffer).`);
      return new Uint8Array(arrayBuffer);
    };
  
  
  var FS_createDataFile = (parent, name, fileData, canRead, canWrite, canOwn) => {
      FS.createDataFile(parent, name, fileData, canRead, canWrite, canOwn);
    };
  
  var preloadPlugins = Module['preloadPlugins'] || [];
  var FS_handledByPreloadPlugin = (byteArray, fullname, finish, onerror) => {
      // Ensure plugins are ready.
      if (typeof Browser != 'undefined') Browser.init();
  
      var handled = false;
      preloadPlugins.forEach((plugin) => {
        if (handled) return;
        if (plugin['canHandle'](fullname)) {
          plugin['handle'](byteArray, fullname, finish, onerror);
          handled = true;
        }
      });
      return handled;
    };
  var FS_createPreloadedFile = (parent, name, url, canRead, canWrite, onload, onerror, dontCreateFile, canOwn, preFinish) => {
      // TODO we should allow people to just pass in a complete filename instead
      // of parent and name being that we just join them anyways
      var fullname = name ? PATH_FS.resolve(PATH.join2(parent, name)) : parent;
      var dep = getUniqueRunDependency(`cp ${fullname}`); // might have several active requests for the same fullname
      function processData(byteArray) {
        function finish(byteArray) {
          preFinish?.();
          if (!dontCreateFile) {
            FS_createDataFile(parent, name, byteArray, canRead, canWrite, canOwn);
          }
          onload?.();
          removeRunDependency(dep);
        }
        if (FS_handledByPreloadPlugin(byteArray, fullname, finish, () => {
          onerror?.();
          removeRunDependency(dep);
        })) {
          return;
        }
        finish(byteArray);
      }
      addRunDependency(dep);
      if (typeof url == 'string') {
        asyncLoad(url).then(processData, onerror);
      } else {
        processData(url);
      }
    };
  
  var FS_modeStringToFlags = (str) => {
      var flagModes = {
        'r': 0,
        'r+': 2,
        'w': 512 | 64 | 1,
        'w+': 512 | 64 | 2,
        'a': 1024 | 64 | 1,
        'a+': 1024 | 64 | 2,
      };
      var flags = flagModes[str];
      if (typeof flags == 'undefined') {
        throw new Error(`Unknown file open mode: ${str}`);
      }
      return flags;
    };
  
  var FS_getMode = (canRead, canWrite) => {
      var mode = 0;
      if (canRead) mode |= 292 | 73;
      if (canWrite) mode |= 146;
      return mode;
    };
  
  
  
  
  
  
  var strError = (errno) => UTF8ToString(_strerror(errno));
  
  var ERRNO_CODES = {
      'EPERM': 63,
      'ENOENT': 44,
      'ESRCH': 71,
      'EINTR': 27,
      'EIO': 29,
      'ENXIO': 60,
      'E2BIG': 1,
      'ENOEXEC': 45,
      'EBADF': 8,
      'ECHILD': 12,
      'EAGAIN': 6,
      'EWOULDBLOCK': 6,
      'ENOMEM': 48,
      'EACCES': 2,
      'EFAULT': 21,
      'ENOTBLK': 105,
      'EBUSY': 10,
      'EEXIST': 20,
      'EXDEV': 75,
      'ENODEV': 43,
      'ENOTDIR': 54,
      'EISDIR': 31,
      'EINVAL': 28,
      'ENFILE': 41,
      'EMFILE': 33,
      'ENOTTY': 59,
      'ETXTBSY': 74,
      'EFBIG': 22,
      'ENOSPC': 51,
      'ESPIPE': 70,
      'EROFS': 69,
      'EMLINK': 34,
      'EPIPE': 64,
      'EDOM': 18,
      'ERANGE': 68,
      'ENOMSG': 49,
      'EIDRM': 24,
      'ECHRNG': 106,
      'EL2NSYNC': 156,
      'EL3HLT': 107,
      'EL3RST': 108,
      'ELNRNG': 109,
      'EUNATCH': 110,
      'ENOCSI': 111,
      'EL2HLT': 112,
      'EDEADLK': 16,
      'ENOLCK': 46,
      'EBADE': 113,
      'EBADR': 114,
      'EXFULL': 115,
      'ENOANO': 104,
      'EBADRQC': 103,
      'EBADSLT': 102,
      'EDEADLOCK': 16,
      'EBFONT': 101,
      'ENOSTR': 100,
      'ENODATA': 116,
      'ETIME': 117,
      'ENOSR': 118,
      'ENONET': 119,
      'ENOPKG': 120,
      'EREMOTE': 121,
      'ENOLINK': 47,
      'EADV': 122,
      'ESRMNT': 123,
      'ECOMM': 124,
      'EPROTO': 65,
      'EMULTIHOP': 36,
      'EDOTDOT': 125,
      'EBADMSG': 9,
      'ENOTUNIQ': 126,
      'EBADFD': 127,
      'EREMCHG': 128,
      'ELIBACC': 129,
      'ELIBBAD': 130,
      'ELIBSCN': 131,
      'ELIBMAX': 132,
      'ELIBEXEC': 133,
      'ENOSYS': 52,
      'ENOTEMPTY': 55,
      'ENAMETOOLONG': 37,
      'ELOOP': 32,
      'EOPNOTSUPP': 138,
      'EPFNOSUPPORT': 139,
      'ECONNRESET': 15,
      'ENOBUFS': 42,
      'EAFNOSUPPORT': 5,
      'EPROTOTYPE': 67,
      'ENOTSOCK': 57,
      'ENOPROTOOPT': 50,
      'ESHUTDOWN': 140,
      'ECONNREFUSED': 14,
      'EADDRINUSE': 3,
      'ECONNABORTED': 13,
      'ENETUNREACH': 40,
      'ENETDOWN': 38,
      'ETIMEDOUT': 73,
      'EHOSTDOWN': 142,
      'EHOSTUNREACH': 23,
      'EINPROGRESS': 26,
      'EALREADY': 7,
      'EDESTADDRREQ': 17,
      'EMSGSIZE': 35,
      'EPROTONOSUPPORT': 66,
      'ESOCKTNOSUPPORT': 137,
      'EADDRNOTAVAIL': 4,
      'ENETRESET': 39,
      'EISCONN': 30,
      'ENOTCONN': 53,
      'ETOOMANYREFS': 141,
      'EUSERS': 136,
      'EDQUOT': 19,
      'ESTALE': 72,
      'ENOTSUP': 138,
      'ENOMEDIUM': 148,
      'EILSEQ': 25,
      'EOVERFLOW': 61,
      'ECANCELED': 11,
      'ENOTRECOVERABLE': 56,
      'EOWNERDEAD': 62,
      'ESTRPIPE': 135,
    };
  var FS = {
  root:null,
  mounts:[],
  devices:{
  },
  streams:[],
  nextInode:1,
  nameTable:null,
  currentPath:"/",
  initialized:false,
  ignorePermissions:true,
  ErrnoError:class extends Error {
        name = 'ErrnoError';
        // We set the `name` property to be able to identify `FS.ErrnoError`
        // - the `name` is a standard ECMA-262 property of error objects. Kind of good to have it anyway.
        // - when using PROXYFS, an error can come from an underlying FS
        // as different FS objects have their own FS.ErrnoError each,
        // the test `err instanceof FS.ErrnoError` won't detect an error coming from another filesystem, causing bugs.
        // we'll use the reliable test `err.name == "ErrnoError"` instead
        constructor(errno) {
          super(runtimeInitialized ? strError(errno) : '');
          this.errno = errno;
          for (var key in ERRNO_CODES) {
            if (ERRNO_CODES[key] === errno) {
              this.code = key;
              break;
            }
          }
        }
      },
  filesystems:null,
  syncFSRequests:0,
  readFiles:{
  },
  FSStream:class {
        shared = {};
        get object() {
          return this.node;
        }
        set object(val) {
          this.node = val;
        }
        get isRead() {
          return (this.flags & 2097155) !== 1;
        }
        get isWrite() {
          return (this.flags & 2097155) !== 0;
        }
        get isAppend() {
          return (this.flags & 1024);
        }
        get flags() {
          return this.shared.flags;
        }
        set flags(val) {
          this.shared.flags = val;
        }
        get position() {
          return this.shared.position;
        }
        set position(val) {
          this.shared.position = val;
        }
      },
  FSNode:class {
        node_ops = {};
        stream_ops = {};
        readMode = 292 | 73;
        writeMode = 146;
        mounted = null;
        constructor(parent, name, mode, rdev) {
          if (!parent) {
            parent = this;  // root node sets parent to itself
          }
          this.parent = parent;
          this.mount = parent.mount;
          this.id = FS.nextInode++;
          this.name = name;
          this.mode = mode;
          this.rdev = rdev;
          this.atime = this.mtime = this.ctime = Date.now();
        }
        get read() {
          return (this.mode & this.readMode) === this.readMode;
        }
        set read(val) {
          val ? this.mode |= this.readMode : this.mode &= ~this.readMode;
        }
        get write() {
          return (this.mode & this.writeMode) === this.writeMode;
        }
        set write(val) {
          val ? this.mode |= this.writeMode : this.mode &= ~this.writeMode;
        }
        get isFolder() {
          return FS.isDir(this.mode);
        }
        get isDevice() {
          return FS.isChrdev(this.mode);
        }
      },
  lookupPath(path, opts = {}) {
        if (!path) return { path: '', node: null };
        opts.follow_mount ??= true
  
        if (!PATH.isAbs(path)) {
          path = FS.cwd() + '/' + path;
        }
  
        // limit max consecutive symlinks to 40 (SYMLOOP_MAX).
        linkloop: for (var nlinks = 0; nlinks < 40; nlinks++) {
          // split the absolute path
          var parts = path.split('/').filter((p) => !!p && (p !== '.'));
  
          // start at the root
          var current = FS.root;
          var current_path = '/';
  
          for (var i = 0; i < parts.length; i++) {
            var islast = (i === parts.length-1);
            if (islast && opts.parent) {
              // stop resolving
              break;
            }
  
            if (parts[i] === '..') {
              current_path = PATH.dirname(current_path);
              current = current.parent;
              continue;
            }
  
            current_path = PATH.join2(current_path, parts[i]);
            try {
              current = FS.lookupNode(current, parts[i]);
            } catch (e) {
              // if noent_okay is true, suppress a ENOENT in the last component
              // and return an object with an undefined node. This is needed for
              // resolving symlinks in the path when creating a file.
              if ((e?.errno === 44) && islast && opts.noent_okay) {
                return { path: current_path };
              }
              throw e;
            }
  
            // jump to the mount's root node if this is a mountpoint
            if (FS.isMountpoint(current) && (!islast || opts.follow_mount)) {
              current = current.mounted.root;
            }
  
            // by default, lookupPath will not follow a symlink if it is the final path component.
            // setting opts.follow = true will override this behavior.
            if (FS.isLink(current.mode) && (!islast || opts.follow)) {
              if (!current.node_ops.readlink) {
                throw new FS.ErrnoError(52);
              }
              var link = current.node_ops.readlink(current);
              if (!PATH.isAbs(link)) {
                link = PATH.dirname(current_path) + '/' + link;
              }
              path = link + '/' + parts.slice(i + 1).join('/');
              continue linkloop;
            }
          }
          return { path: current_path, node: current };
        }
        throw new FS.ErrnoError(32);
      },
  getPath(node) {
        var path;
        while (true) {
          if (FS.isRoot(node)) {
            var mount = node.mount.mountpoint;
            if (!path) return mount;
            return mount[mount.length-1] !== '/' ? `${mount}/${path}` : mount + path;
          }
          path = path ? `${node.name}/${path}` : node.name;
          node = node.parent;
        }
      },
  hashName(parentid, name) {
        var hash = 0;
  
        for (var i = 0; i < name.length; i++) {
          hash = ((hash << 5) - hash + name.charCodeAt(i)) | 0;
        }
        return ((parentid + hash) >>> 0) % FS.nameTable.length;
      },
  hashAddNode(node) {
        var hash = FS.hashName(node.parent.id, node.name);
        node.name_next = FS.nameTable[hash];
        FS.nameTable[hash] = node;
      },
  hashRemoveNode(node) {
        var hash = FS.hashName(node.parent.id, node.name);
        if (FS.nameTable[hash] === node) {
          FS.nameTable[hash] = node.name_next;
        } else {
          var current = FS.nameTable[hash];
          while (current) {
            if (current.name_next === node) {
              current.name_next = node.name_next;
              break;
            }
            current = current.name_next;
          }
        }
      },
  lookupNode(parent, name) {
        var errCode = FS.mayLookup(parent);
        if (errCode) {
          throw new FS.ErrnoError(errCode);
        }
        var hash = FS.hashName(parent.id, name);
        for (var node = FS.nameTable[hash]; node; node = node.name_next) {
          var nodeName = node.name;
          if (node.parent.id === parent.id && nodeName === name) {
            return node;
          }
        }
        // if we failed to find it in the cache, call into the VFS
        return FS.lookup(parent, name);
      },
  createNode(parent, name, mode, rdev) {
        assert(typeof parent == 'object')
        var node = new FS.FSNode(parent, name, mode, rdev);
  
        FS.hashAddNode(node);
  
        return node;
      },
  destroyNode(node) {
        FS.hashRemoveNode(node);
      },
  isRoot(node) {
        return node === node.parent;
      },
  isMountpoint(node) {
        return !!node.mounted;
      },
  isFile(mode) {
        return (mode & 61440) === 32768;
      },
  isDir(mode) {
        return (mode & 61440) === 16384;
      },
  isLink(mode) {
        return (mode & 61440) === 40960;
      },
  isChrdev(mode) {
        return (mode & 61440) === 8192;
      },
  isBlkdev(mode) {
        return (mode & 61440) === 24576;
      },
  isFIFO(mode) {
        return (mode & 61440) === 4096;
      },
  isSocket(mode) {
        return (mode & 49152) === 49152;
      },
  flagsToPermissionString(flag) {
        var perms = ['r', 'w', 'rw'][flag & 3];
        if ((flag & 512)) {
          perms += 'w';
        }
        return perms;
      },
  nodePermissions(node, perms) {
        if (FS.ignorePermissions) {
          return 0;
        }
        // return 0 if any user, group or owner bits are set.
        if (perms.includes('r') && !(node.mode & 292)) {
          return 2;
        } else if (perms.includes('w') && !(node.mode & 146)) {
          return 2;
        } else if (perms.includes('x') && !(node.mode & 73)) {
          return 2;
        }
        return 0;
      },
  mayLookup(dir) {
        if (!FS.isDir(dir.mode)) return 54;
        var errCode = FS.nodePermissions(dir, 'x');
        if (errCode) return errCode;
        if (!dir.node_ops.lookup) return 2;
        return 0;
      },
  mayCreate(dir, name) {
        if (!FS.isDir(dir.mode)) {
          return 54;
        }
        try {
          var node = FS.lookupNode(dir, name);
          return 20;
        } catch (e) {
        }
        return FS.nodePermissions(dir, 'wx');
      },
  mayDelete(dir, name, isdir) {
        var node;
        try {
          node = FS.lookupNode(dir, name);
        } catch (e) {
          return e.errno;
        }
        var errCode = FS.nodePermissions(dir, 'wx');
        if (errCode) {
          return errCode;
        }
        if (isdir) {
          if (!FS.isDir(node.mode)) {
            return 54;
          }
          if (FS.isRoot(node) || FS.getPath(node) === FS.cwd()) {
            return 10;
          }
        } else {
          if (FS.isDir(node.mode)) {
            return 31;
          }
        }
        return 0;
      },
  mayOpen(node, flags) {
        if (!node) {
          return 44;
        }
        if (FS.isLink(node.mode)) {
          return 32;
        } else if (FS.isDir(node.mode)) {
          if (FS.flagsToPermissionString(flags) !== 'r' || // opening for write
              (flags & 512)) { // TODO: check for O_SEARCH? (== search for dir only)
            return 31;
          }
        }
        return FS.nodePermissions(node, FS.flagsToPermissionString(flags));
      },
  MAX_OPEN_FDS:4096,
  nextfd() {
        for (var fd = 0; fd <= FS.MAX_OPEN_FDS; fd++) {
          if (!FS.streams[fd]) {
            return fd;
          }
        }
        throw new FS.ErrnoError(33);
      },
  getStreamChecked(fd) {
        var stream = FS.getStream(fd);
        if (!stream) {
          throw new FS.ErrnoError(8);
        }
        return stream;
      },
  getStream:(fd) => FS.streams[fd],
  createStream(stream, fd = -1) {
        assert(fd >= -1);
  
        // clone it, so we can return an instance of FSStream
        stream = Object.assign(new FS.FSStream(), stream);
        if (fd == -1) {
          fd = FS.nextfd();
        }
        stream.fd = fd;
        FS.streams[fd] = stream;
        return stream;
      },
  closeStream(fd) {
        FS.streams[fd] = null;
      },
  dupStream(origStream, fd = -1) {
        var stream = FS.createStream(origStream, fd);
        stream.stream_ops?.dup?.(stream);
        return stream;
      },
  chrdev_stream_ops:{
  open(stream) {
          var device = FS.getDevice(stream.node.rdev);
          // override node's stream ops with the device's
          stream.stream_ops = device.stream_ops;
          // forward the open call
          stream.stream_ops.open?.(stream);
        },
  llseek() {
          throw new FS.ErrnoError(70);
        },
  },
  major:(dev) => ((dev) >> 8),
  minor:(dev) => ((dev) & 0xff),
  makedev:(ma, mi) => ((ma) << 8 | (mi)),
  registerDevice(dev, ops) {
        FS.devices[dev] = { stream_ops: ops };
      },
  getDevice:(dev) => FS.devices[dev],
  getMounts(mount) {
        var mounts = [];
        var check = [mount];
  
        while (check.length) {
          var m = check.pop();
  
          mounts.push(m);
  
          check.push(...m.mounts);
        }
  
        return mounts;
      },
  syncfs(populate, callback) {
        if (typeof populate == 'function') {
          callback = populate;
          populate = false;
        }
  
        FS.syncFSRequests++;
  
        if (FS.syncFSRequests > 1) {
          err(`warning: ${FS.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
        }
  
        var mounts = FS.getMounts(FS.root.mount);
        var completed = 0;
  
        function doCallback(errCode) {
          assert(FS.syncFSRequests > 0);
          FS.syncFSRequests--;
          return callback(errCode);
        }
  
        function done(errCode) {
          if (errCode) {
            if (!done.errored) {
              done.errored = true;
              return doCallback(errCode);
            }
            return;
          }
          if (++completed >= mounts.length) {
            doCallback(null);
          }
        };
  
        // sync all mounts
        mounts.forEach((mount) => {
          if (!mount.type.syncfs) {
            return done(null);
          }
          mount.type.syncfs(mount, populate, done);
        });
      },
  mount(type, opts, mountpoint) {
        if (typeof type == 'string') {
          // The filesystem was not included, and instead we have an error
          // message stored in the variable.
          throw type;
        }
        var root = mountpoint === '/';
        var pseudo = !mountpoint;
        var node;
  
        if (root && FS.root) {
          throw new FS.ErrnoError(10);
        } else if (!root && !pseudo) {
          var lookup = FS.lookupPath(mountpoint, { follow_mount: false });
  
          mountpoint = lookup.path;  // use the absolute path
          node = lookup.node;
  
          if (FS.isMountpoint(node)) {
            throw new FS.ErrnoError(10);
          }
  
          if (!FS.isDir(node.mode)) {
            throw new FS.ErrnoError(54);
          }
        }
  
        var mount = {
          type,
          opts,
          mountpoint,
          mounts: []
        };
  
        // create a root node for the fs
        var mountRoot = type.mount(mount);
        mountRoot.mount = mount;
        mount.root = mountRoot;
  
        if (root) {
          FS.root = mountRoot;
        } else if (node) {
          // set as a mountpoint
          node.mounted = mount;
  
          // add the new mount to the current mount's children
          if (node.mount) {
            node.mount.mounts.push(mount);
          }
        }
  
        return mountRoot;
      },
  unmount(mountpoint) {
        var lookup = FS.lookupPath(mountpoint, { follow_mount: false });
  
        if (!FS.isMountpoint(lookup.node)) {
          throw new FS.ErrnoError(28);
        }
  
        // destroy the nodes for this mount, and all its child mounts
        var node = lookup.node;
        var mount = node.mounted;
        var mounts = FS.getMounts(mount);
  
        Object.keys(FS.nameTable).forEach((hash) => {
          var current = FS.nameTable[hash];
  
          while (current) {
            var next = current.name_next;
  
            if (mounts.includes(current.mount)) {
              FS.destroyNode(current);
            }
  
            current = next;
          }
        });
  
        // no longer a mountpoint
        node.mounted = null;
  
        // remove this mount from the child mounts
        var idx = node.mount.mounts.indexOf(mount);
        assert(idx !== -1);
        node.mount.mounts.splice(idx, 1);
      },
  lookup(parent, name) {
        return parent.node_ops.lookup(parent, name);
      },
  mknod(path, mode, dev) {
        var lookup = FS.lookupPath(path, { parent: true });
        var parent = lookup.node;
        var name = PATH.basename(path);
        if (!name || name === '.' || name === '..') {
          throw new FS.ErrnoError(28);
        }
        var errCode = FS.mayCreate(parent, name);
        if (errCode) {
          throw new FS.ErrnoError(errCode);
        }
        if (!parent.node_ops.mknod) {
          throw new FS.ErrnoError(63);
        }
        return parent.node_ops.mknod(parent, name, mode, dev);
      },
  statfs(path) {
  
        // NOTE: None of the defaults here are true. We're just returning safe and
        //       sane values.
        var rtn = {
          bsize: 4096,
          frsize: 4096,
          blocks: 1e6,
          bfree: 5e5,
          bavail: 5e5,
          files: FS.nextInode,
          ffree: FS.nextInode - 1,
          fsid: 42,
          flags: 2,
          namelen: 255,
        };
  
        var parent = FS.lookupPath(path, {follow: true}).node;
        if (parent?.node_ops.statfs) {
          Object.assign(rtn, parent.node_ops.statfs(parent.mount.opts.root));
        }
        return rtn;
      },
  create(path, mode = 0o666) {
        mode &= 4095;
        mode |= 32768;
        return FS.mknod(path, mode, 0);
      },
  mkdir(path, mode = 0o777) {
        mode &= 511 | 512;
        mode |= 16384;
        return FS.mknod(path, mode, 0);
      },
  mkdirTree(path, mode) {
        var dirs = path.split('/');
        var d = '';
        for (var i = 0; i < dirs.length; ++i) {
          if (!dirs[i]) continue;
          d += '/' + dirs[i];
          try {
            FS.mkdir(d, mode);
          } catch(e) {
            if (e.errno != 20) throw e;
          }
        }
      },
  mkdev(path, mode, dev) {
        if (typeof dev == 'undefined') {
          dev = mode;
          mode = 0o666;
        }
        mode |= 8192;
        return FS.mknod(path, mode, dev);
      },
  symlink(oldpath, newpath) {
        if (!PATH_FS.resolve(oldpath)) {
          throw new FS.ErrnoError(44);
        }
        var lookup = FS.lookupPath(newpath, { parent: true });
        var parent = lookup.node;
        if (!parent) {
          throw new FS.ErrnoError(44);
        }
        var newname = PATH.basename(newpath);
        var errCode = FS.mayCreate(parent, newname);
        if (errCode) {
          throw new FS.ErrnoError(errCode);
        }
        if (!parent.node_ops.symlink) {
          throw new FS.ErrnoError(63);
        }
        return parent.node_ops.symlink(parent, newname, oldpath);
      },
  rename(old_path, new_path) {
        var old_dirname = PATH.dirname(old_path);
        var new_dirname = PATH.dirname(new_path);
        var old_name = PATH.basename(old_path);
        var new_name = PATH.basename(new_path);
        // parents must exist
        var lookup, old_dir, new_dir;
  
        // let the errors from non existent directories percolate up
        lookup = FS.lookupPath(old_path, { parent: true });
        old_dir = lookup.node;
        lookup = FS.lookupPath(new_path, { parent: true });
        new_dir = lookup.node;
  
        if (!old_dir || !new_dir) throw new FS.ErrnoError(44);
        // need to be part of the same mount
        if (old_dir.mount !== new_dir.mount) {
          throw new FS.ErrnoError(75);
        }
        // source must exist
        var old_node = FS.lookupNode(old_dir, old_name);
        // old path should not be an ancestor of the new path
        var relative = PATH_FS.relative(old_path, new_dirname);
        if (relative.charAt(0) !== '.') {
          throw new FS.ErrnoError(28);
        }
        // new path should not be an ancestor of the old path
        relative = PATH_FS.relative(new_path, old_dirname);
        if (relative.charAt(0) !== '.') {
          throw new FS.ErrnoError(55);
        }
        // see if the new path already exists
        var new_node;
        try {
          new_node = FS.lookupNode(new_dir, new_name);
        } catch (e) {
          // not fatal
        }
        // early out if nothing needs to change
        if (old_node === new_node) {
          return;
        }
        // we'll need to delete the old entry
        var isdir = FS.isDir(old_node.mode);
        var errCode = FS.mayDelete(old_dir, old_name, isdir);
        if (errCode) {
          throw new FS.ErrnoError(errCode);
        }
        // need delete permissions if we'll be overwriting.
        // need create permissions if new doesn't already exist.
        errCode = new_node ?
          FS.mayDelete(new_dir, new_name, isdir) :
          FS.mayCreate(new_dir, new_name);
        if (errCode) {
          throw new FS.ErrnoError(errCode);
        }
        if (!old_dir.node_ops.rename) {
          throw new FS.ErrnoError(63);
        }
        if (FS.isMountpoint(old_node) || (new_node && FS.isMountpoint(new_node))) {
          throw new FS.ErrnoError(10);
        }
        // if we are going to change the parent, check write permissions
        if (new_dir !== old_dir) {
          errCode = FS.nodePermissions(old_dir, 'w');
          if (errCode) {
            throw new FS.ErrnoError(errCode);
          }
        }
        // remove the node from the lookup hash
        FS.hashRemoveNode(old_node);
        // do the underlying fs rename
        try {
          old_dir.node_ops.rename(old_node, new_dir, new_name);
          // update old node (we do this here to avoid each backend
          // needing to)
          old_node.parent = new_dir;
        } catch (e) {
          throw e;
        } finally {
          // add the node back to the hash (in case node_ops.rename
          // changed its name)
          FS.hashAddNode(old_node);
        }
      },
  rmdir(path) {
        var lookup = FS.lookupPath(path, { parent: true });
        var parent = lookup.node;
        var name = PATH.basename(path);
        var node = FS.lookupNode(parent, name);
        var errCode = FS.mayDelete(parent, name, true);
        if (errCode) {
          throw new FS.ErrnoError(errCode);
        }
        if (!parent.node_ops.rmdir) {
          throw new FS.ErrnoError(63);
        }
        if (FS.isMountpoint(node)) {
          throw new FS.ErrnoError(10);
        }
        parent.node_ops.rmdir(parent, name);
        FS.destroyNode(node);
      },
  readdir(path) {
        var lookup = FS.lookupPath(path, { follow: true });
        var node = lookup.node;
        if (!node.node_ops.readdir) {
          throw new FS.ErrnoError(54);
        }
        return node.node_ops.readdir(node);
      },
  unlink(path) {
        var lookup = FS.lookupPath(path, { parent: true });
        var parent = lookup.node;
        if (!parent) {
          throw new FS.ErrnoError(44);
        }
        var name = PATH.basename(path);
        var node = FS.lookupNode(parent, name);
        var errCode = FS.mayDelete(parent, name, false);
        if (errCode) {
          // According to POSIX, we should map EISDIR to EPERM, but
          // we instead do what Linux does (and we must, as we use
          // the musl linux libc).
          throw new FS.ErrnoError(errCode);
        }
        if (!parent.node_ops.unlink) {
          throw new FS.ErrnoError(63);
        }
        if (FS.isMountpoint(node)) {
          throw new FS.ErrnoError(10);
        }
        parent.node_ops.unlink(parent, name);
        FS.destroyNode(node);
      },
  readlink(path) {
        var lookup = FS.lookupPath(path);
        var link = lookup.node;
        if (!link) {
          throw new FS.ErrnoError(44);
        }
        if (!link.node_ops.readlink) {
          throw new FS.ErrnoError(28);
        }
        return link.node_ops.readlink(link);
      },
  stat(path, dontFollow) {
        var lookup = FS.lookupPath(path, { follow: !dontFollow });
        var node = lookup.node;
        if (!node) {
          throw new FS.ErrnoError(44);
        }
        if (!node.node_ops.getattr) {
          throw new FS.ErrnoError(63);
        }
        return node.node_ops.getattr(node);
      },
  lstat(path) {
        return FS.stat(path, true);
      },
  chmod(path, mode, dontFollow) {
        var node;
        if (typeof path == 'string') {
          var lookup = FS.lookupPath(path, { follow: !dontFollow });
          node = lookup.node;
        } else {
          node = path;
        }
        if (!node.node_ops.setattr) {
          throw new FS.ErrnoError(63);
        }
        node.node_ops.setattr(node, {
          mode: (mode & 4095) | (node.mode & ~4095),
          ctime: Date.now()
        });
      },
  lchmod(path, mode) {
        FS.chmod(path, mode, true);
      },
  fchmod(fd, mode) {
        var stream = FS.getStreamChecked(fd);
        FS.chmod(stream.node, mode);
      },
  chown(path, uid, gid, dontFollow) {
        var node;
        if (typeof path == 'string') {
          var lookup = FS.lookupPath(path, { follow: !dontFollow });
          node = lookup.node;
        } else {
          node = path;
        }
        if (!node.node_ops.setattr) {
          throw new FS.ErrnoError(63);
        }
        node.node_ops.setattr(node, {
          timestamp: Date.now()
          // we ignore the uid / gid for now
        });
      },
  lchown(path, uid, gid) {
        FS.chown(path, uid, gid, true);
      },
  fchown(fd, uid, gid) {
        var stream = FS.getStreamChecked(fd);
        FS.chown(stream.node, uid, gid);
      },
  truncate(path, len) {
        if (len < 0) {
          throw new FS.ErrnoError(28);
        }
        var node;
        if (typeof path == 'string') {
          var lookup = FS.lookupPath(path, { follow: true });
          node = lookup.node;
        } else {
          node = path;
        }
        if (!node.node_ops.setattr) {
          throw new FS.ErrnoError(63);
        }
        if (FS.isDir(node.mode)) {
          throw new FS.ErrnoError(31);
        }
        if (!FS.isFile(node.mode)) {
          throw new FS.ErrnoError(28);
        }
        var errCode = FS.nodePermissions(node, 'w');
        if (errCode) {
          throw new FS.ErrnoError(errCode);
        }
        node.node_ops.setattr(node, {
          size: len,
          timestamp: Date.now()
        });
      },
  ftruncate(fd, len) {
        var stream = FS.getStreamChecked(fd);
        if ((stream.flags & 2097155) === 0) {
          throw new FS.ErrnoError(28);
        }
        FS.truncate(stream.node, len);
      },
  utime(path, atime, mtime) {
        var lookup = FS.lookupPath(path, { follow: true });
        var node = lookup.node;
        node.node_ops.setattr(node, {
          atime: atime,
          mtime: mtime
        });
      },
  open(path, flags, mode = 0o666) {
        if (path === "") {
          throw new FS.ErrnoError(44);
        }
        flags = typeof flags == 'string' ? FS_modeStringToFlags(flags) : flags;
        if ((flags & 64)) {
          mode = (mode & 4095) | 32768;
        } else {
          mode = 0;
        }
        var node;
        if (typeof path == 'object') {
          node = path;
        } else {
          // noent_okay makes it so that if the final component of the path
          // doesn't exist, lookupPath returns `node: undefined`. `path` will be
          // updated to point to the target of all symlinks.
          var lookup = FS.lookupPath(path, {
            follow: !(flags & 131072),
            noent_okay: true
          });
          node = lookup.node;
          path = lookup.path;
        }
        // perhaps we need to create the node
        var created = false;
        if ((flags & 64)) {
          if (node) {
            // if O_CREAT and O_EXCL are set, error out if the node already exists
            if ((flags & 128)) {
              throw new FS.ErrnoError(20);
            }
          } else {
            // node doesn't exist, try to create it
            node = FS.mknod(path, mode, 0);
            created = true;
          }
        }
        if (!node) {
          throw new FS.ErrnoError(44);
        }
        // can't truncate a device
        if (FS.isChrdev(node.mode)) {
          flags &= ~512;
        }
        // if asked only for a directory, then this must be one
        if ((flags & 65536) && !FS.isDir(node.mode)) {
          throw new FS.ErrnoError(54);
        }
        // check permissions, if this is not a file we just created now (it is ok to
        // create and write to a file with read-only permissions; it is read-only
        // for later use)
        if (!created) {
          var errCode = FS.mayOpen(node, flags);
          if (errCode) {
            throw new FS.ErrnoError(errCode);
          }
        }
        // do truncation if necessary
        if ((flags & 512) && !created) {
          FS.truncate(node, 0);
        }
        // we've already handled these, don't pass down to the underlying vfs
        flags &= ~(128 | 512 | 131072);
  
        // register the stream with the filesystem
        var stream = FS.createStream({
          node,
          path: FS.getPath(node),  // we want the absolute path to the node
          flags,
          seekable: true,
          position: 0,
          stream_ops: node.stream_ops,
          // used by the file family libc calls (fopen, fwrite, ferror, etc.)
          ungotten: [],
          error: false
        });
        // call the new stream's open function
        if (stream.stream_ops.open) {
          stream.stream_ops.open(stream);
        }
        if (Module['logReadFiles'] && !(flags & 1)) {
          if (!(path in FS.readFiles)) {
            FS.readFiles[path] = 1;
          }
        }
        return stream;
      },
  close(stream) {
        if (FS.isClosed(stream)) {
          throw new FS.ErrnoError(8);
        }
        if (stream.getdents) stream.getdents = null; // free readdir state
        try {
          if (stream.stream_ops.close) {
            stream.stream_ops.close(stream);
          }
        } catch (e) {
          throw e;
        } finally {
          FS.closeStream(stream.fd);
        }
        stream.fd = null;
      },
  isClosed(stream) {
        return stream.fd === null;
      },
  llseek(stream, offset, whence) {
        if (FS.isClosed(stream)) {
          throw new FS.ErrnoError(8);
        }
        if (!stream.seekable || !stream.stream_ops.llseek) {
          throw new FS.ErrnoError(70);
        }
        if (whence != 0 && whence != 1 && whence != 2) {
          throw new FS.ErrnoError(28);
        }
        stream.position = stream.stream_ops.llseek(stream, offset, whence);
        stream.ungotten = [];
        return stream.position;
      },
  read(stream, buffer, offset, length, position) {
        assert(offset >= 0);
        if (length < 0 || position < 0) {
          throw new FS.ErrnoError(28);
        }
        if (FS.isClosed(stream)) {
          throw new FS.ErrnoError(8);
        }
        if ((stream.flags & 2097155) === 1) {
          throw new FS.ErrnoError(8);
        }
        if (FS.isDir(stream.node.mode)) {
          throw new FS.ErrnoError(31);
        }
        if (!stream.stream_ops.read) {
          throw new FS.ErrnoError(28);
        }
        var seeking = typeof position != 'undefined';
        if (!seeking) {
          position = stream.position;
        } else if (!stream.seekable) {
          throw new FS.ErrnoError(70);
        }
        var bytesRead = stream.stream_ops.read(stream, buffer, offset, length, position);
        if (!seeking) stream.position += bytesRead;
        return bytesRead;
      },
  write(stream, buffer, offset, length, position, canOwn) {
        assert(offset >= 0);
        if (length < 0 || position < 0) {
          throw new FS.ErrnoError(28);
        }
        if (FS.isClosed(stream)) {
          throw new FS.ErrnoError(8);
        }
        if ((stream.flags & 2097155) === 0) {
          throw new FS.ErrnoError(8);
        }
        if (FS.isDir(stream.node.mode)) {
          throw new FS.ErrnoError(31);
        }
        if (!stream.stream_ops.write) {
          throw new FS.ErrnoError(28);
        }
        if (stream.seekable && stream.flags & 1024) {
          // seek to the end before writing in append mode
          FS.llseek(stream, 0, 2);
        }
        var seeking = typeof position != 'undefined';
        if (!seeking) {
          position = stream.position;
        } else if (!stream.seekable) {
          throw new FS.ErrnoError(70);
        }
        var bytesWritten = stream.stream_ops.write(stream, buffer, offset, length, position, canOwn);
        if (!seeking) stream.position += bytesWritten;
        return bytesWritten;
      },
  allocate(stream, offset, length) {
        if (FS.isClosed(stream)) {
          throw new FS.ErrnoError(8);
        }
        if (offset < 0 || length <= 0) {
          throw new FS.ErrnoError(28);
        }
        if ((stream.flags & 2097155) === 0) {
          throw new FS.ErrnoError(8);
        }
        if (!FS.isFile(stream.node.mode) && !FS.isDir(stream.node.mode)) {
          throw new FS.ErrnoError(43);
        }
        if (!stream.stream_ops.allocate) {
          throw new FS.ErrnoError(138);
        }
        stream.stream_ops.allocate(stream, offset, length);
      },
  mmap(stream, length, position, prot, flags) {
        // User requests writing to file (prot & PROT_WRITE != 0).
        // Checking if we have permissions to write to the file unless
        // MAP_PRIVATE flag is set. According to POSIX spec it is possible
        // to write to file opened in read-only mode with MAP_PRIVATE flag,
        // as all modifications will be visible only in the memory of
        // the current process.
        if ((prot & 2) !== 0
            && (flags & 2) === 0
            && (stream.flags & 2097155) !== 2) {
          throw new FS.ErrnoError(2);
        }
        if ((stream.flags & 2097155) === 1) {
          throw new FS.ErrnoError(2);
        }
        if (!stream.stream_ops.mmap) {
          throw new FS.ErrnoError(43);
        }
        if (!length) {
          throw new FS.ErrnoError(28);
        }
        return stream.stream_ops.mmap(stream, length, position, prot, flags);
      },
  msync(stream, buffer, offset, length, mmapFlags) {
        assert(offset >= 0);
        if (!stream.stream_ops.msync) {
          return 0;
        }
        return stream.stream_ops.msync(stream, buffer, offset, length, mmapFlags);
      },
  ioctl(stream, cmd, arg) {
        if (!stream.stream_ops.ioctl) {
          throw new FS.ErrnoError(59);
        }
        return stream.stream_ops.ioctl(stream, cmd, arg);
      },
  readFile(path, opts = {}) {
        opts.flags = opts.flags || 0;
        opts.encoding = opts.encoding || 'binary';
        if (opts.encoding !== 'utf8' && opts.encoding !== 'binary') {
          throw new Error(`Invalid encoding type "${opts.encoding}"`);
        }
        var ret;
        var stream = FS.open(path, opts.flags);
        var stat = FS.stat(path);
        var length = stat.size;
        var buf = new Uint8Array(length);
        FS.read(stream, buf, 0, length, 0);
        if (opts.encoding === 'utf8') {
          ret = UTF8ArrayToString(buf);
        } else if (opts.encoding === 'binary') {
          ret = buf;
        }
        FS.close(stream);
        return ret;
      },
  writeFile(path, data, opts = {}) {
        opts.flags = opts.flags || 577;
        var stream = FS.open(path, opts.flags, opts.mode);
        if (typeof data == 'string') {
          var buf = new Uint8Array(lengthBytesUTF8(data)+1);
          var actualNumBytes = stringToUTF8Array(data, buf, 0, buf.length);
          FS.write(stream, buf, 0, actualNumBytes, undefined, opts.canOwn);
        } else if (ArrayBuffer.isView(data)) {
          FS.write(stream, data, 0, data.byteLength, undefined, opts.canOwn);
        } else {
          throw new Error('Unsupported data type');
        }
        FS.close(stream);
      },
  cwd:() => FS.currentPath,
  chdir(path) {
        var lookup = FS.lookupPath(path, { follow: true });
        if (lookup.node === null) {
          throw new FS.ErrnoError(44);
        }
        if (!FS.isDir(lookup.node.mode)) {
          throw new FS.ErrnoError(54);
        }
        var errCode = FS.nodePermissions(lookup.node, 'x');
        if (errCode) {
          throw new FS.ErrnoError(errCode);
        }
        FS.currentPath = lookup.path;
      },
  createDefaultDirectories() {
        FS.mkdir('/tmp');
        FS.mkdir('/home');
        FS.mkdir('/home/web_user');
      },
  createDefaultDevices() {
        // create /dev
        FS.mkdir('/dev');
        // setup /dev/null
        FS.registerDevice(FS.makedev(1, 3), {
          read: () => 0,
          write: (stream, buffer, offset, length, pos) => length,
          llseek: () => 0,
        });
        FS.mkdev('/dev/null', FS.makedev(1, 3));
        // setup /dev/tty and /dev/tty1
        // stderr needs to print output using err() rather than out()
        // so we register a second tty just for it.
        TTY.register(FS.makedev(5, 0), TTY.default_tty_ops);
        TTY.register(FS.makedev(6, 0), TTY.default_tty1_ops);
        FS.mkdev('/dev/tty', FS.makedev(5, 0));
        FS.mkdev('/dev/tty1', FS.makedev(6, 0));
        // setup /dev/[u]random
        // use a buffer to avoid overhead of individual crypto calls per byte
        var randomBuffer = new Uint8Array(1024), randomLeft = 0;
        var randomByte = () => {
          if (randomLeft === 0) {
            randomLeft = randomFill(randomBuffer).byteLength;
          }
          return randomBuffer[--randomLeft];
        };
        FS.createDevice('/dev', 'random', randomByte);
        FS.createDevice('/dev', 'urandom', randomByte);
        // we're not going to emulate the actual shm device,
        // just create the tmp dirs that reside in it commonly
        FS.mkdir('/dev/shm');
        FS.mkdir('/dev/shm/tmp');
      },
  createSpecialDirectories() {
        // create /proc/self/fd which allows /proc/self/fd/6 => readlink gives the
        // name of the stream for fd 6 (see test_unistd_ttyname)
        FS.mkdir('/proc');
        var proc_self = FS.mkdir('/proc/self');
        FS.mkdir('/proc/self/fd');
        FS.mount({
          mount() {
            var node = FS.createNode(proc_self, 'fd', 16895, 73);
            node.stream_ops = {
              llseek: MEMFS.stream_ops.llseek,
            };
            node.node_ops = {
              lookup(parent, name) {
                var fd = +name;
                var stream = FS.getStreamChecked(fd);
                var ret = {
                  parent: null,
                  mount: { mountpoint: 'fake' },
                  node_ops: { readlink: () => stream.path },
                  id: fd + 1,
                };
                ret.parent = ret; // make it look like a simple root node
                return ret;
              },
              readdir() {
                return Array.from(FS.streams.entries())
                  .filter(([k, v]) => v)
                  .map(([k, v]) => k.toString());
              }
            };
            return node;
          }
        }, {}, '/proc/self/fd');
      },
  createStandardStreams(input, output, error) {
        // TODO deprecate the old functionality of a single
        // input / output callback and that utilizes FS.createDevice
        // and instead require a unique set of stream ops
  
        // by default, we symlink the standard streams to the
        // default tty devices. however, if the standard streams
        // have been overwritten we create a unique device for
        // them instead.
        if (input) {
          FS.createDevice('/dev', 'stdin', input);
        } else {
          FS.symlink('/dev/tty', '/dev/stdin');
        }
        if (output) {
          FS.createDevice('/dev', 'stdout', null, output);
        } else {
          FS.symlink('/dev/tty', '/dev/stdout');
        }
        if (error) {
          FS.createDevice('/dev', 'stderr', null, error);
        } else {
          FS.symlink('/dev/tty1', '/dev/stderr');
        }
  
        // open default streams for the stdin, stdout and stderr devices
        var stdin = FS.open('/dev/stdin', 0);
        var stdout = FS.open('/dev/stdout', 1);
        var stderr = FS.open('/dev/stderr', 1);
        assert(stdin.fd === 0, `invalid handle for stdin (${stdin.fd})`);
        assert(stdout.fd === 1, `invalid handle for stdout (${stdout.fd})`);
        assert(stderr.fd === 2, `invalid handle for stderr (${stderr.fd})`);
      },
  staticInit() {
        FS.nameTable = new Array(4096);
  
        FS.mount(MEMFS, {}, '/');
  
        FS.createDefaultDirectories();
        FS.createDefaultDevices();
        FS.createSpecialDirectories();
  
        FS.filesystems = {
          'MEMFS': MEMFS,
        };
      },
  init(input, output, error) {
        assert(!FS.initialized, 'FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)');
        FS.initialized = true;
  
        // Allow Module.stdin etc. to provide defaults, if none explicitly passed to us here
        input ??= Module['stdin'];
        output ??= Module['stdout'];
        error ??= Module['stderr'];
  
        FS.createStandardStreams(input, output, error);
      },
  quit() {
        FS.initialized = false;
        // force-flush all streams, so we get musl std streams printed out
        _fflush(0);
        // close all of our streams
        for (var i = 0; i < FS.streams.length; i++) {
          var stream = FS.streams[i];
          if (!stream) {
            continue;
          }
          FS.close(stream);
        }
      },
  findObject(path, dontResolveLastLink) {
        var ret = FS.analyzePath(path, dontResolveLastLink);
        if (!ret.exists) {
          return null;
        }
        return ret.object;
      },
  analyzePath(path, dontResolveLastLink) {
        // operate from within the context of the symlink's target
        try {
          var lookup = FS.lookupPath(path, { follow: !dontResolveLastLink });
          path = lookup.path;
        } catch (e) {
        }
        var ret = {
          isRoot: false, exists: false, error: 0, name: null, path: null, object: null,
          parentExists: false, parentPath: null, parentObject: null
        };
        try {
          var lookup = FS.lookupPath(path, { parent: true });
          ret.parentExists = true;
          ret.parentPath = lookup.path;
          ret.parentObject = lookup.node;
          ret.name = PATH.basename(path);
          lookup = FS.lookupPath(path, { follow: !dontResolveLastLink });
          ret.exists = true;
          ret.path = lookup.path;
          ret.object = lookup.node;
          ret.name = lookup.node.name;
          ret.isRoot = lookup.path === '/';
        } catch (e) {
          ret.error = e.errno;
        };
        return ret;
      },
  createPath(parent, path, canRead, canWrite) {
        parent = typeof parent == 'string' ? parent : FS.getPath(parent);
        var parts = path.split('/').reverse();
        while (parts.length) {
          var part = parts.pop();
          if (!part) continue;
          var current = PATH.join2(parent, part);
          try {
            FS.mkdir(current);
          } catch (e) {
            // ignore EEXIST
          }
          parent = current;
        }
        return current;
      },
  createFile(parent, name, properties, canRead, canWrite) {
        var path = PATH.join2(typeof parent == 'string' ? parent : FS.getPath(parent), name);
        var mode = FS_getMode(canRead, canWrite);
        return FS.create(path, mode);
      },
  createDataFile(parent, name, data, canRead, canWrite, canOwn) {
        var path = name;
        if (parent) {
          parent = typeof parent == 'string' ? parent : FS.getPath(parent);
          path = name ? PATH.join2(parent, name) : parent;
        }
        var mode = FS_getMode(canRead, canWrite);
        var node = FS.create(path, mode);
        if (data) {
          if (typeof data == 'string') {
            var arr = new Array(data.length);
            for (var i = 0, len = data.length; i < len; ++i) arr[i] = data.charCodeAt(i);
            data = arr;
          }
          // make sure we can write to the file
          FS.chmod(node, mode | 146);
          var stream = FS.open(node, 577);
          FS.write(stream, data, 0, data.length, 0, canOwn);
          FS.close(stream);
          FS.chmod(node, mode);
        }
      },
  createDevice(parent, name, input, output) {
        var path = PATH.join2(typeof parent == 'string' ? parent : FS.getPath(parent), name);
        var mode = FS_getMode(!!input, !!output);
        FS.createDevice.major ??= 64;
        var dev = FS.makedev(FS.createDevice.major++, 0);
        // Create a fake device that a set of stream ops to emulate
        // the old behavior.
        FS.registerDevice(dev, {
          open(stream) {
            stream.seekable = false;
          },
          close(stream) {
            // flush any pending line data
            if (output?.buffer?.length) {
              output(10);
            }
          },
          read(stream, buffer, offset, length, pos /* ignored */) {
            var bytesRead = 0;
            for (var i = 0; i < length; i++) {
              var result;
              try {
                result = input();
              } catch (e) {
                throw new FS.ErrnoError(29);
              }
              if (result === undefined && bytesRead === 0) {
                throw new FS.ErrnoError(6);
              }
              if (result === null || result === undefined) break;
              bytesRead++;
              buffer[offset+i] = result;
            }
            if (bytesRead) {
              stream.node.atime = Date.now();
            }
            return bytesRead;
          },
          write(stream, buffer, offset, length, pos) {
            for (var i = 0; i < length; i++) {
              try {
                output(buffer[offset+i]);
              } catch (e) {
                throw new FS.ErrnoError(29);
              }
            }
            if (length) {
              stream.node.mtime = stream.node.ctime = Date.now();
            }
            return i;
          }
        });
        return FS.mkdev(path, mode, dev);
      },
  forceLoadFile(obj) {
        if (obj.isDevice || obj.isFolder || obj.link || obj.contents) return true;
        if (typeof XMLHttpRequest != 'undefined') {
          throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
        } else { // Command-line.
          try {
            obj.contents = readBinary(obj.url);
            obj.usedBytes = obj.contents.length;
          } catch (e) {
            throw new FS.ErrnoError(29);
          }
        }
      },
  createLazyFile(parent, name, url, canRead, canWrite) {
        // Lazy chunked Uint8Array (implements get and length from Uint8Array).
        // Actual getting is abstracted away for eventual reuse.
        class LazyUint8Array {
          lengthKnown = false;
          chunks = []; // Loaded chunks. Index is the chunk number
          get(idx) {
            if (idx > this.length-1 || idx < 0) {
              return undefined;
            }
            var chunkOffset = idx % this.chunkSize;
            var chunkNum = (idx / this.chunkSize)|0;
            return this.getter(chunkNum)[chunkOffset];
          }
          setDataGetter(getter) {
            this.getter = getter;
          }
          cacheLength() {
            // Find length
            var xhr = new XMLHttpRequest();
            xhr.open('HEAD', url, false);
            xhr.send(null);
            if (!(xhr.status >= 200 && xhr.status < 300 || xhr.status === 304)) throw new Error("Couldn't load " + url + ". Status: " + xhr.status);
            var datalength = Number(xhr.getResponseHeader("Content-length"));
            var header;
            var hasByteServing = (header = xhr.getResponseHeader("Accept-Ranges")) && header === "bytes";
            var usesGzip = (header = xhr.getResponseHeader("Content-Encoding")) && header === "gzip";
  
            var chunkSize = 1024*1024; // Chunk size in bytes
  
            if (!hasByteServing) chunkSize = datalength;
  
            // Function to get a range from the remote URL.
            var doXHR = (from, to) => {
              if (from > to) throw new Error("invalid range (" + from + ", " + to + ") or no bytes requested!");
              if (to > datalength-1) throw new Error("only " + datalength + " bytes available! programmer error!");
  
              // TODO: Use mozResponseArrayBuffer, responseStream, etc. if available.
              var xhr = new XMLHttpRequest();
              xhr.open('GET', url, false);
              if (datalength !== chunkSize) xhr.setRequestHeader("Range", "bytes=" + from + "-" + to);
  
              // Some hints to the browser that we want binary data.
              xhr.responseType = 'arraybuffer';
              if (xhr.overrideMimeType) {
                xhr.overrideMimeType('text/plain; charset=x-user-defined');
              }
  
              xhr.send(null);
              if (!(xhr.status >= 200 && xhr.status < 300 || xhr.status === 304)) throw new Error("Couldn't load " + url + ". Status: " + xhr.status);
              if (xhr.response !== undefined) {
                return new Uint8Array(/** @type{Array<number>} */(xhr.response || []));
              }
              return intArrayFromString(xhr.responseText || '', true);
            };
            var lazyArray = this;
            lazyArray.setDataGetter((chunkNum) => {
              var start = chunkNum * chunkSize;
              var end = (chunkNum+1) * chunkSize - 1; // including this byte
              end = Math.min(end, datalength-1); // if datalength-1 is selected, this is the last block
              if (typeof lazyArray.chunks[chunkNum] == 'undefined') {
                lazyArray.chunks[chunkNum] = doXHR(start, end);
              }
              if (typeof lazyArray.chunks[chunkNum] == 'undefined') throw new Error('doXHR failed!');
              return lazyArray.chunks[chunkNum];
            });
  
            if (usesGzip || !datalength) {
              // if the server uses gzip or doesn't supply the length, we have to download the whole file to get the (uncompressed) length
              chunkSize = datalength = 1; // this will force getter(0)/doXHR do download the whole file
              datalength = this.getter(0).length;
              chunkSize = datalength;
              out("LazyFiles on gzip forces download of the whole file when length is accessed");
            }
  
            this._length = datalength;
            this._chunkSize = chunkSize;
            this.lengthKnown = true;
          }
          get length() {
            if (!this.lengthKnown) {
              this.cacheLength();
            }
            return this._length;
          }
          get chunkSize() {
            if (!this.lengthKnown) {
              this.cacheLength();
            }
            return this._chunkSize;
          }
        }
  
        if (typeof XMLHttpRequest != 'undefined') {
          if (!ENVIRONMENT_IS_WORKER) throw 'Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc';
          var lazyArray = new LazyUint8Array();
          var properties = { isDevice: false, contents: lazyArray };
        } else {
          var properties = { isDevice: false, url: url };
        }
  
        var node = FS.createFile(parent, name, properties, canRead, canWrite);
        // This is a total hack, but I want to get this lazy file code out of the
        // core of MEMFS. If we want to keep this lazy file concept I feel it should
        // be its own thin LAZYFS proxying calls to MEMFS.
        if (properties.contents) {
          node.contents = properties.contents;
        } else if (properties.url) {
          node.contents = null;
          node.url = properties.url;
        }
        // Add a function that defers querying the file size until it is asked the first time.
        Object.defineProperties(node, {
          usedBytes: {
            get: function() { return this.contents.length; }
          }
        });
        // override each stream op with one that tries to force load the lazy file first
        var stream_ops = {};
        var keys = Object.keys(node.stream_ops);
        keys.forEach((key) => {
          var fn = node.stream_ops[key];
          stream_ops[key] = (...args) => {
            FS.forceLoadFile(node);
            return fn(...args);
          };
        });
        function writeChunks(stream, buffer, offset, length, position) {
          var contents = stream.node.contents;
          if (position >= contents.length)
            return 0;
          var size = Math.min(contents.length - position, length);
          assert(size >= 0);
          if (contents.slice) { // normal array
            for (var i = 0; i < size; i++) {
              buffer[offset + i] = contents[position + i];
            }
          } else {
            for (var i = 0; i < size; i++) { // LazyUint8Array from sync binary XHR
              buffer[offset + i] = contents.get(position + i);
            }
          }
          return size;
        }
        // use a custom read function
        stream_ops.read = (stream, buffer, offset, length, position) => {
          FS.forceLoadFile(node);
          return writeChunks(stream, buffer, offset, length, position)
        };
        // use a custom mmap function
        stream_ops.mmap = (stream, length, position, prot, flags) => {
          FS.forceLoadFile(node);
          var ptr = mmapAlloc(length);
          if (!ptr) {
            throw new FS.ErrnoError(48);
          }
          writeChunks(stream, HEAP8, ptr, length, position);
          return { ptr, allocated: true };
        };
        node.stream_ops = stream_ops;
        return node;
      },
  absolutePath() {
        abort('FS.absolutePath has been removed; use PATH_FS.resolve instead');
      },
  createFolder() {
        abort('FS.createFolder has been removed; use FS.mkdir instead');
      },
  createLink() {
        abort('FS.createLink has been removed; use FS.symlink instead');
      },
  joinPath() {
        abort('FS.joinPath has been removed; use PATH.join instead');
      },
  mmapAlloc() {
        abort('FS.mmapAlloc has been replaced by the top level function mmapAlloc');
      },
  standardizePath() {
        abort('FS.standardizePath has been removed; use PATH.normalize instead');
      },
  };
  
  var SYSCALLS = {
  DEFAULT_POLLMASK:5,
  calculateAt(dirfd, path, allowEmpty) {
        if (PATH.isAbs(path)) {
          return path;
        }
        // relative path
        var dir;
        if (dirfd === -100) {
          dir = FS.cwd();
        } else {
          var dirstream = SYSCALLS.getStreamFromFD(dirfd);
          dir = dirstream.path;
        }
        if (path.length == 0) {
          if (!allowEmpty) {
            throw new FS.ErrnoError(44);;
          }
          return dir;
        }
        return dir + '/' + path;
      },
  doStat(func, path, buf) {
        var stat = func(path);
        HEAP32[((buf)>>2)] = stat.dev;
        HEAP32[(((buf)+(4))>>2)] = stat.mode;
        HEAPU32[(((buf)+(8))>>2)] = stat.nlink;
        HEAP32[(((buf)+(12))>>2)] = stat.uid;
        HEAP32[(((buf)+(16))>>2)] = stat.gid;
        HEAP32[(((buf)+(20))>>2)] = stat.rdev;
        (tempI64 = [stat.size>>>0,(tempDouble = stat.size,(+(Math.abs(tempDouble))) >= 1.0 ? (tempDouble > 0.0 ? (+(Math.floor((tempDouble)/4294967296.0)))>>>0 : (~~((+(Math.ceil((tempDouble - +(((~~(tempDouble)))>>>0))/4294967296.0)))))>>>0) : 0)], HEAP32[(((buf)+(24))>>2)] = tempI64[0],HEAP32[(((buf)+(28))>>2)] = tempI64[1]);
        HEAP32[(((buf)+(32))>>2)] = 4096;
        HEAP32[(((buf)+(36))>>2)] = stat.blocks;
        var atime = stat.atime.getTime();
        var mtime = stat.mtime.getTime();
        var ctime = stat.ctime.getTime();
        (tempI64 = [Math.floor(atime / 1000)>>>0,(tempDouble = Math.floor(atime / 1000),(+(Math.abs(tempDouble))) >= 1.0 ? (tempDouble > 0.0 ? (+(Math.floor((tempDouble)/4294967296.0)))>>>0 : (~~((+(Math.ceil((tempDouble - +(((~~(tempDouble)))>>>0))/4294967296.0)))))>>>0) : 0)], HEAP32[(((buf)+(40))>>2)] = tempI64[0],HEAP32[(((buf)+(44))>>2)] = tempI64[1]);
        HEAPU32[(((buf)+(48))>>2)] = (atime % 1000) * 1000 * 1000;
        (tempI64 = [Math.floor(mtime / 1000)>>>0,(tempDouble = Math.floor(mtime / 1000),(+(Math.abs(tempDouble))) >= 1.0 ? (tempDouble > 0.0 ? (+(Math.floor((tempDouble)/4294967296.0)))>>>0 : (~~((+(Math.ceil((tempDouble - +(((~~(tempDouble)))>>>0))/4294967296.0)))))>>>0) : 0)], HEAP32[(((buf)+(56))>>2)] = tempI64[0],HEAP32[(((buf)+(60))>>2)] = tempI64[1]);
        HEAPU32[(((buf)+(64))>>2)] = (mtime % 1000) * 1000 * 1000;
        (tempI64 = [Math.floor(ctime / 1000)>>>0,(tempDouble = Math.floor(ctime / 1000),(+(Math.abs(tempDouble))) >= 1.0 ? (tempDouble > 0.0 ? (+(Math.floor((tempDouble)/4294967296.0)))>>>0 : (~~((+(Math.ceil((tempDouble - +(((~~(tempDouble)))>>>0))/4294967296.0)))))>>>0) : 0)], HEAP32[(((buf)+(72))>>2)] = tempI64[0],HEAP32[(((buf)+(76))>>2)] = tempI64[1]);
        HEAPU32[(((buf)+(80))>>2)] = (ctime % 1000) * 1000 * 1000;
        (tempI64 = [stat.ino>>>0,(tempDouble = stat.ino,(+(Math.abs(tempDouble))) >= 1.0 ? (tempDouble > 0.0 ? (+(Math.floor((tempDouble)/4294967296.0)))>>>0 : (~~((+(Math.ceil((tempDouble - +(((~~(tempDouble)))>>>0))/4294967296.0)))))>>>0) : 0)], HEAP32[(((buf)+(88))>>2)] = tempI64[0],HEAP32[(((buf)+(92))>>2)] = tempI64[1]);
        return 0;
      },
  doMsync(addr, stream, len, flags, offset) {
        if (!FS.isFile(stream.node.mode)) {
          throw new FS.ErrnoError(43);
        }
        if (flags & 2) {
          // MAP_PRIVATE calls need not to be synced back to underlying fs
          return 0;
        }
        var buffer = HEAPU8.slice(addr, addr + len);
        FS.msync(stream, buffer, offset, len, flags);
      },
  getStreamFromFD(fd) {
        var stream = FS.getStreamChecked(fd);
        return stream;
      },
  varargs:undefined,
  getStr(ptr) {
        var ret = UTF8ToString(ptr);
        return ret;
      },
  };
  function _fd_close(fd) {
  try {
  
      var stream = SYSCALLS.getStreamFromFD(fd);
      FS.close(stream);
      return 0;
    } catch (e) {
    if (typeof FS == 'undefined' || !(e.name === 'ErrnoError')) throw e;
    return e.errno;
  }
  }

  /** @param {number=} offset */
  var doReadv = (stream, iov, iovcnt, offset) => {
      var ret = 0;
      for (var i = 0; i < iovcnt; i++) {
        var ptr = HEAPU32[((iov)>>2)];
        var len = HEAPU32[(((iov)+(4))>>2)];
        iov += 8;
        var curr = FS.read(stream, HEAP8, ptr, len, offset);
        if (curr < 0) return -1;
        ret += curr;
        if (curr < len) break; // nothing more to read
        if (typeof offset != 'undefined') {
          offset += curr;
        }
      }
      return ret;
    };
  
  function _fd_read(fd, iov, iovcnt, pnum) {
  try {
  
      var stream = SYSCALLS.getStreamFromFD(fd);
      var num = doReadv(stream, iov, iovcnt);
      HEAPU32[((pnum)>>2)] = num;
      return 0;
    } catch (e) {
    if (typeof FS == 'undefined' || !(e.name === 'ErrnoError')) throw e;
    return e.errno;
  }
  }

  
  var convertI32PairToI53Checked = (lo, hi) => {
      assert(lo == (lo >>> 0) || lo == (lo|0)); // lo should either be a i32 or a u32
      assert(hi === (hi|0));                    // hi should be a i32
      return ((hi + 0x200000) >>> 0 < 0x400001 - !!lo) ? (lo >>> 0) + hi * 4294967296 : NaN;
    };
  function _fd_seek(fd,offset_low, offset_high,whence,newOffset) {
    var offset = convertI32PairToI53Checked(offset_low, offset_high);
  
    
  try {
  
      if (isNaN(offset)) return 61;
      var stream = SYSCALLS.getStreamFromFD(fd);
      FS.llseek(stream, offset, whence);
      (tempI64 = [stream.position>>>0,(tempDouble = stream.position,(+(Math.abs(tempDouble))) >= 1.0 ? (tempDouble > 0.0 ? (+(Math.floor((tempDouble)/4294967296.0)))>>>0 : (~~((+(Math.ceil((tempDouble - +(((~~(tempDouble)))>>>0))/4294967296.0)))))>>>0) : 0)], HEAP32[((newOffset)>>2)] = tempI64[0],HEAP32[(((newOffset)+(4))>>2)] = tempI64[1]);
      if (stream.getdents && offset === 0 && whence === 0) stream.getdents = null; // reset readdir state
      return 0;
    } catch (e) {
    if (typeof FS == 'undefined' || !(e.name === 'ErrnoError')) throw e;
    return e.errno;
  }
  ;
  }

  /** @param {number=} offset */
  var doWritev = (stream, iov, iovcnt, offset) => {
      var ret = 0;
      for (var i = 0; i < iovcnt; i++) {
        var ptr = HEAPU32[((iov)>>2)];
        var len = HEAPU32[(((iov)+(4))>>2)];
        iov += 8;
        var curr = FS.write(stream, HEAP8, ptr, len, offset);
        if (curr < 0) return -1;
        ret += curr;
        if (curr < len) {
          // No more space to write.
          break;
        }
        if (typeof offset != 'undefined') {
          offset += curr;
        }
      }
      return ret;
    };
  
  function _fd_write(fd, iov, iovcnt, pnum) {
  try {
  
      var stream = SYSCALLS.getStreamFromFD(fd);
      var num = doWritev(stream, iov, iovcnt);
      HEAPU32[((pnum)>>2)] = num;
      return 0;
    } catch (e) {
    if (typeof FS == 'undefined' || !(e.name === 'ErrnoError')) throw e;
    return e.errno;
  }
  }

  
  var runtimeKeepaliveCounter = 0;
  var keepRuntimeAlive = () => noExitRuntime || runtimeKeepaliveCounter > 0;
  var _proc_exit = (code) => {
      EXITSTATUS = code;
      if (!keepRuntimeAlive()) {
        Module['onExit']?.(code);
        ABORT = true;
      }
      quit_(code, new ExitStatus(code));
    };
  
  
  /** @param {boolean|number=} implicit */
  var exitJS = (status, implicit) => {
      EXITSTATUS = status;
  
      checkUnflushedContent();
  
      // if exit() was called explicitly, warn the user if the runtime isn't actually being shut down
      if (keepRuntimeAlive() && !implicit) {
        var msg = `program exited (with status: ${status}), but keepRuntimeAlive() is set (counter=${runtimeKeepaliveCounter}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;
        readyPromiseReject(msg);
        err(msg);
      }
  
      _proc_exit(status);
    };

  var handleException = (e) => {
      // Certain exception types we do not treat as errors since they are used for
      // internal control flow.
      // 1. ExitStatus, which is thrown by exit()
      // 2. "unwind", which is thrown by emscripten_unwind_to_js_event_loop() and others
      //    that wish to return to JS event loop.
      if (e instanceof ExitStatus || e == 'unwind') {
        return EXITSTATUS;
      }
      checkStackCookie();
      if (e instanceof WebAssembly.RuntimeError) {
        if (_emscripten_stack_get_current() <= 0) {
          err('Stack overflow detected.  You can try increasing -sSTACK_SIZE (currently set to 65536)');
        }
      }
      quit_(1, e);
    };

  var getCFunc = (ident) => {
      var func = Module['_' + ident]; // closure exported function
      assert(func, 'Cannot call unknown function ' + ident + ', make sure it is exported');
      return func;
    };
  
  var writeArrayToMemory = (array, buffer) => {
      assert(array.length >= 0, 'writeArrayToMemory array must have a length (should be an array or typed array)')
      HEAP8.set(array, buffer);
    };
  
  
  
  var stackAlloc = (sz) => __emscripten_stack_alloc(sz);
  var stringToUTF8OnStack = (str) => {
      var size = lengthBytesUTF8(str) + 1;
      var ret = stackAlloc(size);
      stringToUTF8(str, ret, size);
      return ret;
    };
  
  
  
  
  
    /**
     * @param {string|null=} returnType
     * @param {Array=} argTypes
     * @param {Arguments|Array=} args
     * @param {Object=} opts
     */
  var ccall = (ident, returnType, argTypes, args, opts) => {
      // For fast lookup of conversion functions
      var toC = {
        'string': (str) => {
          var ret = 0;
          if (str !== null && str !== undefined && str !== 0) { // null string
            ret = stringToUTF8OnStack(str);
          }
          return ret;
        },
        'array': (arr) => {
          var ret = stackAlloc(arr.length);
          writeArrayToMemory(arr, ret);
          return ret;
        }
      };
  
      function convertReturnValue(ret) {
        if (returnType === 'string') {
          return UTF8ToString(ret);
        }
        if (returnType === 'boolean') return Boolean(ret);
        return ret;
      }
  
      var func = getCFunc(ident);
      var cArgs = [];
      var stack = 0;
      assert(returnType !== 'array', 'Return type should not be "array".');
      if (args) {
        for (var i = 0; i < args.length; i++) {
          var converter = toC[argTypes[i]];
          if (converter) {
            if (stack === 0) stack = stackSave();
            cArgs[i] = converter(args[i]);
          } else {
            cArgs[i] = args[i];
          }
        }
      }
      var ret = func(...cArgs);
      function onDone(ret) {
        if (stack !== 0) stackRestore(stack);
        return convertReturnValue(ret);
      }
  
      ret = onDone(ret);
      return ret;
    };

  
  
    /**
     * @param {string=} returnType
     * @param {Array=} argTypes
     * @param {Object=} opts
     */
  var cwrap = (ident, returnType, argTypes, opts) => {
      return (...args) => ccall(ident, returnType, argTypes, args, opts);
    };
embind_init_charCodes();
BindingError = Module['BindingError'] = class BindingError extends Error { constructor(message) { super(message); this.name = 'BindingError'; }};
InternalError = Module['InternalError'] = class InternalError extends Error { constructor(message) { super(message); this.name = 'InternalError'; }};
init_emval();;

  FS.createPreloadedFile = FS_createPreloadedFile;
  FS.staticInit();
  // Set module methods based on EXPORTED_RUNTIME_METHODS
  ;
function checkIncomingModuleAPI() {
  ignoredModuleProp('fetchSettings');
}
var wasmImports = {
  /** @export */
  __assert_fail: ___assert_fail,
  /** @export */
  __cxa_throw: ___cxa_throw,
  /** @export */
  _abort_js: __abort_js,
  /** @export */
  _embind_register_bigint: __embind_register_bigint,
  /** @export */
  _embind_register_bool: __embind_register_bool,
  /** @export */
  _embind_register_emval: __embind_register_emval,
  /** @export */
  _embind_register_float: __embind_register_float,
  /** @export */
  _embind_register_integer: __embind_register_integer,
  /** @export */
  _embind_register_memory_view: __embind_register_memory_view,
  /** @export */
  _embind_register_std_string: __embind_register_std_string,
  /** @export */
  _embind_register_std_wstring: __embind_register_std_wstring,
  /** @export */
  _embind_register_void: __embind_register_void,
  /** @export */
  _emscripten_memcpy_js: __emscripten_memcpy_js,
  /** @export */
  _tzset_js: __tzset_js,
  /** @export */
  emscripten_resize_heap: _emscripten_resize_heap,
  /** @export */
  environ_get: _environ_get,
  /** @export */
  environ_sizes_get: _environ_sizes_get,
  /** @export */
  fd_close: _fd_close,
  /** @export */
  fd_read: _fd_read,
  /** @export */
  fd_seek: _fd_seek,
  /** @export */
  fd_write: _fd_write
};
var wasmExports = createWasm();
var ___wasm_call_ctors = createExportWrapper('__wasm_call_ctors', 0);
var ___getTypeName = createExportWrapper('__getTypeName', 1);
var _initialize = Module['_initialize'] = createExportWrapper('initialize', 6);
var _bandcenters = Module['_bandcenters'] = createExportWrapper('bandcenters', 2);
var _transform = Module['_transform'] = createExportWrapper('transform', 2);
var _release = Module['_release'] = createExportWrapper('release', 0);
var _main = Module['_main'] = createExportWrapper('main', 2);
var _fflush = createExportWrapper('fflush', 1);
var _strerror = createExportWrapper('strerror', 1);
var _malloc = Module['_malloc'] = createExportWrapper('malloc', 1);
var _free = Module['_free'] = createExportWrapper('free', 1);
var _emscripten_stack_init = wasmExports['emscripten_stack_init']
var _emscripten_stack_get_free = wasmExports['emscripten_stack_get_free']
var _emscripten_stack_get_base = wasmExports['emscripten_stack_get_base']
var _emscripten_stack_get_end = wasmExports['emscripten_stack_get_end']
var __emscripten_stack_restore = wasmExports['_emscripten_stack_restore']
var __emscripten_stack_alloc = wasmExports['_emscripten_stack_alloc']
var _emscripten_stack_get_current = wasmExports['emscripten_stack_get_current']
var dynCall_viijii = Module['dynCall_viijii'] = createExportWrapper('dynCall_viijii', 7);
var dynCall_jiji = Module['dynCall_jiji'] = createExportWrapper('dynCall_jiji', 5);
var dynCall_iiiiij = Module['dynCall_iiiiij'] = createExportWrapper('dynCall_iiiiij', 7);
var dynCall_iiiiijj = Module['dynCall_iiiiijj'] = createExportWrapper('dynCall_iiiiijj', 9);
var dynCall_iiiiiijj = Module['dynCall_iiiiiijj'] = createExportWrapper('dynCall_iiiiiijj', 10);


// include: postamble.js
// === Auto-generated postamble setup entry stuff ===

Module['ccall'] = ccall;
Module['cwrap'] = cwrap;
var missingLibrarySymbols = [
  'writeI53ToI64',
  'writeI53ToI64Clamped',
  'writeI53ToI64Signaling',
  'writeI53ToU64Clamped',
  'writeI53ToU64Signaling',
  'readI53FromI64',
  'readI53FromU64',
  'convertI32PairToI53',
  'convertU32PairToI53',
  'getTempRet0',
  'setTempRet0',
  'inetPton4',
  'inetNtop4',
  'inetPton6',
  'inetNtop6',
  'readSockaddr',
  'writeSockaddr',
  'emscriptenLog',
  'readEmAsmArgs',
  'jstoi_q',
  'listenOnce',
  'autoResumeAudioContext',
  'dynCallLegacy',
  'getDynCaller',
  'dynCall',
  'runtimeKeepalivePush',
  'runtimeKeepalivePop',
  'callUserCallback',
  'maybeExit',
  'asmjsMangle',
  'HandleAllocator',
  'getNativeTypeSize',
  'STACK_SIZE',
  'STACK_ALIGN',
  'POINTER_SIZE',
  'ASSERTIONS',
  'uleb128Encode',
  'sigToWasmTypes',
  'generateFuncType',
  'convertJsFunctionToWasm',
  'getEmptyTableSlot',
  'updateTableMap',
  'getFunctionAddress',
  'addFunction',
  'removeFunction',
  'reallyNegative',
  'unSign',
  'strLen',
  'reSign',
  'formatString',
  'intArrayToString',
  'AsciiToString',
  'stringToNewUTF8',
  'registerKeyEventCallback',
  'maybeCStringToJsString',
  'findEventTarget',
  'getBoundingClientRect',
  'fillMouseEventData',
  'registerMouseEventCallback',
  'registerWheelEventCallback',
  'registerUiEventCallback',
  'registerFocusEventCallback',
  'fillDeviceOrientationEventData',
  'registerDeviceOrientationEventCallback',
  'fillDeviceMotionEventData',
  'registerDeviceMotionEventCallback',
  'screenOrientation',
  'fillOrientationChangeEventData',
  'registerOrientationChangeEventCallback',
  'fillFullscreenChangeEventData',
  'registerFullscreenChangeEventCallback',
  'JSEvents_requestFullscreen',
  'JSEvents_resizeCanvasForFullscreen',
  'registerRestoreOldStyle',
  'hideEverythingExceptGivenElement',
  'restoreHiddenElements',
  'setLetterbox',
  'softFullscreenResizeWebGLRenderTarget',
  'doRequestFullscreen',
  'fillPointerlockChangeEventData',
  'registerPointerlockChangeEventCallback',
  'registerPointerlockErrorEventCallback',
  'requestPointerLock',
  'fillVisibilityChangeEventData',
  'registerVisibilityChangeEventCallback',
  'registerTouchEventCallback',
  'fillGamepadEventData',
  'registerGamepadEventCallback',
  'registerBeforeUnloadEventCallback',
  'fillBatteryEventData',
  'battery',
  'registerBatteryEventCallback',
  'setCanvasElementSize',
  'getCanvasElementSize',
  'jsStackTrace',
  'getCallstack',
  'convertPCtoSourceLocation',
  'checkWasiClock',
  'wasiRightsToMuslOFlags',
  'wasiOFlagsToMuslOFlags',
  'safeSetTimeout',
  'setImmediateWrapped',
  'safeRequestAnimationFrame',
  'clearImmediateWrapped',
  'polyfillSetImmediate',
  'registerPostMainLoop',
  'registerPreMainLoop',
  'getPromise',
  'makePromise',
  'idsToPromises',
  'makePromiseCallback',
  'findMatchingCatch',
  'Browser_asyncPrepareDataCounter',
  'isLeapYear',
  'ydayFromDate',
  'arraySum',
  'addDays',
  'getSocketFromFD',
  'getSocketAddress',
  'FS_unlink',
  'FS_mkdirTree',
  '_setNetworkCallback',
  'heapObjectForWebGLType',
  'toTypedArrayIndex',
  'webgl_enable_ANGLE_instanced_arrays',
  'webgl_enable_OES_vertex_array_object',
  'webgl_enable_WEBGL_draw_buffers',
  'webgl_enable_WEBGL_multi_draw',
  'webgl_enable_EXT_polygon_offset_clamp',
  'webgl_enable_EXT_clip_control',
  'webgl_enable_WEBGL_polygon_mode',
  'emscriptenWebGLGet',
  'computeUnpackAlignedImageSize',
  'colorChannelsInGlTextureFormat',
  'emscriptenWebGLGetTexPixelData',
  'emscriptenWebGLGetUniform',
  'webglGetUniformLocation',
  'webglPrepareUniformLocationsBeforeFirstUse',
  'webglGetLeftBracePos',
  'emscriptenWebGLGetVertexAttrib',
  '__glGetActiveAttribOrUniform',
  'writeGLArray',
  'registerWebGlEventCallback',
  'runAndAbortIfError',
  'ALLOC_NORMAL',
  'ALLOC_STACK',
  'allocate',
  'writeStringToMemory',
  'writeAsciiToMemory',
  'setErrNo',
  'demangle',
  'stackTrace',
  'getTypeName',
  'getFunctionName',
  'getFunctionArgsName',
  'heap32VectorToArray',
  'requireRegisteredType',
  'usesDestructorStack',
  'createJsInvokerSignature',
  'checkArgCount',
  'getRequiredArgCount',
  'createJsInvoker',
  'throwUnboundTypeError',
  'ensureOverloadTable',
  'exposePublicSymbol',
  'replacePublicSymbol',
  'extendError',
  'createNamedFunction',
  'getBasestPointer',
  'registerInheritedInstance',
  'unregisterInheritedInstance',
  'getInheritedInstance',
  'getInheritedInstanceCount',
  'getLiveInheritedInstances',
  'enumReadValueFromPointer',
  'runDestructors',
  'newFunc',
  'craftInvokerFunction',
  'embind__requireFunction',
  'genericPointerToWireType',
  'constNoSmartPtrRawPointerToWireType',
  'nonConstNoSmartPtrRawPointerToWireType',
  'init_RegisteredPointer',
  'RegisteredPointer',
  'RegisteredPointer_fromWireType',
  'runDestructor',
  'releaseClassHandle',
  'detachFinalizer',
  'attachFinalizer',
  'makeClassHandle',
  'init_ClassHandle',
  'ClassHandle',
  'throwInstanceAlreadyDeleted',
  'flushPendingDeletes',
  'setDelayFunction',
  'RegisteredClass',
  'shallowCopyInternalPointer',
  'downcastPointer',
  'upcastPointer',
  'validateThis',
  'char_0',
  'char_9',
  'makeLegalFunctionName',
  'getStringOrSymbol',
  'emval_get_global',
  'emval_returnValue',
  'emval_lookupTypes',
  'emval_addMethodCaller',
];
missingLibrarySymbols.forEach(missingLibrarySymbol)

var unexportedSymbols = [
  'run',
  'addOnPreRun',
  'addOnInit',
  'addOnPreMain',
  'addOnExit',
  'addOnPostRun',
  'addRunDependency',
  'removeRunDependency',
  'out',
  'err',
  'callMain',
  'abort',
  'wasmMemory',
  'wasmExports',
  'writeStackCookie',
  'checkStackCookie',
  'intArrayFromBase64',
  'tryParseAsDataURI',
  'convertI32PairToI53Checked',
  'stackSave',
  'stackRestore',
  'stackAlloc',
  'ptrToString',
  'zeroMemory',
  'exitJS',
  'getHeapMax',
  'growMemory',
  'ENV',
  'ERRNO_CODES',
  'strError',
  'DNS',
  'Protocols',
  'Sockets',
  'timers',
  'warnOnce',
  'readEmAsmArgsArray',
  'jstoi_s',
  'getExecutableName',
  'handleException',
  'keepRuntimeAlive',
  'asyncLoad',
  'alignMemory',
  'mmapAlloc',
  'wasmTable',
  'noExitRuntime',
  'getCFunc',
  'freeTableIndexes',
  'functionsInTableMap',
  'setValue',
  'getValue',
  'PATH',
  'PATH_FS',
  'UTF8Decoder',
  'UTF8ArrayToString',
  'UTF8ToString',
  'stringToUTF8Array',
  'stringToUTF8',
  'lengthBytesUTF8',
  'intArrayFromString',
  'stringToAscii',
  'UTF16Decoder',
  'UTF16ToString',
  'stringToUTF16',
  'lengthBytesUTF16',
  'UTF32ToString',
  'stringToUTF32',
  'lengthBytesUTF32',
  'stringToUTF8OnStack',
  'writeArrayToMemory',
  'JSEvents',
  'specialHTMLTargets',
  'findCanvasEventTarget',
  'currentFullscreenStrategy',
  'restoreOldWindowedStyle',
  'UNWIND_CACHE',
  'ExitStatus',
  'getEnvStrings',
  'doReadv',
  'doWritev',
  'initRandomFill',
  'randomFill',
  'promiseMap',
  'uncaughtExceptionCount',
  'exceptionLast',
  'exceptionCaught',
  'ExceptionInfo',
  'Browser',
  'getPreloadedImageData__data',
  'wget',
  'MONTH_DAYS_REGULAR',
  'MONTH_DAYS_LEAP',
  'MONTH_DAYS_REGULAR_CUMULATIVE',
  'MONTH_DAYS_LEAP_CUMULATIVE',
  'SYSCALLS',
  'preloadPlugins',
  'FS_createPreloadedFile',
  'FS_modeStringToFlags',
  'FS_getMode',
  'FS_stdin_getChar_buffer',
  'FS_stdin_getChar',
  'FS_createPath',
  'FS_createDevice',
  'FS_readFile',
  'FS',
  'FS_createDataFile',
  'FS_createLazyFile',
  'MEMFS',
  'TTY',
  'PIPEFS',
  'SOCKFS',
  'tempFixedLengthArray',
  'miniTempWebGLFloatBuffers',
  'miniTempWebGLIntBuffers',
  'GL',
  'AL',
  'GLUT',
  'EGL',
  'GLEW',
  'IDBStore',
  'SDL',
  'SDL_gfx',
  'allocateUTF8',
  'allocateUTF8OnStack',
  'print',
  'printErr',
  'InternalError',
  'BindingError',
  'throwInternalError',
  'throwBindingError',
  'registeredTypes',
  'awaitingDependencies',
  'typeDependencies',
  'tupleRegistrations',
  'structRegistrations',
  'sharedRegisterType',
  'whenDependentTypesAreResolved',
  'embind_charCodes',
  'embind_init_charCodes',
  'readLatin1String',
  'UnboundTypeError',
  'PureVirtualError',
  'GenericWireTypeSize',
  'EmValType',
  'EmValOptionalType',
  'embindRepr',
  'registeredInstances',
  'registeredPointers',
  'registerType',
  'integerReadValueFromPointer',
  'floatReadValueFromPointer',
  'readPointer',
  'finalizationRegistry',
  'detachFinalizer_deps',
  'deletionQueue',
  'delayFunction',
  'emval_freelist',
  'emval_handles',
  'emval_symbols',
  'init_emval',
  'count_emval_handles',
  'Emval',
  'emval_methodCallers',
  'reflectConstruct',
];
unexportedSymbols.forEach(unexportedRuntimeSymbol);



var calledRun;

dependenciesFulfilled = function runCaller() {
  // If run has never been called, and we should call run (INVOKE_RUN is true, and Module.noInitialRun is not false)
  if (!calledRun) run();
  if (!calledRun) dependenciesFulfilled = runCaller; // try this again later, after new deps are fulfilled
};

function callMain() {
  assert(runDependencies == 0, 'cannot call main when async dependencies remain! (listen on Module["onRuntimeInitialized"])');
  assert(__ATPRERUN__.length == 0, 'cannot call main when preRun functions remain to be called');

  var entryFunction = _main;

  var argc = 0;
  var argv = 0;

  try {

    var ret = entryFunction(argc, argv);

    // if we're not running an evented main loop, it's time to exit
    exitJS(ret, /* implicit = */ true);
    return ret;
  }
  catch (e) {
    return handleException(e);
  }
}

function stackCheckInit() {
  // This is normally called automatically during __wasm_call_ctors but need to
  // get these values before even running any of the ctors so we call it redundantly
  // here.
  _emscripten_stack_init();
  // TODO(sbc): Move writeStackCookie to native to to avoid this.
  writeStackCookie();
}

function run() {

  if (runDependencies > 0) {
    return;
  }

  stackCheckInit();

  preRun();

  // a preRun added a dependency, run will be called later
  if (runDependencies > 0) {
    return;
  }

  function doRun() {
    // run may have just been called through dependencies being fulfilled just in this very frame,
    // or while the async setStatus time below was happening
    if (calledRun) return;
    calledRun = true;
    Module['calledRun'] = true;

    if (ABORT) return;

    initRuntime();

    preMain();

    readyPromiseResolve(Module);
    Module['onRuntimeInitialized']?.();

    if (shouldRunNow) callMain();

    postRun();
  }

  if (Module['setStatus']) {
    Module['setStatus']('Running...');
    setTimeout(() => {
      setTimeout(() => Module['setStatus'](''), 1);
      doRun();
    }, 1);
  } else
  {
    doRun();
  }
  checkStackCookie();
}

function checkUnflushedContent() {
  // Compiler settings do not allow exiting the runtime, so flushing
  // the streams is not possible. but in ASSERTIONS mode we check
  // if there was something to flush, and if so tell the user they
  // should request that the runtime be exitable.
  // Normally we would not even include flush() at all, but in ASSERTIONS
  // builds we do so just for this check, and here we see if there is any
  // content to flush, that is, we check if there would have been
  // something a non-ASSERTIONS build would have not seen.
  // How we flush the streams depends on whether we are in SYSCALLS_REQUIRE_FILESYSTEM=0
  // mode (which has its own special function for this; otherwise, all
  // the code is inside libc)
  var oldOut = out;
  var oldErr = err;
  var has = false;
  out = err = (x) => {
    has = true;
  }
  try { // it doesn't matter if it fails
    _fflush(0);
    // also flush in the JS FS layer
    ['stdout', 'stderr'].forEach((name) => {
      var info = FS.analyzePath('/dev/' + name);
      if (!info) return;
      var stream = info.object;
      var rdev = stream.rdev;
      var tty = TTY.ttys[rdev];
      if (tty?.output?.length) {
        has = true;
      }
    });
  } catch(e) {}
  out = oldOut;
  err = oldErr;
  if (has) {
    warnOnce('stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.');
  }
}

if (Module['preInit']) {
  if (typeof Module['preInit'] == 'function') Module['preInit'] = [Module['preInit']];
  while (Module['preInit'].length > 0) {
    Module['preInit'].pop()();
  }
}

// shouldRunNow refers to calling main(), not run().
var shouldRunNow = true;

if (Module['noInitialRun']) shouldRunNow = false;

run();

// end include: postamble.js

// include: postamble_modularize.js
// In MODULARIZE mode we wrap the generated code in a factory function
// and return either the Module itself, or a promise of the module.
//
// We assign to the `moduleRtn` global here and configure closure to see
// this as and extern so it won't get minified.

moduleRtn = Module;

// Assertion for attempting to access module properties on the incoming
// moduleArg.  In the past we used this object as the prototype of the module
// and assigned properties to it, but now we return a distinct object.  This
// keeps the instance private until it is ready (i.e the promise has been
// resolved).
for (const prop of Object.keys(Module)) {
  if (!(prop in moduleArg)) {
    Object.defineProperty(moduleArg, prop, {
      configurable: true,
      get() {
        abort(`Access to module property ('${prop}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`)
      }
    });
  }
}
// end include: postamble_modularize.js



  return moduleRtn;
}
);
})();
if (typeof exports === 'object' && typeof module === 'object') {
  module.exports = Module;
  // This default export looks redundant, but it allows TS to import this
  // commonjs style module.
  module.exports.default = Module;
} else if (typeof define === 'function' && define['amd'])
  define([], () => Module);

class GabberProcessor extends AudioWorkletProcessor {

	static get parameterDescriptors() {
		return [
		{ name: 'bands_per_octave', defaultValue: 36 },
		{ name: 'sample_rate', defaultValue: 48000 },
		{ name: 'ff_min', defaultValue: 110 },
		{ name: 'ff_max', defaultValue: 8000},
		{ name: 'ff_ref', defaultValue: 440 },
		{ name: 'overlap', defaultValue: 0 }
		];
	}
	
	constructor(options){
		super(options);

		this.gabber = Module();

		this.transform = this.gabber.cwrap("transform", "number", ["number","number"]);
		this.bandcenters = this.gabber.cwrap("bandcenters", "number", ["number","number"]);

		this.initialize = this.gabber.cwrap("initialize", "number", ["number","number","number","number","number","number"]);
		
		this.release = this.gabber.cwrap("release", "number", []);
		//console.log(Module);
		//
		var bands_per_octave = options.parameterData.bands_per_octave;

		var sample_rate = options.parameterData.sample_rate;
		var overlap = options.parameterData.overlap;
		
		var ff_min = options.parameterData.ff_min;
		var ff_max = options.parameterData.ff_max;
		var ff_ref = options.parameterData.ff_ref;

		this.analysisDelay = this.initialize(sample_rate, bands_per_octave, ff_min , ff_ref, ff_max, overlap);
        this.inputSamples = 0

		this.counter = 0;

        const capacity = 4096;
        const ptr = this.gabber._malloc(capacity * 4);
        const count = this.bandcenters(ptr, capacity);
        this.bin_centers = Array.from(new Float32Array(this.gabber.HEAPF32.buffer, ptr, count));
        this.gabber._free(ptr);
        const selected = this.bin_centers.map((hz, index) => ({hz, index}))
            .filter(b => b.hz >= ff_min && b.hz <= Math.min(ff_max, sample_rate / 2));
        if (selected.length < 2) throw new Error('Frequency range requires at least two bins');
        this.ff_max_index = selected[0].index;
        this.ff_min_index = selected[selected.length - 1].index;
        this.frequencies = selected.reverse().map(b => b.hz);
        this.sendBinCenters = false;

		this.inputAudioBytes = 128 * 4 * 1000;
    	this.inputAudioPtr = this.gabber._malloc(this.inputAudioBytes);
	}

	process(inputs,outputs,parameters){
		//mono first channel
		var audioInputBuffer = inputs[0][0];
        if (!audioInputBuffer) return true;

		//send the bin center info on the first buffer.
		if(!this.sendBinCenters){
			this.port.postMessage({'ff_max_index': this.ff_max_index, 
        'ff_min_index': this.ff_min_index,
        'bin_centers' : this.bin_centers, 'frequencies': this.frequencies});
		
			this.sendBinCenters = true;
		}

		// Get data byte size, allocate memory on Emscripten heap, and get pointer
		
		// Copy data to Emscripten heap (directly accessed from this.gabber.HEAPU8)
		var audioHeap = new Uint8Array(this.gabber.HEAPU8.buffer, this.inputAudioPtr, this.inputAudioBytes );
		audioHeap.set(new Uint8Array(audioInputBuffer.buffer));

		var max_bin_index = this.transform(audioHeap.byteOffset,audioInputBuffer.length);
        this.inputSamples += audioInputBuffer.length;

		if(max_bin_index!=0){
			//Retrieve the frequency domain data
			var frequencyData = new Float32Array(this.gabber.HEAPF32.buffer, this.inputAudioPtr, this.inputAudioBytes/4);

			var maxBand = 1;
			var maxValue = 0;

      		var coefficents = []
			for( var i = 0 ; i < max_bin_index ; i+=3){
			  var t  = ~~frequencyData[i+0]; //time in audio samples
			  var fi = ~~frequencyData[i+1]; //Frequency band 
			  var m  =   frequencyData[i+2] // magnitude value

        	  var f = this.bin_centers[fi] //frequency in Hz
			  var fin = this.ff_min_index - fi;

			  if(fin >= 0 && fin < this.frequencies.length)
			  coefficents.push([t,fi,m,f,fin]);
			}
			this.port.postMessage(coefficents);
		}

        if (this.inputSamples % 2048 === 0)
            this.port.postMessage({analysis_sample: this.inputSamples - this.analysisDelay - 1});

		//this.gabber._free(audioHeap.byteOffset);

		return true;
	}
}


registerProcessor('gabber-processor', GabberProcessor);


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
    var f = 'data:application/octet-stream;base64,AGFzbQEAAAABsgVZYAF/AX9gAn9/AX9gAn9/AGADf39/AX9gAX8AYAZ/f39/f38Bf2ADf39/AGAAAGAEf39/fwBgBX9/f39/AX9gAAF/YAZ/f39/f38AYAR/f39/AX9gCH9/f39/f39/AX9gBX9/f39/AGAHf39/f39/fwBgAXwBfGAHf39/f39/fwF/YAV/f39/fgF/YAV/fn5+fgBgAAF+YAV/f39/fAF/YAN/fn8BfmABfQF9YAR/f39/AX5gBn9/f39+fwF/YAp/f39/f39/f39/AGAHf39/f39+fgF/YAJ/fgF/YAF/AXxgAXwBf2ACfH8BfGAFf39+f38AYAR/fn5/AGAKf39/f39/f39/fwF/YAZ/f39/fn4Bf2AEf35+fwF/YAJ/fgBgAnx8AXxgAn98AXxgA3x+fgF8YAABfGABfABgAXwBfmAEfn5+fgF/YAR/f39+AX5gBn98f39/fwF/YAJ+fwF/YAN/f38BfmACf38BfWACf38BfGADf39/AX1gA39/fwF8YAx/f39/f39/f39/f38Bf2AGf39/f3x/AX9gB39/f39+fn8Bf2ALf39/f39/f39/f38Bf2APf39/f39/f39/f39/f39/AGAIf39/f39/f38AYAZ8f3x8fHwBf2AHf39+fn9/fwBgBH9/fn8AYAV/f3x/fwF/YAN/f3wBfGAIf39/f35+fH8AYAV/f35+fwBgAnx/AX9gA3x8fwF8YAJ9fQF9YAF/AX1gAn98AX9gAn99AGACf3wAYAJ+fgF/YAN/fn4AYAJ/fwF+YAJ+fgF9YAJ+fgF8YAN/f34AYAN+f38Bf2ACfn8BfmABfwF+YAZ/f39+f38AYAR/f35/AX5gBn9/f39/fgF/YAh/f39/f39+fgF/YAl/f39/f39/f38Bf2AEf35/fwF/YAV/f39+fgAC7QQVA2Vudg1fX2Fzc2VydF9mYWlsAAgDZW52C19fY3hhX3Rocm93AAYDZW52FV9lbXNjcmlwdGVuX21lbWNweV9qcwAGA2VudhZlbXNjcmlwdGVuX3Jlc2l6ZV9oZWFwAAAWd2FzaV9zbmFwc2hvdF9wcmV2aWV3MQhmZF93cml0ZQAMFndhc2lfc25hcHNob3RfcHJldmlldzEHZmRfcmVhZAAMFndhc2lfc25hcHNob3RfcHJldmlldzEIZmRfY2xvc2UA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bl9zdGFja19nZXRfY3VycmVudADcDg5keW5DYWxsX3ZpaWppaQDiDgxkeW5DYWxsX2ppamkA4w4OZHluQ2FsbF9paWlpaWoA5A4PZHluQ2FsbF9paWlpaWpqAOUOEGR5bkNhbGxfaWlpaWlpamoA5g4J9gUBAEEBC/gCKL4Oxw6rAawBrgGvAbABsgGzAbQBtQG8Ab4BwAHBAcIBxAHGAcUBxwHgAeIB4QHjAfcB+AH6AfsB/AH9Af4B/wGAAoUChwKJAooCiwKNAo8CjgKQAqMCpQKkAqYCqQGqAfUB9gHKA8sDlwGVAZMB0QOUAdIDgwSEBIUEhgSIBIkEkASRBJIEkwSUBJYElwSZBJsEnAShBKIEowSlBKYE0AToBOkE7ASLAdUH7AmCCooKlgqEC4cLiwuOC5ELlAuWC5gLmgucC54LoAuiC6QL9wn7CZIKpwqoCqkKqgqrCqwKrQquCq8KsAr8CLoKuwq+CsEKwgrFCsYKyArvCvAK8wr1CvcK+Qr9CvEK8gr0CvYK+Ar6Cv4KnQWRCpcKmAqZCpoKmwqcCp4KnwqhCqIKowqkCqUKsQqyCrMKtAq1CrYKtwq4CskKygrMCs4KzwrQCtEK0wrUCtUK1grXCtgK2QraCtsK3ArdCt8K4QriCuMK5ArmCucK6ArpCuoK6wrsCu0K7gqcBZ4FnwWgBaMFpAWlBaYFpwWrBacLrAW6BcMFxgXJBcwFzwXSBdcF2gXdBagL5AXuBfMF9QX3BfkF+wX9BYEGgwaFBqkLlgaeBqUGpwapBqsGtAa2BqoLugbDBscGyQbLBs0G0wbVBqsLrQveBt8G4AbhBuMG5QboBoILiQuPC50LoQuVC5kLrguwC/cG+Ab5Bv8GgQeDB4YHhQuMC5ILnwujC5cLmwuyC7ELkwe0C7MLmQe1C58HogejB6QHpQemB6cHqAepB7YLqgerB6wHrQeuB68HsAexB7IHtwuzB7YHtwe4B7wHvQe+B78HwAe4C8EHwgfDB8QHxQfGB8cHyAfJB7kL1AfsB7oLlAimCLsL1AjgCLwL4QjuCL0L9gj3CPgIvgv5CPoI+wjdDd4NnQ6eDqEOnw6gDqUOog6oDr0Oug6vDqMOvA65DrAOpA67DrYOsw7CDsMOxQ7GDr8OwA7LDswOzg7YDgrPigvUDhYAENAOEKkEENEEECcQ1wMQ3A0Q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AAALQcAZQYINQeoAQeYPEAAAC0HeGEGCDUGSCkHTChAAAAtB7xhBgg1BxApB0woQAAALQdMMQYINQd8KQdMKEAAAC0HTDEGCDUHpCkHTChAAAAsIAEG8ChA8AAvSAQEGfyMAQRBrIgMkAAJAIANBBGogABDkASIELQAAQQFHDQAgASACaiIFIAEgACAAKAIAQXRqKAIAaiICKAIEQbABcUEgRhshBiACKAIYIQcCQCACKAJMQX9HDQAgA0EMaiACEMYDIANBDGpBoIICELIFIghBICAIKAIAKAIcEQEAIQggA0EMahCtBRogAiAINgJMCyAHIAEgBiAFIAIgAiwATBBJDQAgACAAKAIAQXRqKAIAaiICIAIoAhBBBXIQyAMLIAQQ5QEaIANBEGokACAAC40EAQ1/IABBkAFqIQFBACECQQAhA0EAIQQCQAJAAkADQCADIQUgACgCiAEgBCIGayIHIAcgACgCCCIDIAAoAowBIAIiAhsiCCAHIAhIGyIJayEEAkACQCACQQJIDQAgByAITA0AIANBBkkNACAEIANIDQAgAiECDAELIAAgBSACIAYgCSAGaiAHIAhMIAQQKiACQQFqIQILIAIhCgJAAkAgACgClAEiAiAAKAKYASIDTw0AIAJBADYCACAAIAJBBGoiAjYClAEgAiECDAELIAIgASgCACILayIMQQJ1QQFqIgRBgICAgARPDQIgAyALayIDQQF1Ig0gBCANIARLG0H/////AyADQfz///8HSRsiA0GAgICABE8NAyADQQJ0IgQQ4A0iDSAMaiIDQQA2AgAgDSAEaiENIANBBGohDCADIQMgAiEEAkAgAiALRg0AA0AgA0F8aiIDIARBfGoiAigCADYCACADIQMgAiEEIAIgC0cNAAsLIAAgDTYCmAEgACAMNgKUASAAIAM2ApABAkAgC0UNACALEOMNCyAMIQILIAAgAiILNgKUASALQXxqIAAoApwBIApBAnRqQXxqKAIANgIAIAohAiAFQQFqIQMgCSAGaiEEIAcgCEoNAAsgCyAAKAKQAWtBAnUgACgCxAFHDQIPCyABECsACxAsAAtBggpBgg1BowtBngoQAAAL4AgCA38GfCMAQRBrIgUkACAAQgA3AjQgAEEANgIsIAAgAzYCDCAAIAI6AAUgAEEAOgAEIABBADYCAAJAAkAgBEQAAAAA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RQ0AIAUgBSgCAEF/aiIBNgIAIAENACACIAVBPGo2AgggAkEIahAxIAIgBUEwajYCDCACQQxqEDEgBRDjDQsgBkEANgIAIAYhBSAEIAZHDQAMAgsACyAAIAk2AgggACAINgIEIAAgBTYCAAsCQCAERQ0AIAQQ4w0LIAJBEGokACAIDwsgABA+AAsQLAALCABBvAoQPAALFABBCBCcDiAAED1BpNQBQQMQAQALFwAgACABEPANIgFBkNQBQQhqNgIAIAELCABBvAoQPAALoAUBA38gASABIABGIgI6AAwCQCACDQAgASEBA0AgASICKAIIIgEtAAwNAQJAAkAgASABKAIIIgMoAgAiBEcNAAJAIAMoAgQiBEUNACAELQAMDQAgAUEBOgAMIAMgAyAARjoADCAEQQE6AAwgAyEBQQENAgwECyACIQMCQCACIAEoAgBGDQAgASABKAIEIgIoAgAiAzYCBAJAIANFDQAgAyABNgIICyACIAEoAgg2AggCQAJAIAEgASgCCCIDKAIARw0AIAMgAjYCAAwBCyADIAI2AgQLIAIgATYCACABIAI2AgggASEDCyADKAIIIgFBAToADCABKAIIIgFBADoADCABIAEoAgAiAigCBCIDNgIAAkAgA0UNACADIAE2AggLIAIgASgCCDYCCAJAAkAgASABKAIIIgMoAgBHDQAgAyACNgIADAELIAMgAjYCBAsgAiABNgIEIAEgAjYCCCABIQFBAA0BDAMLAkACQCAERQ0AIAQtAAwNACABQQE6AAwgAyADIABGOgAMIARBAToADEEBIQIgAyEBDAELIAIhBAJAIAIgASgCACIDRw0AIAEgAygCBCICNgIAAkAgAkUNACACIAE2AggLIAMgASgCCDYCCAJAAkAgASABKAIIIgIoAgBHDQAgAiADNgIADAELIAIgAzYCBAsgAyABNgIEIAEgAzYCCCABIQQLIAQoAggiAUEBOgAMIAEoAggiAUEAOgAMIAEgASgCBCICKAIAIgM2AgQCQCADRQ0AIAMgATYCCAsgAiABKAIINgIIAkACQCABIAEoAggiAygCAEcNACADIAI2AgAMAQsgAyACNgIECyACIAE2AgAgASACNgIIQQAhAiABIQELIAEhASACRQ0CCyABIgIhASACIABHDQALCwvqAQICfwF8IABBADYCDCAAQgA3AgQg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ahCDAyAEQRBqJAALBwAgABCFAwsYACAAIAEoAgA2AgAgACACKAIANgIEIAALCQAgACABEIYDCw0AIAAgASAAEIUDa2oLBwAgABCAAwsYACAAIAEoAgA2AgAgACACKAIANgIEIAALBwAgABCBAwsEACAACxgAAkAgAkUNACAAIAEgAkECdBBdGgsgAAsMACAAIAEgAhCEAxoLGAAgACABKAIANgIAIAAgAigCADYCBCAACwQAIAALCQAgACABEIcDCw0AIAAgASAAEIEDa2oLFQAgAEIANwIAIABBCGpBADYCACAACwcAIAAQigMLBwAgABCLAwsEACAACwoAIAAQuQIoAgALCgAgABC5AhCOAwsEACAACwQAIAALBAAgAAsLACAAIAEgAhCVAwsJACAAIAEQlwMLMQEBfyAAELkCIgIgAi0AC0GAAXEgAUH/AHFyOgALIAAQuQIiACAALQALQf8AcToACwsMACAAIAEtAAA6AAALCwAgASACQQEQmAMLBwAgABCeAwsOACABELoCGiAAELoCGgseAAJAIAIQmQNFDQAgACABIAIQmgMPCyAAIAEQmwMLBwAgAEEISwsLACAAIAEgAhCcAwsJACAAIAEQnQMLCwAgACABIAIQ6w0LCQAgACABEOQNCwQAIAALBwAgABCgAwsEACAACwQAIAALBAAgAAsJACAAIAEQpQMLvwEBAn8jAEEQayIEJAACQCADIAAQpgNLDQACQAJAIAMQpwNFDQAgACADEJMDIAAQjQMhBQwBCyAEQQhqIAAQugIgAxCoA0EBahCpAyAEKAIIIgUgBCgCDBCqAyAAIAUQqwMgACAEKAIMEKwDIAAgAxCtAwsCQANAIAEgAkYNASAFIAEQlAMgBUEBaiEFIAFBAWohAQwACwALIARBADoAByAFIARBB2oQlAMgACADEK8CIARBEGokAA8LIAAQrgMACwcAIAEgAGsLGQAgABC9AhCvAyIAIAAQsANBAXZLdkF4agsHACAAQQtJCy0BAX9BCiEBAkAgAEELSQ0AIABBAWoQswMiACAAQX9qIgAgAEELRhshAQsgAQsZACABIAIQsgMhASAAIAI2AgQgACABNgIACwIACwwAIAAQuQIgATYCAAs6AQF/IAAQuQIiAiACKAIIQYCAgIB4cSABQf////8HcXI2AgggABC5AiIAIAAoAghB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ASADrSIEiIQhASACIASIIQILIAAgATcDACAAIAI3AwgLmgsCBX8PfiMAQeAAayIFJAAgBEL///////8/gyEKIAQgAoVCgICAgICAgICAf4MhCyACQv///////z+DIgxCIIghDSAEQjCIp0H//wFxIQYCQAJAAkAgAkIwiKdB//8BcSIHQYGAfmpBgoB+SQ0AQQAhCCAGQYGAfmpBgYB+Sw0BCwJAIAFQIAJC////////////AIMiDkKAgICAgIDA//8AVCAOQoCAgICAgMD//wBRGw0AIAJCgICAgICAIIQhCwwCCwJAIANQIARC////////////AIMiAkKAgICAgIDA//8AVCACQoCAgICAgMD//wBRGw0AIARCgICAgICAIIQhCyADIQEMAgsCQCABIA5CgICAgICAwP//AIWEQgBSDQACQCADIAKEUEUNAEKAgICAgIDg//8AIQtCACEBDAMLIAtCgICAgICAwP//AIQhC0IAIQEMAgsCQCADIAJCgICAgICAwP//AIWEQgBSDQAgASAOhCECQgAhAQJAIAJQRQ0AQoCAgICAgOD//wAhCwwDCyALQoCAgICAgMD//wCEIQsMAgsCQCABIA6EQgBSDQBCACEBDAILAkAgAyAChEIAUg0AQgAhAQwCC0EAIQgCQCAOQv///////z9WDQAgBUHQAGogASAMIAEgDCAMUCIIG3kgCEEGdK18pyIIQXFqEKwEQRAgCGshCCAFQdgAaikDACIMQiCIIQ0gBSkDUCEBCyACQv///////z9WDQAgBUHAAGogAyAKIAMgCiAKUCIJG3kgCUEGdK18pyIJQXFqEKwEIAggCWtBEGohCCAFQcgAaikDACEKIAUpA0AhAwsgA0IPhiIOQoCA/v8PgyICIAFCIIgiBH4iDyAOQiCIIg4gAUL/////D4MiAX58IhBCIIYiESACIAF+fCISIBFUrSACIAxC/////w+DIgx+IhMgDiAEfnwiESADQjGIIApCD4YiFIRC/////w+DIgMgAX58IhUgEEIgiCAQIA9UrUIghoR8IhAgAiANQoCABIQiCn4iFiAOIAx+fCINIBRCIIhCgICAgAiEIgIgAX58Ig8gAyAEfnwiFEIghnwiF3whASAHIAZqIAhqQYGAf2ohBgJAAkAgAiAEfiIYIA4gCn58IgQgGFStIAQgAyAMfnwiDiAEVK18IAIgCn58IA4gESATVK0gFSARVK18fCIEIA5UrXwgAyAKfiIDIAIgDH58IgIgA1StQiCGIAJCIIiEfCAEIAJCIIZ8IgIgBFStfCACIBRCIIggDSAWVK0gDyANVK18IBQgD1StfEIghoR8IgQgAlStfCAEIBAgFVStIBcgEFStfHwiAiAEVK18IgRCgICAgICAwACDUA0AIAZBAWohBgwBCyASQj+IIQMgBEIBhiACQj+IhCEEIAJCAYYgAUI/iIQhAiASQgGGIRIgAyABQgGGhCEBCwJAIAZB//8BSA0AIAtCgICAgICAwP//AIQhC0IAIQEMAQsCQAJAIAZBAEoNAAJAQQEgBmsiB0H/AEsNACAFQTBqIBIgASAGQf8AaiIGEKwEIAVBIGogAiAEIAYQrAQgBUEQaiASIAEgBxCvBCAFIAIgBCAHEK8EIAUpAyAgBSkDEIQgBSkDMCAFQTBqQQhqKQMAhEIAUq2EIRIgBUEgakEIaikDACAFQRBqQQhqKQMAhCEBIAVBCGopAwAhBCAFKQMAIQIMAgtCACEBDAILIAatQjCGIARC////////P4OEIQQLIAQgC4QhCwJAIBJQIAFCf1UgAUKAgICAgICAgIB/URsNACALIAJCAXwiAVCtfCELDAELAkAgEiABQoCAgICAgICAgH+FhEIAUQ0AIAIhAQwBCyALIAIgAkIBg3wiASACVK18IQsLIAAgATcDACAAIAs3AwggBUHgAGokAAsEAEEACwQAQQAL6goCBH8EfiMAQfAAayIFJAAgBEL///////////8AgyEJAkACQAJAIAFQIgYgAkL///////////8AgyIKQoCAgICAgMCAgH98QoCAgICAgMCAgH9UIApQGw0AIANCAFIgCUKAgICAgIDAgIB/fCILQoCAgICAgMCAgH9WIAtCgICAgICAwICAf1EbDQELAkAgBiAKQoCAgICAgMD//wBUIApCgICAgICAwP//AFEbDQAgAkKAgICAgIAghCEEIAEhAwwCCwJAIANQIAlCgICAgICAwP//AFQgCUKAgICAgIDA//8AURsNACAEQoCAgICAgCCEIQQMAgsCQCABIApCgICAgICAwP//AIWEQgBSDQBCgICAgICA4P//ACACIAMgAYUgBCAChUKAgICAgICAgIB/hYRQIgYbIQRCACABIAYbIQMMAgsgAyAJQoCAgICAgMD//wCFhFANAQJAIAEgCoRCAFINACADIAmEQgBSDQIgAyABgyEDIAQgAoMhBAwCCyADIAmEUEUNACABIQMgAiEEDAELIAMgASADIAFWIAkgClYgCSAKURsiBxshCSAEIAIgBxsiC0L///////8/gyEKIAIgBCAHGyIMQjCIp0H//wFxIQgCQCALQjCIp0H//wFxIgYNACAFQeAAaiAJIAogCSAKIApQIgYbeSAGQQZ0rXynIgZBcWoQrARBECAGayEGIAVB6ABqKQMAIQogBSkDYCEJCyABIAMgBxshAyAMQv///////z+DIQECQCAIDQAgBUHQAGogAyABIAMgASABUCIHG3kgB0EGdK18pyIHQXFqEKwEQRAgB2shCCAFQdgAaikDACEBIAUpA1AhAwsgAUIDhiADQj2IhEKAgICAgICABIQhASAKQgOGIAlCPYiEIQwgA0IDhiEKIAQgAoUhAwJAIAYgCEYNAAJAIAYgCGsiB0H/AE0NAEIAIQFCASEKDAELIAVBwABqIAogAUGAASAHaxCsBCAFQTBqIAogASAHEK8EIAUpAzAgBSkDQCAFQcAAakEIaikDAIRCAFKthCEKIAVBMGpBCGopAwAhAQsgDEKAgICAgICABIQhDCAJQgOGIQkCQAJAIANCf1UNAEIAIQNCACEEIAkgCoUgDCABhYRQDQIgCSAKfSECIAwgAX0gCSAKVK19IgRC/////////wNWDQEgBUEgaiACIAQgAiAEIARQIgcbeSAHQQZ0rXynQXRqIgcQrAQgBiAHayEGIAVBKGopAwAhBCAFKQMgIQIMAQsgASAMfCAKIAl8IgIgClStfCIEQoCAgICAgIAIg1ANACACQgGIIARCP4aEIApCAYOEIQIgBkEBaiEGIARCAYghBAsgC0KAgICAgICAgIB/gyEKAkAgBkH//wFIDQAgCkKAgICAgIDA//8AhCEEQgAhAwwBC0EAIQcCQAJAIAZBAEwNACAGIQcMAQsgBUEQaiACIAQgBkH/AGoQrAQgBSACIARBASAGaxCvBCAFKQMAIAUpAxAgBUEQakEIaikDAIRCAFKthCECIAVBCGopAwAhBAsgAkIDiCAEQj2GhCEDIAetQjCGIARCA4hC////////P4OEIAqEIQQgAqdBB3EhBgJAAkACQAJAAkAQsQQOAwABAgMLAkAgBkEERg0AIAQgAyAGQQRLrXwiCiADVK18IQQgCiEDDAMLIAQgAyADQgGDfCIKIANUrXwhBCAKIQMMAwsgBCADIApCAFIgBkEAR3GtfCIKIANUrXwhBCAKIQMMAQsgBCADIApQIAZBAEdxrXwiCiADVK18IQQgCiEDCyAGRQ0BCxCyBBoLIAAgAzcDACAAIAQ3AwggBUHwAGokAAv6AQICfwR+IwBBEGsiAiQAIAG9IgRC/////////weDIQUCQAJAIARCNIhC/w+DIgZQDQACQCAGQv8PUQ0AIAVCBIghByAFQjyGIQUgBkKA+AB8IQYMAgsgBUIEiCEHIAVCPIYhBUL//wEhBgwBCwJAIAVQRQ0AQgAhBUIAIQdCACEGDAELIAIgBUIAIASnZ0EgciAFQiCIp2cgBUKAgICAEFQbIgNBMWoQrARBjPgAIANrrSEGIAJBCGopAwBCgICAgICAwACFIQcgAikDACEFCyAAIAU3AwAgACAGQjCGIARCgICAgICAgICAf4OEIAeENwMIIAJBEGokAAvmAQIBfwJ+QQEhBAJAIABCAFIgAUL///////////8AgyIFQoCAgICAgMD//wBWIAVCgICAgICAwP//AFEbDQAgAkIAUiADQv///////////wCDIgZCgICAgICAwP//AFYgBkKAgICAgIDA//8AURsNAAJAIAIgAIQgBiAFhIRQRQ0AQQAPCwJAIAMgAYNCAFMNAAJAIAAgAlQgASADUyABIANRG0UNAEF/DwsgACAChSABIAOFhEIAUg8LAkAgACACViABIANVIAEgA1EbRQ0AQX8PCyAAIAKFIAEgA4WEQgBSIQQLIAQL2AECAX8CfkF/IQQCQCAAQgBSIAFC////////////AIMiBUKAgICAgIDA//8AViAFQoCAgICAgMD//wBRGw0AIAJCAFIgA0L///////////8AgyIGQoCAgICAgMD//wBWIAZCgICAgICAwP//AFEbDQACQCACIACEIAYgBYSEUEUNAEEADwsCQCADIAGDQgBTDQAgACACVCABIANTIAEgA1EbDQEgACAChSABIAOFhEIAUg8LIAAgAlYgASADVSABIANRGw0AIAAgAoUgASADhYRCAFIhBAsgBAs8ACAAIAE3AwAgACAEQjCIp0GAgAJxIAJCgICAgICAwP//AINCMIincq1CMIYgAkL///////8/g4Q3AwgLdQIBfwJ+IwBBEGsiAiQAAkACQCABDQBCACEDQgAhBAwBCyACIAGtQgBB8AAgAWciAUEfc2sQrAQgAkEIaikDAEKAgICAgIDAAIVBnoABIAFrrUIwhnwhBCACKQMAIQMLIAAgAzcDACAAIAQ3AwggAkEQaiQAC0gBAX8jAEEQayIFJAAgBSABIAIgAyAEQoCAgICAgICAgH+FELMEIAUpAwAhBCAAIAVBCGopAwA3AwggACAENwMAIAVBEGokAAvnAgEBfyMAQdAAayIEJAACQAJAIANBgIABSA0AIARBIGogASACQgBCgICAgICAgP//ABCwBCAEQSBqQQhqKQMAIQIgBCkDICEBAkAgA0H//wFPDQAgA0GBgH9qIQMMAgsgBEEQaiABIAJCAEKAgICAgICA//8AELAEIANB/f8CIANB/f8CSRtBgoB+aiEDIARBEGpBCGopAwAhAiAEKQMQIQEMAQsgA0GBgH9KDQAgBEHAAGogASACQgBCgICAgICAgDkQsAQgBEHAAGpBCGopAwAhAiAEKQNAIQECQCADQfSAfk0NACADQY3/AGohAwwBCyAEQTBqIAEgAkIAQoCAgICAgIA5ELAEIANB6IF9IANB6IF9SxtBmv4BaiEDIARBMGpBCGopAwAhAiAEKQMwIQELIAQgASACQgAgA0H//wBqrUIwhhCwBCAAIARBCGopAwA3AwggACAEKQMANwMAIARB0ABqJAALdQEBfiAAIAQgAX4gAiADfnwgA0IgiCICIAFCIIgiBH58IANC/////w+DIgMgAUL/////D4MiAX4iBUIgiCADIAR+fCIDQiCIfCADQv////8PgyACIAF+fCIBQiCIfDcDCCAAIAFCIIYgBUL/////D4OENwMAC+cQAgV/D34jAEHQAmsiBSQAIARC////////P4MhCiACQv///////z+DIQsgBCAChUKAgICAgICAgIB/gyEMIARCMIinQf//AXEhBgJAAkACQCACQjCIp0H//wFxIgdBgYB+akGCgH5JDQBBACEIIAZBgYB+akGBgH5LDQELAkAgAVAgAkL///////////8AgyINQoCAgICAgMD//wBUIA1CgICAgICAwP//AFEbDQAgAkKAgICAgIAghCEMDAILAkAgA1AgBEL///////////8AgyICQoCAgICAgMD//wBUIAJCgICAgICAwP//AFEbDQAgBEKAgICAgIAghCEMIAMhAQwCCwJAIAEgDUKAgICAgIDA//8AhYRCAFINAAJAIAMgAkKAgICAgIDA//8AhYRQRQ0AQgAhAUKAgICAgIDg//8AIQwMAwsgDEKAgICAgIDA//8AhCEMQgAhAQwCCwJAIAMgAkKAgICAgIDA//8AhYRCAFINAEIAIQEMAgsCQCABIA2EQgBSDQBCgICAgICA4P//ACAMIAMgAoRQGyEMQgAhAQwCCwJAIAMgAoRCAFINACAMQoCAgICAgMD//wCEIQxCACEBDAILQQAhCAJAIA1C////////P1YNACAFQcACaiABIAsgASALIAtQIggbeSAIQQZ0rXynIghBcWoQrARBECAIayEIIAVByAJqKQMAIQsgBSkDwAIhAQsgAkL///////8/Vg0AIAVBsAJqIAMgCiADIAogClAiCRt5IAlBBnStfKciCUFxahCsBCAJIAhqQXBqIQggBUG4AmopAwAhCiAFKQOwAiEDCyAFQaACaiADQjGIIApCgICAgICAwACEIg5CD4aEIgJCAEKAgICAsOa8gvUAIAJ9IgRCABC7BCAFQZACakIAIAVBoAJqQQhqKQMAfUIAIARCABC7BCAFQYACaiAFKQOQAkI/iCAFQZACakEIaikDAEIBhoQiBEIAIAJCABC7BCAFQfABaiAEQgBCACAFQYACakEIaikDAH1CABC7BCAFQeABaiAFKQPwAUI/iCAFQfABakEIaikDAEIBhoQiBEIAIAJCABC7BCAFQdABaiAEQgBCACAFQeABakEIaikDAH1CABC7BCAFQcABaiAFKQPQAUI/iCAFQdABakEIaikDAEIBhoQiBEIAIAJCABC7BCAFQbABaiAEQgBCACAFQcABakEIaikDAH1CABC7BCAFQaABaiACQgAgBSkDsAFCP4ggBUGwAWpBCGopAwBCAYaEQn98IgRCABC7BCAFQZABaiADQg+GQgAgBEIAELsEIAVB8ABqIARCAEIAIAVBoAFqQQhqKQMAIAUpA6ABIgogBUGQAWpBCGopAwB8IgIgClStfCACQgFWrXx9QgAQuwQgBUGAAWpCASACfUIAIARCABC7BCAIIAcgBmtqIQYCQAJAIAUpA3AiD0IBhiIQIAUpA4ABQj+IIAVBgAFqQQhqKQMAIhFCAYaEfCINQpmTf3wiEkIgiCICIAtCgICAgICAwACEIhNCAYYiFEIgiCIEfiIVIAFCAYYiFkIgiCIKIAVB8ABqQQhqKQMAQgGGIA9CP4iEIBFCP4h8IA0gEFStfCASIA1UrXxCf3wiD0IgiCINfnwiECAVVK0gECAPQv////8PgyIPIAFCP4giFyALQgGGhEL/////D4MiC358IhEgEFStfCANIAR+fCAPIAR+IhUgCyANfnwiECAVVK1CIIYgEEIgiIR8IBEgEEIghnwiECARVK18IBAgEkL/////D4MiEiALfiIVIAIgCn58IhEgFVStIBEgDyAWQv7///8PgyIVfnwiGCARVK18fCIRIBBUrXwgESASIAR+IhAgFSANfnwiBCACIAt+fCILIA8gCn58Ig1CIIggBCAQVK0gCyAEVK18IA0gC1StfEIghoR8IgQgEVStfCAEIBggAiAVfiICIBIgCn58IgtCIIggCyACVK1CIIaEfCICIBhUrSACIA1CIIZ8IAJUrXx8IgIgBFStfCIEQv////////8AVg0AIBQgF4QhEyAFQdAAaiACIAQgAyAOELsEIAFCMYYgBUHQAGpBCGopAwB9IAUpA1AiAUIAUq19IQogBkH+/wBqIQZCACABfSELDAELIAVB4ABqIAJCAYggBEI/hoQiAiAEQgGIIgQgAyAOELsEIAFCMIYgBUHgAGpBCGopAwB9IAUpA2AiC0IAUq19IQogBkH//wBqIQZCACALfSELIAEhFgsCQCAGQf//AUgNACAMQoCAgICAgMD//wCEIQxCACEBDAELAkACQCAGQQFIDQAgCkIBhiALQj+IhCEBIAatQjCGIARC////////P4OEIQogC0IBhiEEDAELAkAgBkGPf0oNAEIAIQEMAgsgBUHAAGogAiAEQQEgBmsQrwQgBUEwaiAWIBMgBkHwAGoQrAQgBUEgaiADIA4gBSkDQCICIAVBwABqQQhqKQMAIgoQuwQgBUEwakEIaikDACAFQSBqQQhqKQMAQgGGIAUpAyAiAUI/iIR9IAUpAzAiBCABQgGGIgtUrX0hASAEIAt9IQQLIAVBEGogAyAOQgNCABC7BCAFIAMgDkIFQgAQuwQgCiACIAJCAYMiCyAEfCIEIANWIAEgBCALVK18IgEgDlYgASAOURutfCIDIAJUrXwiAiADIAJCgICAgICAwP//AFQgBCAFKQMQViABIAVBEGpBCGopAwAiAlYgASACURtxrXwiAiADVK18IgMgAiADQoCAgICAgMD//wBUIAQgBSkDAFYgASAFQQhqKQMAIgRWIAEgBFEbca18IgEgAlStfCAMhCEMCyAAIAE3AwAgACAMNwMIIAVB0AJqJAALSwIBfgJ/IAFC////////P4MhAgJAAkAgAUIwiKdB//8BcSIDQf//AUYNAEEEIQQgAw0BQQJBAyACIACEUBsPCyACIACEUCEECyAEC9IGAgR/A34jAEGAAWsiBSQAAkACQAJAIAMgBEIAQgAQtQRFDQAgAyAEEL0ERQ0AIAJCMIinIgZB//8BcSIHQf//AUcNAQsgBUEQaiABIAIgAyAEELAEIAUgBSkDECIEIAVBEGpBCGopAwAiAyAEIAMQvAQgBUEIaikDACECIAUpAwAhBAwBCwJAIAEgAkL///////////8AgyIJIAMgBEL///////////8AgyIKELUEQQBKDQACQCABIAkgAyAKELUERQ0AIAEhBAwCCyAFQfAAaiABIAJCAEIAELAEIAVB+ABqKQMAIQIgBSkDcCEEDAELIARCMIinQf//AXEhCAJAAkAgB0UNACABIQQMAQsgBUHgAGogASAJQgBCgICAgICAwLvAABCwBCAFQegAaikDACIJQjCIp0GIf2ohByAFKQNgIQQLAkAgCA0AIAVB0ABqIAMgCkIAQoCAgICAgMC7wAAQsAQgBUHYAGopAwAiCkIwiKdBiH9qIQggBSkDUCEDCyAKQv///////z+DQoCAgICAgMAAhCELIAlC////////P4NCgICAgICAwACEIQkCQCAHIAhMDQADQAJAAkAgCSALfSAEIANUrX0iCkIAUw0AAkAgCiAEIAN9IgSEQgBSDQAgBUEgaiABIAJCAEIAELAEIAVBKGopAwAhAiAFKQMgIQQMBQsgCkIBhiAEQj+IhCEJDAELIAlCAYYgBEI/iIQhCQsgBEIBhiEEIAdBf2oiByAISg0ACyAIIQcLAkACQCAJIAt9IAQgA1StfSIKQgBZDQAgCSEKDAELIAogBCADfSIEhEIAUg0AIAVBMGogASACQgBCABCwBCAFQThqKQMAIQIgBSkDMCEEDAELAkAgCkL///////8/Vg0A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AIQgBRsiB0GAASAEaxCsBCACIAAgByAEEK8EIAJBCGopAwAiAEIZiKchBAJAAkAgAikDACAGIANHIAIpAxAgAkEQakEIaikDAIRCAFJxrYQiB1AgAEL///8PgyIAQoCAgAhUIABCgICACFEbDQAgBEEBaiEEDAELIAcgAEKAgIAIhYRCAFINACAEQQFxIARqIQQLIARBgICABHMgBCAEQf///wNLIgMbIQQLIAJBIGokACADQRd0IAFCIIinQYCAgIB4cXIgBHK+C5AEAgV/An4jAEEgayICJAAgAUL///////8/gyEHAkACQCABQjCIQv//AYMiCKciA0H/h39qQf0PSw0AIABCPIggB0IEhoQhByADQYCIf2qtIQgCQAJAIABC//////////8PgyIAQoGAgICAgICACFQNACAHQgF8IQcMAQsgAEKAgICAgICAgAhSDQAgB0IBgyAHfCEHC0IAIAcgB0L/////////B1YiAxshACADrSAIfCEHDAELAkAgACAHhFANACAIQv//AVINACAAQjyIIAdCBIaEQoCAgICAgIAEhCEAQv8PIQcMAQsCQCADQf6HAU0NAEL/DyEHQgAhAAwBCwJAQYD4AEGB+AAgCFAiBBsiBSADayIGQfAATA0AQgAhAEIAIQcMAQsgAkEQaiAAIAcgB0KAgICAgIDAAIQgBBsiB0GAASAGaxCsBCACIAAgByAGEK8EIAIpAwAiB0I8iCACQQhqKQMAQgSGhCEAAkACQCAHQv//////////D4MgBSADRyACKQMQIAJBEGpBCGopAwCEQgBSca2EIgdCgYCAgICAgIAIVA0AIABCAXwhAAwBCyAHQoCAgICAgICACFINACAAQgGDIAB8IQALIABCgICAgICAgAiFIAAgAEL/////////B1YiAxshACADrSEHCyACQSBqJAAgB0I0hiABQoCAgICAgICAgH+DhCAAhL8LEgACQCAADQBBAQ8LIAAoAgBFC9YVAhB/A34jAEGwAmsiAyQAAkACQCAAKAJMQQBODQBBASEEDAELIAAQoQFFIQQLAkACQAJAIAAoAgQNACAAEKQBGiAAKAIERQ0BCwJAIAEtAAAiBQ0AQQAhBgwCCyADQRBqIQdCACETQQAhBgJAAkACQANAAkACQCAFQf8BcSIFEMsERQ0AA0AgASIFQQFqIQEgBS0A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AiIBEMMCIAEQxAIQ/g0aIAEQ9w0aCyADQRBqJAAgAAsaACAAEMMCIAAQwwIgABDEAmpBAWogARCQDAspACAAIAEgAiADIAQgBSAGENwLIAAgAyAFayAGaiIGEK0DIAAgBhCvAgscAAJAIAAQtwJFDQAgACABEK0DDwsgACABEJMDCxYAIAAgARDUDSIBQQRqIAIQzwMaIAELBwAgABDYDQsLACAAQZiAAhCyBQsRACAAIAEgASgCACgCLBECAAsRACAAIAEgASgCACgCIBECAAsRACAAIAEgASgCACgCHBECAAsPACAAIAAoAgAoAgwRAAALDwAgACAAKAIAKAIQEQAACxEAIAAgASABKAIAKAIUEQIACxEAIAAgASABKAIAKAIYEQIACw8AIAAgACgCACgCJBEAAAsLACAAQZCAAhCyBQsRACAAIAEgASgCACgCLBECAAsRACAAIAEgASgCACgCIBECAAsRACAAIAEgASgCACgCHBECAAsPACAAIAAoAgAoAgwRAAALDwAgACAAKAIAKAIQEQAACxEAIAAgASABKAIAKAIUEQIACxEAIAAgASABKAIAKAIYEQIACw8AIAAgACgCACgCJBEAAAsSACAAIAI2AgQgACABOgAAIAALBwAgACgCAAsNACAAEIkIIAEQhwhGCwcAIAAoAgALLwEBfyMAQRBrIgMkACAAEJIMIAEQkgwgAhCSDCADQQ9qEJMMIQIgA0EQaiQAIAILMgEBfyMAQRBrIgIkACACIAAoAgA2AgwgAkEMaiABEJkMGiACKAIMIQAgAkEQaiQAIAALBwAgABDrBwsaAQF/IAAQ6gcoAgAhASAAEOoHQQA2AgAgAQsiACAAIAEQjQgQsQYgARCMCCgCACEBIAAQ6wcgATYCACAACwcAIAAQ1g0LGgEBfyAAENUNKAIAIQEgABDVDUEANgIAIAELIgAgACABEJAIEJMIIAEQjwgoAgAhASAAENYNIAE2AgAgAAsJACAAIAEQgQsLLQEBfyAAENUNKAIAIQIgABDVDSABNgIAAkAgAkUNACACIAAQ1g0oAgARBAALC40EAQJ/IwBB8ARrIgckACAHIAI2AugEIAcgATYC7AQgB0HWADYCECAHQcgBaiAHQdABaiAHQRBqEM8GIQEgB0HAAWogBBDGAyAHQcABahCUAiEIIAdBADoAvwECQCAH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A0ECdGo2AgAgAEEAENQMIAJBEGokAAteAQN/IwBBEGsiAiQAIAJBBGogACABENUMIgMoAgQhASADKAIIIQQDQAJAIAEgBEcNACADENYMGiACQRBqJAAPCyAAENEMIAEQ1wwQ2AwgAyABQQRqIgE2AgQMAAsACwkAIABBAToAAAsQACAAKAIEIAAoAgBrQQJ1CwwAIAAgACgCABDqDAsCAAsxAQF/IwBBEGsiASQAIAEgADYCDCAAIAFBDGoQkAogACgCBCEAIAFBEGokACAAQX9qC3gBAn8jAEEQayIDJAAgARDpCSADQQxqIAEQ8AkhBAJAIAIgAEEIaiIBEMQJSQ0AIAEgAkEBahDzCQsCQCABIAIQ6AkoAgBFDQAgASACEOgJKAIAEPQJGgsgBBD1CSEAIAEgAhDoCSAANgIAIAQQ8QkaIANBEGokAAsUACAAIAEQ/ggiAUGonAE2AgAgAQsUACAAIAEQ/ggiAUHInAE2AgAgAQs1ACAAIAMQ/ggQpgoiAyACOgAMIAMgATYCCCADQZyIATYCAAJAIAENACADQdCIATYCCAsgAwsXACAAIAEQ/ggQpgoiAUGIlAE2AgAgAQsXACAAIAEQ/ggQuQoiAUGglQE2AgAgAQsfACAAIAEQ/ggQuQoiAUHYkAE2AgAgARDfBTYCCCABCxcAIAAgARD+CBC5CiIBQbSWATYCACABCxcAIAAgARD+CBC5CiIBQZyYATYCACABCxcAIAAgARD+CBC5CiIBQaiXATYCACABCxcAIAAgARD+CBC5CiIBQZCZATYCACABCyYAIAAgARD+CCIBQa7YADsBCCABQYiRATYCACABQQxqEK0CGiABCykAIAAgARD+CCIBQq6AgIDABTcCCCABQbCRATYCACABQRBqEK0CGiABCxQAIAAgARD+CCIBQeicATYCACABCxQAIAAgARD+CCIBQeCeATYCACABCxQAIAAgARD+CCIBQbSgATYCACABCxQAIAAgARD+CCIBQaCiATYCACABCxcAIAAgARD+CBClDSIBQYSqATYCACABCxcAIAAgARD+CBClDSIBQZirATYCACABCxcAIAAgARD+CBClDSIBQYysATYCACABCxcAIAAgARD+CBClDSIBQYCtATYCACABCxcAIAAgARD+CBCmDSIBQfStATYCACABCxcAIAAgARD+CBCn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DQAQnQogAUECdGooAgAhAQsgAQsIABCMBSgCAAtFAQF/AkADQCABIAJGDQECQCABKAIAIgNB/wBLDQAQnQogASgCAEECdGooAgAhAwsgASADNgIAIAFBBGohAQwACwALIAELHQACQCABQf8ASw0AEKAKIAFBAnRqKAIAIQELIAELCAAQjQUoAgALRQEBfwJAA0AgASACRg0BAkAgASgCACIDQf8ASw0AEKAKIAEoAgBBAnRqKAIAIQMLIAEgAzYCACABQQRqIQEMAAsACyABCwQAIAELLAACQANAIAEgAkYNASADIAEsAAA2AgAgA0EEaiEDIAFBAWohAQwACwALIAELDgAgASACIAFBgAFJG8ALOQEBfwJAA0AgASACRg0BIAQgASgCACIFIAMgBUGAAUkbOgAAIARBAWohBCABQQRqIQEMAAsACyABCwQAIAALLgEBfyAAQZyIATYCAAJAIAAoAggiAUUNACAALQAMQQFHDQAgARDlDQsgABCdBQsMACAAEKcKQRAQ5A0LHQACQCABQQBIDQAQnQogAUECdGooAgAhAQsgAcALRAEBfwJAA0AgASACRg0BAkAgASwAACIDQQBIDQAQnQogASwAAEECdGooAgAhAwsgASADOgAAIAFBAWohAQwACwALIAELHQACQCABQQBIDQAQoAogAUECdGooAgAhAQsgAcALRAEBfwJAA0AgASACRg0BAkAgASwAACIDQQBIDQAQoAogASwAAEECdGooAgAhAwsgASADOgAAIAFBAWohAQwACwALIAELBAAgAQssAAJAA0AgASACRg0BIAMgAS0AADoAACADQQFqIQMgAUEBaiEBDAALAAsgAQsMACACIAEgAUEASBsLOAEBfwJAA0AgASACRg0BIAQgAyABLAAAIgUgBUEASBs6AAAgBEEBaiEEIAFBAWohAQwACwALIAELDAAgABCdBUEIEOQNCxIAIAQgAjYCACAHIAU2AgBBAwsSACAEIAI2AgAgByAFNgIAQQMLCwAgBCACNgIAQQMLBABBAQsEAEEBCzkBAX8jAEEQayIFJAAgBSAENgIMIAUgAyACazYCCCAFQQxqIAVBCGoQzQIoAgAhBCAFQRBqJAAgBAsEAEEBCwQAIAALDAAgABD8CEEMEOQNC+4DAQR/IwBBEGsiCCQAIAIhCQJAA0ACQCAJIANHDQAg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ACAAEIENIAEQgQ1HCwoAEJwNIAAQlg0LCgAgACgCAEF8agsRACAAIAAoAgBBfGo2AgAgAAsEACAACxgAIAAgASgCADYCACAAIAIoAgA2AgQgAAsJACAAIAEQkQ0LBAAgAQsCAAsJACAAIAEQnw0LCgAgAEEMahCgDQs3AQJ/AkADQCABIAAoAghGDQEgABD7DCECIAAgACgCCEF8aiIDNgIIIAIgAxDXDBDrDAwACwALCwcAIAAQ8wwLBwAgABCLBQthAQF/IwBBEGsiAiQAIAIgADYCDAJAIAAgAUYNAANAIAIgAUF8aiIBNgIIIAAgAU8NASACQQxqIAJBCGoQow0gAiACKAIMQQRqIgA2AgwgAigCCCEBDAALAAsgAkEQaiQACw8AIAAoAgAgASgCABCkDQsJACAAIAEQtgILBAAgAAsEACAACwQAIAALBAAgAAsEACAACw0AIABB2LsBNgIAIAALDQAgAEH8uwE2AgAgAAsMACAAEN8FNgIAIAALBAAgAAsOACAAIAEoAgA2AgAgAAsIACAAEPQJGgsEACAACwkAIAAgARCzDQsHACAAELQNCwsAIAAgATYCACAACw0AIAAoAgAQtQ0Qtg0LBwAgABC4DQsHACAAELcNCw0AIAAoAgAQuQ02AgQLBwAgACgCAAsZAQF/QQBBACgClIICQQFqIgA2ApSCAiAACxYAIAAgARC9DSIBQQRqIAIQzwMaIAELBwAgABC+DQsKACAAQQRqENADCw4AIAAgASgCADYCACAACwQAIAALXgECfyMAQRBrIgMkAAJAIAIgABDrBSIETQ0AIAAgAiAEaxCzCAsgACACELQIIANBADYCDCABIAJBAnRqIANBDGoQqggCQCACIARPDQAgACAEEK4ICyADQRBqJAAgAAsKACABIABrQQxtCwsAIAAgASACEPsECwUAEMMNCwgAQYCAgIB4CwUAEMYNCwUAEMcNCw0AQoCAgICAgICAgH8LDQBC////////////AAsLACAAIAEgAhD4BAsFABDKDQsGAEH//wMLBQAQzA0LBABCfwsMACAAIAEQ3wUQmQULDAAgACABEN8FEJoFCz0CAX8BfiMAQRBrIgMkACADIAEgAhDfBRCbBSADKQMAIQQgACADQQhqKQMANwMIIAAgBDcDACADQRBqJAALCgAgASAAa0EMbQsOACAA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AGdldABPY3QAZmxvYXQAU2F0AHVpbnQ2NF90AG1zYy5vY3RhdmVzLnNpemUoKSA9PSBuX29jdGF2ZXMAbWFrZV96b25lcwBvYm5vIDwgbl9iYW5kcwBBcHIAdmVjdG9yAG1vbmV5X2dldCBlcnJvcgBhbmFseXplcgBhY2N1bXVsYXRlX3Bvd2VyAE9jdG9iZXIATm92ZW1iZXIAU2VwdGVtYmVyAERlY2VtYmVyAHVuc2lnbmVkIGNoYXIAaW9zX2Jhc2U6OmNsZWFyAE1hcgBzeXN0ZW0vbGliL2xpYmN4eGFiaS9zcmMvcHJpdmF0ZV90eXBlaW5mby5jcHAAU2VwACVJOiVNOiVTICVwAHpvbmVzLnNpemUoKSA9PSB6bm8AbGVuIDw9IG9mZnNldFtpICsgMV0gLSBvAFN1bgBKdW4Ac3RkOjpleGNlcHRpb24ATW9uAG5hbgBKYW4ASnVsAGJvb2wAbGwAQXByaWwAcC0+b2sARnJpAGJhZF9hcnJheV9uZXdfbGVuZ3RoAGNhbl9jYXRjaABNYXJjaAAuL2dhYm9yYXRvci9nYWJvcmF0b3IuaAAuL2dhYm9yYXRvci9wb29sLmgAQXVnAHVuc2lnbmVkIGxvbmcAc3RkOjp3c3RyaW5nAGJhc2ljX3N0cmluZwBzdGQ6OnN0cmluZwBzdGQ6OnUxNnN0cmluZwBzdGQ6OnUzMnN0cmluZwBpbmYAJS4wTGYAJUxmAGRkYXRhLnNpemUoKSA+PSBwbGFuLmRzcGFyYW1zLnNmdHNpemUAaWkgPj0gMCAmJiBpaSA8IHBsYW4uZmZ0c2l6ZQBwbGFuLmZmdHNpemUgLSBoYWxmX3NpemUgPT0gMyAqIGhhbGZfc2l6ZQBHYWJiZXI6IEluaXRpYWxpemUAdHJ1ZQBUdWUAZmFsc2UAR2FiYmVyOiBtZW1vcnkgcmVsZWFzZQBKdW5lAG1ha2Vfem9uZQBkb3VibGUAYm5vX21lcmdlAGFwcGx5X3RvX3NsaWNlAHNhbmVfZm1vZAAlMCpsbGQAJSpsbGQAKyVsbGQAJSsuNGxkAHZvaWQAdmFsaWQAbG9jYWxlIG5vdCBzdXBwb3J0ZWQAR2FiYmVyOiBXQVNNIGJyaWRnZSBsb2FkZWQAYW5hbHl6ZV9zbGljZWQAV2VkAGFkZAAlWS0lbS0lZABzdGQ6OmJhZF9hbGxvYwBEZWMARmViACVhICViICVkICVIOiVNOiVTICVZAFBPU0lYACVIOiVNOiVTAE5BTgBQTQBBTQAlSDolTQBMQ19BTEwAQVNDSUkATEFORwBJTkYAQwBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzxzaG9ydD4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8dW5zaWduZWQgc2hvcnQ+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PGludD4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8dW5zaWduZWQgaW50PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzxmbG9hdD4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8dWludDhfdD4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8aW50OF90PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzx1aW50MTZfdD4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8aW50MTZfdD4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8dWludDY0X3Q+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PGludDY0X3Q+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PHVpbnQzMl90PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzxpbnQzMl90PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzxjaGFyPgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzx1bnNpZ25lZCBjaGFyPgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzxzaWduZWQgY2hhcj4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8bG9uZz4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8dW5zaWduZWQgbG9uZz4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8ZG91YmxlPgAKCUYgbWF4OgAKCUYgbWluOgAKCUYgcmVmOgAKCUFuYWx5c2lzIGRlbGF5IChzYW1wbGVzKToACglBbmFseXNpcyBkZWxheSAocyk6AAoJQmFuZCBtYXggKCMpOgAKCUJhbmRzIG9mIGludGVyZXN0ICgjKToACglUb3RhbCBiYW5kcyAoIyk6AAoJQmFuZCBtaW4gKCMpOgAKCWJhbmRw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OAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQvAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAwAMAAMAEAADABQAAwAYAAMAHAADACAAAwAkAAMAKAADACwAAwAwAAMANAADADgAAwA8AAMAQAADAEQAAwBIAAMATAADAFAAAwBUAAMAWAADAFwAAwBgAAMAZAADAGgAAwBsAAMAcAADAHQAAwB4AAMAfAADAAAAAswEAAMMCAADDAwAAwwQAAMMFAADDBgAAwwcAAMMIAADDCQAAwwoAAMMLAADDDAAAww0AANMOAADDDwAAwwAADLsBAAzDAgAMwwMADMMEAAzbAAAAAGwwAAAEAAAAPQAAAD4AAAAHAAAACAAAAAkAAAAKAAAACwAAAAwAAAA/AAAAQAAAAEEAAAAQAAAAEQAAAJhoAAB4MAAA2CwAAE5TdDNfXzIxMF9fc3RkaW5idWZJY0VFAAAAAADQMAAABAAAAEIAAABDAAAABwAAAAgAAAAJAAAARAAAAAsAAAAMAAAADQAAAA4AAAAPAAAARQAAAEYAAACYaAAA3DAAANgsAABOU3QzX18yMTFfX3N0ZG91dGJ1ZkljRUUAAAAAAAAAADgxAAAaAAAARwAAAEgAAAAdAAAAHgAAAB8AAAAgAAAAIQAAACIAAABJAAAASgAAAEsAAAAmAAAAJwAAAJhoAABEMQAA7C0AAE5TdDNfXzIxMF9fc3RkaW5idWZJd0VFAAAAAACcMQAAGgAAAEwAAABNAAAAHQAAAB4AAAAfAAAATgAAACEAAAAiAAAAIwAAACQAAAAlAAAATwAAAFAAAACYaAAAqDEAAOwtAABOU3QzX18yMTFfX3N0ZG91dGJ1Zkl3RUUAAAAAAAAAAAAAAAAAAAAA0XSeAFedvSqAcFIP//8+JwoAAABkAAAA6AMAABAnAACghgEAQEIPAICWmAAA4fUFGAAAADUAAABxAAAAa////877//+Sv///AAAAAAAAAAD/////////////////////////////////////////////////////////////////AAECAwQFBgcICf////////8KCwwNDg8QERITFBUWFxgZGhscHR4fICEiI////////woLDA0ODxAREhMUFRYXGBkaGxwdHh8gISIj/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wABAgQHAwYFAAAAAAAAAExDX0NUWVBFAAAAAExDX05VTUVSSUMAAExDX1RJTUUAAAAAAExDX0NPTExBVEUAAExDX01PTkVUQVJZAExDX01FU1NBR0VTAAAAAAAAAAAAGQALABkZGQAAAAAFAAAAAAAACQAAAAALAAAAAAAAAAAZAAoKGRkZAwoHAAEACQsYAAAJBgsAAAsABhkAAAAZGRkAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAGQALDRkZGQANAAACAAkOAAAACQAOAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAABMAAAAAEwAAAAAJDAAAAAAADAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAPAAAABA8AAAAACRAAAAAAABAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEgAAAAAAAAAAAAAAEQAAAAARAAAAAAkSAAAAAAASAAASAAAaAAAAGhoaAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABoAAAAaGhoAAAAAAAAJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAXAAAAABcAAAAACRQAAAAAABQAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFgAAAAAAAAAAAAAAFQAAAAAVAAAAAAkWAAAAAAAWAAAWAAAwMTIzNDU2Nzg5QUJDREVGAAAAAIDeKACAyE0AAKd2AAA0ngCAEscAgJ/uAAB+FwGAXEABgOlnAQDIkAEAVbgBLgAAAAAAAAAAAAAAAAAAAFN1bgBNb24AVHVlAFdlZABUaHUARnJpAFNhdABTdW5kYXkATW9uZGF5AFR1ZXNkYXkAV2VkbmVzZGF5AFRodXJzZGF5AEZyaWRheQBTYXR1cmRheQBKYW4ARmViAE1hcgBBcHIATWF5AEp1bgBKdWwAQXVnAFNlcABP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AABvAAAAcAAAAHEAAAByAAAAcwAAAHQAAAB1AAAAAAAAAAAAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAFAgAABQAAAAUAAAAFAAAABQAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAMCAACCAAAAggAAAIIAAACCAAAAggAAAIIAAACCAAAAggAAAIIAAACCAAAAggAAAIIAAACCAAAAggAAAIIAAABCAQAAQgEAAEIBAABCAQAAQgEAAEIBAABCAQAAQgEAAEIBAABCAQAAggAAAIIAAACCAAAAggAAAIIAAACCAAAAggAAACoBAAAqAQAAKgEAACoBAAAqAQAAKgEAACoAAAAqAAAAKgAAACoAAAAqAAAAKgAAACoAAAAqAAAAKgAAACoAAAAqAAAAKgAAACoAAAAqAAAAKgAAACoAAAAqAAAAKgAAACoAAAAqAAAAggAAAIIAAACCAAAAggAAAIIAAACCAAAAMgEAADIBAAAyAQAAMgEAADIBAAAyAQAAMgAAADIAAAAyAAAAMgAAADIAAAAyAAAAMgAAADIAAAAyAAAAMgAAADIAAAAyAAAAMgAAADIAAAAyAAAAMgAAADIAAAAyAAAAMgAAADIAAACCAAAAggAAAIIAAACCAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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ZQBCcm9rZW4gcGlwZQBJL08gZXJyb3IATm8gc3VjaCBkZXZpY2Ugb3IgYWRkcmVzcwBCbG9jayBkZXZpY2UgcmVxdWlyZWQATm8gc3VjaCBkZXZpY2UATm90IGEgZGlyZWN0b3J5AElzIGEgZGlyZWN0b3J5AFRleHQgZmlsZSBidXN5AEV4ZWMgZm9ybWF0IGVycm9yAEludmFsaWQgYXJndW1lbnQAQXJndW1lbnQgbGlzdCB0b28gbG9uZwBTeW1ib2xpYyBsaW5rIGxvb3AARmlsZW5hbWUgdG9vIGxvbmcAVG9vIG1hbnkgb3BlbiBmaWxlcyBpbiBzeXN0ZW0ATm8gZmlsZSBkZXNjcmlwdG9ycyBhdmFpbGFibGUAQmFkIGZpbGUgZGVzY3JpcHRvcgBObyBjaGlsZCBwcm9jZXNzAEJhZCBhZGRyZXNzAEZpbGUgdG9vIGxhcmdlAFRvbyBtYW55IGxpbmtzAE5vIGxvY2tzIGF2YWlsYWJsZQBSZXNvdXJjZSBkZWFkbG9jayB3b3VsZCBvY2N1cgBTdGF0ZSBub3QgcmVjb3ZlcmFibGUAUHJldmlvdXMgb3duZXIgZGllZABPcGVyYXRpb24gY2FuY2VsZWQARnVuY3Rpb24gbm90IGltcGxlbWVudGVkAE5vIG1lc3NhZ2Ugb2YgZGVzaXJlZCB0eXBlAElkZW50aWZpZXIgcmVtb3ZlZABEZXZpY2Ugbm90IGEgc3RyZWFtAE5vIGRhdGEgYXZhaWxhYmxlAERldmljZSB0aW1lb3V0AE91dCBvZiBzdHJlYW1zIHJlc291cmNlcwBMaW5rIGhhcyBiZWVuIHNldmVyZWQAUHJvdG9jb2wgZXJyb3IAQmFkIG1lc3NhZ2UARmlsZSBkZXNjcmlwdG9yIGluIGJhZCBzdGF0ZQBOb3QgYSBzb2NrZXQARGVzdGluYXRpb24gYWRkcmVzcyByZXF1aXJlZABNZXNzYWdlIHRvbyBsYXJnZQBQcm90b2NvbCB3cm9uZyB0eXBlIGZvciBzb2NrZXQAUHJvdG9jb2wgbm90IGF2YWlsYWJsZQBQcm90b2NvbCBub3Qgc3VwcG9ydGVkAFNvY2tldCB0eXBlIG5vdCBzdXBwb3J0ZWQATm90IHN1cHBvcnRlZABQcm90b2NvbCBmYW1pbHkgbm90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RU5TXzlhbGxvY2F0b3JJd0VFRUUAAHBoAAD0agAATlN0M19fMjEyYmFzaWNfc3RyaW5nSURzTlNfMTFjaGFyX3RyYWl0c0lEc0VFTlNfOWFsbG9jYXRvcklEc0VFRUUAAABwaAAAQGsAAE5TdDNfXzIxMmJhc2ljX3N0cmluZ0lEaU5TXzExY2hhcl90cmFpdHNJRGlFRU5TXzlhbGxvY2F0b3JJRGlFRUVFAAAAcGgAAIxrAABOMTBlbXNjcmlwdGVuM3ZhbEUAAHBoAACoawAATjEwZW1zY3JpcHRlbjExbWVtb3J5X3ZpZXdJY0VFAABwaAAA0GsAAE4xMGVtc2NyaXB0ZW4xMW1lbW9yeV92aWV3SWFFRQAAcGgAAPhrAABOMTBlbXNjcmlwdGVuMTFtZW1vcnlfdmlld0loRUUAAHBoAAAgbAAATjEwZW1zY3JpcHRlbjExbWVtb3J5X3ZpZXdJc0VFAABwaAAASGwAAE4xMGVtc2NyaXB0ZW4xMW1lbW9yeV92aWV3SXRFRQAAcGgAAHBsAABOMTBlbXNjcmlwdGVuMTFtZW1vcnlfdmlld0lpRUUAAHBoAACYbAAATjEwZW1zY3JpcHRlbjExbWVtb3J5X3ZpZXdJakVFAABwaAAAwGwAAE4xMGVtc2NyaXB0ZW4xMW1lbW9yeV92aWV3SWxFRQAAcGgAAOhsAABOMTBlbXNjcmlwdGVuMTFtZW1vcnlfdmlld0ltRUUAAHBoAAAQbQAATjEwZW1zY3JpcHRlbjExbWVtb3J5X3ZpZXdJeEVFAABwaAAAOG0AAE4xMGVtc2NyaXB0ZW4xMW1lbW9yeV92aWV3SXlFRQAAcGgAAGBtAABOMTBlbXNjcmlwdGVuMTFtZW1vcnlfdmlld0lmRUUAAHBoAACIbQAATjEwZW1zY3JpcHRlbjExbWVtb3J5X3ZpZXdJZEVFAABBqNsBC9wDQIcBAAAAAAAJAAAAAAAAAAAAAAA2AAAAAAAAAAAAAAAAAAAAAAAAADcAAAAAAAAAOAAAABhyAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAA5AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA6AAAAOwAAACh2AAAABAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAA/////woAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAbgAAAAAAAAUAAAAAAAAAAAAAADYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADoAAAA4AAAAMHoAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAD//////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANhuAAAlbS8lZC8leQAAAAglSDolTTolUwAAAAgASQ90YXJnZXRfZmVhdHVyZXMEKw9tdXRhYmxlLWdsb2JhbHMrCHNpZ24tZXh0Kw9yZWZlcmVuY2UtdHlwZXMrCm11bHRpdmFsdWU=';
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

		this.initialize(sample_rate, bands_per_octave, ff_min , ff_ref, ff_max, overlap)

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

			  if(m!=0 && fin >= 0 && fin < this.frequencies.length)
			  coefficents.push([t,fi,m,f,fin]);
			}
			this.port.postMessage(coefficents);
		}

		//this.gabber._free(audioHeap.byteOffset);

		return true;
	}
}


registerProcessor('gabber-processor', GabberProcessor);

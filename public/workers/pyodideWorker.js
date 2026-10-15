importScripts("https://cdn.jsdelivr.net/pyodide/v0.25.0/full/pyodide.js");

let pyodideReadyPromise = loadPyodide();

let currentMessageId = null;
let currentSharedBuffer = null;
let isIoRegistered = false; 

self.onmessage = async (event) => {
  const { id, pythonCode, isCheckOnly, sharedBuffer, standardInput = "" } = event.data;

  if (id === "init") {
    await pyodideReadyPromise;
    self.postMessage({ id: "init" });
    return;
  }

  try {
    const pyodide = await pyodideReadyPromise;

    if (isCheckOnly) {
      // Safe idle syntax check
      await pyodide.runPythonAsync(`compile('''${pythonCode.replace(/'''/g, "\\'\\'\\")}''', '${event.data.filename || 'main.py'}', 'exec')`);
      self.postMessage({ id, isCheckOnly: true, error: null });
      return;
    }

    // Write any multi-file project files into Pyodide virtual filesystem
    if (event.data.files && Array.isArray(event.data.files)) {
      for (const f of event.data.files) {
        if (f && f.name) {
          try {
            pyodide.FS.writeFile(f.name, f.content || "", { encoding: "utf8" });
          } catch (fsErr) {
            console.warn("Could not write file to Pyodide FS:", f.name, fsErr);
          }
        }
      }
    }

    currentMessageId = id;
    currentSharedBuffer = sharedBuffer;

    if (sharedBuffer) {
      // ADVANCED MODE
      if (!isIoRegistered) {
        pyodide.registerJsModule("ohmypy_io", {
          get_input_from_ui: () => {
            self.postMessage({ id: currentMessageId, status: "WAITING_FOR_INPUT" });
            const ia = new Int32Array(currentSharedBuffer);
            Atomics.wait(ia, 0, 0); 
            
            let text = "";
            let i = 1;
            while (ia[i] !== 0 && i < ia.length) {
              text += String.fromCharCode(ia[i]);
              i++;
            }
            Atomics.store(ia, 0, 0); 
            return text;
          }
        });
        isIoRegistered = true;
      }

      await pyodide.runPythonAsync(`
import sys, io, builtins, ohmypy_io
sys.stdout = io.StringIO()
builtins.input = ohmypy_io.get_input_from_ui
      `);
    } else {
      // FALLBACK MODE: Safely pass input string using globals
      pyodide.globals.set("raw_stdin_data", standardInput);
      await pyodide.runPythonAsync(`
import sys, io, builtins
from js import raw_stdin_data
sys.stdout = io.StringIO()

raw_inputs = raw_stdin_data.split('\\n')
input_cursor = 0

def silent_input(prompt=""):
    global input_cursor
    if input_cursor < len(raw_inputs):
        val = raw_inputs[input_cursor]
        input_cursor += 1
        return val
    return ""

builtins.input = silent_input
      `);
    }

    // Execution
    await pyodide.runPythonAsync(pythonCode);
    const stdout = await pyodide.runPythonAsync("sys.stdout.getvalue()");

    // THE FIX: If we reach this line, the code succeeded! Ignore harmless warnings.
    self.postMessage({ id, status: "COMPLETE", results: stdout, error: null });

  } catch (error) {
    // ONLY trigger an error if the code actually crashes
    self.postMessage({ id, status: "COMPLETE", isCheckOnly, error: String(error) });
  }
};
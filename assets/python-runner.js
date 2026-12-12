// Licensed under the MIT License. See LICENSE in the repository root.
// Runs Python in the browser with Pyodide. Python loads the first time someone clicks Run.
(function () {
  var PYODIDE_VERSION = "0.26.4";
  var PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v" + PYODIDE_VERSION + "/full/";
  var pyodidePromise = null;

  function loadPython() {
    if (!pyodidePromise) {
      pyodidePromise = new Promise(function (resolve, reject) {
        var script = document.createElement("script");
        script.src = PYODIDE_URL + "pyodide.js";
        script.onload = function () {
          loadPyodide({ indexURL: PYODIDE_URL }).then(resolve, reject);
        };
        script.onerror = function () {
          pyodidePromise = null;
          reject(new Error("Could not load Python. Check your internet connection and try again."));
        };
        document.head.appendChild(script);
      });
    }
    return pyodidePromise;
  }

  function setupRunner(box) {
    var code = box.querySelector(".py-code");
    var runBtn = box.querySelector(".py-run");
    var resetBtn = box.querySelector(".py-reset");
    var output = box.querySelector(".py-output");

    runBtn.addEventListener("click", function () {
      runBtn.disabled = true;
      output.className = "py-output";
      output.textContent = pyodidePromise ? "Running..." : "Loading Python (the first run takes a few seconds)...";

      loadPython().then(function (pyodide) {
        var lines = [];
        pyodide.setStdout({ batched: function (text) { lines.push(text); } });
        pyodide.setStderr({ batched: function (text) { lines.push(text); } });

        // A fresh namespace for each run, so one exercise doesn't affect another.
        var namespace = pyodide.globals.get("dict")();
        return pyodide.runPythonAsync(code.value, { globals: namespace }).then(function () {
          output.textContent = lines.length ? lines.join("\n") : "(The program ran but printed nothing. Add a print() line.)";
        });
      }).catch(function (err) {
        output.className = "py-output py-error";
        output.textContent = String(err && err.message ? err.message : err);
      }).finally(function () {
        runBtn.disabled = false;
      });
    });

    resetBtn.addEventListener("click", function () {
      code.value = code.defaultValue;
      output.textContent = "";
      output.className = "py-output";
    });

    // Let the Tab key indent instead of moving focus out of the box.
    code.addEventListener("keydown", function (event) {
      if (event.key === "Tab") {
        event.preventDefault();
        var start = code.selectionStart;
        var end = code.selectionEnd;
        code.value = code.value.substring(0, start) + "    " + code.value.substring(end);
        code.selectionStart = code.selectionEnd = start + 4;
      }
    });
  }

  document.querySelectorAll(".py-runner").forEach(setupRunner);
})();

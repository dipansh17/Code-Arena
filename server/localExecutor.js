import { spawn } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const MAX_OUTPUT_BYTES = 512 * 1024;
const COMPILE_TIMEOUT_MS = 15_000;
const RUN_TIMEOUT_MS = 10_000;

const runProcess = (command, args, { cwd, timeoutMs, stdinText = "" }) =>
  new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd,
      stdio: ["pipe", "pipe", "pipe"],
      env: { ...process.env, HOME: cwd },
    });

    let stdout = "";
    let stderr = "";
    let totalBytes = 0;
    let timedOut = false;
    let truncated = false;

    const timer = setTimeout(() => {
      timedOut = true;
      child.kill("SIGKILL");
    }, timeoutMs);

    const appendChunk = (target, chunk) => {
      const text = chunk.toString("utf8");
      totalBytes += Buffer.byteLength(text, "utf8");
      if (totalBytes > MAX_OUTPUT_BYTES) {
        truncated = true;
        child.kill("SIGKILL");
        return target;
      }
      return target + text;
    };

    child.stdout.on("data", (chunk) => {
      stdout = appendChunk(stdout, chunk);
    });

    child.stderr.on("data", (chunk) => {
      stderr = appendChunk(stderr, chunk);
    });

    child.on("error", (error) => {
      clearTimeout(timer);
      reject(error);
    });

    child.on("close", (code) => {
      clearTimeout(timer);
      if (timedOut) {
        stderr = `${stderr}\nExecution timed out after ${timeoutMs / 1000}s.`.trim();
      } else if (truncated) {
        stderr = `${stderr}\nOutput exceeded ${MAX_OUTPUT_BYTES / 1024}KB limit.`.trim();
      }
      resolve({ stdout, stderr, code: code ?? (timedOut ? 124 : 1) });
    });

    if (stdinText) {
      child.stdin.write(stdinText);
    }
    child.stdin.end();
  });

const languageConfigs = {
  javascript: {
    file: "main.js",
    run: ["node", ["main.js"]],
  },
  typescript: {
    file: "main.ts",
    run: [path.resolve("node_modules/.bin/tsx"), ["main.ts"]],
  },
  python: {
    file: "main.py",
    run: ["python3", ["main.py"]],
  },
  java: {
    file: "Main.java",
    compile: ["javac", ["Main.java"]],
    run: ["java", ["Main"]],
  },
  csharp: {
    file: "Main.cs",
    compile: ["mcs", ["-out:main.exe", "Main.cs"]],
    run: ["mono", ["main.exe"]],
  },
  php: {
    file: "main.php",
    run: ["php", ["main.php"]],
  },
  c: {
    file: "main.c",
    compile: ["gcc", ["main.c", "-O2", "-o", "main"]],
    run: ["./main", []],
  },
  cpp: {
    file: "main.cpp",
    compile: ["g++", ["main.cpp", "-O2", "-o", "main"]],
    run: ["./main", []],
  },
  go: {
    file: "main.go",
    run: ["go", ["run", "main.go"]],
  },
  rust: {
    file: "main.rs",
    compile: ["rustc", ["main.rs", "-o", "main"]],
    run: ["./main", []],
  },
  ruby: {
    file: "main.rb",
    run: ["ruby", ["main.rb"]],
  },
  bash: {
    file: "main.sh",
    run: ["bash", ["main.sh"]],
  },
  sql: {
    file: "main.sql",
    run: ["sqlite3", [":memory:"]],
    useFileAsStdin: true,
  },
  r: {
    file: "main.R",
    run: ["Rscript", ["main.R"]],
  },
  haskell: {
    file: "Main.hs",
    run: ["runhaskell", ["Main.hs"]],
  },
};

export const isLocallySupported = (language) => Boolean(languageConfigs[language]);

export const executeLocally = async (language, sourceCode) => {
  const config = languageConfigs[language];
  if (!config) {
    throw Object.assign(new Error(`Language "${language}" is not installed in this container.`), {
      statusCode: 400,
    });
  }

  const workDir = await fs.mkdtemp(path.join(os.tmpdir(), "codearena-"));
  try {
    const filePath = path.join(workDir, config.file);
    await fs.writeFile(filePath, sourceCode, "utf8");

    if (config.compile) {
      const [compileCmd, compileArgs] = config.compile;
      const compiled = await runProcess(compileCmd, compileArgs, {
        cwd: workDir,
        timeoutMs: COMPILE_TIMEOUT_MS,
      });
      if (compiled.code !== 0) {
        return {
          output: `${compiled.stdout}${compiled.stderr}`,
          stdout: compiled.stdout,
          stderr: compiled.stderr || "Compilation failed.",
          code: compiled.code,
        };
      }
    }

    const [runCmd, runArgs] = config.run;
    const result = await runProcess(runCmd, runArgs, {
      cwd: workDir,
      timeoutMs: RUN_TIMEOUT_MS,
      stdinText: config.useFileAsStdin ? sourceCode : "",
    });

    return {
      output: `${result.stdout}${result.stderr}`,
      stdout: result.stdout,
      stderr: result.stderr,
      code: result.code,
    };
  } finally {
    await fs.rm(workDir, { recursive: true, force: true }).catch(() => {});
  }
};

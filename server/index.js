import express from "express";
import axios from "axios";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { executeLocally } from "./localExecutor.js";

const app = express();
const port = process.env.PORT || 3000;
const pistonUrl = process.env.PISTON_URL;
const judge0Url = process.env.JUDGE0_URL || "https://ce.judge0.com";
const useRemoteExecutor = process.env.USE_REMOTE_EXECUTOR === "true";
const dailyExecutionLimit = Number(process.env.DAILY_EXECUTION_LIMIT || 50);
const executionUsage = new Map();
const presenceClients = new Set();

const todayKey = () => new Date().toISOString().slice(0, 10);

const getExecutionUsage = () => {
  const key = todayKey();
  const used = executionUsage.get(key) || 0;
  return {
    used,
    limit: dailyExecutionLimit,
    remaining: Math.max(dailyExecutionLimit - used, 0),
  };
};

const consumeExecution = () => {
  const key = todayKey();
  const used = executionUsage.get(key) || 0;
  if (used >= dailyExecutionLimit) return null;
  executionUsage.set(key, used + 1);
  return getExecutionUsage();
};

const refundExecution = () => {
  const key = todayKey();
  const used = executionUsage.get(key) || 0;
  executionUsage.set(key, Math.max(used - 1, 0));
};

const languageVersions = {
  javascript: "18.15.0",
  typescript: "5.0.3",
  python: "3.11.2",
  java: "17.0.6",
  csharp: "6.6.0",
  php: "8.3.11",
  c: "14.1.0",
  cpp: "14.1.0",
  go: "1.23.5",
  rust: "1.85.0",
  ruby: "2.7.0",
  kotlin: "2.1.10",
  bash: "5.0.0",
  swift: "5.2.3",
  scala: "3.4.2",
  dart: "2.19.2",
  sql: "3.27.2",
  r: "4.4.1",
  clojure: "1.10.1",
  haskell: "8.8.1",
  fsharp: "3.1.202",
};

const judge0LanguageIds = {
  javascript: 93,
  typescript: 94,
  python: 92,
  java: 91,
  csharp: 51,
  php: 98,
  c: 103,
  cpp: 105,
  go: 107,
  rust: 108,
  ruby: 72,
  kotlin: 111,
  bash: 46,
  swift: 83,
  scala: 112,
  dart: 90,
  sql: 82,
  r: 99,
  clojure: 86,
  haskell: 61,
  fsharp: 87,
};

const decodeJudge0Field = (value) =>
  value ? Buffer.from(value, "base64").toString("utf8") : "";

app.use(express.json({ limit: "1mb" }));

app.get("/health", (_request, response) => {
  response.json({
    status: "ok",
    executionBackend: useRemoteExecutor ? (pistonUrl ? "piston" : "judge0") : "local",
  });
});

app.get("/api/usage", (_request, response) => {
  response.json(getExecutionUsage());
});

app.get("/api/backends", async (_request, response) => {
  const checkBackend = async (name, baseUrl, healthPath) => {
    if (!baseUrl) return { name, configured: false, status: "not_configured" };

    try {
      const result = await axios.get(`${baseUrl.replace(/\/$/, "")}${healthPath}`, {
        timeout: 10_000,
      });
      return { name, configured: true, status: "reachable", httpStatus: result.status };
    } catch (error) {
      return {
        name,
        configured: true,
        status: "unreachable",
        httpStatus: error.response?.status || null,
        errorCode: error.code || null,
        message: error.response?.data?.message || error.message,
      };
    }
  };

  const piston = await checkBackend("piston", pistonUrl, "/api/v2/runtimes");
  const judge0 = await checkBackend("judge0", judge0Url, "/about");

  let judge0Submission = { configured: true, status: "not_tested" };
  try {
    const result = await axios.post(
      `${judge0Url.replace(/\/$/, "")}/submissions?base64_encoded=true&wait=true`,
      {
        source_code: Buffer.from('console.log("diagnostic")').toString("base64"),
        language_id: judge0LanguageIds.javascript,
        base64_encoded: true,
      },
      { timeout: 30_000 }
    );
    judge0Submission = {
      configured: true,
      status: "accepted",
      httpStatus: result.status,
      judgeStatus: result.data.status,
      stdout: decodeJudge0Field(result.data.stdout),
    };
  } catch (error) {
    judge0Submission = {
      configured: true,
      status: "submission_failed",
      httpStatus: error.response?.status || null,
      errorCode: error.code || null,
      message: error.response?.data?.message || error.message,
    };
  }

  response.json({ piston, judge0, judge0Submission });
});

app.get("/api/presence", (_request, response) => {
  response.setHeader("Content-Type", "text/event-stream");
  response.setHeader("Cache-Control", "no-cache, no-transform");
  response.setHeader("Connection", "keep-alive");
  response.flushHeaders?.();

  presenceClients.add(response);

  const broadcastPresence = () => {
    const payload = `data: ${JSON.stringify({ online: presenceClients.size })}\n\n`;
    for (const client of presenceClients) {
      client.write(payload);
    }
  };

  broadcastPresence();

  const heartbeat = setInterval(() => {
    response.write(": keepalive\n\n");
  }, 25_000);

  response.on("close", () => {
    clearInterval(heartbeat);
    presenceClients.delete(response);
    broadcastPresence();
  });
});

app.post("/api/execute", async (request, response) => {
  const { language, sourceCode } = request.body;

  if (!languageVersions[language]) {
    return response.status(400).json({ message: "Unsupported language" });
  }

  if (typeof sourceCode !== "string" || !sourceCode.trim()) {
    return response.status(400).json({ message: "Source code is required" });
  }

  const usage = consumeExecution();
  if (!usage) {
    return response.status(429).json({
      message: "Daily execution limit reached. Try again tomorrow.",
      usage: getExecutionUsage(),
    });
  }

  try {
    if (!useRemoteExecutor) {
      const run = await executeLocally(language, sourceCode);
      return response.json({ run, usage });
    }

    if (pistonUrl) {
      try {
        const result = await axios.post(
          `${pistonUrl.replace(/\/$/, "")}/api/v2/execute`,
          {
            language,
            version: languageVersions[language],
            files: [{ content: sourceCode }],
            stdin: "",
            args: [],
            compile_timeout: 10_000,
            run_timeout: 30_000,
            compile_cpu_time: 10_000,
            run_cpu_time: 30_000,
            compile_memory_limit: 128 * 1024 * 1024,
            run_memory_limit: 128 * 1024 * 1024,
          },
          { timeout: 30_000 }
        );

        return response.json({ ...result.data, usage });
      } catch (pistonError) {
        console.warn("Piston execution unavailable, falling back to Judge0:", pistonError.message);
      }
    }

    const result = await axios.post(
      `${judge0Url.replace(/\/$/, "")}/submissions?base64_encoded=true&wait=true`,
      {
        source_code: Buffer.from(sourceCode).toString("base64"),
        language_id: judge0LanguageIds[language],
        base64_encoded: true,
        cpu_time_limit: 5,
        wall_time_limit: 30,
        memory_limit: 128000,
        max_file_size: 1024,
      },
      { timeout: 30_000 }
    );

    const stdout = decodeJudge0Field(result.data.stdout);
    const stderr = decodeJudge0Field(result.data.stderr);
    const compileOutput = decodeJudge0Field(result.data.compile_output);

    response.json({
      run: {
        output: `${stdout}${stderr}${compileOutput}`,
        stdout,
        stderr: stderr || compileOutput,
        code: result.data.status?.id,
      },
      usage,
    });
  } catch (error) {
    refundExecution();

    const status = error.response?.status;
    const upstreamMessage = error.response?.data?.message;
    const unavailable =
      status === 502 ||
      status === 503 ||
      error.code === "ECONNABORTED" ||
      error.code === "ECONNREFUSED";
    const message = unavailable
      ? "Code execution is temporarily unavailable. The configured Piston/Judge0 backend is not accepting submissions. Please try again later or configure PISTON_URL in Railway."
      : upstreamMessage || error.message || "Code execution failed";

    response.status(unavailable ? 503 : status >= 400 && status < 600 ? status : 502).json({
      message,
      usage: getExecutionUsage(),
    });
  }
});

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distPath = path.resolve(__dirname, "..", "dist");
app.use(express.static(distPath));
app.use((_request, response) => {
  response.sendFile(path.join(distPath, "index.html"));
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Code Arena listening on port ${port}`);
});

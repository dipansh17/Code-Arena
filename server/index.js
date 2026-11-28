import express from "express";
import axios from "axios";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const port = process.env.PORT || 3000;
const pistonUrl = process.env.PISTON_URL;

const languageVersions = {
  javascript: "18.15.0",
  typescript: "5.0.3",
  python: "3.10.0",
  java: "15.0.2",
  csharp: "6.12.0",
  php: "8.2.3",
};

app.use(express.json({ limit: "1mb" }));

app.get("/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.post("/api/execute", async (request, response) => {
  const { language, sourceCode } = request.body;

  if (!languageVersions[language]) {
    return response.status(400).json({ message: "Unsupported language" });
  }

  if (typeof sourceCode !== "string" || !sourceCode.trim()) {
    return response.status(400).json({ message: "Source code is required" });
  }

  if (!pistonUrl) {
    return response.status(500).json({ message: "PISTON_URL is not configured" });
  }

  try {
    const result = await axios.post(
      `${pistonUrl.replace(/\/$/, "")}/api/v2/piston/execute`,
      {
        language,
        version: languageVersions[language],
        files: [{ content: sourceCode }],
      },
      { timeout: 30_000 }
    );

    response.json(result.data);
  } catch (error) {
    const status = error.response?.status;
    const message = error.response?.data?.message || error.message;
    response.status(status >= 400 && status < 600 ? status : 502).json({ message });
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

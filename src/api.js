import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "",
});

export const getExecutionUsage = async () => {
  const response = await API.get("/api/usage");
  return response.data;
};

export const executeCode = async (language, sourceCode) => {
  const response = await API.post("/api/execute", {
    language,
    sourceCode,
  });
  return response.data;
};

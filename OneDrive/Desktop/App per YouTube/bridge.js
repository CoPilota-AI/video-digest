"use strict";

const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require("fs");

const apiKey = process.env.GOOGLE_API_KEY?.trim();
if (!apiKey) {
  console.error("ERRORE: La variabile GOOGLE_API_KEY non e configurata");
  process.exit(1);
}

const MODEL_FALLBACKS = [
  process.env.GEMINI_MODEL?.trim(),
  "gemini-2.0-flash",
  "gemini-1.5-flash",
  "gemini-1.5-pro",
].filter(Boolean);

function readPrompt() {
  const argsPrompt = process.argv.slice(2).join(" ").trim();
  if (argsPrompt) return argsPrompt;
  if (process.stdin.isTTY) return "";
  return fs.readFileSync(0, "utf-8").trim();
}

function isModelNotFound(error) {
  const status = error?.status || error?.error?.status;
  if (status === 404) return true;
  const message = String(error?.message || "").toLowerCase();
  return message.includes("model") && message.includes("not");
}

async function extractText(response) {
  if (!response) return "";
  if (typeof response.text === "function") {
    return await response.text();
  }
  const parts = response?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts)) return "";
  return parts.map((part) => part?.text || "").join("");
}

async function generateWithFallback(genAI, prompt) {
  let lastError;
  for (const modelName of MODEL_FALLBACKS) {
    try {
      const model = genAI.getGenerativeModel({ model: modelName });
      const result = await model.generateContent(prompt);
      const response = result?.response ?? result;
      const text = await extractText(response);
      if (!text) {
        throw new Error("Risposta vuota dal modello");
      }
      return text;
    } catch (error) {
      lastError = error;
      if (!isModelNotFound(error)) break;
    }
  }
  throw lastError || new Error("Nessun modello disponibile");
}

async function run() {
  try {
    const prompt = readPrompt();
    if (!prompt) {
      console.error("ERRORE: Nessun input fornito");
      process.exit(1);
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const text = await generateWithFallback(genAI, prompt);
    console.log(text);
  } catch (error) {
    const message = error?.message || String(error);
    console.error("ERRORE:", message);
    if (error?.stack) console.error(error.stack);
    process.exit(1);
  }
}

run();

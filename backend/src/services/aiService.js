/**
 * Natural-language dimension parser.
 *
 * Turns a sentence like:
 *   "Estimate materials for a 20x15 feet brick room with 10 feet height"
 * into strict JSON: { length, width, height, unit }
 *
 * Tries Gemini first (if GEMINI_API_KEY is set), then OpenAI (if
 * OPENAI_API_KEY is set), and finally falls back to a regex-based parser so
 * the feature still works for simple prompts with no API key configured.
 */

const SYSTEM_INSTRUCTION = `You extract building dimensions from construction project descriptions.
Respond ONLY with strict JSON, no markdown, no commentary, in this exact shape:
{"projectName": string, "length": number, "width": number, "height": number, "unit": "ft" | "m", "wallThickness": number | null, "slabThickness": number | null}
If a value isn't mentioned, use null. Infer "unit" from context (default "ft" if unclear).`;

async function parseWithGemini(promptText) {
  const { GoogleGenAI } = require('@google/genai');
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: `${SYSTEM_INSTRUCTION}\n\nProject description: "${promptText}"`,
    config: { responseMimeType: 'application/json' },
  });
  return JSON.parse(response.text);
}

async function parseWithOpenAI(promptText) {
  const OpenAI = require('openai');
  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const completion = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    response_format: { type: 'json_object' },
    messages: [
      { role: 'system', content: SYSTEM_INSTRUCTION },
      { role: 'user', content: promptText },
    ],
  });
  return JSON.parse(completion.choices[0].message.content);
}

// Fallback: naive regex parser for common phrasing like "20x15 feet ... 10 feet height"
function parseWithRegex(promptText) {
  const text = promptText.toLowerCase();
  const unit = /meter|metre|\bm\b/.test(text) ? 'm' : 'ft';

  const dims = text.match(/(\d+(?:\.\d+)?)\s*x\s*(\d+(?:\.\d+)?)/);
  const heightMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:ft|feet|foot|m|meter|metre)?\s*height/);

  if (!dims) {
    throw new Error(
      'Could not understand the dimensions. Try a format like: "20x15 feet room, 10 feet height".'
    );
  }

  return {
    projectName: 'AI Parsed Estimate',
    length: parseFloat(dims[1]),
    width: parseFloat(dims[2]),
    height: heightMatch ? parseFloat(heightMatch[1]) : 10,
    unit,
    wallThickness: null,
    slabThickness: null,
  };
}

async function parseProjectPrompt(promptText) {
  if (!promptText || !promptText.trim()) {
    throw new Error('promptText is required.');
  }

  if (process.env.GEMINI_API_KEY) {
    try {
      return await parseWithGemini(promptText);
    } catch (err) {
      console.warn('Gemini parse failed, trying next option:', err.message);
    }
  }

  if (process.env.OPENAI_API_KEY) {
    try {
      return await parseWithOpenAI(promptText);
    } catch (err) {
      console.warn('OpenAI parse failed, trying next option:', err.message);
    }
  }

  return parseWithRegex(promptText);
}

module.exports = { parseProjectPrompt };

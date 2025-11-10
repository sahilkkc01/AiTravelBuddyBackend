// services/aiService.js
const axios = require("axios");
const { buildItineraryPrompt } = require("../utils/openaiPromptTemplates");
require("dotenv").config();

const OPENAI_KEY = process.env.OPENAI_API_KEY;

async function generateItineraryUsingOpenAI({ destination, start_date, end_date, mood, budget_level, weatherSummary }) {
  const prompt = buildItineraryPrompt({ destination, start_date, end_date, mood, budget_level, weatherSummary });

  try {
    const res = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini", // you can change to gpt-4o if you have access, otherwise gpt-4o-mini/gpt-4o
        messages: [{ role: "user", content: prompt }],
        max_tokens: 900,
        temperature: 0.7,
      },
      {
        headers: {
          Authorization: `Bearer ${OPENAI_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    const text = res.data.choices?.[0]?.message?.content;
    if (!text) throw new Error("No content from OpenAI");

    // The prompt asks for EXACT JSON — parse it
    let json;
    try {
      json = JSON.parse(text);
    } catch (err) {
      // If OpenAI returned code block or extra text, try to extract JSON substring
      const maybe = text.match(/\{[\s\S]*\}$/);
      if (maybe) json = JSON.parse(maybe[0]);
      else throw err;
    }

    return json;
  } catch (err) {
    console.error("OpenAI error:", err?.response?.data || err.message);
    throw err;
  }
}

module.exports = { generateItineraryUsingOpenAI };

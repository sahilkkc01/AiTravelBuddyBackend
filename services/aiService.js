const { OpenRouter } = require("@openrouter/sdk");
const { buildItineraryPrompt } = require("../utils/openaiPromptTemplates");
require("dotenv").config();

const openRouter = new OpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
  defaultHeaders: {
    "HTTP-Referer": process.env.APP_URL || "http://localhost:3000",
    "X-Title": process.env.APP_NAME || "AI Travel Buddy",
  },
});

async function generateItineraryUsingOpenRouter({
  destination,
  start_date,
  end_date,
  mood,
  budget_level,
  weatherSummary,
}) {
  const prompt = buildItineraryPrompt({
    destination,
    start_date,
    end_date,
    mood,
    budget_level,
    weatherSummary,
  });

  try {
    const completion = await openRouter.chat.send({
      // 👉 use GPT-4o-mini (cheaper & often free)
      model: "openai/gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 1200, // ✅ limit tokens
      temperature: 0.7,
      stream: false,
    });

    const text = completion.choices?.[0]?.message?.content || "";
    let itineraryJson;
    try {
      itineraryJson = JSON.parse(text);
    } catch {
      const match = text.match(/\{[\s\S]*\}/);
      itineraryJson = match ? JSON.parse(match[0]) : { error: "Invalid JSON", raw: text };
    }
    console.log("Itinerary generated successfully", itineraryJson);
    return itineraryJson;
  } catch (err) {
    console.error("OpenRouter AI generation error:", err.message);

    // Check for credit issues
    if (err.message.includes("402")) {
      console.warn(
        "⚠️ OpenRouter: You’ve hit your credit limit. Either top up or lower max_tokens."
      );
    }

    throw new Error("AI itinerary generation failed");
  }
}

module.exports = { generateItineraryUsingOpenRouter };

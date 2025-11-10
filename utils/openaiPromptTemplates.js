// utils/openaiPromptTemplates.js
function buildItineraryPrompt({ destination, start_date, end_date, mood, budget_level, weatherSummary }) {
  return `
You are a travel assistant. Generate a compact JSON itinerary for the trip below.

Trip:
- Destination: ${destination}
- Start date: ${start_date}
- End date: ${end_date}
- Mood: ${mood}
- Budget level: ${budget_level}

Weather summary (if available): ${weatherSummary || "No weather data provided."}

Output JSON EXACTLY in this format:
{
  "destination": "<city>",
  "start_date": "<YYYY-MM-DD>",
  "end_date": "<YYYY-MM-DD>",
  "days": [
    {
      "day": 1,
      "plan": [
        { "time": "09:00 AM", "title": "Place Name", "desc": "Short description", "cost": "₹..." }
      ]
    }
  ],
  "packing_list": ["item1", "item2"],
  "notes": "short notes"
}
Only output valid JSON — no extra commentary.
`;
}

module.exports = { buildItineraryPrompt };

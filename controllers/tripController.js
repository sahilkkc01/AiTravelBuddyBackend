// controllers/tripController.js
const db = require("../models");
const  {generateItineraryUsingOpenRouter}  = require("../services/aiService");
const { fetchCityWeatherForecast } = require("../services/weatherService");

async function generateTrip(req, res) {
  try {
    const { user_id, destination, start_date, end_date, mood, budget_level } = req.body;
    if (!destination || !start_date || !end_date) {
      return res.status(400).json({ message: "destination, start_date and end_date required" });
    }

    // 1. Fetch weather summary (non-blocking fallback if fails)
    const weatherData = await fetchCityWeatherForecast(destination);
    const weatherSummary = weatherData ? `Forecast summary: ${JSON.stringify(weatherData.forecast.daily?.slice(0, 7) || {})}` : null;

    // 2. Call LLM
    const itineraryJson = await generateItineraryUsingOpenRouter({
      destination,
      start_date,
      end_date,
      mood,
      budget_level,
      weatherSummary,
    });

    // 3. Save Trip
  const userId = user_id && user_id !== "anon" ? user_id : null;

const trip = await db.Trip.create({
  id: `trip_${Date.now()}`,
  user_id: userId,
  destination,
  start_date,
  end_date,
  mood,
  budget_level,
  generated_at: new Date(),
});

    // 4. Save itinerary items if provided
    if (Array.isArray(itineraryJson.days)) {
      const itemsToCreate = [];
      for (const dayBlock of itineraryJson.days) {
        const day = dayBlock.day || 1;
        if (Array.isArray(dayBlock.plan)) {
          for (const act of dayBlock.plan) {
            itemsToCreate.push({
              trip_id: trip.id,
              day,
              time: act.time || "",
              title: act.title || "",
              description: act.desc || act.description || "",
              location: act.location || "",
              price_estimate: act.cost || act.price || "",
            });
          }
        }
      }
      if (itemsToCreate.length) {
        await db.ItineraryItem.bulkCreate(itemsToCreate);
      }
    }

    // 5. Respond with combined data
    return res.json({
      trip: {
        id: trip.id,
        destination: trip.destination,
        start_date: trip.start_date,
        end_date: trip.end_date,
      },
      itinerary: itineraryJson,
    });
  } catch (err) {
    console.error("generateTrip error:", err?.message || err);
    return res.status(500).json({ message: "Internal server error", error: err?.message || err });
  }
}

async function getTrip(req, res) {
  try {
    const { tripId } = req.params;
    const trip = await db.Trip.findByPk(tripId, {
      include: [{ model: db.ItineraryItem, as: "items" }],
    });
    if (!trip) return res.status(404).json({ message: "Trip not found" });
    return res.json(trip);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Error fetching trip" });
  }
}

module.exports = { generateTrip, getTrip };

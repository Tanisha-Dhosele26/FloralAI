
const { model } = require("../config/gemini");
const asyncHandler = require("../utils/asyncHandler");
const retry = require("../utils/retry");

const cache = new Map();

// Timeout helper
const withTimeout = (promise, ms) => {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Gemini timeout")), ms)
    ),
  ]);
};

// Fallback response: exactly 3 flowers
const getFallbackResponse = () => ({
  flowers: ["Rose", "Lily", "Tulip"],

  meanings: [
    {
      name: "Rose",
      meaning: "Love, affection and appreciation.",
    },
    {
      name: "Lily",
      meaning: "Purity, happiness and devotion.",
    },
    {
      name: "Tulip",
      meaning: "Perfect love and cheerful beginnings.",
    },
  ],

  sweetSentence:
    "Together, these flowers express love, happiness and the beautiful joy of having someone special in your life.",
});

// Parse Gemini JSON response
const parseGeminiResponse = (text) => {
  const cleanedText = text
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();

  const start = cleanedText.indexOf("{");
  const end = cleanedText.lastIndexOf("}");

  if (start === -1 || end === -1) {
    throw new Error("Invalid Gemini JSON response");
  }

  const parsed = JSON.parse(cleanedText.substring(start, end + 1));

  if (
    !Array.isArray(parsed.flowers) ||
    !parsed.sweetSentence
  ) {
    throw new Error("Incomplete Gemini response");
  }

  const uniqueFlowers = [];
  const seen = new Set();

  for (const flower of parsed.flowers) {
    if (
      typeof flower.name !== "string" ||
      typeof flower.meaning !== "string"
    ) {
      continue;
    }

    const name = flower.name.trim();
    const key = name.toLowerCase();

    if (name && !seen.has(key)) {
      seen.add(key);

      uniqueFlowers.push({
        name,
        meaning: flower.meaning.trim(),
      });
    }

    if (uniqueFlowers.length === 3) break;
  }

  if (uniqueFlowers.length !== 3) {
    throw new Error("Gemini did not return exactly 3 valid flowers");
  }

  return {
    flowers: uniqueFlowers.map((flower) => flower.name),
    meanings: uniqueFlowers,
    sweetSentence: parsed.sweetSentence.trim(),
  };
};

const generateFlowers = asyncHandler(async (req, res) => {
  const {
    occasion = "",
    relationship = "",
    personality = "",
  } = req.body;

  const prompt = `
You are an expert florist and flower symbolism specialist.

Recommend exactly 3 different flowers based on:

Occasion: ${occasion}
Relationship: ${relationship}
Personality: ${personality}

Requirements:
1. Recommend exactly 3 suitable and different flowers.
2. Choose flowers that match the occasion, relationship and personality.
3. Give each flower a short, accurate and meaningful symbolic meaning.
4. Write one sweet, emotional sentence connecting all three flower meanings.
5. Keep the meanings simple and easy to understand.
6. Do not include additional flowers.
7. Return valid JSON only. Do not use Markdown or code fences.

Required JSON structure:

{
  "flowers": [
    {
      "name": "Rose",
      "meaning": "Love and affection."
    },
    {
      "name": "Lily",
      "meaning": "Purity and happiness."
    },
    {
      "name": "Tulip",
      "meaning": "Perfect love and cheerful beginnings."
    }
  ],
  "sweetSentence": "Together, these flowers express a beautiful message of love, happiness and affection."
}
`;

  try {
    console.log("🌼 Generating exactly 3 flower recommendations");

    // Check cache
    if (cache.has(prompt)) {
      console.log("⚡ CACHE HIT");

      return res.json(cache.get(prompt));
    }

    // Gemini API call with retry and timeout
    const result = await retry(
      async () => {
        return await withTimeout(
          model.generateContent(prompt),
          5000
        );
      },
      3,
      2000
    );

    const response = result?.response;

    if (!response) {
      throw new Error("No response from Gemini");
    }

    const text = (await response.text()).trim();

    console.log("🤖 Gemini raw response:", text);

    const recommendation = parseGeminiResponse(text);

    // Save complete response in cache
    cache.set(prompt, recommendation);

    return res.json(recommendation);

  } catch (error) {
    console.error("❌ GEMINI ERROR:", error.message);

    // Return exactly 3 fallback flowers
    const fallback = getFallbackResponse();

    return res.json(fallback);
  }
});

module.exports = { generateFlowers };

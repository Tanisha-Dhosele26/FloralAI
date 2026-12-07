
const { model } = require("../config/gemini");
const asyncHandler = require("../utils/asyncHandler");
const retry = require("../utils/retry");

const cache = new Map();

const withTimeout = (promise, ms) => {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Gemini timeout")), ms)
    ),
  ]);
};

const generateMessage = asyncHandler(async (req, res) => {
  const {
    flowers = [],
    addOns = [],
    style = "Romantic",
    occasion = "",
    relationship = "",
    personality = "",
  } = req.body;

  const flowerList = Array.isArray(flowers) ? flowers : [];
  const addOnList = Array.isArray(addOns) ? addOns : [];

  const prompt = `
Generate only 3 different ${style} style messages for a flower bouquet.

Details:
Flowers: ${flowerList.join(", ")}
Occasion: ${occasion}
Relationship: ${relationship}
Personality: ${personality}
Add-ons: ${addOnList.join(", ")}

Rules:
- Each message should be emotional and natural
- Each message should contain 2-3 short lines
- Do NOT number the messages
- Separate each complete message using TWO blank lines

Return ONLY the messages.
`;

  try {
    if (cache.has(prompt)) {
      console.log("CACHE HIT");
      return res.json({ messages: cache.get(prompt) });
    }

    const result = await retry(
      async () => {
        return await withTimeout(
          model.generateContent(prompt),
          5000
        );
      },
      3,
      1000
    );

    const response = result?.response;

    if (!response) {
      throw new Error("No response from Gemini");
    }

    const text = (await response.text()).trim();

    console.log("GEMINI TEXT:", text);

    const messages = text
      .split(/\n\s*\n/)
      .map((msg) => msg.trim())
      .filter(Boolean);

    if (messages.length === 0) {
      throw new Error("Empty messages received from Gemini");
    }

    cache.set(prompt, messages);

    return res.json({ messages });

  } catch (error) {
    console.error("GEMINI ERROR:", error.message);

    const fallbackMessages = [
      `💐 Wishing you a beautiful ${occasion || "special"} filled with love and happiness!`,
      "🌸 May these flowers bring joy and warmth to your heart.",
      "💖 A little bouquet to brighten your day and make you smile.",
    ];

    return res.json({ messages: fallbackMessages });
  }
});

module.exports = { generateMessage };

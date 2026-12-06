
const MODEL = "@cf/black-forest-labs/flux-1-schnell";

const generateBouquetImage = async (prompt) => {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  const apiToken = process.env.CLOUDFLARE_API_TOKEN;

  if (!accountId || !apiToken) {
    throw new Error("Cloudflare credentials are missing");
  }

  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${MODEL}`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt,
        steps: 4,
      }),
    }
  );

  const result = await response.json();

  if (!response.ok || !result.success || !result.result?.image) {
    console.error("Cloudflare API error:", result.errors || result);
    throw new Error("Failed to generate bouquet image");
  }

  return Buffer.from(result.result.image, "base64");
};

module.exports = { generateBouquetImage };



const asyncHandler = require("../utils/asyncHandler");
const { generateBouquetImage } = require("../config/cloudflareAI");
const cloudinary = require("../config/cloudinary");

const bouquetStyles = [
  {
    id: "elegant",
    name: "Elegant",
    description:
      "luxurious ivory wrapping paper, delicate satin ribbon, refined premium floral arrangement",
  },
  {
    id: "natural",
    name: "Natural",
    description:
      "rustic kraft paper wrapping, natural jute twine, organic garden-inspired arrangement",
  },
  {
    id: "artistic",
    name: "Artistic",
    description:
      "beautiful blush pink wrapping paper, bold decorative ribbon, modern artistic arrangement",
  },
];

exports.generateBouquetImages = asyncHandler(async (req, res) => {
  const { flowers } = req.body;

  if (!Array.isArray(flowers) || flowers.length === 0) {
    return res.status(400).json({
      success: false,
      message: "Please provide recommended flowers",
    });
  }

  if (flowers.length > 6) {
    return res.status(400).json({
      success: false,
      message: "Maximum 6 flowers allowed",
    });
  }

  const flowerNames = flowers.map((flower) =>
    typeof flower === "string" ? flower : flower.name
  );

  if (flowerNames.some((name) => typeof name !== "string" || !name.trim())) {
    return res.status(400).json({
      success: false,
      message: "Invalid flower names",
    });
  }

  const results = [];

  for (const style of bouquetStyles) {
    const prompt = `
Create a photorealistic professional floral product photograph.

Bouquet flowers: ${flowerNames.join(", ")}.

Arrangement style: ${style.description}.

Important:
- Use the specified flowers as the main flowers.
- Create one complete hand-tied bouquet.
- Show the entire bouquet clearly.
- Beautiful balanced floral composition.
- Soft natural studio lighting.
- Clean neutral background.
- No text, no watermark, no people.
`;

    const imageBuffer = await generateBouquetImage(prompt);

    const uploadResult = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "floralai/bouquet-designs",
          resource_type: "image",
        },
        (error, result) => {
          if (error) return reject(error);
          resolve(result);
        }
      );

      uploadStream.end(imageBuffer);
    });

    results.push({
      id: style.id,
      name: style.name,
      imageUrl: uploadResult.secure_url,
      publicId: uploadResult.public_id,
    });
  }

  res.status(200).json({
    success: true,
    bouquets: results,
  });
});

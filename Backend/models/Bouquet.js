
const mongoose = require("mongoose");

const flowerSchema = new mongoose.Schema({
  name: String,
  image: String,
});

const selectedBouquetSchema = new mongoose.Schema(
  {
    id: String,
    name: String,
    imageUrl: String,
    publicId: String,
  },
  { _id: false }
);

const bouquetSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    occasion: String,
    relationship: String,
    personality: String,

    flowers: [flowerSchema],

    addOns: [String],

    message: String,

    // Combined meaning of the recommended flowers
    sweetSentence: {
      type: String,
      default: "",
    },

    // Selected AI-generated bouquet image
    selectedBouquet: {
      type: selectedBouquetSchema,
      default: null,
    },

    selectedCard: {
      id: String,
      name: String,
      bg: String,
      stickers: [String],
    },

    digitalBouquetUrl: {
      type: String,
      default: null,
    },

    status: {
      type: String,
      enum: ["created", "customized", "completed"],
      default: "created",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Bouquet", bouquetSchema);

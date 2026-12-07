
const mongoose = require("mongoose");

const savedItemSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    type: {
      type: String,
      enum: ["bouquet", "festival_card", "occasion_card"],
      required: [true, "Item type is required"],
    },

    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: 120,
    },

    imageUrl: {
      type: String,
      required: [true, "Image URL is required"],
      trim: true,
    },

    sourceRefId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null,
    },

    metadata: {
      flowers: [{ type: String }],
      theme: { type: String, trim: true },
      message: { type: String, trim: true },
      occasion: { type: String, trim: true },
      festivalName: { type: String, trim: true },
    },

    isFavourite: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

savedItemSchema.index({
  userId: 1,
  type: 1,
  createdAt: -1,
});

savedItemSchema.index({
  userId: 1,
  isFavourite: 1,
  createdAt: -1,
});

module.exports = mongoose.model("SavedItem", savedItemSchema);

const mongoose = require("mongoose");

const reminderSchema = new mongoose.Schema(
  {
    // User who created the reminder
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Person whose occasion is approaching
    personName: {
      type: String,
      required: true,
      trim: true,
    },

    // Existing Floral AI form details
    occasion: {
      type: String,
      required: true,
      trim: true,
    },

    relationship: {
      type: String,
      required: true,
      trim: true,
    },

    personality: {
      type: String,
      required: true,
      trim: true,
    },

    // Original birthday or anniversary date
    occasionDate: {
      type: Date,
      required: true,
    },

    // Days before the occasion to notify the user
    reminderDaysBefore: {
      type: Number,
      required: true,
      default: 1,
      min: 0,
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
    lastNotificationSentAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true },
);

reminderSchema.index({ user: 1, occasionDate: 1 });

module.exports = mongoose.model("Reminder", reminderSchema);

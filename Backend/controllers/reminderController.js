
const Reminder = require("../models/Reminder");
const asyncHandler = require("../utils/asyncHandler");

// CREATE REMINDER
exports.createReminder = asyncHandler(async (req, res) => {
  const {
    personName,
    occasion,
    relationship,
    personality,
    occasionDate,
    reminderDaysBefore,
  } = req.body;

  const reminder = await Reminder.create({
    user: req.user.id,
    personName,
    occasion,
    relationship,
    personality,
    occasionDate,
    reminderDaysBefore,
  });

  res.status(201).json({
    success: true,
    message: "Reminder created successfully",
    reminder,
  });
});


// GET MY REMINDERS
exports.getMyReminders = asyncHandler(async (req, res) => {
  const reminders = await Reminder.find({
    user: req.user.id,
  }).sort({ occasionDate: 1 });

  res.status(200).json({
    success: true,
    count: reminders.length,
    reminders,
  });
});


// GET SINGLE REMINDER
exports.getReminder = asyncHandler(async (req, res) => {
  const reminder = await Reminder.findOne({
    _id: req.params.id,
    user: req.user.id,
  });

  if (!reminder) {
    return res.status(404).json({
      success: false,
      message: "Reminder not found",
    });
  }

  res.status(200).json({
    success: true,
    reminder,
  });
});


// UPDATE REMINDER
exports.updateReminder = asyncHandler(async (req, res) => {
  const allowedFields = [
    "personName",
    "occasion",
    "relationship",
    "personality",
    "occasionDate",
    "reminderDaysBefore",
    "status",
  ];

  const updates = {};

  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  });

  const reminder = await Reminder.findOneAndUpdate(
    {
      _id: req.params.id,
      user: req.user.id,
    },
    updates,
    {
      new: true,
      runValidators: true,
    }
  );

  if (!reminder) {
    return res.status(404).json({
      success: false,
      message: "Reminder not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Reminder updated successfully",
    reminder,
  });
});


// DELETE REMINDER
exports.deleteReminder = asyncHandler(async (req, res) => {
  const reminder = await Reminder.findOneAndDelete({
    _id: req.params.id,
    user: req.user.id,
  });

  if (!reminder) {
    return res.status(404).json({
      success: false,
      message: "Reminder not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Reminder deleted successfully",
  });
});

const cron = require("node-cron");
const Reminder = require("../models/Reminder");
const User = require("../models/User");

const {
  getNextOccurrence,
  getReminderDate,
} = require("../utils/dateCalculator");

const sendReminderEmail = require("../utils/emailService");

const checkReminders = async () => {
  try {

    const today = new Date()
    const todayDate = new Date(
      Date.UTC(
        today.getUTCFullYear(),
        today.getUTCMonth(),
        today.getUTCDate()
      )
    );

    const reminders = await Reminder.find({
      status: "active",
    });

    for (const reminder of reminders) {
      const nextOccurrence = getNextOccurrence(
        reminder.occasionDate,
        today
      );

      const reminderDate = getReminderDate(
        reminder.occasionDate,
        reminder.reminderDaysBefore,
        today
      );

      // Check whether today is within the reminder period
      const isWithinReminderPeriod =
        todayDate >= reminderDate &&
        todayDate <= nextOccurrence;

      // Check whether notification was already sent today
      const alreadySentToday =
        reminder.lastNotificationSentAt &&
        new Date(reminder.lastNotificationSentAt).getTime() ===
          todayDate.getTime();

      if (!isWithinReminderPeriod || alreadySentToday) {
        continue;
      }

      const user = await User.findById(reminder.user);

      if (!user || !user.email) {
        console.log(`User email not found for reminder ${reminder._id}`);
        continue;
      }

      await sendReminderEmail(
        user.email,
        reminder.personName,
        reminder.occasion
      );

      reminder.lastNotificationSentAt = todayDate;
      await reminder.save();

      console.log(
        `Reminder email sent for ${reminder.personName}`
      );
    }
  } catch (error) {
    console.error("Reminder scheduler error:", error.message);
  }
};

const startReminderScheduler = () => {
  cron.schedule(
    "0 9 * * *",
    () => {
      console.log("Checking reminders...");
      checkReminders();
    },
    {
      timezone: "Asia/Kolkata",
    },
  );

  console.log("Reminder scheduler started. Runs daily at 9 AM.");
};

module.exports = {
  startReminderScheduler,
  checkReminders,
};

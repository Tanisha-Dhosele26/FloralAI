
const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const {
  createReminder,
  getMyReminders,
  getReminder,
  updateReminder,
  deleteReminder,
} = require("../controllers/reminderController");

router.use(auth);

router.post("/", createReminder);
router.get("/my", getMyReminders);
router.get("/:id", getReminder);
router.put("/:id", updateReminder);
router.delete("/:id", deleteReminder);

module.exports = router;

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { authFetch } from "../../utils/api";

const initialFormData = {
  personName: "",
  occasion: "Birthday",
  relationship: "",
  personality: "",
  occasionDate: "",
  reminderDaysBefore: 3,
};

const ReminderForm = ({ editingReminder }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(initialFormData);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Populate the form when editing
  useEffect(() => {
    if (editingReminder) {
      setFormData({
        personName: editingReminder.personName || "",
        occasion: editingReminder.occasion || "Birthday",
        relationship: editingReminder.relationship || "",
        personality: editingReminder.personality || "",
        occasionDate: editingReminder.occasionDate
          ? String(editingReminder.occasionDate).split("T")[0]
          : "",
        reminderDaysBefore: editingReminder.reminderDaysBefore ?? 3,
      });
    } else {
      setFormData({ ...initialFormData });
    }
  }, [editingReminder]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      const payload = {
        ...formData,
        reminderDaysBefore: Number(formData.reminderDaysBefore),
      };

      if (editingReminder) {
        await authFetch(`/reminders/${editingReminder._id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
      } else {
        await authFetch("/reminders", {
          method: "POST",
          body: JSON.stringify(payload),
        });
      }

      // Navigate back after successful creation or update
      navigate("/reminders", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-2xl p-6 md:p-8">
      <h2 className="text-2xl font-bold text-pink-600 mb-6">
        {editingReminder ? "Update Reminder" : "Add a New Reminder"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Person's Name */}
        <div>
          <label className="block text-gray-700 mb-1">Person's Name</label>

          <input
            type="text"
            name="personName"
            value={formData.personName}
            onChange={handleChange}
            required
            placeholder="Enter person's name"
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-pink-300"
          />
        </div>

        {/* Occasion */}
        <div>
          <label className="block text-gray-700 mb-1">Occasion</label>

          <select
            name="occasion"
            value={formData.occasion}
            onChange={handleChange}
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-pink-300"
          >
            <option value="Birthday">Birthday</option>
            <option value="Anniversary">Anniversary</option>
          </select>
        </div>

        {/* Relationship */}
        <div>
          <label className="block text-gray-700 mb-1">Relationship</label>

          <input
            type="text"
            name="relationship"
            value={formData.relationship}
            onChange={handleChange}
            required
            placeholder="e.g. Best Friend, Sister"
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-pink-300"
          />
        </div>

        {/* Personality */}
        <div>
          <label className="block text-gray-700 mb-1">Personality</label>

          <textarea
            name="personality"
            value={formData.personality}
            onChange={handleChange}
            required
            rows="3"
            placeholder="Describe their personality..."
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-pink-300"
          />
        </div>

        {/* Occasion Date */}
        <div>
          <label className="block text-gray-700 mb-1">Occasion Date</label>

          <input
            type="date"
            name="occasionDate"
            value={formData.occasionDate}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-pink-300"
          />
        </div>

        {/* Reminder Days */}
        <div>
          <label className="block text-gray-700 mb-1">
            Start Sending Reminders (Days Before)
          </label>

          <input
            type="number"
            name="reminderDaysBefore"
            value={formData.reminderDaysBefore}
            onChange={handleChange}
            min="0"
            required
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-pink-300"
          />
          <p className="text-sm text-gray-500 mt-1">
  You'll receive a daily email from this many days before the occasion,
  including the occasion day.
</p>
        </div>

        {/* Error Message */}
        {error && <p className="text-red-500 text-sm">{error}</p>}

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-pink-500 hover:bg-pink-600 disabled:opacity-60 text-white py-3 rounded-lg font-semibold transition"
          >
            {loading
              ? "Saving..."
              : editingReminder
                ? "Update Reminder"
                : "Save Reminder"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/reminders")}
            disabled={loading}
            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ReminderForm;


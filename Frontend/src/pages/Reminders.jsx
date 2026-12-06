import React from "react";
import { useNavigate } from "react-router-dom";

import ReminderList from "../components/reminders/ReminderList";

const Reminders = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-white pt-28 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-5 mb-10">
          <div className="text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-bold text-pink-600">
              My Reminders
            </h1>

            <p className="text-gray-600 mt-2">
              Never miss an opportunity to make someone's special day memorable!
            </p>
          </div>

          {/* Navigation Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <button
              onClick={() => navigate("/profile")}
              className="
                flex items-center justify-center gap-2
                bg-white border border-pink-200
                text-pink-600 font-semibold
                px-6 py-3 rounded-xl shadow-sm
                hover:bg-pink-50 hover:border-pink-300
                transition-all duration-300
              "
            >
              <span>👤</span>
              My Profile
            </button>

            <button
              onClick={() => navigate("/reminders/new")}
              className="
                bg-gradient-to-r from-pink-500 to-rose-500
                hover:from-pink-600 hover:to-rose-600
                text-white px-6 py-3 rounded-xl
                font-semibold shadow-lg shadow-pink-200/60
                transition-all duration-300
                hover:-translate-y-1
              "
            >
              + Add Reminder
            </button>
          </div>
        </div>

        {/* Reminder List */}
        <ReminderList />
      </div>
    </div>
  );
};

export default Reminders;

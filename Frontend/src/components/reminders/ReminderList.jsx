import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { authFetch } from "../../utils/api";

const ReminderList = () => {
  const navigate = useNavigate();

  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all reminders
  useEffect(() => {
    const fetchReminders = async () => {
      try {
        const data = await authFetch("/reminders/my");
        setReminders(data.reminders || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchReminders();
  }, []);

  // Delete reminder
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this reminder?",
    );

    if (!confirmDelete) return;

    try {
      await authFetch(`/reminders/${id}`, {
        method: "DELETE",
      });

      setReminders((prev) => prev.filter((reminder) => reminder._id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  // Format occasion date
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <div className="w-12 h-12 border-4 border-pink-100 border-t-pink-500 rounded-full animate-spin" />
        <p className="mt-5 text-pink-600 font-medium animate-pulse">
          Loading your special moments...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto text-center mt-12 p-8 rounded-3xl bg-white border border-red-100 shadow-lg">
        <div className="text-4xl mb-3">🥀</div>
        <h3 className="text-lg font-semibold text-gray-800">
          Unable to load reminders
        </h3>
        <p className="text-red-500 text-sm mt-2">{error}</p>
      </div>
    );
  }

  if (!reminders.length) {
    return (
      <div className="max-w-lg mx-auto text-center mt-12 rounded-[2rem] border border-pink-100 bg-white/80 px-8 py-14 shadow-xl shadow-pink-100/50">
        <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-pink-100 to-rose-100 flex items-center justify-center text-4xl shadow-inner">
          💌
        </div>

        <h3 className="text-2xl font-bold text-gray-800 mt-6">
          No Reminders Yet
        </h3>

        <p className="text-gray-500 mt-3 leading-relaxed">
          Your special moments deserve to be remembered. Add your first birthday
          or anniversary reminder!
        </p>

        <div className="text-pink-400 mt-5 text-xl tracking-widest">✿ ✿ ✿</div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      {reminders.map((reminder) => (
        <article
          key={reminder._id}
          className="
            group relative flex flex-col isolate
            overflow-hidden rounded-[2rem]
            border border-pink-100/80
            bg-white
            shadow-[0_10px_35px_rgba(236,72,153,0.09)]
            transition-all duration-300 ease-out
            hover:-translate-y-2
            hover:shadow-[0_20px_45px_rgba(236,72,153,0.16)]
            motion-reduce:transition-none
            motion-reduce:hover:transform-none
          "
        >
          {/* Decorative background */}
          <div className="absolute -top-16 -right-12 w-44 h-44 rounded-full bg-pink-100/60 blur-3xl pointer-events-none" />

          <div className="absolute -bottom-16 -left-12 w-40 h-40 rounded-full bg-rose-100/60 blur-3xl pointer-events-none" />

          {/* Top accent */}
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-pink-400 via-rose-400 to-fuchsia-400" />

          <div className="relative z-10 flex flex-col flex-1 p-6 sm:p-7">
            {/* Card Header */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-100 to-rose-100 flex items-center justify-center text-2xl shadow-sm">
                  {reminder.occasion === "Birthday" ? "🎂" : "💍"}
                </div>

                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-[0.16em] font-semibold text-pink-500">
                    Special Occasion
                  </p>

                  <h3 className="text-xl sm:text-2xl font-bold text-gray-800 tracking-tight break-words mt-1">
                    {reminder.personName}
                  </h3>
                </div>
              </div>

              <span className="flex-shrink-0 text-pink-300 text-xl opacity-70 group-hover:rotate-12 transition-transform duration-300">
                ✿
              </span>
            </div>

            {/* Occasion and Status */}
            <div className="flex flex-wrap items-center justify-between gap-2 mt-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-50 to-rose-50 border border-pink-100 px-4 py-1.5 text-sm font-semibold text-pink-700">
                {reminder.occasion}
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-100 px-3 py-1.5 text-xs font-semibold text-emerald-700 capitalize">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                {reminder.status}
              </span>
            </div>

            {/* Reminder Information */}
            <div className="mt-5 rounded-2xl bg-gradient-to-br from-pink-50/90 to-rose-50/70 border border-pink-100/80 p-4 space-y-4">
              {/* Relationship */}
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 flex-shrink-0 rounded-xl bg-white flex items-center justify-center shadow-sm text-lg">
                  ❤️
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold">
                    Relationship
                  </p>
                  <p className="text-sm font-semibold text-gray-700 mt-0.5 break-words">
                    {reminder.relationship}
                  </p>
                </div>
              </div>

              <div className="h-px bg-pink-100" />

              {/* Personality */}
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 flex-shrink-0 rounded-xl bg-white flex items-center justify-center shadow-sm text-lg">
                  ✨
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold">
                    Personality
                  </p>
                  <p className="text-sm text-gray-700 mt-0.5 leading-relaxed break-words">
                    {reminder.personality}
                  </p>
                </div>
              </div>

              <div className="h-px bg-pink-100" />

              {/* Occasion Date */}
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 flex-shrink-0 rounded-xl bg-white flex items-center justify-center shadow-sm text-lg">
                  📅
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold">
                    Occasion Date
                  </p>
                  <p className="text-sm font-semibold text-gray-700 mt-0.5">
                    {formatDate(reminder.occasionDate)}
                  </p>
                </div>
              </div>

              <div className="h-px bg-pink-100" />

              {/* Reminder Days */}
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 flex-shrink-0 rounded-xl bg-white flex items-center justify-center shadow-sm text-lg">
                  🔔
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold">
                    Notification Schedule
                  </p>
                  <p className="text-sm font-semibold text-gray-700 mt-0.5">
                  Starts {reminder.reminderDaysBefore} days before · Daily until occasion
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-auto pt-6 space-y-2.5">
              {/* Edit */}
              <button
                type="button"
                onClick={() => navigate(`/reminders/edit/${reminder._id}`)}
                className="
                  group/edit w-full flex items-center justify-center gap-2
                  bg-white border border-purple-200
                  text-purple-600 font-semibold
                  py-3 rounded-xl
                  hover:bg-purple-50 hover:border-purple-300
                  shadow-sm transition-all duration-200
                  active:scale-[0.98]
                  focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-200
                "
              >
                <span className="transition-transform group-hover/edit:-rotate-12">
                  ✏️
                </span>
                Edit Reminder
              </button>

              {/* Greeting Cards */}
              <button
                type="button"
                onClick={() => navigate(`/reminders/${reminder._id}/cards`)}
                className="
                  group/card relative overflow-hidden
                  w-full flex items-center justify-center gap-2
                  bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-500
                  hover:from-pink-600 hover:via-rose-600 hover:to-fuchsia-600
                  text-white font-semibold
                  py-3 rounded-xl
                  shadow-lg shadow-pink-200/70
                  transition-all duration-300
                  hover:shadow-xl hover:shadow-pink-300/60
                  active:scale-[0.98]
                  focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-200
                "
              >
                <span className="transition-transform group-hover/card:scale-110">
                  💌
                </span>
                View Greeting Cards
                <span className="transition-transform group-hover/card:translate-x-1">
                  →
                </span>
              </button>

              {/* Delete */}
              <button
                type="button"
                onClick={() => handleDelete(reminder._id)}
                className="
                  w-full flex items-center justify-center gap-2
                  bg-red-50 border border-red-100
                  text-red-500 font-semibold
                  py-3 rounded-xl
                  hover:bg-red-500 hover:text-white hover:border-red-500
                  transition-all duration-200
                  active:scale-[0.98]
                  focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-200
                "
              >
                <span>🗑️</span>
                Delete Reminder
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

export default ReminderList;

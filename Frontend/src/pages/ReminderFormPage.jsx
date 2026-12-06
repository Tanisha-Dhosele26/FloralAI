import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import ReminderForm from "../components/reminders/ReminderForm";
import { authFetch } from "../utils/api";

const ReminderFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [editingReminder, setEditingReminder] = useState(null);
  const [loading, setLoading] = useState(Boolean(id));
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) {
      setEditingReminder(null);
      setLoading(false);
      setError("");
      return;
    }

    let active = true;

    const fetchReminder = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await authFetch(`/reminders/${id}`);

        const reminder =
          data.reminder || data.data?.reminder || data.data || data;

        if (!reminder?._id) {
          throw new Error("Reminder not found");
        }

        if (active) {
          setEditingReminder(reminder);
        }
      } catch (err) {
        if (active) {
          setError(err.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchReminder();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <p className="text-pink-600 text-lg">Loading reminder...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center gap-4">
        <p className="text-red-500">{error}</p>

        <button
          onClick={() => navigate("/reminders")}
          className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-2 rounded-lg"
        >
          Back to My Reminders
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-white pt-28 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-pink-600 mb-3">
          {id ? "Edit Reminder" : "Add a New Reminder"}
        </h1>

        <p className="text-center text-gray-600 mb-10">
          {id
            ? "Update the details of your reminder."
            : "Save special occasions so you never forget them."}
        </p>

        <ReminderForm editingReminder={editingReminder} />
      </div>
    </div>
  );
};

export default ReminderFormPage;


import React, { useEffect, useState } from "react";
import { authFetch } from "../utils/api";
import { useNavigate } from "react-router-dom";

const MyBouquets = () => {
  const [bouquets, setBouquets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const navigate = useNavigate();

  const fetchBouquets = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await authFetch("/bouquets/my");

      const savedBouquets = Array.isArray(data)
        ? data
        : data?.bouquets || data?.data || [];

      setBouquets(savedBouquets);
    } catch (err) {
      console.error("Failed to fetch bouquets:", err);
      setError("Unable to load your bouquets. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBouquets();
  }, []);

  // DELETE BOUQUET
  const handleDelete = async (bouquetId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this bouquet? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      setDeletingId(bouquetId);

      const result = await authFetch(`/bouquets/${bouquetId}`, {
        method: "DELETE",
      });

      if (result?.success === false) {
        throw new Error(result.message || "Failed to delete bouquet");
      }

      // Remove deleted bouquet from the gallery
      setBouquets((previous) =>
        previous.filter((b) => b._id !== bouquetId)
      );

    } catch (err) {
      console.error("Delete bouquet error:", err);
      alert(err.message || "Could not delete bouquet. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <p className="text-center mt-20 text-gray-600">
        Loading your bouquets... 🌸
      </p>
    );
  }

  if (error) {
    return (
      <div className="text-center mt-20">
        <p className="text-red-500">{error}</p>
        <button
          onClick={fetchBouquets}
          className="mt-4 bg-pink-500 text-white px-5 py-2 rounded-xl"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!bouquets.length) {
    return (
      <div className="min-h-screen text-center pt-20 bg-gradient-to-br from-pink-50 to-white">
        <h2 className="text-2xl text-gray-600">
          No bouquets yet 💐
        </h2>

        <p className="text-gray-500 mt-2">
          Your beautiful creations will appear here.
        </p>

        <button
          onClick={() => navigate("/recommend")}
          className="mt-4 bg-pink-500 text-white px-6 py-2 rounded-xl"
        >
          Create Your First Bouquet 🌸
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-white py-16 px-4">

      <h1 className="text-3xl font-bold text-center mb-10 text-pink-600">
        My Bouquets 💐
      </h1>

      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {bouquets.map((b) => {
          const card = b.selectedCard || {};
          const bouquetImage = b.selectedBouquet?.imageUrl;

          return (
            <div
              key={b._id}
              className={`rounded-2xl p-5 shadow-lg hover:scale-[1.02] transition duration-300 ${
                card.bg || "bg-white"
              }`}
            >

              {/* SELECTED AI BOUQUET IMAGE */}
              <div className="w-full h-48 rounded-xl overflow-hidden bg-white/30 mb-4">
                {bouquetImage ? (
                  <img
                    src={bouquetImage}
                    alt="Your AI-generated bouquet"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-500">
                    💐 Bouquet image unavailable
                  </div>
                )}
              </div>

              {/* CARD THEME */}
              <div className="text-center text-sm mb-3 font-semibold text-white/90">
                🎨 {card.name || "Default Card"}
              </div>

              {/* PERSONALIZED MESSAGE */}
              <p className="text-gray-800 italic text-sm text-center mb-3">
                "{b.message || "No message added"}"
              </p>

              {/* COMBINED FLOWER MEANING */}
              {b.sweetSentence && (
                <p className="text-gray-800 text-sm text-center mb-3">
                  🌸 {b.sweetSentence}
                </p>
              )}

              {/* FLOWER NAMES */}
              <p className="text-xs text-center text-white/90 mb-2">
                🌷 {b.flowers?.map((f) => f.name).join(" • ")}
              </p>

              {/* CREATION DATE */}
              <p className="text-xs text-center text-white/80 mb-4">
                {b.createdAt
                  ? new Date(b.createdAt).toLocaleDateString()
                  : ""}
              </p>

              {/* ACTION BUTTONS */}
              <div className="flex gap-2 justify-center flex-wrap">

                <button
                  onClick={() =>
                    navigate("/bouquetResult", {
                      state: {
                        bouquetId: b._id,
                        flowers: b.flowers || [],
                        addOns: b.addOns || [],
                        message: b.message || "",
                        sweetSentence: b.sweetSentence || "",
                        occasion: b.occasion || "",
                        relationship: b.relationship || "",
                        personality: b.personality || "",
                        selectedBouquet: b.selectedBouquet || null,
                        selectedCard: b.selectedCard || {},
                      },
                    })
                  }
                  className="bg-pink-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-pink-600"
                >
                  View 💐
                </button>

                <button
                  onClick={() =>
                    navigate("/recommend", {
                      state: {
                        occasion: b.occasion,
                        relationship: b.relationship,
                        personality: b.personality,
                      },
                    })
                  }
                  className="bg-white text-pink-600 px-4 py-2 rounded-lg text-sm hover:bg-pink-100"
                >
                  Reuse 🔁
                </button>

                <button
                  onClick={() => handleDelete(b._id)}
                  disabled={deletingId === b._id}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-600 disabled:opacity-50"
                >
                  {deletingId === b._id ? "Deleting..." : "Delete 🗑️"}
                </button>

              </div>
            </div>
          );
        })}

      </div>
    </div>
  );
};

export default MyBouquets;


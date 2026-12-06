
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { authFetch } from "../utils/api";

const cardStyles = [
  {
    id: "romantic",
    name: "Romantic 💖",
    bg: "bg-gradient-to-r from-pink-300 to-rose-400",
    stickers: ["❤️", "💖", "🌸", "❤️"],
  },
  {
    id: "elegant",
    name: "Elegant ✨",
    bg: "bg-gradient-to-r from-purple-400 to-indigo-500",
    stickers: ["✨", "💎", "🌟", "✨"],
  },
  {
    id: "festive",
    name: "Festive 🎉",
    bg: "bg-gradient-to-r from-yellow-300 to-orange-400",
    stickers: ["🎉", "🎊", "🌟", "🎉"],
  },
  {
    id: "calm",
    name: "Calm 🌿",
    bg: "bg-gradient-to-r from-green-300 to-teal-400",
    stickers: ["🌿", "🍃", "🌸", "🌿"],
  },
  {
    id: "luxury",
    name: "Luxury 💎",
    bg: "bg-gradient-to-r from-gray-800 to-black",
    stickers: ["💎", "👑", "✨", "💎"],
  },
  {
    id: "sunset",
    name: "Sunset 🌅",
    bg: "bg-gradient-to-r from-orange-400 to-pink-500",
    stickers: ["🌅", "🌇", "🌟", "🌅"],
  },
];

const CardDesignPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    flowers = [],
    addOns = [],
    message = "",
    sweetSentence = "",
    occasion = "",
    relationship = "",
    personality = "",
    selectedBouquet = null,
  } = location.state || {};

  const [selectedCard, setSelectedCard] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!flowers.length || !selectedBouquet?.imageUrl) {
    return (
      <div className="min-h-screen flex flex-col gap-4 items-center justify-center">
        <p className="text-xl text-gray-600">
          Bouquet information is missing. Please generate your bouquet again.
        </p>
        <button
          onClick={() => navigate("/recommend")}
          className="px-6 py-3 bg-pink-500 text-white rounded-xl"
        >
          Go Back
        </button>
      </div>
    );
  }

  const handleSaveAndContinue = async () => {
    if (!selectedCard) {
      alert("Please select a greeting card design.");
      return;
    }

    try {
      setLoading(true);

      const result = await authFetch("/bouquets", {
        method: "POST",
        body: JSON.stringify({
          flowers,
          addOns,
          message,
          sweetSentence,
          occasion,
          relationship,
          personality,
          selectedBouquet,
          selectedCard,
        }),
      });

      if (!result?.success || !result?.bouquetId) {
        throw new Error(result?.message || "Failed to save bouquet");
      }

      navigate("/bouquetResult", {
        state: {
          bouquetId: result.bouquetId,
          flowers,
          addOns,
          message,
          sweetSentence,
          occasion,
          relationship,
          personality,
          selectedBouquet,
          selectedCard,
        },
      });
    } catch (error) {
      console.error("Save bouquet error:", error);
      alert(error.message || "Failed to save bouquet.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-16 px-4 bg-gradient-to-br from-pink-50 via-white to-rose-50">
      <h1 className="text-4xl font-bold text-center mb-3 text-rose-700">
        Choose Your Greeting Card 💌
      </h1>

      <p className="text-center text-gray-600 mb-10">
        Select a beautiful design for your personalized bouquet.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {cardStyles.map((card) => (
          <div
            key={card.id}
            onClick={() => setSelectedCard(card)}
            className={`p-4 rounded-2xl cursor-pointer transition-all duration-300
              ${card.bg}
              ${
                selectedCard?.id === card.id
                  ? "ring-4 ring-pink-500 scale-105"
                  : "hover:scale-105"
              }`}
          >
            <div className="bg-white/90 p-4 rounded-xl text-center min-h-[360px] flex flex-col items-center justify-center">
              <p className="text-xs tracking-[0.2em] text-rose-600 font-semibold mb-3">
                MADE WITH LOVE
              </p>

              <img
                src={selectedBouquet.imageUrl}
                alt={`${selectedBouquet.name} bouquet`}
                className="w-full h-48 object-contain rounded-xl mb-3"
              />

              <h2 className="text-2xl font-serif font-bold text-rose-900">
                {occasion ? `For Your ${occasion}` : "With Love"}
              </h2>

              <div className="flex gap-3 mt-3 text-xl">
                {card.stickers.slice(0, 3).map((sticker, index) => (
                  <span key={index}>{sticker}</span>
                ))}
              </div>

              <p className="mt-4 text-sm italic text-gray-700 line-clamp-3">
                "{message || "A special message just for you."}"
              </p>

              {sweetSentence && (
                <p className="mt-3 text-xs text-gray-600 line-clamp-2">
                  {sweetSentence}
                </p>
              )}
            </div>

            <h3 className="text-center mt-4 text-white font-semibold text-lg">
              {card.name}
            </h3>

            {selectedCard?.id === card.id && (
              <p className="text-center text-white text-sm mt-1">
                ✓ Selected
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-12">
        <button
          onClick={handleSaveAndContinue}
          disabled={loading}
          className="px-10 py-3 bg-rose-500 hover:bg-rose-600 disabled:opacity-60 text-white font-semibold rounded-xl shadow-lg transition"
        >
          {loading ? "Saving..." : "Create My Greeting Card 💐"}
        </button>
      </div>
    </div>
  );
};

export default CardDesignPage;


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import RecommendationForm from "../components/layout/recommendation/RecommendationForm";
import RecommendedBouquet from "../components/layout/recommendation/RecommendedBouquet";
import MessageGenerator from "../components/layout/recommendation/MessageGenerator";

import { authFetch } from "../utils/api";

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

const Recommend = () => {
  const [flowers, setFlowers] = useState([]);
  const [flowerMeanings, setFlowerMeanings] = useState([]);
  const [sweetSentence, setSweetSentence] = useState("");

  // Kept for compatibility with existing message and card flow.
  // Add-on selector is temporarily hidden, not deleted.
  const [addOns] = useState([]);

  const [message, setMessage] = useState("");
  const [style, setStyle] = useState("Romantic");

  const [loading, setLoading] = useState(false);
  const [generatingImages, setGeneratingImages] = useState(false);

  const [formdata, setFormData] = useState({});

  const [bouquetOptions, setBouquetOptions] = useState([]);
  const [selectedBouquet, setSelectedBouquet] = useState(null);

  const navigate = useNavigate();

  // Generate exactly 3 flower recommendations
  const handleRecommend = async (data) => {
    try {
      setLoading(true);

      setFormData(data);
      setFlowers([]);
      setFlowerMeanings([]);
      setSweetSentence("");
      setMessage("");
      setBouquetOptions([]);
      setSelectedBouquet(null);

      const res = await fetch(
        "http://localhost:5000/api/flowers/generate",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      if (!res.ok) {
        throw new Error("Failed to generate flower recommendations");
      }

      const result = await res.json();

      if (!result?.flowers?.length) {
        throw new Error("No flowers received");
      }

      // Store flower meanings and sweet sentence from Gemini
      setFlowerMeanings(result.meanings || []);
      setSweetSentence(result.sweetSentence || "");

      // Enforce maximum of 3 flowers on frontend
      const recommendedFlowers = result.flowers.slice(0, 3);

      // Fetch flower images from Unsplash
      const flowersWithImages = await Promise.all(
        recommendedFlowers.map(async (flower) => {
          try {
            const imgRes = await fetch(
              `https://api.unsplash.com/photos/random?query=${encodeURIComponent(
                flower
              )}&client_id=${UNSPLASH_KEY}`
            );

            if (!imgRes.ok) {
              throw new Error("Unsplash request failed");
            }

            const imgData = await imgRes.json();

            return {
              name: flower,
              image:
                imgData?.urls?.small ||
                "https://dummyimage.com/300x300/cccccc/000000&text=No+Image",
            };
          } catch (error) {
            console.error(`Image error for ${flower}:`, error);

            return {
              name: flower,
              image:
                "https://dummyimage.com/300x300/cccccc/000000&text=No+Image",
            };
          }
        })
      );

      setFlowers(flowersWithImages);

    } catch (error) {
      console.error("Recommendation error:", error);

      alert(
        error.message || "Failed to generate flower recommendations"
      );
    } finally {
      setLoading(false);
    }
  };

  // Generate three AI bouquet designs
  const handleGenerateBouquets = async () => {
    if (flowers.length !== 3) {
      alert("Please generate your 3 flower recommendations first.");
      return;
    }

    try {
      setGeneratingImages(true);
      setBouquetOptions([]);
      setSelectedBouquet(null);

      const result = await authFetch("/bouquets/generate-images", {
        method: "POST",
        body: JSON.stringify({
          flowers: flowers.map((flower) => flower.name),
          occasion: formdata.occasion,
          relationship: formdata.relationship,
          personality: formdata.personality,
        }),
      });

      console.log("Generated bouquet response:", result);

      if (!result.success || !result.bouquets?.length) {
        throw new Error("No bouquet designs were returned");
      }

      setBouquetOptions(result.bouquets);

    } catch (error) {
      console.error("AI bouquet generation error:", error);

      alert(
        error.message ||
        "Could not generate bouquet designs. Please try again."
      );
    } finally {
      setGeneratingImages(false);
    }
  };

  // Select an AI-generated bouquet
  const handleBouquetSelect = (bouquet) => {
    setSelectedBouquet(bouquet);
  };

  // Save generated message
  const handleMessageSave = (msg) => {
    setMessage(msg);
  };

  // Continue to card design page
  const handleContinue = () => {
    if (!selectedBouquet) {
      alert("Please generate and select an AI bouquet design!");
      return;
    }

    if (!message.trim()) {
      alert("Please select a message first!");
      return;
    }

    navigate("/cardDesign", {
      state: {
        flowers,
        flowerMeanings,
        sweetSentence,
        addOns,
        message,
        style,
        occasion: formdata.occasion,
        relationship: formdata.relationship,
        personality: formdata.personality,
        selectedBouquet,
      },
    });
  };

  return (
    <div className="min-h-screen py-20 px-4 relative">
      <div className="relative z-10">

        {/* Page Heading */}
        <h1 className="text-3xl font-bold text-center mb-10">
          Get Your Perfect Bouquet 🌸
        </h1>

        {/* Recommendation Form */}
        <div className="max-w-xl mx-auto bg-white/30 p-6 rounded-3xl">
          <RecommendationForm onRecommend={handleRecommend} />
        </div>

        {/* Recommendation Loading */}
        {loading && (
          <p className="text-center mt-6 text-pink-600 font-medium">
            Finding the perfect flowers for you... 🌸
          </p>
        )}

        {/* Recommended Flowers */}
        {flowers.length > 0 && !loading && (
          <div className="max-w-5xl mx-auto mt-12 space-y-10">

            <RecommendedBouquet
              flowers={flowers}
              meanings={flowerMeanings}
              sweetSentence={sweetSentence}
            />

            {/* AI Bouquet Generator */}
            <section className="text-center bg-white/40 rounded-3xl p-6 shadow-lg">

              <h2 className="text-2xl font-bold text-pink-600 mb-3">
                Create Your AI Bouquet 💐
              </h2>

              <p className="text-gray-600 mb-6">
                Turn your three recommended flowers into beautiful,
                AI-generated bouquet designs.
              </p>

              <button
                onClick={handleGenerateBouquets}
                disabled={generatingImages}
                className="px-8 py-3 rounded-xl text-white font-semibold
                bg-gradient-to-r from-pink-500 to-rose-500
                disabled:opacity-50 disabled:cursor-not-allowed
                hover:scale-105 transition"
              >
                {generatingImages
                  ? "Creating Your Bouquets... ✨"
                  : "Generate 3 AI Designs 🌷"}
              </button>

              {generatingImages && (
                <p className="mt-4 text-gray-600">
                  Creating your bouquet designs. This may take a little while.
                  Please don't close the page.
                </p>
              )}

              {/* Generated Bouquet Options */}
              {bouquetOptions.length > 0 && (
                <div className="mt-10">

                  <h3 className="text-xl font-semibold text-gray-700 mb-6">
                    Choose Your Favourite Design
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {bouquetOptions.map((bouquet) => (
                      <div
                        key={bouquet.id}
                        onClick={() => handleBouquetSelect(bouquet)}
                        className={`cursor-pointer rounded-2xl overflow-hidden
                        bg-white shadow-lg border-4 transition hover:scale-105
                        ${
                          selectedBouquet?.id === bouquet.id
                            ? "border-pink-500 ring-2 ring-pink-300"
                            : "border-transparent"
                        }`}
                      >

                        <img
                          src={bouquet.imageUrl}
                          alt={`${bouquet.name} bouquet`}
                          className="w-full h-72 object-cover"
                        />

                        <div className="p-4">

                          <h4 className="font-bold text-lg text-pink-600">
                            {bouquet.name}
                          </h4>

                          <p className="text-sm text-gray-500 mt-1">
                            {selectedBouquet?.id === bouquet.id
                              ? "Selected ✓"
                              : "Click to select"}
                          </p>

                        </div>
                      </div>
                    ))}

                  </div>

                  {selectedBouquet && (
                    <p className="mt-5 text-green-600 font-semibold">
                      ✓ {selectedBouquet.name} bouquet selected!
                    </p>
                  )}

                </div>
              )}
            </section>

            {/* Message Style */}
            <div className="text-center">

              <label className="block mb-2 font-semibold">
                Choose Message Style
              </label>

              <select
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                className="px-4 py-2 border rounded"
              >
                <option value="Romantic">Romantic ❤️</option>
                <option value="Friendly">Friendly 😊</option>
                <option value="Formal">Formal 🎩</option>
              </select>

            </div>

            {/* AI Message Generator */}
            <MessageGenerator
              flowers={flowers}
              addOns={addOns}
              style={style}
              setMessage={handleMessageSave}
              occasion={formdata.occasion}
              relationship={formdata.relationship}
              personality={formdata.personality}
            />

            {/* Continue Button */}
            <div className="text-center mt-10">

              <button
                onClick={handleContinue}
                disabled={!selectedBouquet || !message.trim()}
                className="bg-gradient-to-r from-green-500 to-emerald-500
                text-white px-8 py-3 rounded-xl shadow-lg
                hover:scale-105 transition
                disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue to Card Design 💌
              </button>

            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default Recommend;


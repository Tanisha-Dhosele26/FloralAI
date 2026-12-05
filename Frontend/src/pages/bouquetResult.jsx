
import React, { useRef, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toPng } from "html-to-image";
import confetti from "canvas-confetti";

const themeDesigns = {
  romantic: {
    background: "linear-gradient(145deg, #fff0f5, #ffdce8, #fff7fa)",
    text: "#9d315c",
    accent: "#d85b86",
    border: "#e9a2bc",
    decoration: "💗  ✿  💗",
  },
  elegant: {
    background: "linear-gradient(145deg, #f3eaff, #ded4fa, #faf7ff)",
    text: "#4c347c",
    accent: "#8063b5",
    border: "#b9a5df",
    decoration: "✦  ✧  ✦",
  },
  festive: {
    background: "linear-gradient(145deg, #fff6d9, #ffe4bd, #fffaf0)",
    text: "#9a4b18",
    accent: "#d97732",
    border: "#e9b66e",
    decoration: "✺  ✨  ✺",
  },
  calm: {
    background: "linear-gradient(145deg, #effaf3, #d7eee0, #f8fff9)",
    text: "#315d49",
    accent: "#5c9475",
    border: "#a7cfb5",
    decoration: "🌿  ❀  🌿",
  },
  luxury: {
    background: "linear-gradient(145deg, #292333, #463750, #25202e)",
    text: "#fff0c2",
    accent: "#d7b56d",
    border: "#b99a55",
    decoration: "✦  ♛  ✦",
  },
  sunset: {
    background: "linear-gradient(145deg, #fff0e8, #ffd6c7, #ffe5ef)",
    text: "#9b4053",
    accent: "#d76e79",
    border: "#e9a2a0",
    decoration: "☼  ✿  ☼",
  },
};

const BouquetResult = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    flowers = [],
    message = "",
    sweetSentence = "",
    selectedBouquet = null,
    selectedCard = null,
  } = location.state || {};

  const cardRef = useRef(null);
  const [downloading, setDownloading] = useState(false);

  const theme =
    themeDesigns[selectedCard?.id] || themeDesigns.romantic;

  useEffect(() => {
    if (!selectedCard?.id) return;

    let colors = ["#ff69b4", "#ff1493"];

    if (selectedCard.id === "luxury") {
      colors = ["#FFD700", "#C0C0C0"];
    }

    if (selectedCard.id === "festive") {
      colors = ["#ffb000", "#e65c24", "#42a66c"];
    }

    confetti({
      particleCount: 100,
      spread: 70,
      colors,
    });
  }, [selectedCard]);

  const handleDownload = async () => {
    if (!cardRef.current || downloading) return;

    try {
      setDownloading(true);

      const image = cardRef.current.querySelector(".bouquet-image");

      if (image && !image.complete) {
        await new Promise((resolve, reject) => {
          image.onload = resolve;
          image.onerror = reject;
        });
      }

      if (image && image.naturalWidth === 0) {
        throw new Error("Bouquet image could not be loaded.");
      }

      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: "#fff0f5",
      });

      const link = document.createElement("a");
      link.download = "floralai-greeting-card.png";
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("Card download error:", error);
      alert(
        "Unable to download the card. Please check your internet connection and try again."
      );
    } finally {
      setDownloading(false);
    }
  };

  if (!selectedBouquet?.imageUrl) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-gray-700 text-lg">
          Selected bouquet image is missing.
        </p>
        <button
          onClick={() => navigate("/recommend")}
          className="px-6 py-3 bg-pink-500 text-white rounded-xl"
        >
          Generate Bouquet Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-5 py-17 flex flex-col items-center justify-center bg-gradient-to-br from-pink-50 via-white to-rose-100">
      <h1 className="text-3xl md:text-4xl font-bold text-rose-700 text-center mb-3">
        Your Greeting Card is Ready! 💌
      </h1>

      <p className="text-gray-600 text-center mb-8">
        A beautiful bouquet, made meaningful just for you.
      </p>

      {/* FINAL GREETING CARD */}
      <div
        ref={cardRef}
        className="relative w-full max-w-md overflow-hidden rounded-[28px] p-5 sm:p-7 shadow-2xl"
        style={{
          background: theme.background,
          color: theme.text,
        }}
      >
        <div
          className="absolute inset-2 rounded-[22px] border pointer-events-none"
          style={{ borderColor: theme.border }}
        />

        <div className="relative z-10 text-center">
          <p
            className="text-2xl mb-2"
            style={{ color: theme.accent }}
          >
            {theme.decoration}
          </p>

          <p
            className="text-xs font-semibold tracking-[0.3em] mb-2"
            style={{ color: theme.accent }}
          >
            FLORALAI • MADE WITH LOVE
          </p>

          <h2 className="text-3xl font-serif font-bold mb-5">
            A Bouquet for You
          </h2>

          {/* SELECTED AI BOUQUET */}
          <div
            className="rounded-2xl p-2 mb-5"
            style={{
              background: "rgba(255,255,255,0.65)",
              border: `1px solid ${theme.border}`,
            }}
          >
            <img
              src={selectedBouquet.imageUrl}
              alt={`${selectedBouquet.name || "Selected"} AI bouquet`}
              crossOrigin="anonymous"
              className="bouquet-image w-full h-64 object-contain rounded-xl"
            />
          </div>

          {/* PERSONALIZED MESSAGE */}
          <div className="mb-5 px-2">
            <p
              className="text-xs font-semibold tracking-widest mb-2"
              style={{ color: theme.accent }}
            >
              A SPECIAL MESSAGE
            </p>

            <p className="text-lg leading-relaxed italic font-serif">
              “{message || "Sending you love and happiness."}”
            </p>
          </div>

          {/* COMBINED FLOWER MEANING */}
          {sweetSentence && (
            <div
              className="rounded-2xl px-4 py-4 mb-4"
              style={{
                background: "rgba(255,255,255,0.55)",
                border: `1px solid ${theme.border}`,
              }}
            >
              <p
                className="text-xs font-semibold tracking-widest mb-2"
                style={{ color: theme.accent }}
              >
                THE MEANING BEHIND YOUR BOUQUET
              </p>

              <p className="text-sm leading-relaxed italic">
                {sweetSentence}
              </p>
            </div>
          )}

          <p
            className="text-xl mt-3"
            style={{ color: theme.accent }}
          >
            {theme.decoration}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mt-8">
        <button
          onClick={handleDownload}
          disabled={downloading}
          className="px-8 py-3 bg-rose-500 hover:bg-rose-600 disabled:opacity-60 text-white font-semibold rounded-xl shadow-lg transition"
        >
          {downloading ? "Preparing PNG..." : "Download Greeting Card 📥"}
        </button>

        <button
          onClick={() => navigate("/recommend")}
          className="px-8 py-3 bg-white text-rose-600 border border-rose-300 font-semibold rounded-xl hover:bg-rose-50 transition"
        >
          Create Another
        </button>
      </div>
    </div>
  );
};

export default BouquetResult;

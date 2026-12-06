import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { authFetch } from "../utils/api";
import { toPng, toBlob } from "html-to-image";
import GreetingCard from "../components/reminders/GreetingCard";

const GreetingCards = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [reminder, setReminder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedDesign, setSelectedDesign] = useState("floral");
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadMessage, setDownloadMessage] = useState("");
  const [isSharing, setIsSharing] = useState(false);
  const [shareMessage, setShareMessage] = useState("");

  useEffect(() => {
    let active = true;

    const fetchReminder = async () => {
      try {
        const data = await authFetch(`/reminders/${id}`);

        const reminderData =
          data.reminder || data.data?.reminder || data.data || data;

        if (!reminderData?._id) {
          throw new Error("Reminder not found");
        }

        if (active) {
          setReminder(reminderData);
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

  const handleDownload = async () => {
    const cardElement = document.getElementById(
      `greeting-card-${selectedDesign}`,
    );

    if (!cardElement) {
      setDownloadMessage("Please select a greeting card.");
      return;
    }

    try {
      setIsDownloading(true);
      setDownloadMessage("");

      // Convert selected card into PNG
      const imageUrl = await toPng(cardElement, {
        quality: 1,
        pixelRatio: 2,
        cacheBust: true,
        style: {
          transform: "none",
        },
      });

      // Create download link
      const link = document.createElement("a");

      const safeName = (reminder.personName || "greeting")
        .trim()
        .replace(/[^a-z0-9]+/gi, "-")
        .replace(/^-|-$/g, "");

      link.download = `${safeName}-${selectedDesign}-card.png`;
      link.href = imageUrl;

      link.click();

      setDownloadMessage("Greeting card downloaded successfully! 💌");
    } catch (error) {
      console.error("Card download failed:", error);
      setDownloadMessage("Unable to download the card. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  const handleShare = async () => {
    const cardElement = document.getElementById(
      `greeting-card-${selectedDesign}`,
    );

    if (!cardElement) {
      setShareMessage("Please select a greeting card.");
      return;
    }

    try {
      setIsSharing(true);
      setShareMessage("");

      // Convert selected card into PNG blob
      const blob = await toBlob(cardElement, {
        pixelRatio: 2,
        cacheBust: true,
      });

      if (!blob) {
        throw new Error("Unable to generate card image.");
      }

      const safeName = (reminder.personName || "greeting")
        .trim()
        .replace(/[^a-z0-9]+/gi, "-")
        .replace(/^-|-$/g, "");

      const file = new File([blob], `${safeName}-${selectedDesign}-card.png`, {
        type: "image/png",
      });

      const message = `Wishing you a very Happy ${reminder.occasion}! Sending you lots of love and beautiful wishes. ❤️`;

      // Check whether browser supports sharing image files
      if (
        navigator.share &&
        navigator.canShare &&
        navigator.canShare({ files: [file] })
      ) {
        await navigator.share({
          files: [file],
          title: `${reminder.occasion} Greeting Card`,
          text: message,
        });

        setShareMessage("Greeting card shared successfully! 💌");
      } else {
        // Fallback: download image
        const imageUrl = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = imageUrl;
        link.download = file.name;
        link.click();

        setTimeout(() => URL.revokeObjectURL(imageUrl), 1000);

        // Open WhatsApp with prefilled message
        const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;

        const whatsappWindow = window.open(
          whatsappUrl,
          "_blank",
          "noopener,noreferrer",
        );

        if (!whatsappWindow) {
          window.location.href = whatsappUrl;
        }

        setShareMessage(
          "Card downloaded! Attach the downloaded PNG in WhatsApp.",
        );
      }
    } catch (error) {
      if (error.name === "AbortError") {
        setShareMessage("Sharing cancelled.");
      } else {
        console.error("Sharing failed:", error);
        setShareMessage("Unable to share card. Please try again.");
      }
    } finally {
      setIsSharing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading reminder details...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-red-500">{error}</p>

        <button
          onClick={() => navigate("/reminders")}
          className="bg-pink-500 text-white px-5 py-2 rounded-lg"
        >
          Back to My Reminders
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-white pt-28 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => navigate("/reminders")}
          className="text-pink-600 hover:text-pink-700 mb-6"
        >
          ← Back to My Reminders
        </button>

        <h1 className="text-3xl md:text-4xl font-bold text-pink-600 text-center">
          Greeting Cards 💌
        </h1>

        <p className="text-center text-gray-600 mt-3">
          Choose a beautiful greeting card for your special occasion.
        </p>

        <div className="relative max-w-3xl mx-auto mt-10 overflow-hidden rounded-3xl border border-pink-100 bg-gradient-to-br from-white via-pink-50 to-rose-100 shadow-xl">
          {/* Decorative background elements */}
          <div className="absolute -top-16 -right-12 h-48 w-48 rounded-full bg-pink-200/40 blur-3xl" />
          <div className="absolute -bottom-16 -left-12 h-48 w-48 rounded-full bg-rose-200/40 blur-3xl" />

          <div className="relative z-10 p-6 md:p-10">
            {/* Occasion badge */}
            <div className="flex justify-center mb-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-5 py-2 text-sm font-semibold text-pink-600 shadow-sm border border-pink-100">
                {reminder.occasion === "Birthday" ? "🎂" : "💍"}
                {reminder.occasion} Celebration
              </span>
            </div>

            {/* Recipient details */}
            <div className="text-center">
              <p className="text-sm uppercase tracking-[0.3em] text-gray-500 font-medium">
                A special celebration for
              </p>

              <h2 className="mt-3 text-4xl md:text-5xl font-serif font-bold text-pink-700">
                {reminder.personName}
              </h2>

              <div className="flex justify-center items-center gap-3 my-5">
                <div className="h-px w-12 bg-pink-300" />
                <span className="text-pink-500 text-xl">✿</span>
                <div className="h-px w-12 bg-pink-300" />
              </div>

              <p className="max-w-xl mx-auto text-gray-600 leading-relaxed">
                Make this special occasion even more memorable with a beautiful
                personalized greeting card.
              </p>
            </div>

            {/* Information cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              <div className="flex items-center gap-4 rounded-2xl bg-white/80 border border-pink-100 p-5 shadow-sm">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-pink-100 text-2xl">
                  ❤️
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                    Relationship
                  </p>
                  <p className="text-gray-800 font-semibold mt-1">
                    {reminder.relationship}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl bg-white/80 border border-pink-100 p-5 shadow-sm">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-2xl">
                  📅
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                    Special Date
                  </p>

                  <p className="text-gray-800 font-semibold mt-1">
                    {new Date(reminder.occasionDate).toLocaleDateString(
                      "en-IN",
                      {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      },
                    )}
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom decoration */}
            <p className="text-center text-pink-500 text-sm font-medium mt-8">
              Made with love, just for this special moment ✨
            </p>
          </div>
        </div>

        {/* Greeting Card Previews */}
        <div className="mt-14">
          <h2 className="text-2xl md:text-3xl font-bold text-pink-600 text-center mb-3">
            Choose Your Greeting Card
          </h2>

          <p className="text-gray-600 text-center mb-10">
            Select a beautiful design for {reminder.personName}'s special day.
          </p>

          <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            <GreetingCard
              reminder={reminder}
              design="floral"
              isSelected={selectedDesign === "floral"}
              onSelect={() => setSelectedDesign("floral")}
            />

            <GreetingCard
              reminder={reminder}
              design="pastel"
              isSelected={selectedDesign === "pastel"}
              onSelect={() => setSelectedDesign("pastel")}
            />

            <GreetingCard
              reminder={reminder}
              design="golden"
              isSelected={selectedDesign === "golden"}
              onSelect={() => setSelectedDesign("golden")}
            />
          </div>

          <div className="max-w-2xl mx-auto flex flex-col items-center mt-10 gap-5">
            {/* Selected design */}
            <div className="px-5 py-2 rounded-full bg-pink-50 border border-pink-100">
              <p className="text-sm font-semibold text-pink-600">
                Selected Design:{" "}
                <span className="capitalize">{selectedDesign}</span>
              </p>
            </div>

            {/* Action buttons */}
            <div className="w-full flex flex-col sm:flex-row justify-center items-center gap-4">
              {/* Download Button */}
              <button
                onClick={handleDownload}
                disabled={isDownloading}
                className="
        group flex items-center justify-center gap-3
        w-full sm:flex-1
        px-6 py-3.5 rounded-xl
        bg-gradient-to-r from-pink-500 to-rose-500
        hover:from-pink-600 hover:to-rose-600
        text-white font-semibold
        shadow-lg shadow-pink-200/70
        transition-all duration-300
        hover:-translate-y-1 hover:shadow-xl
        active:scale-95
        disabled:opacity-60 disabled:cursor-not-allowed
      "
              >
                <span className="text-xl group-hover:translate-y-0.5 transition-transform">
                  ↓
                </span>

                <span>
                  {isDownloading ? "Preparing Card..." : "Download Card"}
                </span>
              </button>

              {/* WhatsApp Share Button */}
              <button
                onClick={handleShare}
                disabled={isSharing}
                className="
        group flex items-center justify-center gap-3
        w-full sm:flex-1
        px-6 py-3.5 rounded-xl
        bg-gradient-to-r from-[#25D366] to-[#128C7E]
        hover:from-[#20BD5A] hover:to-[#0F806F]
        text-white font-semibold
        shadow-lg shadow-green-200/70
        transition-all duration-300
        hover:-translate-y-1 hover:shadow-xl
        active:scale-95
        disabled:opacity-60 disabled:cursor-not-allowed
      "
              >
                <span className="text-xl group-hover:scale-110 transition-transform">
                  💬
                </span>

                <span>
                  {isSharing ? "Preparing Share..." : "Share on WhatsApp"}
                </span>
              </button>
            </div>

            {/* Download feedback */}
            {downloadMessage && (
              <p className="text-sm text-center text-gray-600">
                {downloadMessage}
              </p>
            )}

            {/* Share feedback */}
            {shareMessage && (
              <p className="text-sm text-center text-gray-600">
                {shareMessage}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GreetingCards;

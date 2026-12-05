import React, { useState, useRef } from "react";
import { useLocation } from "react-router-dom";
import { toPng } from "html-to-image";
import confetti from "canvas-confetti";
import { authFetch } from "../utils/api";

const FESTIVALS = [
  {
    id: "diwali",
    name: "Diwali",
    emoji: "🪔",
    flowers: ["Marigold", "Jasmine"],
    defaultWish: "May the festival of lights illuminate your life with joy, prosperity, and endless warmth!",
  },
  {
    id: "holi",
    name: "Holi",
    emoji: "🎨",
    flowers: ["Hibiscus", "Sunflower"],
    defaultWish: "Wishing you a vibrant Holi filled with sweet moments, laughter, and colorful memories!",
  },
  {
    id: "eid",
    name: "Eid Mubarak",
    emoji: "🌙",
    flowers: ["White Lily", "Rose"],
    defaultWish: "Eid Mubarak! May this blessed occasion bring peace, happiness, and togetherness to your home.",
  },
  {
    id: "christmas",
    name: "Christmas",
    emoji: "🎄",
    flowers: ["Poinsettia", "Red Rose"],
    defaultWish: "Merry Christmas! Wishing you cozy moments, love, and festive cheer all season long.",
  },
  {
    id: "rakhi",
    name: "Raksha Bandhan",
    emoji: "🧵",
    flowers: ["Orchid", "Carnation"],
    defaultWish: "Happy Raksha Bandhan! Thank you for always being my constant support and best friend.",
  },
  {
    id: "birthday",
    name: "Birthday",
    emoji: "🎂",
    flowers: ["Pink Rose", "Peony"],
    defaultWish: "Wishing you a year blooming with happiness, good health, and unforgettable memories!",
  },
  {
    id: "anniversary",
    name: "Anniversary",
    emoji: "💍",
    flowers: ["Red Rose", "Baby's Breath"],
    defaultWish: "Happy Anniversary! Celebrating the love, laughter, and beautiful journey you share together.",
  },
  {
    id: "newyear",
    name: "New Year",
    emoji: "✨",
    flowers: ["Tulip", "Daisy"],
    defaultWish: "Cheers to new beginnings, bold dreams, and a year overflowing with happiness!",
  },
];

const TEMPLATES = [
  {
    id: "festive-gold",
    name: "Festive Gold",
    bg: "bg-gradient-to-br from-amber-100 via-orange-100 to-rose-100 border-amber-300",
    accent: "text-amber-800",
    badge: "bg-amber-200/80 text-amber-900",
    decor: "✨ 🌸 🪔 🌸 ✨",
    previewImg: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=600",
  },
  {
    id: "royal-velvet",
    name: "Royal Velvet",
    bg: "bg-gradient-to-br from-purple-900 via-fuchsia-900 to-pink-800 border-pink-400 text-white",
    accent: "text-pink-200",
    badge: "bg-white/15 text-pink-100",
    decor: "💫 🌺 👑 🌺 💫",
    previewImg: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600",
  },
  {
    id: "pastel-blossom",
    name: "Pastel Blossom",
    bg: "bg-gradient-to-br from-pink-100 via-rose-50 to-fuchsia-100 border-pink-300",
    accent: "text-pink-700",
    badge: "bg-pink-200/80 text-pink-900",
    decor: "🌷 💮 🌸 💮 🌷",
    previewImg: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=600",
  },
  {
    id: "emerald-garden",
    name: "Emerald Garden",
    bg: "bg-gradient-to-br from-emerald-100 via-teal-50 to-cyan-100 border-emerald-300",
    accent: "text-emerald-800",
    badge: "bg-emerald-200/80 text-emerald-900",
    decor: "🌿 🌼 🍃 🌼 🌿",
    previewImg: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600",
  },
];

export default function FestivalCards() {
  const location = useLocation();
  const prefill = location.state || {};

  const initialFestival =
    FESTIVALS.find((f) => f.name.toLowerCase() === prefill.occasion?.toLowerCase()) || FESTIVALS[0];

  const [selectedFestival, setSelectedFestival] = useState(initialFestival);
  const [selectedTemplate, setSelectedTemplate] = useState(TEMPLATES[0]);
  const [recipient, setRecipient] = useState(prefill.recipient || "Dear Friend");
  const [relationship, setRelationship] = useState(prefill.relationship || "Friend");
  const [style, setStyle] = useState("Festive");
  const [sender, setSender] = useState("With Love");
  const [message, setMessage] = useState(initialFestival.defaultWish);

  const [aiSuggestions, setAiSuggestions] = useState([]);
  const [generatingAI, setGeneratingAI] = useState(false);
  const [generatedCard, setGeneratedCard] = useState(null);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  const cardRef = useRef(null);

  const handleFestivalSelect = (fest) => {
    setSelectedFestival(fest);
    setMessage(fest.defaultWish);
    setAiSuggestions([]);
    setStatusMsg("");
  };

  // Task 6: Call existing backend AI message generator (POST /api/messages/generate)
  const handleGenerateAIWishes = async () => {
    setGeneratingAI(true);
    setStatusMsg("");
    try {
      const data = await authFetch("/messages/generate", {
        method: "POST",
        body: JSON.stringify({
          flowers: selectedFestival.flowers,
          occasion: selectedFestival.name,
          relationship,
          style,
        }),
      });
      if (data.messages && data.messages.length > 0) {
        setAiSuggestions(data.messages);
        setMessage(data.messages[0]);
      }
    } catch (err) {
      setStatusMsg("AI generator fallback active: " + err.message);
    } finally {
      setGeneratingAI(false);
    }
  };

  // Task 5 & 7: Generate final card preview + celebration
  const handleGenerateCard = (e) => {
    e.preventDefault();
    setGeneratedCard({
      festival: selectedFestival,
      template: selectedTemplate,
      recipient,
      sender,
      message,
      createdAt: new Date().toLocaleTimeString(),
    });
    setStatusMsg("");
    confetti({ particleCount: 70, spread: 60, origin: { y: 0.7 } });
  };

  // Task 8: Download card as PNG via html-to-image
  const handleDownload = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `${selectedFestival.id}-greeting-card.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      setStatusMsg("Could not download image: " + err.message);
    }
  };

  // Task 8: Share card via Web Share API or clipboard
  const handleShare = async () => {
    const shareText = `${selectedFestival.emoji} Happy ${selectedFestival.name}, ${recipient}!\n"${message}" — ${sender}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${selectedFestival.name} Greeting Card`,
          text: shareText,
          url: window.location.href,
        });
      } catch {
        // User closed share dialog
      }
    } else {
      await navigator.clipboard.writeText(shareText);
      setStatusMsg("Greeting message copied to clipboard for sharing!");
    }
  };

  // Save card to your POST /api/saved-items endpoint
  const handleSaveToCollection = async () => {
    setSaving(true);
    setStatusMsg("");
    const cardType =
      selectedFestival.id === "birthday" || selectedFestival.id === "anniversary"
        ? "occasion_card"
        : "festival_card";

    try {
      await authFetch("/saved-items", {
        method: "POST",
        body: JSON.stringify({
          type: cardType,
          title: `${selectedFestival.name} Card for ${recipient}`,
          imageUrl: selectedTemplate.previewImg,
          metadata: {
            festivalName: selectedFestival.name,
            occasion: selectedFestival.name,
            theme: selectedTemplate.name,
            flowers: selectedFestival.flowers,
            message,
          },
        }),
      });
      setStatusMsg("Saved to your profile collection!");
    } catch (err) {
      setStatusMsg("Save failed: " + err.message);
    } finally {
      setSaving(false);
    }
  };

  const isDark = selectedTemplate.id === "royal-velvet";

  return (
    <div className="max-w-6xl mx-auto px-4 pt-24 pb-12 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-pink-600">Festival & Occasion Greeting Cards ✨</h1>
        <p className="text-gray-600 text-sm">
          Choose a festival, pick a template, generate AI-crafted wishes, and download or share your card.
        </p>
      </div>

      {/* Task 4A: Festival Selection Gallery */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-gray-800">1. Select Festival or Occasion</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-3">
          {FESTIVALS.map((fest) => {
            const active = selectedFestival.id === fest.id;
            return (
              <button
                key={fest.id}
                type="button"
                onClick={() => handleFestivalSelect(fest)}
                className={`p-3 rounded-xl border text-center transition cursor-pointer ${
                  active
                    ? "bg-pink-600 text-white border-pink-600 shadow-md scale-[1.03]"
                    : "bg-white/80 hover:bg-pink-50 border-pink-200 text-gray-800"
                }`}
              >
                <div className="text-2xl mb-1">{fest.emoji}</div>
                <div className="text-xs font-semibold">{fest.name}</div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Task 4B: Card Template Gallery */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-gray-800">2. Choose Card Template</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {TEMPLATES.map((tpl) => {
            const active = selectedTemplate.id === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => setSelectedTemplate(tpl)}
                className={`p-4 rounded-xl border-2 text-left transition cursor-pointer ${tpl.bg} ${
                  active ? "ring-2 ring-pink-500 scale-[1.02]" : "opacity-85 hover:opacity-100"
                }`}
              >
                <div className="text-sm font-bold">{tpl.name}</div>
                <div className="text-xs mt-1 opacity-80">{tpl.decor}</div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Task 5, 6, 7 & 8: Form + Generated Card Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <form
          onSubmit={handleGenerateCard}
          className="bg-white/90 border border-pink-200 rounded-2xl p-6 shadow-sm space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-800">3. Customize Greeting Card</h2>
            <button
              type="button"
              disabled={generatingAI}
              onClick={handleGenerateAIWishes}
              className="text-xs font-semibold px-3 py-1.5 rounded-full bg-purple-100 hover:bg-purple-200 text-purple-700 cursor-pointer disabled:opacity-50"
            >
              {generatingAI ? "Generating AI Wishes..." : "✨ Generate AI Wishes"}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Recipient</label>
              <input
                type="text"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                className="w-full border border-pink-200 rounded-xl px-3 py-2 text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Relationship</label>
              <input
                type="text"
                value={relationship}
                onChange={(e) => setRelationship(e.target.value)}
                placeholder="Friend, Mom, Partner"
                className="w-full border border-pink-200 rounded-xl px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Tone / Style</label>
              <select
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                className="w-full border border-pink-200 rounded-xl px-3 py-2 text-sm bg-white"
              >
                <option value="Festive">Festive</option>
                <option value="Warm">Warm</option>
                <option value="Romantic">Romantic</option>
                <option value="Poetic">Poetic</option>
              </select>
            </div>
          </div>

          {/* AI Generated Wish Pills */}
          {aiSuggestions.length > 0 && (
            <div className="space-y-1.5 bg-purple-50/70 p-3 rounded-xl border border-purple-200">
              <p className="text-xs font-semibold text-purple-800">Pick an AI-generated wish:</p>
              {aiSuggestions.map((wish, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setMessage(wish)}
                  className={`block w-full text-left text-xs p-2 rounded-lg border transition cursor-pointer ${
                    message === wish
                      ? "bg-purple-600 text-white border-purple-600"
                      : "bg-white hover:bg-purple-100 text-gray-700 border-purple-100"
                  }`}
                >
                  {wish}
                </button>
              ))}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Greeting Message</label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full border border-pink-200 rounded-xl px-3.5 py-2 text-sm"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">From (Your Name)</label>
            <input
              type="text"
              value={sender}
              onChange={(e) => setSender(e.target.value)}
              className="w-full border border-pink-200 rounded-xl px-3.5 py-2 text-sm"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-pink-600 hover:bg-pink-700 text-white font-semibold py-2.5 rounded-xl shadow transition cursor-pointer"
          >
            🎉 Generate Greeting Card
          </button>
        </form>

        {/* Task 7 & 8: Generated Card Display + Download & Share */}
        <div className="space-y-4">
          <div
            ref={cardRef}
            className={`rounded-3xl border-2 p-8 shadow-lg min-h-[350px] flex flex-col justify-between text-center transition-all ${selectedTemplate.bg}`}
          >
            <div className="space-y-2">
              <span
                className={`inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${selectedTemplate.badge}`}
              >
                {selectedFestival.emoji} Happy {selectedFestival.name}
              </span>
              <div className="text-xl pt-2">{selectedTemplate.decor}</div>
            </div>

            <div className="my-6 space-y-3">
              <h3 className={`text-2xl font-bold ${selectedTemplate.accent}`}>
                Dear {recipient || "Friend"},
              </h3>
              <p className={`text-base leading-relaxed italic ${isDark ? "text-white/90" : "text-gray-700"}`}>
                "{message}"
              </p>
            </div>

            <div className="space-y-1">
              <p className={`text-sm font-semibold ${selectedTemplate.accent}`}>— {sender}</p>
              <p className="text-[11px] opacity-60">
                Paired with {selectedFestival.flowers.join(" & ")} • FloralAI 🌸
              </p>
            </div>
          </div>

          {/* Download, Share & Save Controls */}
          <div className="flex flex-wrap gap-3 justify-center">
            <button
              type="button"
              onClick={handleDownload}
              className="px-4 py-2 rounded-xl bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium cursor-pointer"
            >
              📥 Download PNG
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="px-4 py-2 rounded-xl bg-pink-100 hover:bg-pink-200 text-pink-700 text-sm font-medium cursor-pointer"
            >
              🔗 Share Card
            </button>

            <button
              type="button"
              disabled={saving}
              onClick={handleSaveToCollection}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium cursor-pointer disabled:opacity-50"
            >
              {saving ? "Saving..." : "💾 Save Card"}
            </button>
          </div>

          {generatedCard && !statusMsg && (
            <p className="text-center text-xs text-emerald-700 font-medium">
              Card generated at {generatedCard.createdAt}! Ready to download, share, or save.
            </p>
          )}
          {statusMsg && (
            <p className="text-center text-xs text-pink-700 font-medium bg-pink-50 py-2 px-3 rounded-lg border border-pink-200">
              {statusMsg}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
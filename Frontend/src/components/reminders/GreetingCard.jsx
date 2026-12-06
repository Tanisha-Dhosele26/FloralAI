
import React from "react";

const designs = {
  floral: {
    label: "BLOOMING WITH LOVE",
    container:
      "bg-gradient-to-br from-rose-100 via-pink-50 to-fuchsia-100 text-rose-950",
    border: "border-rose-300",
    badge: "bg-white/90 text-rose-700 ring-1 ring-rose-200",
    accent: "text-rose-600",
    line: "bg-rose-300",
    decoration: "🌸",
    secondary: "🌷",
    shadow: "shadow-rose-300/60",
    panel: "bg-white/70 border-white/90 shadow-sm shadow-rose-200/50",
    muted: "text-rose-900/70",
    glowA: "bg-white/50",
    glowB: "bg-rose-300/30",
  },

  pastel: {
    label: "A LITTLE MAGIC FOR YOU",
    container:
      "bg-gradient-to-br from-violet-100 via-pink-50 to-sky-100 text-purple-950",
    border: "border-purple-300",
    badge: "bg-white/90 text-purple-700 ring-1 ring-purple-200",
    accent: "text-purple-600",
    line: "bg-purple-300",
    decoration: "💜",
    secondary: "🦋",
    shadow: "shadow-purple-300/60",
    panel: "bg-white/70 border-white/90 shadow-sm shadow-purple-200/50",
    muted: "text-purple-900/70",
    glowA: "bg-white/50",
    glowB: "bg-sky-300/30",
  },

  golden: {
    label: "A CELEBRATION TO REMEMBER",
    container:
      "bg-gradient-to-br from-[#21142e] via-[#43234f] to-[#170e25] text-white",
    border: "border-amber-400/70",
    badge: "bg-white/10 text-amber-200 ring-1 ring-amber-300/40",
    accent: "text-amber-300",
    line: "bg-amber-400",
    decoration: "✨",
    secondary: "🥂",
    shadow: "shadow-purple-950/50",
    panel: "bg-white/10 border-amber-300/20 backdrop-blur-sm",
    muted: "text-white/75",
    glowA: "bg-amber-300/20",
    glowB: "bg-fuchsia-500/20",
  },
};

const GreetingCard = ({ reminder, design, isSelected, onSelect }) => {
  const selectedDesign = designs[design] || designs.floral;

  // Dynamic reminder information
  const personName = reminder?.personName?.trim() || "Someone Special";

  const relationship = reminder?.relationship?.trim() || "Special Person";

  const personality = reminder?.personality?.trim() || "wonderful and unique";

  const occasion = reminder?.occasion || "Special Occasion";

  const isBirthday = occasion === "Birthday";

  const title = isBirthday
    ? "Happy Birthday"
    : "Happy Anniversary";

  // Personalized greeting messages
  const message = isBirthday
    ? `To my ${relationship.toLowerCase()}, may your birthday bring you endless joy, laughter and beautiful memories. Your personality — ${personality} — makes you truly one of a kind!`
    : `To my ${relationship.toLowerCase()}, wishing you an anniversary filled with love, happiness and beautiful memories. Your personality — ${personality} — makes every moment special!`;

  // Dynamic occasion date
  const occasionDate = reminder?.occasionDate
    ? new Date(reminder.occasionDate).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

  return (
    <article
      id={`greeting-card-${design}`}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      aria-label={`Select ${design} greeting card`}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect?.();
        }
      }}
      className={`
        group relative isolate mx-auto
        flex flex-col w-full max-w-[300px] min-h-[490px]
        overflow-hidden rounded-[1.75rem]
        border-2 p-6
        ${selectedDesign.border}
        ${selectedDesign.container}
        ${selectedDesign.shadow}
        shadow-xl ring-1 ring-white/40
        transition-all duration-300 ease-out
        motion-reduce:transition-none
        cursor-pointer
        focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-400
        focus-visible:ring-offset-4
        ${
          isSelected
            ? "ring-4 ring-pink-500 ring-offset-4 scale-[1.02]"
            : "hover:-translate-y-2 hover:shadow-2xl hover:scale-[1.02]"
        }
      `}
    >
      {/* Background decorations */}
      <div
        className={`pointer-events-none absolute -top-12 -right-10 w-40 h-40 rounded-full blur-3xl ${selectedDesign.glowA}`}
      />

      <div
        className={`pointer-events-none absolute -bottom-12 -left-10 w-44 h-44 rounded-full blur-3xl ${selectedDesign.glowB}`}
      />

      {/* Inner border */}
      <div
        className={`absolute inset-2.5 rounded-[1.3rem] border ${selectedDesign.border} pointer-events-none transition-opacity duration-300 opacity-70 group-hover:opacity-100`}
      />

      {/* Floating decorations */}
      <div className="absolute top-4 left-4 text-base opacity-50">✿</div>
      <div className="absolute top-4 right-4 text-base opacity-50">✧</div>
      <div className="absolute bottom-4 left-4 text-sm opacity-40">✧</div>
      <div className="absolute bottom-4 right-4 text-base opacity-50">❀</div>

      {/* Main content */}
      <div className="relative z-10 flex-1 flex flex-col justify-between items-center gap-4 text-center py-3 px-3">

        {/* Top section */}
        <div className="flex flex-col items-center gap-2">
          <div className="text-4xl drop-shadow-md transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
            {selectedDesign.decoration}
          </div>

          <span
            className={`text-[8px] tracking-[0.18em] font-bold px-3 py-1.5 rounded-full shadow-sm ${selectedDesign.badge}`}
          >
            {selectedDesign.label}
          </span>
        </div>

        {/* Middle section */}
        <div className="w-full flex flex-col items-center gap-3">

          {/* Occasion */}
          <div className="space-y-1.5 w-full">
            <p
              className={`text-[9px] tracking-[0.2em] uppercase font-medium ${selectedDesign.muted}`}
            >
              A special day to celebrate
            </p>

            <h2 className="text-[1.65rem] font-serif font-bold leading-tight tracking-tight">
              {title}
            </h2>

            <div className="flex justify-center items-center gap-2">
              <div className={`h-px w-10 opacity-80 ${selectedDesign.line}`} />
              <span className={`text-sm ${selectedDesign.accent}`}>♥</span>
              <div className={`h-px w-10 opacity-80 ${selectedDesign.line}`} />
            </div>
          </div>

          {/* Recipient */}
          <div className="space-y-1 w-full">
            <p className="text-xs italic opacity-75">Especially for</p>

            <h3
              className={`text-[1.65rem] font-serif italic font-bold break-words leading-tight drop-shadow-sm ${selectedDesign.accent}`}
            >
              {personName}
            </h3>

            {/* Dynamic relationship */}
            <p className={`text-[10px] font-semibold tracking-wider uppercase ${selectedDesign.muted}`}>
              My {relationship}
            </p>

            <div className="flex justify-center gap-2 text-sm">
              <span>{selectedDesign.secondary}</span>
              <span>{selectedDesign.decoration}</span>
              <span>{selectedDesign.secondary}</span>
            </div>
          </div>

          {/* Personalized greeting message */}
          <div
            className={`w-full rounded-2xl border px-3 py-2.5 ${selectedDesign.panel}`}
          >
            <p className="text-[11px] leading-[1.15rem] font-medium">
              {message}
            </p>
          </div>

        </div>

        {/* Bottom section */}
        <div className="flex flex-col items-center gap-1.5">

          {occasionDate && (
            <p className="text-[10px] font-medium opacity-80">
              📅 {occasionDate}
            </p>
          )}

          <div
            className={`text-base tracking-[0.35em] ${selectedDesign.accent}`}
          >
            ❦ ❦ ❦
          </div>

          <p className="text-[9px] tracking-[0.2em] font-bold uppercase opacity-80">
            With Love, Always
          </p>

          <div className={`text-xl ${selectedDesign.accent}`}>
            {selectedDesign.decoration}
          </div>

        </div>
      </div>
    </article>
  );
};

export default GreetingCard;

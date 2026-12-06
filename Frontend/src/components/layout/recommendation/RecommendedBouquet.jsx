
import React from "react";

const RecommendedBouquet = ({
  flowers = [],
  meanings = [],
  sweetSentence = "",
}) => {
  if (!flowers.length) return null;

  const getMeaning = (flowerName) => {
    const flowerMeaning = meanings.find(
      (item) =>
        item.name?.toLowerCase() === flowerName.toLowerCase()
    );

    return (
      flowerMeaning?.meaning ||
      "A beautiful flower chosen especially for this occasion."
    );
  };

  return (
    <div className="max-w-5xl mx-auto text-center">

      <h2 className="text-2xl font-bold mb-8 text-gray-700">
        Your Recommended Flowers 💐
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

        {flowers.map((flower, index) => (
          <div
            key={flower.name || index}
            className="bg-white/60 p-5 rounded-2xl shadow-lg
            hover:shadow-xl transition duration-300"
          >
            <img
              src={
                flower.image ||
                "https://dummyimage.com/300x300/eeeeee/000000&text=No+Image"
              }
              alt={flower.name}
              className="w-full h-48 object-cover rounded-xl"
            />

            <h3 className="text-xl font-bold mt-4 text-pink-600">
              {flower.name}
            </h3>

            <div className="mt-3 p-3 bg-pink-50 rounded-xl">
              <p className="text-sm font-semibold text-gray-600 mb-1">
                What this flower represents 🌸
              </p>

              <p className="text-gray-700 text-sm leading-relaxed">
                {getMeaning(flower.name)}
              </p>
            </div>

          </div>
        ))}

      </div>

      {sweetSentence && (
        <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r
        from-pink-100 via-rose-50 to-purple-100 shadow-md">

          <h3 className="text-xl font-bold text-pink-600 mb-3">
            A Sweet Meaning Behind Your Bouquet 💗
          </h3>

          <p className="text-gray-700 text-base leading-relaxed italic">
            "{sweetSentence}"
          </p>

        </div>
      )}

    </div>
  );
};

export default RecommendedBouquet;

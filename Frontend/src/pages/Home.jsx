
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const features = [
  {
    title: "AI Flower Recommendations",
    description:
      "Discover three meaningful flowers selected according to your occasion, relationship, and personality.",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "AI Bouquet Generation",
    description:
      "Turn your flower recommendations into beautiful AI-generated bouquet designs and choose your favorite.",
    image:
      "https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Personalized Greeting Cards",
    description:
      "Create a beautiful digital greeting card with your selected bouquet and a heartfelt personalized message.",
    image:
      "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=1000&auto=format&fit=crop",
  },
];

const steps = [
  {
    number: "01",
    title: "Tell Us About Your Occasion",
    description:
      "Choose the occasion, your relationship, and the personality you want your flowers to express.",
  },
  {
    number: "02",
    title: "Discover Meaningful Flowers",
    description:
      "Get three AI-recommended flowers with their individual meanings and a combined message.",
  },
  {
    number: "03",
    title: "Generate Your Bouquet",
    description:
      "Explore three AI-generated bouquet designs and select the one you love most.",
  },
  {
    number: "04",
    title: "Create Your Greeting Card",
    description:
      "Add a personalized message, design your card, and download your creation.",
  },
];

const flowers = [
  {
    name: "Daisy",
    meaning: "Symbol of innocence and purity",
    image:
      "https://images.unsplash.com/photo-1686298804691-c7df01a856ef?q=80&w=1170&auto=format&fit=crop",
  },
  {
    name: "Rose",
    meaning: "Symbol of love and passion",
    image:
      "https://images.unsplash.com/photo-1729864432143-2d91aa3736aa?q=80&w=735&auto=format&fit=crop",
  },
  {
    name: "Lily",
    meaning: "Symbol of purity and refinement",
    image:
      "https://images.unsplash.com/photo-1639835170868-d43a19bbd180?q=80&w=1191&auto=format&fit=crop",
  },
  {
    name: "Tulip",
    meaning: "Symbol of perfect love",
    image:
      "https://plus.unsplash.com/premium_photo-1671974490018-813bcb0d6635?q=80&w=1220&auto=format&fit=crop",
  },
];

const Home = () => {
  return (
    <main className="bg-white overflow-hidden">

      {/* Hero Section */}
      <section
        className="relative min-h-[85vh] flex items-center justify-center px-4 py-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1526781100743-007e0dc2b474?q=80&w=1600&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-white/55"></div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-pink-600 uppercase tracking-[0.3em] text-sm font-semibold mb-5"
          >
            Where Flowers Meet Feelings
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight"
          >
            Every Flower Has a Meaning.
            <span className="block text-pink-600 mt-2">
              Every Feeling Has a Bouquet.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-6 text-gray-700 text-base md:text-xl max-w-2xl mx-auto"
          >
            Discover meaningful flowers, generate beautiful AI bouquets,
            and create personalized greeting cards for the people who matter.
          </motion.p>

          <div className="flex flex-col sm:flex-row mt-9 gap-4 justify-center">
            <Link to="/recommend">
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-pink-500 to-rose-500 text-white py-3 px-8 rounded-full shadow-lg font-semibold"
              >
                Create Your Bouquet
              </motion.button>
            </Link>

            <Link to="/encyclopedia">
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-pink-600 border border-pink-300 py-3 px-8 rounded-full shadow-md font-semibold"
              >
                Explore Flowers
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-white to-pink-50">
        <div className="max-w-6xl mx-auto px-4">

          <div className="text-center mb-12">
            <p className="text-pink-500 font-semibold tracking-widest uppercase text-sm">
              What Makes Us Special
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-3">
              A Little More Than Just Flowers
            </h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              From understanding flower meanings to creating your own
              personalized bouquet, make every gesture meaningful.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-3xl shadow-md overflow-hidden hover:shadow-xl transition"
              >
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-56 object-cover"
                />

                <div className="p-6 text-center">
                  <h3 className="font-bold text-xl text-pink-600">
                    {feature.title}
                  </h3>
                  <p className="text-gray-500 text-sm mt-3 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">

          <div className="text-center mb-14">
            <p className="text-pink-500 font-semibold tracking-widest uppercase text-sm">
              Your Journey
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-3">
              How FloralAI Works
            </h2>
            <p className="text-gray-500 mt-4">
              Four simple steps to create something special.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                className="relative bg-pink-50 rounded-2xl p-7 text-center border border-pink-100"
              >
                <div className="w-14 h-14 mx-auto rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white flex items-center justify-center text-xl font-bold shadow-md">
                  {step.number}
                </div>

                <h3 className="font-bold text-lg text-gray-800 mt-5">
                  {step.title}
                </h3>

                <p className="text-gray-500 text-sm mt-3 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Flower Encyclopedia */}
      <section className="py-20 bg-gradient-to-b from-pink-50 to-white">
        <div className="max-w-6xl mx-auto px-4">

          <div className="text-center mb-12">
            <p className="text-pink-500 font-semibold tracking-widest uppercase text-sm">
              Discover Their Language
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-3">
              Flower Encyclopedia
            </h2>
            <p className="text-gray-500 mt-4">
              Every bloom tells a beautiful story.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {flowers.map((flower, index) => (
              <motion.div
                key={flower.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.04, y: -5 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
              >
                <img
                  src={flower.image}
                  alt={flower.name}
                  className="w-full h-44 object-cover"
                />

                <div className="p-5 text-center">
                  <h3 className="font-bold text-2xl text-pink-600">
                    {flower.name}
                  </h3>
                  <p className="text-gray-500 text-sm mt-2">
                    {flower.meaning}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/encyclopedia"
              className="text-pink-600 font-semibold hover:text-rose-600 underline underline-offset-4"
            >
              Explore the Full Encyclopedia →
            </Link>
          </div>
        </div>
      </section>

      {/* Saved Bouquets Section */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="rounded-3xl bg-gradient-to-r from-pink-100 via-rose-50 to-pink-100 p-8 md:p-14 text-center shadow-sm">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Keep Your Favorite Creations Close
            </h2>

            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Save your favorite AI-generated bouquets and revisit the
              meaningful creations you've made with FloralAI.
            </p>

            <Link to="/myBouquets">
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                className="mt-7 bg-gradient-to-r from-pink-500 to-rose-500 text-white px-8 py-3 rounded-full shadow-lg font-semibold"
              >
                View My Bouquets
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-20 px-4 bg-gradient-to-r from-pink-500 to-rose-500 text-center">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Ready to Turn Your Feelings Into Flowers?
          </h2>

          <p className="text-pink-50 mt-5 text-base md:text-lg">
            Let FloralAI help you create a bouquet that says what words
            sometimes cannot.
          </p>

          <Link to="/recommend">
            <motion.button
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.95 }}
              className="mt-8 bg-white text-pink-600 px-9 py-3 rounded-full font-bold shadow-lg"
            >
              Get Started
            </motion.button>
          </Link>
        </motion.div>
      </section>

    </main>
  );
};

export default Home;

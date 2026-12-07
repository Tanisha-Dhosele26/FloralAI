
import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import Recommend from "./pages/Recommend";
import Encyclopedia from "./pages/Encyclopedia";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import BouquetResult from "./pages/bouquetResult";
import MyBouquets from "./pages/myBouquets";

import FestivalCards from "./pages/FestivalCards";
import CardDesignPage from "./pages/CardDesignPage";
import GreetingCards from "./pages/GreetingCards";
import Reminders from "./pages/Reminders";
import ReminderFormPage from "./pages/ReminderFormPage";

const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recommend" element={<Recommend />} />
        <Route path="/encyclopedia" element={<Encyclopedia />} />
        <Route path="/bouquetResult" element={<BouquetResult />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/myBouquets" element={<MyBouquets />} />

        {/* Festival and occasion cards */}
        <Route path="/festival-cards" element={<FestivalCards />} />
        <Route path="/cardDesign" element={<CardDesignPage />} />

        {/* Reminder routes */}
        <Route path="/reminders" element={<Reminders />} />
        <Route path="/reminders/new" element={<ReminderFormPage />} />
        <Route path="/reminders/edit/:id" element={<ReminderFormPage />} />
        <Route path="/reminders/:id/cards" element={<GreetingCards />} />
      </Routes>

      <Footer />
    </>
  );
};

export default App;


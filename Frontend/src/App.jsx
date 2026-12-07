
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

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

// import SavedItemsTest from './pages/SavedItemsTest';
import FestivalCards from "./pages/FestivalCards";
// import RemindersDashboard from "./pages/RemindersDashboard";
import CardDesignPage from "./pages/CardDesignPage";

const App = () => {
  return (
    <>

      <Navbar/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recommend" element={<Recommend />} />
          <Route path="/encyclopedia" element={<Encyclopedia />} />
          <Route path= "/bouquetResult" element={<BouquetResult/>} />
          <Route path= "/login" element={<Login/>} />
          <Route path= "/signup" element={<Signup/>} />
          <Route path= "/profile" element={<Profile/>} />
          <Route path="/myBouquets" element={<MyBouquets />} />
          <Route path="/cardDesign" element={<CardDesignPage />} />
           <Route path="/festival-cards" element={<FestivalCards />} />
          {/* <Route path="/reminders" element={<RemindersDashboard />} />  */}
        </Routes>
       

      {/* <Navbar /> */}

      {/* <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recommend" element={<Recommend />} />
        <Route path="/encyclopedia" element={<Encyclopedia />} />
        <Route path="/bouquetResult" element={<BouquetResult />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/myBouquets" element={<MyBouquets />} />
        <Route path="/cardDesign" element={<CardDesignPage />} />
      </Routes> */}

      <Footer />

    </>
  );
};

export default App;

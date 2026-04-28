import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar.js";
import Home from "./pages/Home.js";
import About from "./pages/About.js";
import Contact from "./pages/Contact.js";
import Login from "./pages/Login.js";
import Dashboard from "./pages/Dashboard.js";
import NotFound from "./pages/NotFound.js";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route
          path="/login"
          element={<Login setIsLoggedIn={setIsLoggedIn} />}
        />
<Route
  path="/dashboard"
  element={
    isLoggedIn ? <Dashboard /> : <h2 style={{color:"white", textAlign:"center"}}>Please Login First 🔐</h2>
  }
/>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
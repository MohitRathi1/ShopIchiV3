import React, { useState } from "react";
import {BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";
import LoginPage from "./pages/LoginPage.js"; // Correct import
import RegisterPage from "./pages/signupPage.js"; // Correct import
import VerifyOTPPage from "./pages/VerifyOTPPage.js"; // Correct import
import 'bootstrap/dist/css/bootstrap.min.css';
import TopBar from "./components/topBar.js";
import HomePage from "./pages/HomePage.js"; // Example additional page

function Layout() {
  const location = useLocation();

  // Pages where we don't want TopBar
  const hideTopBarPaths = ["/login", "/register", "/verify-otp"];

  return (
    <>
      {/* TopBar is hidden on specific routes */}
      {!hideTopBarPaths.includes(location.pathname) && <TopBar />}

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/verify-otp" element={<VerifyOTPPage />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}
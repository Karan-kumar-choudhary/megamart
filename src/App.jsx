
import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/home/Home";
import Layout from "./layout/Layout";
import Auth from "./pages/authh/Auth";

const App = () => {
  return (
    <Routes>

      {/* Home Page */}
      <Route
        path="/"
        element={
          <Layout>
            <Home />
          </Layout>
        }
      />

      {/* Login Page */}
      <Route path="/login" element={<Auth />} />

      {/* Signup Page */}
      <Route path="/signup" element={<Auth />} />

    </Routes>
  );
};

export default App;

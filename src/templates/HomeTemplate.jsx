import React from "react";
import { Outlet } from "react-router-dom";
import HeaderPage from "../components/Header";
import Footer from "../components/Footer";

const HomeTemplate = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <HeaderPage />
      <main className="max-w-6xl mx-auto px-4">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default HomeTemplate;

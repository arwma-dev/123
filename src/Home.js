import React from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import HomeCards from "./HomeCards";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate(); // ✅ هنا نعرف الـ navigate

  return (
    <div>
      <Hero />
      <HomeCards />

      <div className="q-card q-routes">
        <h2 className="q-title">🚀 ابدأ التعلم الآن</h2>
        <div className="q-quick-start">
          <p>اختر الموضوع الذي تريد البدء به:</p>
          <div className="q-start-buttons">
            <button className="q-btn" onClick={() => navigate("/Props")}>
              الـ Props 📦
            </button>
            <button className="q-btn" onClick={() => navigate("/State")}>
              الـ State 🔄
            </button>
            <button className="q-btn" onClick={() => navigate("/Qustions")}>
              الـ Routing 🧭
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;

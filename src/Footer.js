import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="app-footer">
      {/* العنوان + الوصف */}
      <div className="footer-header">
        <h2>🚀 React Learning</h2>
        <p>تعلم الـ Props, State, Routing والمزيد خطوة بخطوة</p>
      </div>

      {/* روابط سريعة */}
      <div className="footer-links">
        <Link to="/">🏠 الرئيسية</Link>
        <Link to="/Props">📦 الـ Props</Link>
        <Link to="/State">🔄 الـ State</Link>
        <Link to="/Qustions">💡 أمثلة عملية</Link>
      </div>

      {/* حقوق النشر */}
      <div className="footer-copy">
        © {new Date().getFullYear()} جميع الحقوق محفوظة | React Learning
      </div>
    </footer>
  );
}

export default Footer;

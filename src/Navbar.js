import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="app-navbar">
      <div className="navbar-container">
        {/* العنوان */}
        <Link to="/Home" className="navbar-brand">
          🚀 React Tutorial
        </Link>

        {/* زر التوسيع للأجهزة الصغيرة */}
        <input type="checkbox" id="nav-toggle" className="nav-toggle" />
        <label htmlFor="nav-toggle" className="nav-toggle-label">
          <span></span>
        </label>

        {/* الروابط */}
        <ul className="navbar-links">
          <li>
            <Link to="/Home" className="nav-link">
              🏠 الرئيسية
            </Link>
          </li>
          <li>
            <Link to="/Props" className="nav-link">
              📦 الـ Props
            </Link>
          </li>
          <li>
            <Link to="/State" className="nav-link">
              🔄 الـ State
            </Link>
          </li>
          <li>
            <Link to="/Routing" className="nav-link">
              🧭 الـ Routing
            </Link>
          </li>
          <li>
            <Link to="/Qustions" className="nav-link">
              💡 أمثلة عملية
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;

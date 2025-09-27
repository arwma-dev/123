import React from "react";

export default function HomeCard({ title, icon, children }) {
  return (
    <div className="home-card">
      {/* Header (Icon + Title) */}
      <div className="home-card-header">
        <div className="home-card-icon">{icon}</div>
        <h3 className="home-card-title">{title}</h3>
      </div>

      {/* Content */}
      <div className="home-card-content">{children}</div>
    </div>
  );
}

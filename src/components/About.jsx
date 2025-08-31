// src/components/About.jsx
import React, { useState } from "react";
import { BookOpen, Palette, Smile } from "lucide-react";

export default function About() {
  const [activeTab, setActiveTab] = useState("hobbies");

  return (
    <section id="about" className="about-section py-16 px-6">
      <div className="max-w-5xl mx-auto text-center">
        {/* Title */}
        <h2>About Me</h2>
        <p>
          I’m a passionate <span className="highlight-alt">Frontend Developer</span>.
          I enjoy building clean, responsive, and interactive web experiences.
        </p>

        {/* Quote Box */}
        <div className="quote-box">
          "Small steps every day turn dreams into reality."
        </div>

        {/* Timeline */}
        <div className="timeline">
          <h3>My Journey</h3>
          <div className="timeline-wrapper">
            {[
              {
                year: "2023",
                text: "Started learning coding basics and building small projects.",
              },
              {
                year: "2024",
                text: "Focused on frontend development and created portfolio projects.",
              },
              {
                year: "2025",
                text: "Exploring React, UI design, and advanced web concepts.",
              },
            ].map((item, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-dot"></div>
                <h4>{item.year}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="tabs">
          <div className="tab-buttons">
            {["hobbies", "goals", "fun facts"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`tab-btn ${activeTab === tab ? "active" : ""}`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="tab-content">
            {activeTab === "hobbies" && (
              <ul>
                <li>
                  <Palette size={20} /> Sketching and creative art
                </li>
                <li>
                  <BookOpen size={20} /> Reading inspiring books
                </li>
                <li>
                  <Smile size={20} /> Cooking delicious meals
                </li>
              </ul>
            )}
            {activeTab === "goals" && (
              <p>
                My main goal is to pursue higher education abroad, grow my
                expertise in computer science, and use my knowledge to help my
                community, especially Afghan girls, improve their digital skills
                and open new opportunities.
              </p>
            )}
            {activeTab === "fun facts" && (
              <p>
                I sometimes spend hours debugging just one line of code — but
                I’ve learned that every mistake is a hidden teacher. 😄
              </p>
            )}
          </div>
        </div>

        {/* Flip Cards */}
        <div className="cards">
          {[
            { front: "Favorite Language", back: "JavaScript 💛" },
            { front: "Dream Place", back: "Melbourne 🌏" },
          ].map((card, idx) => (
            <div key={idx} className="flip-card">
              <div className="flip-inner">
                <div className="flip-front">{card.front}</div>
                <div className="flip-back">{card.back}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

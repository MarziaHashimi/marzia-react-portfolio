// src/components/Projects.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export const projects = [
  {
    id: 1,
    name: "FutureStar High School",
    image: "/assets/project1.jpg",
    description: "A sleek website for FutureStar High School.",
    live: "https://marziahashimi.github.io/FutureStar-School/",
    tech: ["HTML", "CSS", "JavaScript"],
    featured: true,
  },
  {
    id: 2,
    name: "Client Manager App",
    image: "/assets/project2.jpg",
    description: "A responsive web app for managing client data with dynamic UI updates.",
    live: "https://marziahashimi.github.io/Client-Manager-App/",
    tech: ["HTML", "CSS", "Javascript"],
    featured: false,
  },
  {
    id: 3,
    name: "Foodie Hub",
    image: "/assets/project3.jpg",
    description: "A sleek web app for exploring dishes, organizing recipes, and celebrating food culture.",
    live: "https://marziahashimi.github.io/foodie-hub/",
    tech: ["HTML", "CSS", "Javascript"],
    featured: false,
  },
  {
    id: 4,
    name: "Sugarland Theaters",
    image: "/assets/project4.jpg",
    description: "A user-friendly platform for browsing movies and booking theater seats with ease.",
    live: "https://marziahashimi.github.io/Sugarland-Theater/",
    tech: ["HTML", "CSS", "Javascript"],
    featured: false,
  },
];

// fake updates
const sampleUpdates = [
  "🚀 New project idea in progress!",
  "🎨 Improved UI/UX design on portfolio.",
  "⚡ Performance enhancements deployed.",
  "📱 Mobile responsiveness upgraded.",
  "🛠️ Bug fixes and optimizations applied."
];

export default function Projects() {
  const [updates, setUpdates] = useState([]);
  const [updateIndex, setUpdateIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setUpdates((prev) => [
        { id: Date.now(), text: sampleUpdates[updateIndex % sampleUpdates.length] },
        ...prev
      ]);
      setUpdateIndex((prev) => prev + 1);
    }, 4000); 
    return () => clearInterval(interval);
  }, [updateIndex]);

  return (
    <section id="projects" className="projects py-12">
      <h2 className="text-center">Projects</h2>

      {/* 🔔 Updates Ticker */}
      <div className="updates-ticker">
        {updates.slice(0, 1).map((update) => (
          <div key={update.id} className="update-item">
            {update.text}
          </div>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="projects-grid">
        {projects.map((proj) => (
          <div key={proj.id} className="project-card">
            <img src={proj.image} alt={proj.name} />
            <h3>{proj.name}</h3>
            <p>{proj.description}</p>
            {proj.featured && <span>🌟 Featured</span>}
            <div>
              {proj.tech.map((tech, i) => (
                <span key={i}>{tech}</span>
              ))}
            </div>

            {/* 🔗 Navigate to Project Details */}
            <Link to={`/projects/${proj.id}`} className="nav-link">
              View Details
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}


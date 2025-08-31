// src/components/ProjectDetails.jsx
import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { projects } from "./Projects";
import { ExternalLink, Github, Star, ArrowLeft, ChevronDown } from "lucide-react";

// try to guess the GitHub repo from a GitHub Pages live link
function deriveGithubFromLive(live) {
  try {
    const url = new URL((live || "").trim());
    const host = url.host || "";
    const path = (url.pathname || "").replace(/^\/|\/$/g, "");
    // e.g. marziahashimi.github.io/ProjectName → github.com/marziahashimi/ProjectName
    if (host.endsWith("github.io") && host.split(".").length >= 3 && path) {
      const owner = host.split(".")[0];
      return `https://github.com/${owner}/${path}`;
    }
  } catch {}
  return null;
}

export default function ProjectDetails() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === Number(id));

  if (!project) {
    return (
      <div className="pd-not-found">
        <h2>Project not found</h2>
        <Link to="/projects" className="btn soft">
          <ArrowLeft className="icon" /> Back to Projects
        </Link>
      </div>
    );
  }

  const status = project.featured ? "Featured" : "Completed";
  const progressNow = project.featured ? 90 : 100;
  const codeUrl = project.code || deriveGithubFromLive(project.live);

  const [expanded, setExpanded] = useState(false);

  return (
    <section className="project-details">
      {/* HERO */}
      <div className="pd-hero">
        <img src={project.image} alt={project.name} className="pd-hero-img" />
        <div className="pd-hero-overlay" />
        <div className="pd-hero-content">
          <nav className="pd-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/projects">Projects</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{project.name}</span>
          </nav>

          <div className="pd-hero-heading">
            <h1>{project.name}</h1>
            <span
              className={`pd-status ${status.toLowerCase()}`}
              aria-label={`Status: ${status}`}
              title={`Status: ${status}`}
            >
              <Star className="icon" />
              {status}
            </span>
          </div>

          <p className="pd-subtext">{project.description}</p>
        </div>
      </div>

      {/* CONTENT GRID */}
      <div className="pd-grid">
        {/* MAIN */}
        <article className="pd-main">
          {/* Overview */}
          <section className="pd-section">
            <h2>Overview</h2>
            <p>
              {project.description} This project emphasizes clean UI, responsive layout,
              and smooth interactions to provide a great user experience across devices.
            </p>
          </section>

          {/* Tech Stack */}
          <section className="pd-section">
            <h2>Tech Stack</h2>
            <div className="pd-badges" role="list">
              {project.tech.map((t, i) => (
                <span role="listitem" key={i} className="pd-badge">
                  {t}
                </span>
              ))}
            </div>
          </section>

          {/* More Details (collapsible) */}
          <section className="pd-section">
            <button
              className="pd-accordion-trigger"
              onClick={() => setExpanded((e) => !e)}
              aria-expanded={expanded}
              aria-controls="more-info"
            >
              <ChevronDown className={`icon ${expanded ? "rot" : ""}`} />
              More details
            </button>

            <div
              id="more-info"
              className={`pd-accordion ${expanded ? "open" : ""}`}
            >
              <div className="pd-accordion-inner">
                <h3>Key Features</h3>
                <ul className="pd-list">
                  <li>Responsive design with mobile-first layout.</li>
                  <li>Clear visual hierarchy and accessible contrast.</li>
                  <li>Meaningful status indicators and progress feedback.</li>
                  <li>Friendly navigation and focus-visible styles.</li>
                </ul>

                <h3>Challenges & Learnings</h3>
                <ul className="pd-list">
                  <li>Balancing aesthetics with performance and accessibility.</li>
                  <li>Designing reusable UI components and badges.</li>
                  <li>Ensuring keyboard navigation and ARIA support.</li>
                </ul>
              </div>
            </div>
          </section>
        </article>

        {/* SIDEBAR */}
        <aside className="pd-side">
          <div className="pd-card">
            <h3>Progress</h3>
            <div
              className="pd-progress"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progressNow}
              aria-label="Project progress"
              title={`Progress: ${progressNow}%`}
            >
              <div
                className="pd-progress-bar"
                style={{ width: `${progressNow}%` }}
              />
            </div>
            <p className="pd-progress-label">
              {progressNow}% {status === "Completed" ? "Complete" : "toward completion"}
            </p>
          </div>

          <div className="pd-card pd-actions">
            <a
              href={(project.live || "").trim()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn primary"
              aria-label="Open live demo"
            >
              <ExternalLink className="icon" />
              View Live
            </a>

            {codeUrl ? (
              <a
                href={codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn ghost"
                aria-label="Open source code"
              >
                <Github className="icon" />
                View Code
              </a>
            ) : (
              <button className="btn ghost" disabled aria-disabled="true" title="Code repo coming soon">
                <Github className="icon" />
                Code Coming Soon
              </button>
            )}

            <Link to="/projects" className="btn soft" aria-label="Back to projects">
              <ArrowLeft className="icon" />
              Back to Projects
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}

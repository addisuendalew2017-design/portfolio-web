import { useState } from "react";
import {
  Clapperboard,
  Bot,
  MessagesSquare,
  Github,
  ExternalLink,
} from "lucide-react";
import { PROJECTS } from "../data/portfolioData";

const PROJECT_ICONS = {
  netflix: Clapperboard,
  chatgpt: Bot,
  evangadi: MessagesSquare,
};

const CATEGORIES = ["All", "Frontend", "AI & Full-Stack"];

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const visible =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-sub">
          A selection of applications built with React, Node.js, Express, MySQL,
          and AI.
        </p>

        <div className="filter-row">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${filter === cat ? "active" : ""}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid-3">
          {visible.map((project) => {
            const Icon = PROJECT_ICONS[project.id];
            return (
              <div key={project.id} className="card">
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: `${project.accent}18`,
                    color: project.accent,
                    display: "grid",
                    placeItems: "center",
                    marginBottom: "1rem",
                  }}
                >
                  <Icon size={24} />
                </div>
                <h3 style={{ marginBottom: "0.5rem" }}>{project.title}</h3>
                <p
                  style={{
                    color: "#4b5563",
                    fontSize: "0.94rem",
                    lineHeight: 1.6,
                  }}
                >
                  {project.description}
                </p>
                <div className="tags">
                  {project.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: "1rem",
                    fontSize: "0.9rem",
                    fontWeight: 600,
                  }}
                >
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 5,
                    }}
                  >
                    <Github size={16} /> Code
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 5,
                      color: "#10b981",
                    }}
                  >
                    <ExternalLink size={16} /> Live Demo
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
